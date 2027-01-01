# E269 — New Business: luz e clima (registro parcial)

Reserva [#822](https://github.com/nord-center-org/nord-center-infra-agent/pull/822), squash `5055d8e1aa2b58c3768425fa1188997cea24342a`. Código [FE #674](https://github.com/nord-center-org/nord-tool-frontend/pull/674), head `66147c44150c3b91eb4acb3df39476c88638607d`, árvore `75e6d80938d2e8097623ad17adc985b13daa0948`, squash em Develop `328d01222387801e62d5d275cb6f5ecd0a48acc7`. [Pipeline pós-merge 53182121816](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/53182121816), 6/6 jobs verdes: lint/build/testes, segredos, vulnerabilidades, imagem, alertas e CD Railway.

P2: continua o Tabuleiro de 40 casas, Speed e Aliança; preços, turnos, regras e save não foram alterados. Luz de fim de tarde, sombras de contato, fundo procedural, contraste de ruas e perfis NordRender/fallback 2D. Estado idêntico nos nove pares antes/depois (3 modos × 3 tamanhos simulados) segundo relatório da execução no corpo do PR. 5 focais, suíte 2135/2135, TSC app/node e lint zero, cinco perfis, recuperação de contexto. Não equivale à medição física.

Paridade isolada [commit c7bc613](https://github.com/nord-center-org/nord-tool-frontend/commit/c7bc613dadb591a0380932d3f18933ba50054c15), árvore `7907d9cc83dd696e8db2d5f21864930be4ca70fa`; execução anterior registrou 3631/3631 e app/node/lint zero. Não promovida nem repinada. O ambiente de QA da execução anterior foi recriado nesta rodada e os arquivos locais das capturas/ensaios não estão disponíveis; este registro vincula apenas os PRs e os resultados verificáveis, sem simular evidências perdidas. A recaptura independente na mesma semente 93 foi feita nesta rodada (abaixo).

**Não concluir E269:** faltam FPS nos três aparelhos físicos. Nenhuma alteração de economia, rede ou hardware neste registro.

## Recaptura independente (01/01/2027, 16h35 BRT)

Nove pares, 18 capturas, estados iguais nos pares, 40 lotes em todos e zero pageerrors. Teste do visual real com estado determinístico (20 turnos, semente 93), 3 modos × desktop 1024×640 3D, tablet 800×600 3D, celular 390×844 2D sem WebGL. Perfil Médio fixo no pós; comparativo não mede FPS físico. Antes: blobs exatos da base 2b49b31 (apenas import relativo renomeado no harness para coexistência). Depois: quatro blobs idênticos à entrega 328d012. [Bases](provas-e269-recaptura/base.txt), [relatório](provas-e269-recaptura/browser.txt), [hashes](provas-e269-recaptura/capturas.sha256).

- Tabuleiro: desktop [antes](provas-e269-recaptura/tabuleiro-desktop-antes.jpg) [depois](provas-e269-recaptura/tabuleiro-desktop-depois.jpg); tablet [antes](provas-e269-recaptura/tabuleiro-tablet-antes.jpg) [depois](provas-e269-recaptura/tabuleiro-tablet-depois.jpg); mobile [antes](provas-e269-recaptura/tabuleiro-mobile-antes.jpg) [depois](provas-e269-recaptura/tabuleiro-mobile-depois.jpg).
- Speed: desktop [antes](provas-e269-recaptura/speed-desktop-antes.jpg) [depois](provas-e269-recaptura/speed-desktop-depois.jpg); tablet [antes](provas-e269-recaptura/speed-tablet-antes.jpg) [depois](provas-e269-recaptura/speed-tablet-depois.jpg); mobile [antes](provas-e269-recaptura/speed-mobile-antes.jpg) [depois](provas-e269-recaptura/speed-mobile-depois.jpg).
- Alianca: desktop [antes](provas-e269-recaptura/alianca-desktop-antes.jpg) [depois](provas-e269-recaptura/alianca-desktop-depois.jpg); tablet [antes](provas-e269-recaptura/alianca-tablet-antes.jpg) [depois](provas-e269-recaptura/alianca-tablet-depois.jpg); mobile [antes](provas-e269-recaptura/alianca-mobile-antes.jpg) [depois](provas-e269-recaptura/alianca-mobile-depois.jpg).

[Harness](provas-e269-recaptura/ensaio-browser.txt), [HTML](provas-e269-recaptura/ensaio-html.txt), [config](provas-e269-recaptura/ensaio-vite.txt), [runner](provas-e269-recaptura/runner.txt).
