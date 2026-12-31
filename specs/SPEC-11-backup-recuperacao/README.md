# SPEC-11 — Backup e recuperação do banco · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-11 |
| Tipo | implementacao |
| Prioridade | P0 |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | nada. Fazer antes da SPEC-03 e obrigatoriamente antes da SPEC-07. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-11 |

Cópias automáticas, criptografadas e guardadas em outro provedor, mais um teste periódico que prova que a restauração funciona. Backup que nunca foi restaurado não conta. É a primeira spec porque todas as outras mexem em dados, e a migração da SPEC-07 move o banco inteiro.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md). As etapas E01 a E04 são o item 1 do MVP.

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Dump diário criptografado fora do Railway (MVP) | sql, provedor do bucket, GitHub | em-andamento | zzNICK | `ci-spec-11-e01-dump-diario` | — | 2026-12-18 |
| E02 | Teste mensal de restauração (MVP) | sql, GitHub | em-andamento | zzNICK | `ci-spec-11-e02-teste-restauracao` | — | 2026-12-18 |
| E03 | Alertas mínimos de backup (MVP) | sql | em-andamento | zzNICK | `ci-spec-11-e03-alertas-backup` | — | 2026-12-18 |
| E04 | Metas, runbook e ensaio (MVP) | sql, infra | em-andamento | zzNICK | `docs-spec-11-e04-runbook` | — | 2026-12-18 |
