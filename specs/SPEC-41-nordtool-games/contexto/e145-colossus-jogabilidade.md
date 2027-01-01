# E145 — Great Colossus: finitude, pontuação e bots

Reserva #639 integrada `78775d8f2728a09874952ed08aaca48e79869754`; E144 concluída. Base frontend `5f7688ee8f8038ac64304ba24da172115e8597d3`. Cinco arquivos de código/teste/UI, nenhuma mídia ou dependência nova.

## Correções e P2
- Contato do herói com o centro do chefe e do lacaio com a posição exata do herói não divide por zero; direção determinística na coincidência e limite de arena após separação. Distância zero ainda causa o dano de contato existente. HP do chefe nunca negativo; acertos simultâneos só creditam dano efetivo disponível, escudo preservado.
- Competitivo já decidia por pontos (dano, pilares, lacaios, penalidade ao cair), não dano bruto. A interface e o registro de modos passam a anunciar pontos e o placar discrimina dano. Fixture 12×4 de dano, 12×44 de pontos continua elegendo vaga 2. P2 preserva a regra registrada no código, sem alterar fórmula/ranking ou os outros modos.
- Bots: avaliam risco na trajetória e ponto final, evitam agrupar vivos quando não estão ajudando caído, escolhem direção de esquiva pelo ponto final. Mesmas regras de movimento, recarga, esquiva, dano, vida, revive, IA fácil/média/difícil, escudo e escalonamento. Mudança exclusivamente de decisões de bots; não reduz dificuldade do chefe ou altera inputs humanos. Rótulos sanitizados, nomes homônimos mantidos, encaixe local com guias em grupos, inclusive no fallback. Geometria, hitbox e câmera não modificadas.
- P2: escalada/núcleo/vila, classes, modos não vigentes, itens/cordas, regras de fôlego e ajuda de espectador ficam como propostas; sincronização, reconexão, 1/2/4/8 física E150–151; arte E146–149. Nomes e telegrafia legíveis sem ocultar mapa; retrato ainda tem espaço ocioso, unidade E148. Não reformular pontuação competitiva sem decisão.

## Provas locais
- 11/11 focais incluindo contato exato/arena, lacaio, overkill, pontos e vitória natural seed7 por oito bots no Rush. Matriz mesma da E144 (36/36 partidas encerradas, 3 chefes × 3 modos × 1/2/4/8) passa de 16 para 26 vitórias, Rush 0/12 → 3/12 naturais. 18 ensaios suplementares (seeds7/23/2026, três chefes e 4/8) 0/18 → 11/18, total Rush 0/30 → 14/30 sem diminuir HP/ataques. Replay3600 igual. Não prova equilíbrio para toda seed/humano ou FPS físico. [Matriz](provas-e145-jogo/matriz.txt).
- Base quatro arquivos iguais ao pin/histórica, registro de modos pin diverge em outros trechos; merge-file base histórica atual+pin 0 conflitos, somente rótulo fora dessas mudanças. Lista inalterada.
- Motor Chromium 8 vagas QA, 180 ticks ativos, 3 chefes/modos, desktop/retrato/paisagem, 3/3 GPU/fallback mesmo estado, 18 resizes e 3 recoveries, zero pageerror e teardown. Nomes Nico QA/Nico Bot preservados, fixture email recusado; capturas mostram separação dos rótulos e menor aglomeração. [Capturas](provas-e145-jogo/).
```text
golem coop True 8 vagas, 3 resizes, teardown zero pageerror 160533 3596b755ad331cc2e5e9609ea96da05b1f5f297a936659fd062f2924e2104e3b
golem coop False 8 vagas, 3 resizes, teardown zero pageerror 75744 d4661e429b4c273aff97dca91ef2b2582245437e6b271f53f4f092aa0321b5e1
golem estado igual com/sem GPU e recuperação
hidra competitivo True 8 vagas, 3 resizes, teardown zero pageerror 114061 d0ef09e61945be8d03265c41fc967dd3384eb331e1e740d03c09044d82cc4216
hidra competitivo False 8 vagas, 3 resizes, teardown zero pageerror 64527 900d2e77883f10f909e9aba1073de970e7ea3c892b288b4f8cc8711eef81fd99
hidra estado igual com/sem GPU e recuperação
maquina rush True 8 vagas, 3 resizes, teardown zero pageerror 172886 5325326d5634229a25d1bbfe5a325e2ac040a2563878dd7f35ffbe762349f94a
maquina rush False 8 vagas, 3 resizes, teardown zero pageerror 82060 783d6d835d5ede4c8e42cb626e4553aef4672126a622b0bc5b2b3cf4707acafc
maquina estado igual com/sem GPU e recuperação
```

Candidato FE `d56ad7734a421e717dc7b7772b6f1375be375b9a`, 1908/1908 UTC, TSC -b e lint focais verdes; 5 blobs locais/remotos idênticos. FE [#602](https://github.com/nord-center-org/nord-tool-frontend/pull/602) integrado em `2d554003ba3a53e548d28f955e553d856a95a91f`, revisão Codex exata sem apontamentos, Pipeline/limite/documentação verdes; [CD Railway 53086055524](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53086055524) seis jobs verdes. Cinco blobs integrados conferidos: `f402465a23a03b68ebef06ded986c347122a244f` ChefaoColossal, `df741fd0778c5dd76b99e096b24864ac5f0a4ced` motorChefao, `86fb6f521d22ba13e096bea8ac27a520b91139d2` chefao.test, `b32e188055b347127ca68e16b4b8e41d58d5b66a` chefao, `8f66def4a0085d69ef60b108e89bd7550f0e45ba` registroJogos. Física/online e direções de arte não concluídas.
