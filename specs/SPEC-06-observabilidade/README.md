# SPEC-06 — Observabilidade · 0%

| Campo | Valor |
|---|---|
| ID | SPEC-06 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-18 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-03 (Spring Boot novo): só a E06 e a E07, marcadas `bloqueada`. Se encaixa com a SPEC-07, que fornece onde rodar coletores e probes. |
| Origem | NordTool — Plano de specs (26/11/2026), seção SPEC-06 |

Instrumentar backend e front para gerar métricas, logs estruturados e traces, e mandar tudo para uma ferramenta com dashboards e alertas. A recomendação é instrumentar com OpenTelemetry, que é neutro de fornecedor. Assim a escolha entre Grafana e Datadog vira configuração de destino e pode ser trocada sem mexer no código.

Detalhes em [spec.md](spec.md). O [plano de implementação](plano.md) foi aprovado; as decisões estão em [decisoes.md](decisoes.md).

## Etapas

<!-- Etapas definidas no plano de implementação. Status: planejada, bloqueada, em-andamento, concluida ou descartada. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Health check real (MVP) | backend | em-andamento | zzNICK | `feature-spec-06-e01-health` | — | 2026-12-18 |
| E02 | Escolha da ferramenta (MVP) | infra | em-andamento | zzNICK | `docs-spec-06-e02-ferramenta` | — | 2026-12-18 |
| E03 | Captura de erros no backend (MVP) | backend | em-andamento | zzNICK | `feature-spec-06-e03-erros-backend` | — | 2026-12-18 |
| E04 | Captura de erros no front (MVP) | frontend | em-andamento | zzNICK | `feature-spec-06-e04-erros-front` | — | 2026-12-18 |
| E05 | Alertas básicos (MVP) | infra | em-andamento | zzNICK | `docs-spec-06-e05-alertas` | — | 2026-12-18 |
| E06 | Logs em JSON, envio e guia de logs | backend, infra | bloqueada | — | — | — | — |
| E07 | Métricas, traces e dashboards | backend, frontend, infra | bloqueada | — | — | — | — |
| E08 | Acesso de leitura para o diagnóstico | infra | planejada | — | — | — | — |
