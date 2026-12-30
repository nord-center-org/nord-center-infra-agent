# SPEC-19 — Processamento assíncrono e filas · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-19 |
| Tipo | implementacao |
| Prioridade | P3 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-06, SPEC-15 |
| Depende de | SPEC-15 (outbox e idempotência) e SPEC-06 (medição). O broker dedicado depende da SPEC-07. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-19 |

Tirar da requisição do usuário o trabalho que demora ou que depende de serviço externo. A tarefa vai para uma fila, processada por um *worker* com retry, e as que falham sempre vão para uma fila de mensagens mortas (DLQ) em vez de travar as outras. A própria lista diz "ver necessidade", então a spec começa medindo e só adota um broker se os números justificarem.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Medir as candidatas e conferir a fila de e-mail | backend | bloqueada | — | — | — | — |
| E02 | Fila genérica de tarefas no Postgres | sql, backend | bloqueada | — | — | — | — |
| E03 | Fila de mensagens mortas e mensagem envenenada | sql, backend, frontend | bloqueada | — | — | — | — |
| E04 | Tarefas longas com status para a pessoa | backend, frontend | bloqueada | — | — | — | — |
| E05 | Métricas e alertas da fila | backend | bloqueada | — | — | — | — |
| E06 | Broker dedicado, só com gatilho | backend, infra | bloqueada | — | — | — | — |
