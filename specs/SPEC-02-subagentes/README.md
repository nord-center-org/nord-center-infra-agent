# SPEC-02 — Subagentes especializados, orquestração e Lugia via MCP · 20%

| Campo | Valor |
|---|---|
| ID | SPEC-02 |
| Tipo | implementacao |
| Prioridade | P2 |
| Plano | aprovado 2026-12-19 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-01 (regras e steerings); SPEC-06 para o agente de diagnóstico; SPEC-24 para o contexto por funcionalidade |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-02 |

Troca o agente generalista único por um orquestrador que delega a subagentes com papel, contexto e ferramentas restritos. Cada subagente devolve uma saída estruturada e validada por schema. Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md) e [contexto/](contexto/).

## Etapas

Fora do MVP. As etapas marcadas como bloqueadas esperam outra spec ou etapa; o motivo está no [plano](plano.md).

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Formato neutro e definição dos subagentes | infra | concluida | zzNICK | `feature-spec-02-e01-subagentes` | [nord-tool-scripts-sql#133](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/133), [nord-tool-backend#244](https://github.com/nord-center-org/nord-tool-backend/pull/244), [nord-tool-frontend#422](https://github.com/nord-center-org/nord-tool-frontend/pull/422), [nord-center-infra-agent#354](https://github.com/nord-center-org/nord-center-infra-agent/pull/354) | 2026-12-23 |
| E02 | Saída tipada com schema e grau de confiança | infra | concluida | zzNICK | `feature-spec-02-e02-saida-tipada` | [nord-center-infra-agent#357](https://github.com/nord-center-org/nord-center-infra-agent/pull/357) | 2026-12-23 |
| E03 | Ferramentas do MCP por papel | infra | em-andamento | zzNICK | `feature-spec-02-e03-papeis` | — | 2026-12-23 |
| E04 | MCP remoto publicado (fases 8 e 9 do roadmap) | infra | em-andamento | zzNICK | `chore-spec-02-e04-mcp-remoto` | — | 2026-12-23 |
| E05 | Modo agente da Lugia pelo MCP | backend, infra | bloqueada | — | — | — | — |
| E06 | Fluxo orquestrado de ponta a ponta | infra, sql, backend, frontend | bloqueada | — | — | — | — |
| E07 | Revisão de PR com Claude Code Action | infra, sql, backend, frontend | em-andamento | zzNICK | `ci-spec-02-e07-revisao-ia` | — | 2026-12-23 |
| E08 | Agente de diagnóstico | infra | bloqueada | — | — | — | — |
| E09 | Grafo de código para contexto | infra, sql, backend, frontend | em-andamento | zzNICK | `chore-spec-02-e09-grafo-codigo` | — | 2026-12-24 |
| E10 | Estudo de memória de longo prazo (neural memory) | infra | planejada | — | — | — | — |
