# Amplia a ilustração 4x com o Real-ESRGAN (github.com/xinntao/Real-ESRGAN, BSD-3), local, na GPU.
# As ilustrações da equipe têm ~220x256 px; esticar com LANCZOS para 900 px deixa a textura borrada.
# Uso: python ampliar.py <entrada.png|webp> <saida.png> [pesos.pth]
# Pesos (releases do repositório oficial): RealESRGAN_x4plus.pth (padrão) ou RealESRGAN_x4plus_anime_6B.pth.
import sys, os, numpy as np, torch, torch.nn as nn, torch.nn.functional as F
from PIL import Image, ImageFilter

entrada, saida = sys.argv[1:3]
pesos = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.environ.get("GERADOR_3D", r"C:\Users\nickg\nord-work\gerador-3d"), "modelos", "RealESRGAN_x4plus.pth")

# Arquitetura RRDBNet (ESRGAN), a mesma do basicsr, sem depender do pacote.
class RDB(nn.Module):
    def __init__(s, nf=64, gc=32):
        super().__init__()
        s.conv1 = nn.Conv2d(nf, gc, 3, 1, 1); s.conv2 = nn.Conv2d(nf + gc, gc, 3, 1, 1)
        s.conv3 = nn.Conv2d(nf + 2 * gc, gc, 3, 1, 1); s.conv4 = nn.Conv2d(nf + 3 * gc, gc, 3, 1, 1)
        s.conv5 = nn.Conv2d(nf + 4 * gc, nf, 3, 1, 1); s.lrelu = nn.LeakyReLU(.2, True)
    def forward(s, x):
        x1 = s.lrelu(s.conv1(x)); x2 = s.lrelu(s.conv2(torch.cat((x, x1), 1)))
        x3 = s.lrelu(s.conv3(torch.cat((x, x1, x2), 1))); x4 = s.lrelu(s.conv4(torch.cat((x, x1, x2, x3), 1)))
        return s.conv5(torch.cat((x, x1, x2, x3, x4), 1)) * .2 + x
class RRDB(nn.Module):
    def __init__(s, nf=64, gc=32):
        super().__init__(); s.rdb1, s.rdb2, s.rdb3 = RDB(nf, gc), RDB(nf, gc), RDB(nf, gc)
    def forward(s, x): return s.rdb3(s.rdb2(s.rdb1(x))) * .2 + x
class RRDBNet(nn.Module):
    def __init__(s, nb, nf=64, gc=32):
        super().__init__()
        s.conv_first = nn.Conv2d(3, nf, 3, 1, 1); s.body = nn.Sequential(*[RRDB(nf, gc) for _ in range(nb)])
        s.conv_body = nn.Conv2d(nf, nf, 3, 1, 1); s.conv_up1 = nn.Conv2d(nf, nf, 3, 1, 1); s.conv_up2 = nn.Conv2d(nf, nf, 3, 1, 1)
        s.conv_hr = nn.Conv2d(nf, nf, 3, 1, 1); s.conv_last = nn.Conv2d(nf, 3, 3, 1, 1); s.lrelu = nn.LeakyReLU(.2, True)
    def forward(s, x):
        f = s.conv_first(x); f = f + s.conv_body(s.body(f))
        f = s.lrelu(s.conv_up1(F.interpolate(f, scale_factor=2, mode="nearest")))
        f = s.lrelu(s.conv_up2(F.interpolate(f, scale_factor=2, mode="nearest")))
        return s.conv_last(s.lrelu(s.conv_hr(f)))

sd = torch.load(pesos, map_location="cpu", weights_only=True)
sd = sd.get("params_ema", sd.get("params", sd))
nb = 1 + max(int(k.split(".")[1]) for k in sd if k.startswith("body."))
rede = RRDBNet(nb); rede.load_state_dict(sd, strict=True)
dev = "cuda" if torch.cuda.is_available() else "cpu"
rede = rede.to(dev).eval()  # fp16 estoura (NaN) nesta rede

def rodar(rgb):
    """rgb float [0,1] HxWx3 -> 4x."""
    t = torch.from_numpy(rgb.transpose(2, 0, 1).copy())[None].to(dev)
    with torch.no_grad(): r = rede(t)
    return r[0].float().clamp(0, 1).cpu().numpy().transpose(1, 2, 0)

im = Image.open(entrada).convert("RGBA")
a = np.asarray(im)[:, :, 3]
# Fundo transparente costuma ter RGB qualquer: estende a cor da borda da figura para fora (sem halo escuro).
rgb = im.convert("RGB"); cheio = Image.new("RGB", im.size)
cheio.paste(rgb, mask=Image.fromarray(((a > 0) * 255).astype(np.uint8)))
m = Image.fromarray(((a > 0) * 255).astype(np.uint8))
for _ in range(8):
    cheio2 = cheio.filter(ImageFilter.MaxFilter(3)); m2 = m.filter(ImageFilter.MaxFilter(3))
    cheio = Image.composite(cheio, cheio2, m); m = m2
cor = rodar(np.asarray(cheio, np.float32) / 255)
alfa = rodar(np.repeat((a.astype(np.float32) / 255)[:, :, None], 3, 2)).mean(2)
out = np.dstack([cor, alfa]) * 255
Image.fromarray(out.round().astype(np.uint8), "RGBA").save(saida)
print("ampliado", im.size, "->", (out.shape[1], out.shape[0]), os.path.basename(pesos))
