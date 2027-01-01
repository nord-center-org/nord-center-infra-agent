# E138 — Pixel Shot: luz e clima adaptativos

Reserva #640 integrada 1e5b5d815445bd9404386b3a268eb173a3bf802a; E137 oficialmente concluída.
Candidato frontend f1ed7798464eb015600c0cd2a28ca906c484a760, base 2d554003ba3a53e548d28f955e553d856a95a91f, árvore 4a6b7da01dbeead61b4cce01504ca9ac2cb7da4c, três arquivos (84+/18-). Alterações E137 preservadas, base corresponde aos blobs integrados e diferencia-se do pin devido à E137; nenhuma alteração na lista de testes, outros jogos, saves ou regras. Sem mídia distribuída ou dependências novas.
- Três climas por mapa: templo em crepúsculo quente, fábrica em turno noturno, gelo com horizonte frio. Céu procedural original FastNoiseLite 256×128 com emenda contínua, luz ambiente/principal/recorte, neblina, sombras estáticas reaproveitando instâncias de mapa; clarão local derivado do coice existente. Não muda estado, hitboxes, munição, geometria ou câmera. NordRender + ControleQualidade + pós adaptativo, sombra máx 1024, pixel cap 1,13M; baixa sem sombra/pós, alta com pós leve. Fallback E137 e perda/restauração preservados.
- 13/13 focais, suíte final rebaseada 1909/1909 UTC, TSC -b e lint verdes. Três pares de mapas × dois perfis de tela (6 pares) no mesmo seed 1945, 8 vagas, 240 ticks ativos, estados iniciais e finais idênticos antes/depois, 2 perdas/restaurações sem alteração, zero pageerror, teardown. Baixa/alta explícitos: 319352/718542 pixels em paisagem, estado igual.
- [Templo](provas-e138-luz/templo-comparacao.jpg), [Fábrica](provas-e138-luz/fabrica-comparacao.jpg), [Gelo](provas-e138-luz/gelo-comparacao.jpg): montagens lado a lado (coluna esquerda E137, direita E138; desktop em cima, mobile embaixo). Hash das capturas originais e perfis abaixo. Geometria ainda simples, materiais e modelos E139 (não declarar arte final).
- Aceite parcial: FPS nos três aparelhos físicos continua pendente; SwiftShader/Chromium não prova desempenho físico. Sem distribuição de assets. Rollback: revert isolado do frontend, sem tocar nos dados.

```text
templo-mobile-antes.png 44189 c4a576c4df5d364728b6b2097e3d70a20ce1aea5022a6b867989164f31deb74a
templo mobile {'clima': 'Crepúsculo do templo', 'qualidade': 'media', 'pixels': 498465}
templo-mobile-depois.png 190031 26cb968a569ac539f09416fe7f60e4f02fe09a4cf34d870db83061d3a284d026
templo mobile 240 ticks estado igual, imagens distintas, teardown
templo-desktop-antes.png 29106 1d970429d62f15e6df2d49309decf202f1efb58f64a90da82231d15016fe119c
templo desktop {'clima': 'Crepúsculo do templo', 'qualidade': 'media', 'pixels': 849136}
templo-desktop-depois.png 237988 12a9885baf6552588f1123f52d92348d1f1b52d958a6b974672729ca764f3cad
templo desktop 240 ticks estado igual, imagens distintas, teardown
fabrica-mobile-antes.png 43266 82a66df80466f496b7ea3b30005564b9cfbc8b496482c9024a19b59ad0dd35df
fabrica mobile {'clima': 'Turno industrial', 'qualidade': 'media', 'pixels': 498465}
fabrica-mobile-depois.png 210295 ef97896a98f0f22c95ec834711f70e425b539f25a018f02f9936c1e89a6c4826
fabrica mobile 240 ticks estado igual, imagens distintas, teardown
fabrica-desktop-antes.png 32727 a1275bc45331e2b8853e9c15e3b8ab75c9692f1a2de2608da5a5a6da8b5146bd
fabrica desktop {'clima': 'Turno industrial', 'qualidade': 'media', 'pixels': 849136}
fabrica-desktop-depois.png 197068 fedc821d11d240519c8faf4cd6e8f1acbf465cf8ee050dd935a2a70828f6486e
fabrica desktop 240 ticks estado igual, imagens distintas, teardown
gelo-mobile-antes.png 43516 61c8f05006c0141bea51580806068885fdec0ac2856974fa39f0e8ad7e323efe
gelo mobile {'clima': 'Horizonte de geada', 'qualidade': 'media', 'pixels': 498465}
gelo-mobile-depois.png 177513 174bf5ebbe8d5c2332c713529cdf76553de209acd0b244f4d74dcc8a6d0da232
gelo mobile 240 ticks estado igual, imagens distintas, teardown
gelo-desktop-antes.png 25952 a4d933ddfb39ce00d10f16d452f20078151b1b53aa123a8141a65a1709cfb65d
gelo desktop {'clima': 'Horizonte de geada', 'qualidade': 'media', 'pixels': 849136}
gelo-desktop-depois.png 211837 932b126b3d1c493ce8514db75b696441cecac21ec5142840c39600b5f5c97bd8
gelo desktop 240 ticks estado igual, imagens distintas, teardown
baixa {'clima': 'Crepúsculo do templo', 'qualidade': 'baixa', 'pixels': 319352}
alta {'clima': 'Crepúsculo do templo', 'qualidade': 'alta', 'pixels': 718542}
2/2 perfis explícitos, estado igual, zero pageerror
```

FE [#603](https://github.com/nord-center-org/nord-tool-frontend/pull/603) integrado em `1d68360f81b2a4b622398fcc73bca2ce7d76901c`, CI e revisão Codex exata sem apontamentos; [CD Railway 53087013809](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53087013809) seis jobs verdes. Três blobs do squash conferidos idênticos aos validados: motorFps `0d4c69f87cc4f6333927fcf173e361be70ea6505`, luzFps `b3297b145c186df54c723a82428deb5ff7fd7c46`, fps.test `1cbb149b90fa6d9245cd2ec60a40330140a23d77`. A E138 continua em andamento: FPS nos três aparelhos físicos não aferido.
