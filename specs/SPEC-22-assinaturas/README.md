# SPEC-22 — Assinaturas: planos, cobrança, cancelamento, diretrizes e segurança · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-22 |
| Tipo | implementacao |
| Prioridade | MVP |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | SPEC-21 |
| Depende de | SPEC-21 (contas e limites), SPEC-12 itens 1 e 2 (senha forte e 2FA) e SPEC-20 parcial (termos e aceite). Gateway: Asaas, já decidido; o ADR registra a escolha no primeiro dia, e a conta (com CNPJ) precisa estar aprovada antes do início da integração. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-22 |

O módulo que vende e cobra o uso do NordTool.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | ADR do gateway e interface com gateway falso | infra, backend | bloqueada | — | — | — | — |
| E02 | Planos versionados e limites | sql, backend | bloqueada | — | — | — | — |
| E03 | Assinatura, fatura e ciclo de vida | sql, backend | bloqueada | — | — | — | — |
| E04 | Webhooks seguros e idempotentes | sql, backend | bloqueada | — | — | — | — |
| E05 | Integração com o Asaas no sandbox | backend | bloqueada | — | — | — | — |
| E06 | Troca de plano, arrependimento e cancelamento | backend | bloqueada | — | — | — | — |
| E07 | Atraso, suspensão e conciliação diária | backend | bloqueada | — | — | — | — |
| E08 | Termos da assinatura e aceite de quem contrata | backend, infra | bloqueada | — | — | — | — |
| E09 | Telas: planos, checkout e Assinatura | frontend | bloqueada | — | — | — | — |
| E10 | Ensaio no sandbox e virada para produção | backend, infra | bloqueada | — | — | — | — |
