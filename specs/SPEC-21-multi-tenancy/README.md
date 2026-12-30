# SPEC-21 — Multi-tenancy: isolamento por empresa cliente · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-21 |
| Tipo | implementacao |
| Prioridade | MVP |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-03, SPEC-11 |
| Depende de | SPEC-11 (backup antes da migração de dados), SPEC-03 (versão nova) e o ADR da política de testes (SPEC-01). |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-21 |

Cada empresa cliente vira uma **conta**, e todo dado passa a pertencer a uma conta. Um usuário só enxerga os dados da conta em que está logado; nem um bug numa query deixa vazar dado de outro cliente. A spec também traz o cadastro self-service da empresa, os convites de usuários e os módulos liberados por conta.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md). Backend e SQL (E01 a E11) com a Helena; telas (E12 a E14) com o Bento.

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Conta, usuario_conta e conta ativa no token | sql, backend | planejada | — | — | — | — |
| E02 | Expandir: coluna da conta e preenchimento | sql | planejada | — | — | — | — |
| E03 | Guarda de isolamento entre contas | backend | planejada | — | — | — | — |
| E04 | Filtro da conta nas queries | backend | planejada | — | — | — | — |
| E05 | Contrair: NOT NULL, chaves e unicidade por conta | sql | planejada | — | — | — | — |
| E06 | RLS por conta | sql, backend | planejada | — | — | — | — |
| E07 | Arquivos, cache e logs por conta | backend | planejada | — | — | — | — |
| E08 | Papéis e backoffice com acesso de suporte | sql, backend | planejada | — | — | — | — |
| E09 | Cadastro da empresa e convites | sql, backend | planejada | — | — | — | — |
| E10 | Módulos, flags e limites por conta | sql, backend | planejada | — | — | — | — |
| E11 | Exportar, excluir e restaurar uma conta | backend, sql | planejada | — | — | — | — |
| E12 | Telas: troca de conta, administrador e acesso de suporte | frontend | planejada | — | — | — | — |
| E13 | Telas: cadastro da empresa, convites e primeira obra | frontend | planejada | — | — | — | — |
| E14 | Telas: módulos e limites por conta | frontend | planejada | — | — | — | — |
