# SPEC-01 — Regras dos agentes de IA, programação incremental e autonomia progressiva

| Campo | Valor |
|---|---|
| ID | SPEC-01 |
| Tipo | implementacao |
| Prioridade | P0 |
| Plano | aprovado 2026-12-01 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-11 (backup) pronta antes, de preferência |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-01 |

Transforma as regras dos agentes de texto em verificação automática: o GitHub, o CI, os hooks e o MCP recusam o que estiver fora da regra. Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md) e [contexto/](contexto/).

## Etapas

As etapas E01 a E04 são o item 2 do MVP. Antes de pegar uma etapa, leia o [plano](plano.md) e siga [policies/specs.md](../../policies/specs.md).

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Identidade do agente e autonomia nível 0 (MVP) | infra, backend, GitHub | concluida | zzNICK | `chore-spec-01-e01-nivel-zero` | [nord-center-infra-agent#136](https://github.com/nord-center-org/nord-center-infra-agent/pull/136), [nord-tool-backend#145](https://github.com/nord-center-org/nord-tool-backend/pull/145) | 2026-12-02 |
| E02 | Proteção nativa com rulesets (MVP) | GitHub, infra | em-andamento | zzNICK | `chore-spec-01-e02-rulesets` | — | 2026-12-18 |
| E03 | Programação incremental com limite de 500 linhas (MVP) | infra, sql, backend, frontend | em-andamento | zzNICK | `chore-spec-01-e03-limite-linhas` | — | 2026-12-18 |
| E04 | Hooks que falham fechado (MVP) | infra, sql, backend, frontend | em-andamento | zzNICK | `chore-spec-01-e04-hooks` | — | 2026-12-18 |
| E05 | Inconsistências e ADR da política de testes | infra, backend | concluida | zzNICK | `chore-spec-01-e05-testes` | [nord-tool-backend#203](https://github.com/nord-center-org/nord-tool-backend/pull/203), [nord-center-infra-agent#260](https://github.com/nord-center-org/nord-center-infra-agent/pull/260) | 2026-12-18 |
| E06 | Porquê, checklist de código de IA e plano obrigatório | infra, sql, backend, frontend | concluida | zzNICK | `chore-spec-01-e06-checklist-ia` | [nord-tool-scripts-sql#118](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/118), [nord-tool-backend#204](https://github.com/nord-center-org/nord-tool-backend/pull/204), [nord-tool-frontend#381](https://github.com/nord-center-org/nord-tool-frontend/pull/381), [nord-center-infra-agent#261](https://github.com/nord-center-org/nord-center-infra-agent/pull/261) | 2026-12-18 |
| E07 | Mínimo privilégio dos agentes | GitHub, infra | em-andamento | zzNICK | `docs-spec-01-e07-minimo-privilegio` | — | 2026-12-18 |
| E08 | Steerings por tipo de classe | infra | concluida | zzNICK | `chore-spec-01-e08-steerings` | [nord-center-infra-agent#263](https://github.com/nord-center-org/nord-center-infra-agent/pull/263) | 2026-12-18 |
<<<<<<< HEAD
| E09 | Skills, comandos e scripts de verificação | infra, sql, backend, frontend | em-andamento | zzNICK | `chore-spec-01-e09-verificar` | — | 2026-12-18 |
| E10 | Padrões de código verificáveis e decisão sobre MapStruct | infra, backend | concluida | zzNICK | `chore-spec-01-e10-padroes` | [nord-tool-backend#206](https://github.com/nord-center-org/nord-tool-backend/pull/206), [nord-center-infra-agent#277](https://github.com/nord-center-org/nord-center-infra-agent/pull/277) | 2026-12-18 |
=======
| E09 | Skills, comandos e scripts de verificação | infra, sql, backend, frontend | concluida | zzNICK | `chore-spec-01-e09-verificar` | [nord-tool-scripts-sql#123](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/123), [nord-tool-backend#205](https://github.com/nord-center-org/nord-tool-backend/pull/205), [nord-tool-frontend#382](https://github.com/nord-center-org/nord-tool-frontend/pull/382), [nord-center-infra-agent#276](https://github.com/nord-center-org/nord-center-infra-agent/pull/276) | 2026-12-18 |
| E10 | Padrões de código verificáveis e decisão sobre MapStruct | infra, backend | em-andamento | zzNICK | `chore-spec-01-e10-padroes` | — | 2026-12-18 |
>>>>>>> origin/develop
