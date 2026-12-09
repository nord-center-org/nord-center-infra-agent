# Entrega por destino, QA e automação

## Matriz de exportação e aceite

| Destino | Entregue | Verifique com |
|---|---|---|
| Visualização web / jogo com pipeline glTF | GLB normalmente para pacote único; .gltf + recursos só quando necessidade de edição/inspeção for maior; .blend incluído como fonte se autorizado. FBX/compatível se o motor contratado o exigir. | Validador Khronos + importação no visualizador do produto; unidade/pivô, câmera, luz, texturas, transparência, hierarquia, colisão/LOD conforme motor, dispositivo real. |
| Render estático / animação | .blend com dependências portáteis, imagens ou sequência de frames, preset e câmera. PNG/TIFF/EXR conforme transparência e composição. | Render de baixo custo no enquadramento final; teste de fundo/alpha e frame difícil; a aparência pode mudar se o destino aplicar outra transformação de cor. |
| Impressão | Preferir 3MF quando suportado e apropriado; STL como alternativa com unidade numérica explicitada (o formato STL não declara unidade). Preserve fonte. | Fatiador e vista de camadas: escala, parede mínima, auto-interseção, casca fechada/manifold quando for sólido, orientação, suportes e folgas conforme processo/material. |
| Entrega técnica | Usar o formato exigido em contrato; uma malha visual GLB/STL não é modelo BIM, desenho cotado ou especificação de obra. | Revisão por profissional responsável e ferramentas da disciplina, sem inferir validade a partir de render. |

glTF usa metros e +Y para cima; o Blender usa +Z para cima no espaço de edição. Deixe o exportador fazer a conversão e confirme pivô/extensão no consumidor; não gire outra vez “para garantir”. Observe que quinas, normais e costuras UV podem duplicar vértices no produto final. Em material, confira inversão de normal, lado único/duplo, transparência MASK versus BLEND, comportamento da emissão e brilho sob ambiente equivalente. Não confunda imagem parecida em um render com equivalência no app.

## Orçamento e regressão

Combine metas mensuráveis por asset e pela cena: tamanho GLB, texturas/resolução total, primitivas e triângulos, tempo até visível e quadros no dispositivo alvo. Conte primitives/materiais exportados, mas não os chame de draw calls reais; verifique o profiler do consumidor. O helper local conta triângulos declarados por malha sem multiplicar instâncias, observa extensões e observa recursos com URI sem abri-los; ele não substitui o validador Khronos nem verifica aparência, colisão, desempenho ou a segurança integral do arquivo.

**Aceite P0:** não abre, geometria materialmente incorreta, origem/unidade errada, dados/ativos não autorizados, ou alvo incompatível. **P1:** material, sombra, desempenho, legibilidade ou interação falham no uso. **P2:** polimento sem prejuízo de tarefa. Anote ambiente, navegador/motor, revisão do .blend, preset, captura e o que não foi medido. Use o equipamento de destino para o aceite final de impressão/tempo real.

## Automação local

- Fixe versão do Blender e preset, use diretórios separados para fonte e saída, mantenha log por asset. Abra somente uma entrada por subprocesso para associar saídas e resolver timeout. Não sobrescreva a fonte.
- Modelo de comando (script local próprio ou inspecionado; não faz parte da skill):
  ~~~sh
  blender --background --factory-startup --disable-autoexec modelo.blend --python-exit-code 1 --python exportar_local.py -- destino.glb
  ~~~
  A ordem das opções importa. Use o executável instalado/portátil do projeto e valide pela documentação da versão. Configure retorno não-zero, confira existência, bytes e data da saída e faça validação local antes de trocar o asset publicado.
- Inspecione o orçamento geométrico básico e o cabeçalho da saída gerada:
  ~~~sh
  python scripts/inspecionar_glb.py destino.glb --max-bytes 2000000 --max-triangulos 15000 --sem-uris-externas
  python -m unittest discover -s scripts -p "test_*.py"
  ~~~
  Limites são exemplos, não padrão universal. Resolução usuária após carregar, uso de memória, render e configuração do loader exigem ferramentas adicionais.
- Se usar Meshopt/Draco/KTX2, registre as extensões e versões, adicione o decoder apenas onde suportado e tenha fallback ou compatibilidade documentada. Otimize uma variável por vez e compare antes/depois; desative a alteração que otimiza bytes mas piora o carregamento/render real.

Fontes: [Blender CLI](https://docs.blender.org/manual/en/5.1/advanced/command_line/arguments.html), [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html), [glTF Validator](https://github.com/KhronosGroup/glTF-Validator), [Blender 3D Print Toolbox](https://extensions.blender.org/add-ons/print3d-toolbox/).
