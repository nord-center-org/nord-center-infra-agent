# E015 — Luz e céu (retomada)

Reserva E015 já registrada na ficha, decisão P2 preserva módulos atuais. Reaplicação do candidato original e545508 (dois blobs idênticos) em Develop 2c2515c6 sem conflitos; também verificado que nenhum dos dois arquivos diverge na candidata integral #556. Correção do ciclo de vida das sombras e iluminação noturna sem mudar regras de jogos.

## Provas 31/12 18h54 BRT

- 5/5 testes focais, incluindo cinco presets, direção, quatro elementos de luz sem duplicar, liberação de shadow map/mapPass e noite legível.
- Cena de teste real do NordRender com Chromium WebGL/SwiftShader: 5 presets × 2 viewports (960×540 e 390×844) = 10/10 quadros; 5 imagens distintas por tamanho, GL error 0, quatro elementos de iluminação e quatro texturas estáveis a cada troca, zero canvas após destruir, nenhum pageerror. [Desktop](provas-e015-luz/e015-prova-960x540.png), [retrato](provas-e015-luz/e015-prova-390x844.png).
- Inspeção da cena de teste: amanhecer e entardecer contrastam com dia/nublado; três volumes permanecem visíveis à noite. Cenário geométrico é apenas o ensaio comum, não representa arte final dos jogos. Sem medir aparelho físico/FPS ou afirmar aplicação a todos os jogos.
- Aguardando PR de promoção, CI/revisão e confirmação da integração. Revert isolado, sem alteração de dados.

FE #564 head 09683fe44defb7943a83ff5a25678d4e003ae789 promovido sobre 96facd87208398259d905b3763704d2bb9abad48 (E104 mesclada, dois arquivos da E015 idênticos à base de teste). Suite local TZ=UTC 1823/1823 na base 2c2515c6 + E015; CI do SHA exato valida a combinação mais recente. Aguardando revisão/CI/publicação.

## Integracao

FE #564 mesclado 209632ad52d113659e60074732dc96fa3a7b6c90; pipeline push 53046511274 inteiro verde, checkout exato e Deploy complete 19h19 BRT. Smoke publico da rota e asset principal HTTP 200. O aceite especifico da E015 e cinco presets na cena de teste, provado nos dez quadros acima; nao afirmamos que cada jogo ja usa esses presets, nem medicao fisica. As etapas de cada jogo permanecem separadas.
