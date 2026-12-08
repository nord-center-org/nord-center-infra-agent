---
name: personagens-3d
description: >-
  Cria e corrige os personagens 3D da Central da Equipe a partir das ilustrações (public/assets/team/apresentacao-SLUG.webp): gera a malha, pinta, monta o esqueleto no Blender e liga ao escritório 3D. Use ao recriar um personagem, corrigir deformação/juntas/andar de um GLB, ou adicionar um novo integrante ao escritório.
---

# Personagens 3D da Central da Equipe

Objetivo: o personagem no escritório tem que parecer o desenho (ilustração Pixar-like da equipe) e andar/sentar sem deformar.
Resultado final: `public/assets/team/3d/<slug>.glb` com esqueleto, e o slug em `MODELOS_GLB` (`src/react-app/components/centralEquipe/personagemGlb3d.ts`).

## Como rodar a partir deste repositório

Tudo roda localmente, sem serviços de terceiros. Os scripts estão em `scripts/`. Exemplo:
`GERADOR_3D=<pasta do gerador> bash skills/nord-tool-frontend/personagens-3d/scripts/processar.sh <slug> <pasta do nord-tool-frontend>`

## Ferramentas (fora do OneDrive, não versionar binários)

Pasta de trabalho: a pasta de `GERADOR_3D` (fora do OneDrive)

- `Hunyuan3D-2/` — clone de https://github.com/Tencent/Hunyuan3D-2 (licença Tencent Hunyuan Community: não vale na UE, Reino Unido e Coreia do Sul; Brasil ok).
- `venv/` — Python com torch cu124, `transformers==4.46.3` (versões novas renomeiam as camadas e o modelo não carrega), diffusers, trimesh, pymeshlab, scikit-image.
- `blender/` — Blender 5.x portátil, sem interface: `blender\blender.exe -b -P script.py -- args`.
- Modelo: `tencent/Hunyuan3D-2mini`, subpasta `hunyuan3d-dit-v2-mini-turbo` (0,6 B, cabe nos 4 GB da GTX 1650). Baixa sozinho no cache do Hugging Face na primeira execução.
- `modelos/RealESRGAN_x4plus.pth` — pesos do Real-ESRGAN (github.com/xinntao/Real-ESRGAN, BSD-3, releases oficiais). A rede está escrita em `scripts/ampliar.py` (sem basicsr).

Tudo roda local, sem serviços de terceiros: não enviar as ilustrações para Spaces/APIs.

## Pipeline

Rode a partir de a pasta de `GERADOR_3D` (fora do OneDrive) (copie os scripts desta skill para lá ou passe o caminho completo).

Atalho: `bash scripts/processar.sh <slug>` faz os passos 1 a 6 (a forma é reaproveitada se já existir).

1. **Ampliar**: `venv\Scripts\python scripts/ampliar.py public/assets/team/apresentacao-<slug>.webp saida/<slug>-x4.png`. As ilustrações têm ~220×256 px; esticadas com LANCZOS ficam borradas. O Real-ESRGAN 4x refaz as bordas (fp32: em fp16 a rede dá NaN).
2. **Entrada**: `python scripts/preparar.py <public/assets/team> saida <slug> saida/<slug>-x4.png` → `<slug>-entrada.png` 1024×1024, figura com 900 px de altura, fundo transparente.
3. **Forma**: `venv\Scripts\python scripts/gerar_forma.py <entrada.png> saida/<slug>-forma.glb [passos=5] [octree=256]` (~5 min na GTX 1650).
4. **Alinhar a vista**: `python scripts/alinhar.py <forma.glb> <entrada.png>` → `giro k a b`. O giro é o ângulo da ilustração sobre a malha (Hunyuan ≈ 34° nas ilustrações de 3/4); `k a b` é a escala e o deslocamento exatos na imagem, pela silhueta.
5. **Cor**
   - `blender -b -P scripts/pintar.py -- <malha.glb> <entrada.png> <out.glb> 2048 <giro> <k> <a> <b>`: assa a ilustração em resolução cheia numa textura 2048 (nítido onde o desenho mostra). Onde não mostra, usa o espelho do lado visível (cabeça ao peito) e, por baixo, a textura que a malha já tinha (TRELLIS) ou cores por vértice. Fecha furos pequenos depois de assar.
   - `blender -b -P scripts/previa.py -- <glb> <C:/caminho/absoluto.png>`: renderiza frente, vista do desenho, 3/4 e lado para conferir sem abrir o app.
   - Cada região só aceita a cor que pode ter: calça/cintura sem pele (a mão do desenho cobre o quadril e a malha não encaixa perfeito), antebraço só pele, braço sem colete. A divisa braço x tronco é o vão medido entre a mão e o quadril, fatia a fatia.
