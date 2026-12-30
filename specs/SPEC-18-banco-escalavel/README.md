# SPEC-18 — Banco escalável: índices, réplicas, particionamento e CQRS · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-18 |
| Tipo | implementacao |
| Prioridade | P3 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-06 |
| Depende de | SPEC-06 (medição). Réplica e particionamento dependem da SPEC-07 e da carga medida na SPEC-08. Os itens 1 a 4 são baratos e podem ser antecipados. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-18 |

Preparar o banco para volume maior, do mais barato para o mais caro: medir, indexar, otimizar consultas e, só quando os números pedirem, adicionar réplica de leitura e particionar tabelas grandes. O CQRS entra como regra de organização: leitura e escrita por caminhos separados. Isso permite mandar as leituras para a réplica sem reescrever o sistema.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Medir as consultas | backend, infra | bloqueada | — | — | — | — |
| E02 | Índices das consultas mais caras | sql | bloqueada | — | — | — | — |
| E03 | Consultas otimizadas | backend | bloqueada | — | — | — | — |
| E04 | CQRS verificado | backend, infra | em-andamento | zzNICK | `refactor-spec-18-e04-cqrs` | — | 2026-12-28 |
| E05 | Réplica de leitura com roteamento | backend, infra | bloqueada | — | — | — | — |
| E06 | Particionamento das tabelas que crescem | sql, backend | bloqueada | — | — | — | — |
