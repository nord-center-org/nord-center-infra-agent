# SPEC-20 — Privacidade e LGPD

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
| E02 | Aceite registrado (MVP) | sql, backend | em-andamento | zzNICK | `feature-spec-20-e02-aceite` | — | 2026-12-18 |
| E03 | Telas públicas e aceite (MVP) | frontend | planejada | — | — | — | — |
| E04 | Exportar meus dados (MVP) | backend | em-andamento | zzNICK | `feature-spec-20-e04-exportacao` | — | 2026-12-18 |
| E05 | Solicitar exclusão (MVP) | sql, backend | planejada | — | — | — | — |
| E06 | Telas de direitos do titular (MVP) | frontend | planejada | — | — | — | — |
| E07 | Suboperadores e provedores de IA | infra, backend | planejada | — | — | — | — |
| E08 | Retenção e expurgo automático | sql, backend | planejada | — | — | — | — |
| E09 | Registro de tratamento e plano de incidente | infra | planejada | — | — | — | — |
