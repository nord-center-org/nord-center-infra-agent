# SPEC-20 — Privacidade e LGPD · 33%

| Campo | Valor |
|---|---|
| ID | SPEC-20 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | nada para as políticas e o aceite. A exportação se beneficia da SPEC-19, e o cookie da SPEC-12 entra na política de cookies. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-20 |

Publicar as políticas e dar ao usuário os direitos previstos na LGPD: saber o que é guardado, exportar, corrigir e excluir. O sistema também passa a apagar sozinho o que não precisa mais guardar. A parte técnica cabe ao dev; o texto das políticas deve ser validado por alguém da área jurídica.

Detalhes em [spec.md](spec.md). Plano de implementação em [plano.md](plano.md), decisões e perguntas em [decisoes.md](decisoes.md) e contexto por repositório em [contexto/](contexto/). E01 a E06 são o item 13 do MVP: plataforma com a Helena (E01, E02, E04, E05) e telas com o Bento (E03, E06).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Inventário de dados e rascunho dos textos (MVP) | infra | em-andamento | zzNICK | `docs-spec-20-e01-textos` | — | 2026-12-18 |
| E02 | Aceite registrado (MVP) | sql, backend | concluida | zzNICK | `feature-spec-20-e02-aceite` | [nord-tool-scripts-sql#124](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/124), [nord-tool-backend#222](https://github.com/nord-center-org/nord-tool-backend/pull/222) | 2026-12-18 |
| E03 | Telas públicas e aceite (MVP) | frontend | planejada | — | — | — | — |
| E04 | Exportar meus dados (MVP) | backend | concluida | zzNICK | `feature-spec-20-e04-exportacao` | [nord-tool-scripts-sql#125](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/125), [nord-tool-backend#223](https://github.com/nord-center-org/nord-tool-backend/pull/223), [nord-tool-backend#224](https://github.com/nord-center-org/nord-tool-backend/pull/224), [nord-tool-backend#225](https://github.com/nord-center-org/nord-tool-backend/pull/225), [nord-tool-backend#226](https://github.com/nord-center-org/nord-tool-backend/pull/226) | 2026-12-18 |
| E05 | Solicitar exclusão (MVP) | sql, backend | concluida | zzNICK | `feature-spec-20-e05-exclusao` | [nord-tool-scripts-sql#126](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/126), [nord-tool-backend#227](https://github.com/nord-center-org/nord-tool-backend/pull/227), [nord-tool-backend#228](https://github.com/nord-center-org/nord-tool-backend/pull/228) | 2026-12-18 |
| E06 | Telas de direitos do titular (MVP) | frontend | em-andamento | zzNICK | `feature-spec-20-e06-direitos` | — | 2026-12-18 |
| E07 | Suboperadores e provedores de IA | infra, backend | em-andamento | zzNICK | `chore-spec-20-e07-suboperadores` | — | 2026-12-18 |
| E08 | Retenção e expurgo automático | sql, backend | em-andamento | zzNICK | `feature-spec-20-e08-retencao` | — | 2026-12-19 |
| E09 | Registro de tratamento e plano de incidente | infra | em-andamento | zzNICK | `docs-spec-20-e09-registro` | — | 2026-12-19 |
