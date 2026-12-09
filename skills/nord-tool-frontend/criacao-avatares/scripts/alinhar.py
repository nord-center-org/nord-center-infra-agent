# Acha a vista da ilustração sobre a malha: giro em torno do eixo vertical, escala e deslocamento na imagem,
# pela silhueta. As ilustrações da equipe são de 3/4; a malha gerada costuma sair de frente.
# Uso: python alinhar.py <forma.glb> <ilustracao.png RGBA> [-v]
# Imprime a linha que o pintar.py recebe: "giro <graus> k <px por unidade> a <px> b <px> iou <x>",
# com u = a + k * lado_tela(x, z) e w = b - k * altura (coordenadas do glTF: Y para cima, frente em +Z).
import sys, numpy as np, trimesh, cv2
from PIL import Image

forma, ilustracao = sys.argv[1:3]
fala = "-v" in sys.argv
m = trimesh.load(forma, force="mesh"); m.merge_vertices(merge_tex=True, merge_norm=True)
# Só o corpo: a peça principal e o que encosta na caixa dela.
partes = m.split(only_watertight=False)
principal = max(partes, key=lambda p: len(p.vertices)); lo, hi = principal.bounds
m = trimesh.util.concatenate([principal] + [p for p in partes if p is not principal and len(p.vertices) >= 50
                                            and (p.bounds[1] >= lo).all() and (p.bounds[0] <= hi).all()])
alfa = (np.asarray(Image.open(ilustracao).convert("RGBA"))[:, :, 3] > 127).astype(np.uint8)
H, W = alfa.shape
ys, xs = np.nonzero(alfa)
v, f = m.vertices, m.faces

def silhueta(g, k, a, b, R=1):
    """Máscara da malha na imagem (resolução W/R x H/R) para giro g (graus) e mapeamento (k, a, b)."""
    r = np.radians(g)
    lado = v[:, 0] * np.cos(r) + v[:, 2] * np.sin(r)
    pts = np.stack([(a + k * lado) / R, (b - k * v[:, 1]) / R], 1)
    img = np.zeros((H // R, W // R), np.uint8)
    cv2.fillPoly(img, list((pts[f] * 16).astype(np.int32)), 1, lineType=cv2.LINE_8, shift=4)
    return img

def iou(g, k, a, b, R=1):
    s = silhueta(g, k, a, b, R); ref = alfa[::R, ::R][: s.shape[0], : s.shape[1]]
    return (s & ref).sum() / max(1, (s | ref).sum())

def caixa(g):
    """Mapeamento inicial: caixa da malha (girada) sobre a caixa da figura."""
    r = np.radians(g); lado = v[:, 0] * np.cos(r) + v[:, 2] * np.sin(r)
    k = (ys.max() - ys.min()) / (v[:, 1].max() - v[:, 1].min())
    a = (xs.min() + xs.max()) / 2 - k * (lado.min() + lado.max()) / 2
    b = ys.min() + k * v[:, 1].max()
    return k, a, b

# 1) Giro grosso com o mapeamento da caixa, em resolução baixa.
notas = [(iou(g, *caixa(g), R=4), g) for g in range(-90, 91, 3)]
if fala: print(" ".join(f"{g}:{n:.3f}" for n, g in notas))
_, g = max(notas)
k, a, b = caixa(g)
# 2) Refinamento por descida coordenada: giro, escala e deslocamento, com passos cada vez menores.
melhor = iou(g, k, a, b, R=2)
for passo in (1.0, .5, .25):
    mudou = True
    while mudou:
        mudou = False
        for dg, dk, da, db in ((2 * passo, 0, 0, 0), (-2 * passo, 0, 0, 0), (0, .02 * passo * k, 0, 0), (0, -.02 * passo * k, 0, 0),
                               (0, 0, 8 * passo, 0), (0, 0, -8 * passo, 0), (0, 0, 0, 8 * passo), (0, 0, 0, -8 * passo)):
            n = iou(g + dg, k + dk, a + da, b + db, R=2)
            if n > melhor + 1e-4:
                melhor, g, k, a, b, mudou = n, g + dg, k + dk, a + da, b + db, True
final = iou(g, k, a, b, R=1)
print(f"giro {g:.2f} k {k:.3f} a {a:.2f} b {b:.2f} iou {final:.3f}")
