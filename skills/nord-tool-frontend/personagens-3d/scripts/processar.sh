#!/usr/bin/env bash
# Pipeline local completo de um personagem, sem serviços de terceiros:
# ampliar (Real-ESRGAN) -> preparar -> forma (Hunyuan3D-2mini) -> alinhar -> pintar (ilustração) -> esqueleto (Blender).
# Uso: processar.sh <slug> <pasta do repositório nord-tool-frontend> [passos] [octree]
# Requer GERADOR_3D apontando para a pasta de trabalho (venv, blender/, Hunyuan3D-2/, modelos/).
set -euo pipefail
slug=$1; repo=${2:?informe a pasta do nord-tool-frontend}; passos=${3:-5}; octree=${4:-256}
G=${GERADOR_3D:?defina GERADOR_3D com a pasta de trabalho do gerador}
S=$(cd "$(dirname "$0")" && pwd)
cd "$G"; mkdir -p saida
O="$G/saida"  # caminhos absolutos: o Blender não resolve caminhos relativos à pasta atual
py=venv/Scripts/python
echo "[$slug] ampliar"
$py "$S/ampliar.py" "$repo/public/assets/team/apresentacao-$slug.webp" "saida/$slug-x4.png"
$py "$S/preparar.py" "$repo/public/assets/team" saida "$slug" "saida/$slug-x4.png"
entrada="saida/$slug-entrada.png"
echo "[$slug] forma"
[ -f "saida/$slug-forma.glb" ] || $py "$S/gerar_forma.py" "$entrada" "saida/$slug-forma.glb" "$passos" "$octree"
echo "[$slug] alinhar"
read -r _ giro _ k _ a _ b _ iou < <($py "$S/alinhar.py" "saida/$slug-forma.glb" "$entrada" | tail -1)
echo "  giro $giro k $k a $a b $b iou $iou"
echo "[$slug] pintura"
blender/blender.exe -b -P "$S/pintar.py" -- "$O/$slug-forma.glb" "$G/$entrada" "$O/$slug-cor.glb" 2048 "$giro" "$k" "$a" "$b" | grep -E "divisa|outra|visiveis|costas|salvo|rror"
echo "[$slug] esqueleto"
blender/blender.exe -b -P "$S/rigar.py" -- "$O/$slug-cor.glb" "$O/$slug-rig.glb" | grep -E "faces|arestas|divisa|salvo|rror"
echo "[$slug] pronto: saida/$slug-rig.glb"
