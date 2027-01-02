# E030 — diagnóstico RTT por vaga e FPS local

Frontend candidato `46cc5267b76f187de05a0dd265e0177c64d7f8f6`, árvore `5d068490850bc9b0af089af4de8b9bb05f8fef53`, base Develop `8b776f527ffb3adcc894644c296ae84c3d830847` (#747). Os 12 blobs do test-only `6a5528d4cbdc53b181e28ecf679201e3175b1f85` foram conferidos e reaplicados sem sobreposição dos caminhos novos de #747. Teste da implementação 2340/2340 UTC e head exato 2341/2341, ambos builds verdes; lint 0 erros e 1 aviso preexistente.

## Contrato e evidência
O host usa WebSocket existente, sondas limitadas a 1/s/7 vagas; a resposta ecoada leva sequência e é identificada pela vaga autenticada do servidor. Desconexão, troca de identidade e callbacks antigos não mantêm RTT indevido. Não enviamos comandos de jogo com as sondas, não consultamos serviço externo e não alteramos limites, ranking, protocolo Wilddraw/SNES, produção ou banco. FPS local em jogo, em pausa/rede; bot e controle local não têm RTT WebSocket. O aviso acima de 50 ms é ida e volta, não mede atraso físico do controle.

Chromium em app build real host + duas instâncias GamesControle, REST/WS fixture local 127.0.0.1. Atrasos artificiais de 8 e 85 ms em cada direção, mais agendamento do navegador, não medição de rede real: Lobby apresentou Rapido 25 ms (p95 32), Lento 176 ms (p95 176) com alerta. Suprimido eco de Lento, interface marcou sem resposta; recuperação após voltar; arena Bombardeio real, menu Rede: Rapido 29 ms (p95 62), Lento 179 ms (p95 196), p95 inteiro (51 sondas, 39 ecos). Zero POST telemetria, erros JS, requisições externas. Logs e 3 prints aqui. O fonte atual BE GameSalaServiceImpl#doAnfitriao/doControle encaminha d e identidade de vaga; nenhum backend alterado. Não é aparelho ou rede real.

## Reprodução
Build local `VITE_API_BASE_URL=/api/v1/nord-tool npm run build`, frontend em /tmp/nordgames/e030-exact; instalar playwright-core + @sparticuz/chromium + ws na pasta de runner e criar /tmp/e030-proof. Executar e030-full.mjs separado. Fixture QAT2, autenticação mock e tutorial visto. Servidor só loopback 4188; não autenticação real.