5b. (antigo) Malhas que já vêm com textura: `scripts/cores.py` e `scripts/regioes.py`.
6. **Esqueleto**: `blender -b -P scripts/rigar.py -- <in.glb> <saida.glb>`.
   - Normaliza para 1,85 m, pés em 0, centro entre as pernas.
   - Ossos: `tronco, cabeca, ombroE/D, antebracoE/D, coxaE/D, canelaE/D, peE/D`. Os nomes são o contrato com `personagemGlb3d.ts`.
   - Pesos por região + suavização. A bota inteira fica no osso do pé.
   - O braço desce abaixo da ponta dos dedos (~.28 da altura) e as arestas que ligam mão e quadril são cortadas.
7. **Publicar**: copie para `public/assets/team/3d/<slug>.glb` (alvo ≤ 3 MB) e adicione o slug a `MODELOS_GLB`.

## Ferramentas avaliadas (dez/2026)

- **Pixal3D** (TencentARC, MIT): malha alinhada ao pixel, o que resolveria o 3/4 sozinho. Mas é construído sobre o TRELLIS.2 e não cabe nos 4 GB da GTX 1650.
- **Hunyuan3D-2 WinPortable** (YanWenKun): o Hunyuan3D-2 com as extensões de CUDA já compiladas para Windows (o pintor de textura precisa delas, e aqui não há nvcc nem MSVC).
- **Hunyuan3D-2GP** (deepbeepmeep): perfis de memória para placas pequenas.
- **Make-It-Animatable** e **SkinTokens/UniRig**: rig automático por IA. O SkinTokens pede 14 GB; o rig por regiões do `rigar.py` já atende humanoides.
- **L3DGen / AssetFurnace**: pipelines completos via ComfyUI, testados em 10 GB ou mais.
- **blender-mcp** e pacotes de skills de Blender: úteis para modelagem interativa. Este pipeline roda o Blender sem interface e não precisa deles.

## Animação (personagemGlb3d.ts)

- O boneco procedural (`personagemEscritorio3d.ts`) continua calculando a pose e expõe `juntas` (quadril/joelho/tornozelo, ombro/cotovelo/mão).
- `usarEsqueletoPronto` copia a pose para os ossos:
  - **Tronco e cabeça**: copia a rotação.
  - **Braços**: aponta cada osso para a junta.
  - **Pernas**: IK de dois ossos com os comprimentos reais do GLB, joelho para a frente, pé nivelado com o chão.

## Armadilhas já vistas

- **Juntas medidas pela bota** → quadril fora da coxa, a coxa cisalha ao andar. Meça quadril, joelho e tornozelo no centro de cada perna, pelo vão entre as pernas (`perna_em` no `rigar.py`).
- **Sem osso do pé** → a bota gira com a canela e "chuta". A bota inteira é rígida no `pe`.
- **Heat map automático do Blender** mistura mão com quadril quando encostam. Use pesos por região.
- **Vértices duplicados** do TRELLIS deixam o arquivo com 10 MB: `remove_doubles` + `shade_smooth` antes de exportar.
- **Material**:
  - Metalness 1 deixa o modelo escuro: use metalness 0 e roughness .75.
  - Furos na malha aparecem como riscos brancos: use `DoubleSide`.
- **Cor**: o histograma por canal lava as cores. Iguale só a luminância.
- **Textura borrada**: a ilustração original tem ~220 px. Amplie com `ampliar.py` antes de preparar.
- **"Asas" saindo das mãos ao sentar**: dedos abaixo do início do peso do braço ficam presos na perna, e a malha gruda mão e quadril. Corrigido no `rigar.py` (braço até .25 da altura, divisa medida, arestas cortadas).
- **Mancha de pele na coxa ao andar**: a pele da mão do desenho projetada na calça. O `pintar.py` rejeita pele na calça/cintura.

## Revisão de qualidade (nitidez e animação)

Ao aprimorar um avatar existente, leia [referências de nitidez e movimento](references/qualidade-visual-e-movimento.md). Compare com o GLB atual; não regenere um rig que já funciona só para melhorar textura. Prepare o candidato em `saida/`, sem sobrescrever o modelo aprovado durante a revisão.

Antes de integrar, rode o auditor (usa Pillow no Python do gerador):

```powershell
python .claude/skills/personagens-3d/scripts/auditar_glb.py caminho/do/candidato.glb
```

Ele confere nomes dos ossos, vínculo da malha ao esqueleto e textura embutida; informa dimensões, clipes e peso. Essa checagem estrutural não substitui a comparação visual parada e em movimento.

## Verificação

- Bancada temporária: `bancada-personagens.html?glb=<slug>&giro=1.45&cz=3.2&cx=<x do ator>&cy=.6&ly=.5&andar=1` (de lado), `giro=.5` (frente), `&sentado=1`.
  - `cx` do ator na bancada: `(i - 2.5) * .75`, na ordem de `NOMES_NPC`.
  - A bancada é temporária: apague antes do PR.
- Confira em vários quadros:
  - o pé fica plano no chão;
  - o joelho dobra para a frente;
  - nada rasga na barra da calça;
  - de frente, as pernas não se cruzam.
- Depois confira no escritório (`/central-equipe`). O login é do Nicolas: peça para ele entrar se a sessão expirar.
