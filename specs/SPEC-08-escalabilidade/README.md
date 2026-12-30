# SPEC-08 — Balanceamento de carga, escalabilidade e testes de carga · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-08 |
| Tipo | implementacao |
| Prioridade | P2 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-06, SPEC-07 |
| Depende de | SPEC-07 (cluster) e SPEC-06 (métricas para HPA e análise). |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-08 |

Deixar o backend apto a rodar em várias réplicas atrás de um balanceador, com autoscaling, e medir a capacidade com testes de carga antes e depois. A parte de infraestrutura é pequena, porque o Kubernetes da SPEC-07 já entrega o balanceamento. O trabalho real está em tirar estado da memória de cada instância.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Limite de tentativas no Postgres | sql, backend | em-andamento | zzNICK | `feature-spec-08-e01-tentativas-postgres` | — | 2026-12-28 |
| E02 | Tarefas agendadas com trava entre instâncias | sql, backend | em-andamento | zzNICK | `feature-spec-08-e02-shedlock` | — | 2026-12-28 |
| E03 | SSE da Lugia e sessões do MCP | backend, frontend | em-andamento | zzNICK | `feature-spec-08-e03-sse-reconexao` | — | 2026-12-28 |
| E04 | Desligamento gracioso | backend, infra | bloqueada | — | — | — | — |
| E05 | Réplicas, HPA, PodDisruptionBudget e conexões | infra | bloqueada | — | — | — | — |
| E06 | Testes de carga com SLO | backend, infra | bloqueada | — | — | — | — |
| E07 | Microbenchmarks com JMH | backend | em-andamento | zzNICK | `test-spec-08-e07-jmh` | — | 2026-12-28 |
| E08 | Escala a zero no MCP e no develop | infra | bloqueada | — | — | — | — |
