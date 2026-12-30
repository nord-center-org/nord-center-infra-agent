# SPEC-38 — E-mail transacional · 33%

| Campo | Valor |
|---|---|
| ID | SPEC-38 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | nada. |
| Origem | Plano unificado do NordTool (dezembro de 2026), Pergunta de Nicolas depois da rodada 6 |

Sair do envio por SMTP com senha de app do Gmail para um provedor de e-mail transacional no plano gratuito, com remetente no domínio do NordTool (SPF, DKIM e DMARC), modelos com a marca para cada aviso (cadastro, redefinição, convite, cobrança, atraso, renovação, cancelamento, aparelho novo, nota fiscal), envio pela fila e descadastro nas mensagens de divulgação..

Detalhes em [spec.md](spec.md). **Proposta, ainda sem plano de implementação.** Veio do plano unificado ([../plano-unificado/README.md](../plano-unificado/README.md)) e entra no plano de specs depois da aprovação do responsável. Quem pegar esta spec monta primeiro o `plano.md`, o `decisoes.md` e o `contexto/`, pelos modelos de [templates/spec/](../../templates/spec/), e pede a aprovação antes de qualquer código ([policies/specs.md](../../policies/specs.md), seção 3).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Fila de envio e interface trocável | sql, backend | concluida | zzNICK | `feature-spec-38-e01-fila` | [nord-tool-scripts-sql#127](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/127), [nord-tool-backend#229](https://github.com/nord-center-org/nord-tool-backend/pull/229), [nord-tool-backend#230](https://github.com/nord-center-org/nord-tool-backend/pull/230) | 2026-12-18 |
| E02 | Modelos com a marca | backend | concluida | zzNICK | `feature-spec-38-e02-modelos` | [nord-tool-backend#231](https://github.com/nord-center-org/nord-tool-backend/pull/231), [nord-tool-backend#232](https://github.com/nord-center-org/nord-tool-backend/pull/232) | 2026-12-18 |
| E03 | Escolha do provedor | infra | em-andamento | zzNICK | `docs-spec-38-e03-provedor` | — | 2026-12-18 |
| E04 | Adaptador do provedor | backend | em-andamento | zzNICK | `feature-spec-38-e04-adaptador` | — | 2026-12-18 |
| E05 | Domínio, SPF, DKIM e DMARC | infra, backend | em-andamento | zzNICK | `chore-spec-38-e05-dominio` | — | 2026-12-18 |
| E06 | Descadastro nas mensagens de divulgação | sql, backend, frontend | planejada | — | — | — | — |
