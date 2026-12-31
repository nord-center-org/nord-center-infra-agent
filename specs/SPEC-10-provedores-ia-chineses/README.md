# SPEC-10 — Provedores de IA chineses · 60%

| Campo | Valor |
|---|---|
| ID | SPEC-10 |
| Tipo | implementacao |
| Prioridade | P3 |
| Plano | aprovado 2026-12-19 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | nada para o teste via OpenRouter. A política de dados deve ser decidida antes de liberar para todos os usuários. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-10 |

Adicionar modelos como DeepSeek, Qwen (Alibaba), Kimi (Moonshot) e GLM (Zhipu) como opções na Lugia e nos agentes de código. O motivo costuma ser custo baixo e bom desempenho em código. A maioria desses provedores expõe API compatível com a da OpenAI, o que simplifica a integração; confirmar endpoint por endpoint.

Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md) e [contexto/](contexto/).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Levantamento dos endpoints do OpenRouter | infra | concluida | zzNICK | `docs-spec-10-e01-endpoints` | [nord-center-infra-agent#362](https://github.com/nord-center-org/nord-center-infra-agent/pull/362) | 2026-12-23 |
| E02 | Provedor genérico e lista fechada de endpoints | backend, frontend, infra | concluida | zzNICK | `feature-spec-10-e02-provedor-generico` | [nord-tool-backend#247](https://github.com/nord-center-org/nord-tool-backend/pull/247), [nord-tool-frontend#424](https://github.com/nord-center-org/nord-tool-frontend/pull/424) | 2026-12-24 |
| E03 | Regra de dados por provedor | backend, frontend, infra | em-andamento | zzNICK | `feature-spec-10-e03-regra-dados` | — | 2026-12-24 |
| E04 | Agentes de código | infra | concluida | zzNICK | `docs-spec-10-e04-agentes-codigo` | [nord-center-infra-agent#370](https://github.com/nord-center-org/nord-center-infra-agent/pull/370) | 2026-12-24 |
| E05 | Métricas por provedor | backend | bloqueada | — | — | — | — |
