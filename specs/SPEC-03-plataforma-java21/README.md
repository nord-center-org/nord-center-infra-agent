# SPEC-03 — Atualização de plataforma e vulnerabilidades bloqueantes · 50%

| Campo | Valor |
|---|---|
| ID | SPEC-03 |
| Tipo | correcao |
| Prioridade | P0 |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-01 (tamanho de PR). Deve vir antes das SPEC-04, 06, 07, 09, 12, 14 e 15, que já assumem a versão nova. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-03 |

Levar backend e frontend para versões com suporte de segurança. Depois disso, o scan de vulnerabilidades deixa de só alertar e passa a bloquear merge e deploy. As duas coisas andam juntas: hoje o scan não bloqueia justamente porque a versão do Spring tem CVEs sem correção.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md). Backend (E01 a E05) com a Helena; frontend (E06 a E10) com o Bento.

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Java 21 no Spring Boot 2.7 | backend | em-andamento | zzNICK | `chore-spec-03-e01-java21` | — | 2026-12-18 |
| E02 | jjwt 0.12 | backend | concluida | zzNICK | `chore-spec-03-e02-jjwt-012` | [nord-tool-backend#210](https://github.com/nord-center-org/nord-tool-backend/pull/210) | 2026-12-18 |
| E03 | Spring Boot 3.5 e Jakarta | backend | concluida | zzNICK | `chore-spec-03-e03-boot35` | [nord-tool-backend#215](https://github.com/nord-center-org/nord-tool-backend/pull/215) | 2026-12-28 |
| E04 | Spring Boot 4.x e Jackson 3 | backend | em-andamento | zzNICK | `chore-spec-03-e04-boot4` | — | 2026-12-18 |
| E05 | Gates bloqueantes no backend | backend | em-andamento | zzNICK | `ci-spec-03-e05-gates-backend` | — | 2026-12-18 |
| E06 | Node 24, npm ci, nginx sem root e Dependabot | frontend | concluida | zzNICK | `chore-spec-03-e06-node24-nginx` | [nord-tool-frontend#383](https://github.com/nord-center-org/nord-tool-frontend/pull/383) | 2026-12-28 |
| E07 | Fim dos resíduos do Mocha | frontend | concluida | zzNICK | `chore-spec-03-e07-sem-mocha` | [nord-tool-frontend#384](https://github.com/nord-center-org/nord-tool-frontend/pull/384) | 2026-12-18 |
| E08 | Troca do xlsx | frontend | em-andamento | zzNICK | `chore-spec-03-e08-xlsx` | — | 2026-12-18 |
| E09 | Dependências com major atrasado | frontend | concluida | zzNICK | `chore-spec-03-e09-dependencias` | [nord-tool-frontend#404](https://github.com/nord-center-org/nord-tool-frontend/pull/404) | 2026-12-18 |
| E10 | Gates bloqueantes no frontend | frontend | em-andamento | zzNICK | `ci-spec-03-e10-gates-frontend` | — | 2026-12-18 |
