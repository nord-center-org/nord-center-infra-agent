# Pesquisa e ferramentas para jogos

Estrelas consultadas na API pública do GitHub em **08/12/2026**; valores arredondados, ordenados por categoria. Estrelas contam adoção/interesse, não adequação nem qualidade. As licenças listadas são metadados da raiz na data da consulta; leia os arquivos aplicáveis e verifique dependências e ativos separadamente.

| Categoria | Repositório | Estrelas | Licença | Aplicação |
|---|---|---:|---|---|
| Engine/framework | [godotengine/godot](https://github.com/godotengine/godot) | 121,8 mil | MIT | Escolha inicial para jogo autônomo com editor e múltiplos alvos. |
| Engine/framework | [bevyengine/bevy](https://github.com/bevyengine/bevy) | 50,3 mil | Apache-2.0/MIT | Avalie em projeto que já queira Rust/ECS e aceite editor/pipeline próprios. A API reportava Apache-2.0; confira também a licença MIT no arquivo de raiz. |
| Engine/framework | [phaserjs/phaser](https://github.com/phaserjs/phaser) | 41,0 mil | MIT | Primeira opção a comparar para 2D web com cenas e input integrados. |
| Render e 3D web | [mrdoob/three.js](https://github.com/mrdoob/three.js) | 120,7 mil | MIT | Visualização ou jogo 3D web com domínio/simulação a cargo do projeto. |
| Render e 3D web | [pixijs/pixijs](https://github.com/pixijs/pixijs) | 49,1 mil | MIT | Render e UI 2D com sistema próprio preexistente; não substitui lógica. |
| Render e 3D web | [BabylonJS/Babylon.js](https://github.com/BabylonJS/Babylon.js) | 26,6 mil | Apache-2.0 | Mais infraestrutura 3D web; meça custo e compare com o runtime existente. |
| QA/infra | [microsoft/playwright](https://github.com/microsoft/playwright) | 102,1 mil | Apache-2.0 | Smoke web, teclas, tamanhos e erros de carregamento. Não substitui teste físico. |
| QA/infra | [Colyseus/colyseus](https://github.com/Colyseus/colyseus) | 7,6 mil | MIT | Backend de salas e sincronização para online quando realmente requerido. Não adiciona design, política de reconexão ou operação por si só. |
| Ativos 3D | [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | 2,1 mil | MIT | Inspecionar e transformar glTF/GLB; comparar resultado e compatibilidade no motor. |
| Ativos 3D | [KhronosGroup/glTF-Validator](https://github.com/KhronosGroup/glTF-Validator) | 0,5 mil | Apache-2.0 | Validação de formato, independente da lib mais popular. Sem erros não prova qualidade ou performance. |

### Bibliotecas e ferramentas especializadas

Pedidas pelo Nick em 24/12/2026. Endereços conferidos nas páginas públicas do GitHub nessa data (existem, sem redirecionamento, nenhum arquivado); estrelas e licença como aparecem na página. Servem para estudar ou resolver uma lacuna medida, não entram no projeto por padrão; quando o jogo aciona uma área de [Ferramentas obrigatórias](ferramentas-obrigatorias.md), vale aquela tabela.

| Categoria | Repositório | Estrelas | Licença | Aplicação |
|---|---|---:|---|---|
| Física | [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) | 13,5 mil | MIT | Física de corpos rígidos e colisões em C++, multinúcleo. No Godot 4.4 ou mais novo, o Jolt já vem embutido como opção de física 3D: use essa opção antes de integrar a biblioteca. |
| Terreno | [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) | 5,5 mil | MIT | Terreno editável e de alto desempenho para Godot 4. |
| Terreno | [Auburn/FastNoiseLite](https://github.com/Auburn/FastNoiseLite) | 3,7 mil | MIT | Ruído para terreno e mapas procedurais, com versões em várias linguagens (inclusive JavaScript). |
| Voxel | [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) | 4,5 mil | MIT | Mundos voxel destrutíveis no Godot; confira na documentação dele a forma de instalar (módulo compilado com o motor ou extensão) que serve à versão do Godot do projeto. |
| Navegação | [recastnavigation/recastnavigation](https://github.com/recastnavigation/recastnavigation) | 8,9 mil | Zlib | Navmesh e pathfinding (Recast e Detour); o Godot já usa uma versão internamente, confira antes de integrar outra. |
| Efeitos | [effekseer/Effekseer](https://github.com/effekseer/Effekseer) | 2,8 mil | MIT | Editor e runtime de efeitos de partículas (combate, magias). |
| Texturas e materiais | [RodZill4/material-maker](https://github.com/RodZill4/material-maker) | 6,7 mil | MIT | Ferramenta de texturas procedurais e pintura de modelos, feita em Godot; gera texturas para usar no jogo. |
| Animação | [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | 3,5 mil | MIT | Animação esquelética em C++ para motor próprio; no Godot, prefira o sistema de animação do motor. |
| Ativos 3D | [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | 9,6 mil | MIT | Reduz e otimiza malhas para renderizar mais rápido; o glTF-Transform já usa por baixo para web. |
| Estudo de engine | [TheCherno/Hazel](https://github.com/TheCherno/Hazel) | 13,2 mil | Apache-2.0 | Engine didática em C++ para aprender arquitetura de motor; não é base para jogo em produção. |

## Integração opcional, não automática

Vale para o que **não** está em [Ferramentas obrigatórias](ferramentas-obrigatorias.md). As ferramentas daquela tabela não são opcionais: quando o jogo aciona a área, elas são usadas.

1. Abra a documentação da **versão já instalada** e teste a lacuna do projeto sem novo pacote. Se precisar, baixe uma versão oficial fixada em sandbox, registre SHA/versão/licença, inspecione scripts de instalação e valide em uma cena fora da aplicação.
2. Para explorar Godot, use [editor e templates oficiais](https://godotengine.org/download/); não compile o motor do GitHub se o export oficial atende. Para Phaser/Three, reaproveite o gerenciador e lockfile do projeto. Para glTF, rode validador local em cópia autorizada do arquivo; não faça upload de ativos privados por conveniência.
3. Só incorpore após provar benefício e checar custo de distribuição, transitive dependencies, suporte a alvos e manutenção. Não copie exemplos inteiros, arte ou mídia sem confirmar licença e atribuições. Sem rede ou opção adicional, mantenha roteiros de teste manuais e instrumentos do motor/navegador.

## Fontes e o que testam

- [Godot: web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) e [física](https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html): escolhem export adequado, separam tick da apresentação.
- [Phaser: input](https://docs.phaser.io/phaser/concepts/input), [Khronos glTF](https://www.khronos.org/gltf/) e [MDN Gamepad](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API): embasam abstração de entrada e teste de troca de dispositivo/asset.
- [XAG](https://learn.microsoft.com/gaming/accessibility/guidelines) e [Playwright: emulação](https://playwright.dev/docs/emulation): critérios para opções acessíveis e limites de teste que só imita o aparelho.
- [itch.io](https://itch.io/docs/creators/html5) e [CrazyGames](https://docs.crazygames.com/requirements/technical/): o build que roda local não necessariamente atende a uma incorporação ou publicação.
