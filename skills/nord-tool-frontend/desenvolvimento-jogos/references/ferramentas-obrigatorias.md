# Ferramentas obrigatórias de jogos

Decisão do Nicolas (24/12/2026): os jogos do NordTool são feitos **com estas ferramentas**. Quando o jogo tem a necessidade descrita na coluna "Obrigatória quando", a ferramenta da linha é usada; não se escreve uma versão caseira de física, navegação, ruído, otimização de malha, animação esquelética, efeitos, materiais ou terreno.

## Onde ficam

- Prepare a máquina com [`scripts/preparar-ferramentas-jogos.ps1`](../scripts/preparar-ferramentas-jogos.ps1). Ele clona cada repositório no commit fixado em [`ferramentas-jogos.lock.json`](../scripts/ferramentas-jogos.lock.json) e confere as ferramentas de build.
- A pasta padrão é `D:\GameDev` (ou a variável `NORD_GAMEDEV`). Nunca dentro do OneDrive nem dentro de um repositório do NordTool.
- Os repositórios são fonte, documentação e exemplos de consulta. Eles **não** são copiados para dentro do `nord-tool-frontend`: o que entra no app vem pelo `package.json`/lockfile, numa versão fixada, ou como código próprio gerado a partir da ferramenta.

## Tabela

| Área | Repositório | Licença | Obrigatória quando | Como usar no jogo web do NordTool | Como usar em jogo nativo/Godot |
|---|---|---|---|---|---|
| Física 3D | [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) | MIT | Corpos rígidos, colisão contínua, personagem com física, veículo, ragdoll, empurrão físico. | Pelo build WebAssembly oficial do mesmo autor ([JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js)), fixado no lockfile. Passo fixo da simulação; o render só interpola. | Biblioteca C++ direta (CMake), ou a física Jolt já embutida no Godot 4.8. |
| Navegação e IA de caminho | [recastnavigation/recastnavigation](https://github.com/recastnavigation/recastnavigation) | zlib | Inimigos, bots ou NPCs que andam num espaço contínuo/3D, com desvio de obstáculos ou multidão. | Navmesh e Detour/Crowd via build WebAssembly do Recast ([recast-navigation-js](https://github.com/isaac-mason/recast-navigation-js)), fixado no lockfile. Jogos de grade pura (Tetris, Bomberman, Dominó) continuam com a regra de grade. | Recast/Detour em C++; no Godot, o NavigationServer (baseado no Recast). |
| Ruído procedural | [Auburn/FastNoiseLite](https://github.com/Auburn/FastNoiseLite) | MIT | Terreno, biomas, cavernas, nuvens, distribuição de itens, variação de textura gerada por código. | Porta oficial em JavaScript (`FastNoiseLite/JavaScript`), com seed salva junto da partida. Atende a RN-01 (tudo gerado por código). | Porta C/C++/GLSL/HLSL do mesmo repositório; no Godot, `FastNoiseLite` nativo. |
| Otimização de malha | [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | MIT | Todo GLB entregue e toda malha grande gerada por código (cenário, terreno, multidão). | `gltfpack`/simplificação e LOD antes de entregar o GLB; no app, `MeshoptDecoder` (EXT_meshopt_compression) e o simplificador JS (`meshoptimizer/js`). Medir antes e depois. | Biblioteca C++ no pipeline de import. |
| Animação esquelética | [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | MIT | Jogo nativo (C++) com personagem animado: blend, camadas, IK, compressão. | No web, o runtime continua o `AnimationMixer` do Three.js; o ozz é a referência obrigatória para desenho de blend tree, camadas e IK (`samples/`). | Runtime e ferramentas offline (`gltf2ozz`) obrigatórios. |
| Efeitos visuais (VFX) | [effekseer/Effekseer](https://github.com/effekseer/Effekseer) | MIT | Explosões, magias, impacto, rastro, partículas. | Efeito criado no editor Effekseer e tocado pelo runtime WebGL oficial ([EffekseerForWebGL](https://github.com/effekseer/EffekseerForWebGL)), fixado no lockfile. Para cumprir a RN-01 do Games, o efeito usa só formas, faixas e cores ou textura gerada por código, sem arquivo de imagem. | Runtime C++ (DX12/Vulkan/OpenGL) ou plugin oficial do motor. |
| Materiais procedurais | [RodZill4/material-maker](https://github.com/RodZill4/material-maker) | MIT | Material de superfície (pedra, metal, madeira, tecido, terreno). | Exportar o material como **shader** (GLSL) e convertê-lo em `ShaderMaterial` do Three.js; não exportar PNG para os jogos do portal (RN-01). | Exportar o material para o Godot (shader ou texturas) no próprio projeto do jogo. |
| Terreno no Godot | [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) | MIT | Jogo Godot com terreno aberto (heightmap esculpível, LOD, vegetação). | Não se aplica ao web do portal; para terreno web use FastNoiseLite + meshoptimizer. | Addon fixado do release, no Godot 4.8. |
| Voxel / terreno destrutível | [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) | MIT | Jogo Godot com mundo de blocos, cavar/construir, terreno destrutível ou infinito. | Não se aplica ao web do portal. | Editor Godot com o módulo do release (`godot.windows.editor.x86_64.exe`) ou o GDExtension. |
| Arquitetura de motor C++ | [TheCherno/Hazel](https://github.com/TheCherno/Hazel) | Apache-2.0 | Criar motor ou runtime nativo próprio em C++. | Não se aplica. | Referência obrigatória de estrutura: camadas (`Layer`/`LayerStack`), eventos, abstração de render, ECS com EnTT e serialização de cena. Não copie o motor inteiro; mantenha o aviso de licença Apache no código derivado. |

## Regras

1. **Antes do código**, liste no `vN.md` da feature quais linhas da tabela o jogo aciona e como cada uma entra (pacote fixado, porta JS, shader exportado ou referência). Uma linha acionada e não usada é bloqueio de entrega, salvo exceção registrada abaixo.
2. **Exceção só com decisão do Nicolas**, registrada no `vN.md` com o motivo (por exemplo: o build WebAssembly não roda no aparelho-alvo, o peso inicial passou do orçamento). Desempenho ou prazo não viram exceção sem a medida no build distribuível.
3. **Versão fixada.** O que entra no `nord-tool-frontend` vai pelo `package.json` e pelo lockfile, com versão exata; nada de CDN nem cópia solta de `dist/`. Atualize o `ferramentas-jogos.lock.json` quando mudar o commit de referência.
4. **RN-01 continua valendo** para os jogos do portal: sem arquivo de imagem ou de som. Por isso o Material Maker entra como shader e o Effekseer sem textura em arquivo.
5. **Licenças.** Mantenha os avisos de licença (MIT, zlib e Apache-2.0) do que for incorporado. Exemplos, modelos, texturas e efeitos de demonstração dos repositórios não entram nos jogos.
6. **Prova.** Para cada ferramenta acionada, registre no `vN.md` a medida antes e depois (frame time, peso do bundle, triângulos, tempo de carga) no aparelho mais fraco do alvo.
