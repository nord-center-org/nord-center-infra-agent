"""Gera e audita um candidato local; não instala, publica nem sobrescreve saídas."""
import argparse
import math
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys

SCRIPTS = Path(__file__).resolve().parent


def positive(value):
    number = int(value)
    if number <= 0:
        raise argparse.ArgumentTypeError("esperado inteiro positivo")
    return number


def run(args, *, capture=False, env=None):
    result = subprocess.run(
        [str(a) for a in args], check=True, env=env, capture_output=capture,
        text=capture, encoding="utf-8" if capture else None,
    )
    return result.stdout


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--imagem", type=Path, required=True)
    parser.add_argument("--saida", type=Path, required=True, help="pasta nova; não pode existir")
    parser.add_argument("--forma", type=Path, help="GLB existente de origem autorizada")
    parser.add_argument("--pesos-ampliacao", type=Path, help="pesos locais opcionais")
    parser.add_argument("--passos", type=positive, default=5)
    parser.add_argument("--octree", type=positive, default=256)
    parser.add_argument("--atlas", type=int, choices=[512, 1024, 2048], default=2048)
    parser.add_argument("--blender", default=os.environ.get("BLENDER", "blender"))
    args = parser.parse_args()
    try:
        blender = shutil.which(args.blender)
        if blender is None:
            raise ValueError("Executável Blender indisponível. Informe --blender.")
        for path in [args.imagem, args.forma, args.pesos_ampliacao]:
            if path is not None and not path.is_file():
                raise ValueError(f"Inspecione a entrada local: {path.name}")
        gerador = os.environ.get("GERADOR_3D")
        if args.forma is None and (not gerador or not (Path(gerador) / "Hunyuan3D-2").is_dir()):
            raise ValueError("Informe --forma ou prepare GERADOR_3D localmente.")
        args.saida.mkdir(parents=True, exist_ok=False)
        pasta = args.saida.resolve()
        src = args.imagem.resolve()
        py = sys.executable

        def script(nome, *valores, **opts):
            return run((py, SCRIPTS / nome, *valores), **opts)

        def bpy(nome, *valores):
            run((blender, "-b", "-Y", "--python-exit-code", 1, "-P", SCRIPTS / nome, "--", *valores))

        if args.pesos_ampliacao:
            ampliada = pasta / "ampliada.png"
            script("ampliar.py", src, ampliada, args.pesos_ampliacao.resolve())
            src = ampliada
        entrada = pasta / "entrada.png"
        script("preparar.py", src, entrada)
        forma = args.forma.resolve() if args.forma else pasta / "forma.glb"
        if args.forma is None:
            env = {**os.environ, "HF_HUB_OFFLINE": "1", "TRANSFORMERS_OFFLINE": "1"}
            script("gerar_forma.py", entrada, forma, args.passos, args.octree, env=env)
        relato = script("alinhar.py", forma, entrada, capture=True)
        match = re.search(r"^giro (\S+) k (\S+) a (\S+) b (\S+) iou (\S+)$", relato, re.MULTILINE)
        if not match or not all(map(math.isfinite, map(float, match.groups()))):
            raise ValueError("Alinhamento não retornou parâmetros válidos.")
        (pasta / "alinhamento.txt").write_text(match.group() + "\n", encoding="utf-8")
        cor = pasta / "cor.glb"
        candidato = pasta / "candidato.glb"
        bpy("pintar.py", forma, entrada, cor, args.atlas, *match.groups()[:4])
        bpy("rigar.py", cor, candidato)
        script("auditar_glb.py", candidato)
        print(f"Candidato local auditado: {candidato.name}")
    except subprocess.CalledProcessError as exc:
        if exc.stderr:
            print(exc.stderr.strip(), file=sys.stderr)
        parser.exit(1, f"Uma etapa falhou (código {exc.returncode}); preserve a saída para revisão.\n")
    except (OSError, ValueError) as exc:
        parser.exit(2, f"{exc}\n")


if __name__ == "__main__":
    main()
