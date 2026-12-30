# SPEC-14 — Contratos da API: OpenAPI, payloads e erros · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-14 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-03 |
| Depende de | SPEC-03 (`ProblemDetail` nativo no Spring novo). Parte das fichas e do contexto da SPEC-24 para cada módulo. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-14 |

Uma passada por funcionalidade que deixa cada módulo documentado, enxuto e com erros previsíveis.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Formato único de erro (Problem Details) | backend | bloqueada | — | — | — | — |
| E02 | Catálogo dos cdErro | backend, infra | bloqueada | — | — | — | — |
| E03 | Tratamento do erro no front | frontend | bloqueada | — | — | — | — |
| E04 | OpenAPI publicado e comparação de contrato | backend | bloqueada | — | — | — | — |
| E05 | Convenções de lista | backend | bloqueada | — | — | — | — |
| E06 | Passada por módulo: vistoria e entrega | backend, frontend | bloqueada | — | — | — | — |
| E07 | Passada por módulo: cronograma e planejamento | backend, frontend | bloqueada | — | — | — | — |
| E08 | Passada por módulo: Financeiro | backend, frontend | bloqueada | — | — | — | — |
| E09 | Passada pelos demais módulos | backend, frontend | bloqueada | — | — | — | — |
| E10 | Fechamento: OpenAPI no checklist do PR | infra | bloqueada | — | — | — | — |
