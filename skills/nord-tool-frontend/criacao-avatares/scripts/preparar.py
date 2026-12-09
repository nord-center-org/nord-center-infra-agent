"""Centraliza uma figura RGBA recortada. Uso: preparar.py <imagem> <entrada.png>."""
import argparse
from pathlib import Path

from PIL import Image


def preparar(fonte, saida):
    with Image.open(fonte) as original:
        im = original.convert("RGBA")
    alfa = im.getchannel("A")
    if alfa.getextrema()[0] == 255:
        raise ValueError("A imagem da rota 3D deve ter fundo transparente.")
    caixa = alfa.point(lambda a: 255 if a > 8 else 0).getbbox()
    if caixa is None:
        raise ValueError("Nenhum pixel utilizável no recorte.")
    im = im.crop(caixa)
    escala = min(900 / im.height, 900 / im.width)
    im = im.resize((max(1, round(im.width * escala)), max(1, round(im.height * escala))), Image.Resampling.LANCZOS)
    fundo = Image.new("RGBA", (1024, 1024))
    fundo.alpha_composite(im, ((1024 - im.width) // 2, (1024 - im.height) // 2))
    with saida.open("xb") as output:
        fundo.save(output, format="PNG")
    print("entrada normalizada", im.size)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("fonte", type=Path)
    parser.add_argument("saida", type=Path)
    args = parser.parse_args()
    try:
        preparar(args.fonte, args.saida)
    except (ValueError, OSError) as exc:
        parser.exit(2, f"{exc}\n")
