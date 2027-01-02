# E088 — Jogabilidade da cidade: colisão, objetivos e HUD (integrado e publicado em Develop)

Reserva já integrada; P2 preserva regras e modos da develop. ID estável `caos` (referência histórica do plano, sem marcas/ativos externos). FE #695 head candidato `49564d41728c52c79a861b967cf8ad87f0fa3cde`, árvore `ce188082e1cb1288fdf13a57360fb655697c2ec1`, base Develop `b7d3f1a5ef3711a0da1bc753cf89a622596087e0` (Desktop #694). Rebase sobre #693 de candidato histórico `7dfe55b469e2a5af926c527f06536ba7619d843a`, quatro blobs de jogo idênticos. No último rebase, seis blobs idênticos ao head `586da167c70f38965f7a7171f170ff2796fbbd17`; Desktop mudou 15 arquivos sem interseção. Squash #695 `2bf86e11ae23e37e17b82d5ca75b1f7f51ef47d5` com árvore idêntica; CD 53218355120 6/6 verde, Railway 164804828352 verde.

## Regras e correções

- Fuga Policial, Entrega Expressa, Derby e Corrida de Rua preservam metas, pontuação, vitória/derrota; IA e mapas mantêm a identidade.
- Colisão por face mais próxima, separação determinística de carros coincidentes e resolução após empurrões: não atravessam prédio ou limite, sem fabricar impacto/dano. Bots Corrida/Entrega ajustados sem diminuir meta/quantidade de postos.
- HUD da vaga mostra velocidade, nitro, lataria e objetivo. Rota visual nos centros das ruas quando reta atravessa prédio, sem mutar estado ou RNG. Mini mapa, altura ajustada ao placar e auto ocultação quando necessário. Espelho privado usa a vaga correta; espectador sintético não recebe HUD privado nem libera espectador.
- O plano de progressão/enredo que diverge do Develop continua proposta P2. A câmera antiga pode ficar obstruída perto dos prédios (reproduzido nesta prova); E089 luz, E090 modelos, E091 câmera e E093 entradas/sala tratam suas unidades, sem promover antecipadamente. Não é aceite visual final.

## Provas

- [Histórico da preparação anterior](provas-e088-jogo/historico-preparacao.md): 180 partidas terminadas e holdout de bots, 6/6 provas reais Moldura/Espelho sem sobreposição. Não misturar resultados históricos com a prova do SHA atual.

- [13 focais Develop](provas-e088-jogo/focais.txt): testes dos quatro modos, oito carros, contato, coincidência, metas, HUD e rota sem mutação.
- [5 ensaios reais Chromium WebGL2 por software](provas-e088-jogo/browser.txt) com motor do jogo e fixture de placar, seed 93. Desktop, mobile retrato/paisagem, espelho privado (54 km/h, Nitro 37%, Lataria 68%), espectador sintético sem HUD. HUD abaixo do placar sem ultrapassar largura, nenhuma exceção, teardown remove canvas e HUD. [Desktop](provas-e088-jogo/desktop.jpg), [mobile](provas-e088-jogo/mobile.jpg), [paisagem](provas-e088-jogo/landscape.jpg), [espelho](provas-e088-jogo/mirror.jpg), [espectador](provas-e088-jogo/spectator.jpg), [hashes](provas-e088-jogo/capturas.sha256), [harness](provas-e088-jogo/browser-harness.txt), [HTML](provas-e088-jogo/ensaio-html.txt), [Vite](provas-e088-jogo/vite.txt), [runner](provas-e088-jogo/runner.txt). Capturas são diagnóstico, não evidência física.
- Paridade isolada `0edd30535c685cf7f1d427b9ab30bed21239163a` (E338), já contém E088 e etapas posteriores de Caos: HUD byte idêntico, mesmas correções de colisão/rota; controles analógicos e render, testes extras de E093/E094 preservados, não sobrescrever. [19 focais](provas-e088-jogo/paridade-focais.txt), suite anterior 3679/3679 UTC, TSC app/node/lint 0. Nenhum repin ou promoção da paridade.
- Suite Develop `0d3fdb0`: 2226/2226 UTC, TSC app/node/lint exit 0 (dez warnings preexistentes). Rebase #694: 2229/2229 UTC, TSC app/node/lint exit 0 (10 avisos existentes); CI e Codex exatos verdes. CD 6/6 verde.
