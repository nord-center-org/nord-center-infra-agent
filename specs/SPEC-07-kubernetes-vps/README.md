# SPEC-07 — Kubernetes em VPS, novo deploy e saída do Railway · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-07 |
| Tipo | implementacao |
| Prioridade | P2 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-03, SPEC-04, SPEC-06, SPEC-11 |
| Depende de | SPEC-03 (imagens novas), SPEC-06 (probes) e SPEC-04 (headers e segredos). A SPEC-08 completa esta com réplicas e autoscaling. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-07 |

Tirar backend, frontend e MCP do Railway e rodar em um cluster Kubernetes gerenciado, com infraestrutura como código, deploy por pipeline e ambientes separados. A primeira entrega desta spec é uma decisão de provedor com custo estimado; o que vem depois é execução.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | ADR do provedor, da região e do custo | infra | bloqueada | — | — | — | — |
| E02 | Infraestrutura como código e máquinas endurecidas | infra | bloqueada | — | — | — | — |
| E03 | Manifests do backend, do frontend e do MCP | infra | bloqueada | — | — | — | — |
| E04 | Entrada com TLS e segredos fora dos manifests | infra | bloqueada | — | — | — | — |
| E05 | Ambientes e deploy pelo pipeline | backend, frontend, infra | bloqueada | — | — | — | — |
| E06 | Arquivos no armazenamento de objetos | sql, backend | bloqueada | — | — | — | — |
| E07 | Backup contínuo e versionamento do bucket | infra | bloqueada | — | — | — | — |
| E08 | Ensaio, virada e saída do Railway | backend, frontend, infra | bloqueada | — | — | — | — |
