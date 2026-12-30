# SPEC-15 — Concorrência, consistência e cache · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-15 |
| Tipo | correcao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-03 |
| Depende de | SPEC-03. A parte de cache distribuído depende da SPEC-08; a outbox é a base da SPEC-19. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-15 |

Garantir que operações simultâneas e falhas parciais não gerem dado duplicado, perdido ou inconsistente. Estes tópicos vieram juntos porque têm a mesma raiz: duas coisas acontecendo ao mesmo tempo sobre o mesmo recurso. O cache entra aqui pelo mesmo motivo; mal feito, ele causa o próprio stampede e mostra dado velho.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Idempotência geral pela chave do pedido | sql, backend, frontend | bloqueada | — | — | — | — |
| E02 | Inventário das races e testes com Postgres real | backend | bloqueada | — | — | — | — |
| E03 | Races do Financeiro: venda de cotas e fechar mês | sql, backend | bloqueada | — | — | — | — |
| E04 | Races restantes: agente da Lugia e o inventário | sql, backend | bloqueada | — | — | — | — |
| E05 | Efeitos externos depois do commit | backend | bloqueada | — | — | — | — |
| E06 | Limite de tempo, novas tentativas e disjuntor | backend | bloqueada | — | — | — | — |
| E07 | Cache revisado, com renovação antes de vencer | backend | bloqueada | — | — | — | — |
| E08 | Cache entre réplicas | backend | bloqueada | — | — | — | — |
