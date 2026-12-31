# SPEC-24 — Documentação das funcionalidades no padrão SDD (na infra) · 27%

| Campo | Valor |
|---|---|
| ID | SPEC-24 |
| Tipo | implementacao |
| Prioridade | MVP / P1 |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-01 (regras dos agentes e do PR). Não depende de nenhuma outra, por isso entra cedo no MVP (item 3). |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-24 |

A memória do sistema, num lugar só.

Detalhes em [spec.md](spec.md). Plano de implementação em [plano.md](plano.md), decisões e perguntas em [decisoes.md](decisoes.md), contexto por repositório em [contexto/](contexto/) e o levantamento inicial em [inventario-mvp.md](inventario-mvp.md). As etapas E01 a E09 são o item 3 do MVP: E01 a E05 com a Helena, E06 a E09 com o Bento.

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Estrutura, policy e templates (MVP) | infra | concluida | zzNICK | `docs-spec-24-e01-estrutura` | [nord-center-infra-agent#267](https://github.com/nord-center-org/nord-center-infra-agent/pull/267) | 2026-12-18 |
| E02 | Validador da documentação no CI da infra (MVP) | infra | concluida | zzNICK | `ci-spec-24-e02-validador-docs` | [nord-center-infra-agent#279](https://github.com/nord-center-org/nord-center-infra-agent/pull/279) | 2026-12-18 |
| E03 | `get_feature_context` no MCP (MVP) | infra | concluida | zzNICK | `feature-spec-24-e03-feature-context` | [nord-center-infra-agent#283](https://github.com/nord-center-org/nord-center-infra-agent/pull/283) | 2026-12-18 |
| E04 | Collections por funcionalidade (MVP) | infra | em-andamento | zzNICK | `chore-spec-24-e04-collections` | — | 2026-12-18 |
| E05 | Documentação obrigatória nos PRs (MVP) | infra, sql, backend, frontend | em-andamento | zzNICK | `ci-spec-24-e05-doc-obrigatoria` | — | 2026-12-19 |
| E06 | Retroativo: Vistoria e entrega (MVP) | infra | planejada | — | — | — | — |
| E07 | Retroativo: Planejamento (MVP) | infra | planejada | — | — | — | — |
| E08 | Retroativo: Registro de campo (MVP) | infra | planejada | — | — | — | — |
| E09 | Retroativo: cadastros do MVP (MVP) | infra | planejada | — | — | — | — |
| E10 | Retroativo: demais funcionalidades | infra | planejada | — | — | — | — |
| E11 | READMEs dos quatro repositórios e mapa do sistema | infra, sql, backend, frontend | em-andamento | zzNICK | `docs-spec-24-e11-readmes` | — | 2026-12-23 |
