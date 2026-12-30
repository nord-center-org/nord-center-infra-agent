# SPEC-05 — Testes e quality gates (front e back) · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-05 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-03 |
| Depende de | SPEC-03 (Node e Vite atualizados). |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-05 |

Levar para o front a mesma disciplina que o backend já tem: política escrita do que se testa, script que verifica a política, cobertura mínima bloqueante e análise estática bloqueante. Depois, somar testes de componente e um smoke E2E, que hoje não existem.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Vitest com descoberta automática | frontend | bloqueada | — | — | — | — |
| E02 | Política de testes do front e o script que a confere | frontend, infra | bloqueada | — | — | — | — |
| E03 | Cobertura bloqueante com resumo no CI | frontend | bloqueada | — | — | — | — |
| E04 | Testes de serviços, hooks e fluxos críticos | frontend | bloqueada | — | — | — | — |
| E05 | Análise estática bloqueante no front | frontend | bloqueada | — | — | — | — |
| E06 | Gates novos no backend | backend | bloqueada | — | — | — | — |
| E07 | Smoke E2E no merge em develop | frontend | bloqueada | — | — | — | — |
| E08 | Orçamento de bundle | frontend | bloqueada | — | — | — | — |
| E09 | Painel único de qualidade | backend, frontend | bloqueada | — | — | — | — |
