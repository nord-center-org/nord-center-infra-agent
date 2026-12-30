# SPEC-27 — Obras: registro sem internet no canteiro · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-27 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-21, SPEC-09 |
| Depende de | SPEC-21, SPEC-09. |
| Origem | Plano unificado do NordTool (dezembro de 2026), Cap. 6, rodada 2 (q07) |

Vistorias, pendências, fotos e contagens registradas sem internet, numa fila local no aparelho, com chave de idempotência por registro e envio em lote quando a conexão volta.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md). Veio do plano unificado ([../plano-unificado/README.md](../plano-unificado/README.md)) e entra no plano de specs depois da aprovação do responsável.

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Chave de idempotência nas rotas de campo | sql, backend | bloqueada | — | — | — | — |
| E02 | Envio em lote e conflitos no servidor | sql, backend | bloqueada | — | — | — | — |
| E03 | Fila no aparelho e service worker | frontend | bloqueada | — | — | — | — |
| E04 | Fotos e anexos pendentes | frontend, backend | bloqueada | — | — | — | — |
| E05 | Telas de pendentes e de conflito | frontend | bloqueada | — | — | — | — |
| E06 | Teste em campo antes de anunciar | frontend | bloqueada | — | — | — | — |
