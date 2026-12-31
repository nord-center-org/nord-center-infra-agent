# SPEC-23 — Plano gratuito: 15 minutos de uso por dia · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-23 |
| Tipo | implementacao |
| Prioridade | MVP |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-21, SPEC-22 |
| Depende de | SPEC-21 (contas e entitlements) e SPEC-22 (tabela de planos e fluxo de assinatura). O padrão de erro vem da SPEC-14 (base). |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-23 |

Um plano permanente e gratuito, com limite de uso diário medido no servidor e limites de tamanho. A empresa conhece o NordTool com os próprios dados e, quando assina, continua de onde parou.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Plano gratuito e limites de tamanho | sql, backend | bloqueada | — | — | — | — |
| E02 | Medição do minuto de uso | sql, backend | bloqueada | — | — | — | — |
| E03 | Bloqueio ao fim do tempo | backend | bloqueada | — | — | — | — |
| E04 | Defesas contra abuso | backend | bloqueada | — | — | — | — |
| E05 | Heartbeat, contador e tela de limite | frontend | bloqueada | — | — | — | — |
| E06 | Convite para assinar e métricas | backend, frontend | bloqueada | — | — | — | — |
