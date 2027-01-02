# E038 — Contrato de sessão v1

Candidato frontend baseado no Develop `1d430bfdeebb90b27b02e93e9e3907292ed41c04` após E031, árvore exata `86742b57b8566d12d8954930931776f89cdd39cf`. Backend [#279](https://github.com/nord-center-org/nord-tool-backend/pull/279) já publicado (657eeba7ac89aa6379a9655a7b1a29306d6d0ade, CD 52969243221 7/7); testes do servidor verificam salas distintas por anfitrião, substituição da anterior do mesmo anfitrião e reservas SNES, sem duplicação. Nenhuma alteração no backend ou banco neste lote.

Cliente aguarda saudação, confere código, jogo, vaga, versão, protocolo, autoridade, capacidade e rejeita downgrade explícito/incompatibilidade; não envia entrada antes de confirmar. Compatibilidade com servidor legado só quando contrato ausente originalmente. WebSocket anterior/retentativas canceladas não podem restabelecer sessão encerrada.

## Aceite no app
Build real, 2348/2348 testes UTC; fixture REST/WS local, desktop e duas páginas móveis GamesControle. Cinco recusas: versão desconhecida, downgrade, vaga errada, jogo errado, REST incompatível. Retorno da mesma vaga válida e arena Bombardeio com dois jogadores. Zero entrada prévia em contrato inválido, POST de telemetria, erros JS ou rede externa. A captura é do ambiente de QA; não mede rede real nem hardware nem muda o modelo de autoridade. Publicação do candidato ainda pendente.

## Reprodução
`ONNXRUNTIME_NODE_INSTALL=skip npm ci` (GPU opcional não usado); `VITE_API_BASE_URL=/api/v1/nord-tool npm run build`; raiz do build /tmp/nordgames/e038/dist. Dependências do runner: playwright-core, @sparticuz/chromium, ws. Criar /tmp/e038-proof, executar node e038-full.mjs. Fixture 127.0.0.1:4189 e usuários fictícios.
