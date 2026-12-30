# SPEC-08 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Contador de tentativas no Postgres

- **Decisão:** o limite de tentativas de login usa uma tabela do Postgres, não um serviço novo.
- **Por quê:** vale para todas as réplicas sem acrescentar infraestrutura.
- **Alternativas descartadas:** Redis.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — Cache entre réplicas e arquivos ficam em outras specs

- **Decisão:** a invalidação do cache entre réplicas fica na SPEC-15 E08 e os arquivos no armazenamento de objetos na SPEC-07 E06.
- **Por quê:** as duas specs já planejaram esse trabalho; repetir faria dois PRs mexerem nos mesmos arquivos.
- **Alternativas descartadas:** fazer aqui e tirar de lá.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Qual é o SLO das rotas principais?

- **Contexto:** a spec pede o SLO acordado antes do teste de carga, no formato "p95 abaixo de X ms a Y requisições por segundo".
- **Recomendação:** p95 abaixo de 500 ms a 50 requisições por segundo nas rotas de leitura, e abaixo de 1 s nas de escrita, com a Lugia fora da conta. Revisar depois da primeira rodada.
- **Decidir em:** E06
- **Resposta:** pendente

### P2 — O MCP continua com uma réplica?

- **Contexto:** o ADR-010 exige uma instância, porque as sessões do MCP ficam em memória. Mover as sessões para o Postgres permitiria mais réplicas.
- **Recomendação:** continuar com uma réplica e escala a zero (E08); mover as sessões só se o uso pedir.
- **Decidir em:** E03
- **Resposta:** continuar com uma réplica e escala a zero (E08); mover as sessões só se o uso pedir. Decisão pela recomendação da equipe, com a autorização do Nicolas de 2026-12-18 ("Use as recomendações e continue"), repassada pelo Rodolfo no chat em 2026-12-28 (2026-12-28, zzNICK)

### P3 — Pool por réplica ou PgBouncer?

- **Contexto:** hoje o pool é de 10 conexões por instância. Com várias réplicas, a soma pode passar do `max_connections` do Postgres.
- **Recomendação:** pool por réplica dimensionado pela conta enquanto forem até 4 réplicas; PgBouncer só acima disso.
- **Decidir em:** E05
- **Resposta:** pendente
