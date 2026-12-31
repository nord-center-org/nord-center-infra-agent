# E084 - Histórico e torneio: preparação parcial

Reserva infra #499. Frontend candidato preservado no GitHub: `test-spec-41-e084-copa-prep`, commit `4a8172ecbb5386253e1d8389c4cd8672b0c22c89` sobre Develop `73c8d93023fd3e17d6553ad85a02884641c6c6c0`. Não publicado no Develop.

- Histórico: GET existente /games/copas, últimas 20, classifica pelos resultados persistidos válidos, legados sem detalhe permanecem legíveis; separa contas, aborta requisição antiga, permite recuperar de HTTP503, não grava pontuação.
- Chave pura 2–8 participantes, byes, somente duelo pronto aceita resultado; repetição idempotente. Não cria sala nem ativa troca de jogo até E001/E080 e integração Wilddraw.
- 7/7 testes focais; lint sem erros (10 avisos preexistentes), build e orçamento games verdes; suíte 1748/1748; Gitleaks sem achados. Revisão independente sem bloqueio nesta preparação.
- Chromium desktop 1280×800 e mobile simulado 390×844, API simulada: placar 27 reaparece, legado sem detalhe, retry 503, troca de conta não exibe dado antigo; sem pageerror/overflow, só leitura.

Aceite pendente: E001 Copa e Wilddraw integrais, E080 troca autoritativa do jogo, duelo real de 8 jogadores, chave/placar reabertos e prova ponta a ponta em rede; não concluir E084 até então.
