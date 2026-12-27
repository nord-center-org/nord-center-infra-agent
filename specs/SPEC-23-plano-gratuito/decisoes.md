# SPEC-23 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Medição no servidor, no Postgres

- **Decisão:** o uso é medido no backend, na tabela `uso_diario`, com `INSERT … ON CONFLICT` atômico; o front só mostra.
- **Por quê:** o limite não pode depender do navegador, e o Postgres já é o banco do sistema.
- **Alternativas descartadas:** contar no front; usar um cache separado.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — O minuto conta uma vez por conta

- **Decisão:** um registro dos minutos já contados (conta, dia, minuto do dia) com chave única decide se o minuto soma; só a primeira requisição do minuto soma no `uso_diario`.
- **Por quê:** dois usuários da mesma conta no mesmo minuto não podem contar dois minutos (critério 1).
- **Alternativas descartadas:** somar por usuário e depois juntar, o que deixa passar dos 15 minutos quando duas pessoas usam juntas.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — O plano gratuito continua, junto com a demonstração de 2 horas?

- **Contexto:** as rodadas decidiram a demonstração de 2 horas, sem cadastro, como porta de entrada; o plano de specs tem o gratuito de 15 minutos por dia (plano unificado, "Diferenças em relação ao plano de specs"). A demonstração já está planejada na SPEC-34 E05 e apaga tudo depois de 2 horas.
- **Recomendação:** manter os dois. A demonstração mostra o produto sem cadastro; o gratuito é para quem se cadastrou em Obras e quer seguir com os próprios dados antes de assinar, e é o plano para onde volta quem cancela (SPEC-22).
- **Decidir em:** antes da aprovação
- **Resposta:** manter os dois. A demonstração mostra o produto sem cadastro; o gratuito é para quem se cadastrou em Obras e quer seguir com os próprios dados antes de assinar, e é o plano para onde volta quem cancela (SPEC-22). Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Os 15 minutos valem para quem: as contas de Obras ou também os nichos pessoais?

- **Contexto:** pelas respostas da P1 e da P2 da SPEC-21, os nichos pessoais seguem por usuário, sem conta, e só Obras cobra no começo (plano unificado).
- **Recomendação:** só as contas de Obras, como a spec diz ("por conta"). Os nichos pessoais seguem livres até ligarem a cobrança; aí cada um decide o próprio gratuito, por usuário.
- **Decidir em:** antes da aprovação
- **Resposta:** só as contas de Obras, como a spec diz ("por conta"). Os nichos pessoais seguem livres até ligarem a cobrança; aí cada um decide o próprio gratuito, por usuário. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Os limites do gratuito são os da spec?

- **Contexto:** a spec propõe 2 usuários, 1 obra ativa e 500 MB, a confirmar com o negócio. O plano Obras Construtora pago tem 1 obra e 10 usuários.
- **Recomendação:** os da spec, guardados na tabela `plano` para mudar sem deploy.
- **Decidir em:** E01
- **Resposta:** pendente

### P4 — O gratuito é um por CNPJ ou por documento, incluindo o CPF da conta pessoal?

- **Contexto:** a spec pede um gratuito por CNPJ, mas a SPEC-25 cria a conta pessoal de Obras para o engenheiro autônomo, que pode não ter CNPJ.
- **Recomendação:** um por documento: CNPJ na conta de empresa e CPF na conta pessoal, os dois validados.
- **Decidir em:** E04
- **Resposta:** pendente
