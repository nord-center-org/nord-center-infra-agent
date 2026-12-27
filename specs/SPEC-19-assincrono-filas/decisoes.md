# SPEC-19 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Medir antes; fila no Postgres primeiro

- **Decisão:** a primeira versão é uma fila no próprio Postgres; um broker dedicado só entra se os números justificarem.
- **Por quê:** a lista diz "ver necessidade", e a fila no Postgres não pede infraestrutura nova.
- **Alternativas descartadas:** começar com RabbitMQ ou SQS.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — A fila de e-mail é o ponto de partida

- **Decisão:** a fila genérica parte do padrão da `email_envio` e do `EmailFilaServiceImpl`, e o e-mail vira um tipo dela.
- **Por quê:** o e-mail já sai por uma fila no Postgres com reserva por `SKIP LOCKED`, novas tentativas e situação final; o padrão já roda em produção.
- **Alternativas descartadas:** montar uma fila nova do zero ao lado da do e-mail.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Generalizar a fila de e-mail ou usar uma biblioteca (db-scheduler ou JobRunr)?

- **Contexto:** a spec cita db-scheduler e JobRunr. A fila de e-mail já faz reserva, novas tentativas e situação final no Postgres.
- **Recomendação:** generalizar a fila de e-mail, que já é conhecida e testada; uma biblioteca só se a E02 mostrar que falta algo que ela traz pronto.
- **Decidir em:** E02
- **Resposta:** pendente

### P2 — Qual é o gatilho para um broker dedicado?

- **Contexto:** a spec cita volume alto, vários consumidores ou necessidade de roteamento, sem números.
- **Recomendação:** mais de 50 mil tarefas por dia, ou a idade da mais antiga acima de 5 minutos por uma semana, ou um segundo sistema consumindo os mesmos eventos.
- **Decidir em:** E06
- **Resposta:** pendente
