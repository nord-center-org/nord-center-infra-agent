# Entrada do gerador: a figura recortada, 900 px de altura, centrada num quadro 1024x1024 transparente.
# Uso: python preparar.py <public/assets/team> <saida> <slug> [ilustracao ampliada.png]
# Passe a saída do ampliar.py (Real-ESRGAN 4x): a ilustração original tem ~220 px e esticada fica borrada.
import sys, os
from PIL import Image
equipe, saida, slug = sys.argv[1:4]
fonte = sys.argv[4] if len(sys.argv) > 4 else os.path.join(equipe, f'apresentacao-{slug}.webp')
im = Image.open(fonte).convert('RGBA')
im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox())
esc = 900 / im.height; im = im.resize((round(im.width * esc), 900), Image.LANCZOS)
fundo = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); fundo.alpha_composite(im, ((1024 - im.width) // 2, 62))
fundo.save(os.path.join(saida, f'{slug}-entrada.png'))
print('entrada', os.path.join(saida, f'{slug}-entrada.png'), im.size)
