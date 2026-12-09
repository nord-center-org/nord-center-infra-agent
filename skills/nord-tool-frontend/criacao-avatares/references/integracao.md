# Integração, exportação e ferramentas

## Formato e contratos

| Destino | Escolha |
|---|---|
| Cards, listas, notificações | Imagem 2D primeiro; dimensões reservadas; nome/função no HTML. Vídeo/sprites só se o movimento contribui. |
| App próprio com três ou quatro clipes | GLB 2.0 com glTF e extensão(s) que o app já suporta; mantenha a fonte editável .blend e faça export em uma cena/coleção dedicada. |
| Intercâmbio de humanoide entre clientes | VRM 1.0 se a matriz de clientes exigir semântica de humanoide, expressão ou permissões. Confirme compatibilidade com a versão VRM e extensões, incluindo MToon ou spring bones; não rebatize extensão GLB para VRM. |
| Animação em outro app | Escolha formato pelo importador real; reimporte e confira hierarquia, pose inicial, escala, weights, clipes e extremos. Entregar só a captura não atende um pedido de fonte editável. |

No manifesto, liste arquivo, versão/hash, dimensões/unidades, orientação, pose-base, mapas de clipes e expressões, duração e política de loop, dependências de extensão/decoders, fallback e origem/licença. No pacote público não inclua referências internas, LUTs/fontes sem direito de redistribuição, dados de navegador ou arquivos temporários. Configure export somente dos objetos necessários; verifique se a câmera, luz de produção, clipes protótipos ou texturas descartadas entraram no pacote.

Para humanoides preparados para a Central da Equipe, confira o [contrato de ossos, integração e bancada](pipeline-local-e-central.md).

## Fidelidade e erro isolável

1. Abra a mesma revisão na cena de origem, reimporte o arquivo em cena limpa e veja no runtime. Use câmera/fundo neutros equivalentes; se diferença de color management for intencional, anote. Compare 3 ângulos, 3 tempos de cada clipe crítico e pelo menos 2 expressões combinadas.
2. Faça validação estrutural com o [validador Khronos](https://github.com/KhronosGroup/glTF-Validator) local quando o asset for privado; não envie a um site sem autorização. Categorize avisos; regra de extensão VRM pode depender da ferramenta. Zero erros de estrutura não garante anatomia, performance ou mapeamento VRM; teste cliente VRM e app.
3. Confirme textura e cor, ordem de render de transparência, sombra, orientação, clipe ativo, morphs e deformação em viewport real. Uma textura ausente costuma ter pista no carregamento/rede; um personagem girado já no reimport aponta para export/transforms; se apenas no app, compare câmera, container, luz e ajustes do controlador. Desligue um sistema de cada vez.
4. Versione o original e a variante leve. Otimize após medir: reduza tamanho de textura, reúna materiais se diminuir custo sem perder expressão, retire geometrias invisíveis, teste compactação e, só se necessário, variantes/LOD. Uma compactação só vale se o loader resolve dependências e não piora o tempo até primeiro quadro ou altera os morphs. Nunca apague clipes/metadados prometidos ao app na limpeza.

## Runtime web e acessibilidade

- Carregue sob demanda ou perto da viewport. Mostre fallback estático enquanto carrega; trate timeout, 404, ausência de WebGL, falha de decoder e perda de contexto. A UI continua sendo acionável por toque e teclado. Se o 3D é decorativo, evite anunciar duplicado; se representa ação, disponibilize controle e descrição equivalentes.
- Prefira imagem estática ou pose parada com movimento reduzido. Não ligue loops de áudio, giro ou câmera por padrão. Pause render/animação fora da viewport e quando a aba não está visível; após desmontar, remova listeners e só descarte geometria, materiais ou textures quando não estiverem compartilhados com outra tela.
- Meça bytes transferidos com cache frio, tempo do carregamento até o primeiro quadro realmente visível, frame time p95 durante a ação e número de draws/triângulos/texturas quando o renderizador expõe. Anote aparelho, viewport, perfil de rede e se o build é produção. Meça em navegação/uma tela só e repita com vários avatares se esse for o uso; evite deduzir experiência de smartphone com desktop potente.
- Não contradiga o orçamento do produto. Números de um piloto são alvos negociados, não garantias universais. Se só há emulação ou nenhum dispositivo disponível, marque não medido.

## Ferramentas opcionais, por relevância e adoção

Snapshot GitHub API em 08/12/2026; estrelas aproximadas do repositório, não voto de qualidade. Use o que já existe no projeto.

| Repositório | Estrelas | Licença | Quando usar |
|---|---:|---|---|
| [three.js](https://github.com/mrdoob/three.js) | 120,7 mil | MIT | Render web quando a stack já usa ou quando há requisito de interação. GLTFLoader importa; AnimationMixer toca clipes. |
| [three-vrm](https://github.com/pixiv/three-vrm) | 2,3 mil | MIT | Semântica VRM no cliente three.js. Confirme versões do loader e do runtime. |
| [glTF Transform](https://github.com/donmccurdy/glTF-Transform) | 2,1 mil | MIT | Inspeção e otimização glTF; compare variantes antes/depois no app. |
| [VRM Add-on for Blender](https://github.com/saturday06/VRM-Addon-for-Blender) | 1,8 mil | MIT | Exportação VRM se essa entrega for necessária. Confira compatibilidade e siga a instalação do mantenedor. |
| [glTF-Validator](https://github.com/KhronosGroup/glTF-Validator) | 0,5 mil | Apache-2.0 | Validador de referência do grupo do formato, escolhido por autoridade, não por estrelas. |

Não clone/instale extensões por reflexo: Blender nativo + GLB e um visualizador bastam para boa parte dos fluxos. Quando precisar, baixe versão oficial compatível e fixada, revise licença e mudanças, use ambiente de trabalho separado e não execute scripts embutidos no asset. Licença acima é da ferramenta; modelos e animações de exemplo podem ter outras licenças.

Fontes: [VRM 1.0](https://vrm.dev/en/vrm1/), [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html), [AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html), [documentação do glTF Transform](https://gltf-transform.dev/), [instalação oficial do add-on](https://vrm-addon-for-blender.info/en-us/installation/), [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
