# SPEC-39 — Gestão financeira pessoal automática · 81%

<!-- Ficha da spec. A tabela de etapas é o estado que o CI confere; não mude o nome das colunas. Regras em policies/specs.md. -->

| Campo | Valor |
|---|---|
| ID | SPEC-39 |
| Tipo | implementacao |
| Prioridade | P1 |
| Plano | aprovado 2026-12-27 por zzNICK |
| Responsável pela spec | zzNICK |
| Bloqueada por | — |
| Depende de | SPEC-20 (inventário de dados pessoais, para registrar o extrato como dado financeiro); EscopoDono (dados por dono) já existe no backend. |
| Origem | Pedido de Nicolas (27/12/2026), módulo de gestão financeira na categoria Pessoal |

A Gestão financeira (`/gestao/financeiro`) passa a se alimentar sozinha: a pessoa anexa o extrato, o NordTool lança tudo, separa o que é recorrente, fecha o painel do mês, sugere quanto gastar e, na parte de investimentos, mostra o perfil, as opções que combinam com ele e qual ação da carteira está mais interessante para aportar agora, só como análise. Detalhes em [spec.md](spec.md), [plano.md](plano.md), [decisoes.md](decisoes.md) e [contexto/](contexto/).

## Etapas

<!-- Status: planejada, bloqueada, em-andamento, concluida ou descartada. Use — nas células vazias. Reserve com scripts/specs/specs.mjs pegar. -->

| Etapa | Título | Repositórios | Status | Responsável | Branch | PRs | Desde |
|---|---|---|---|---|---|---|---|
| E01 | Registro da feature e dados por dono | infra | concluida | zzNICK | `docs-spec-39-e01-registro` | [nord-center-infra-agent#409](https://github.com/nord-center-org/nord-center-infra-agent/pull/409), [nord-center-infra-agent#414](https://github.com/nord-center-org/nord-center-infra-agent/pull/414) | 2026-12-28 |
| E02 | Importação de extrato: dados e processamento seguro | sql, backend | concluida | zzNICK | `feature-spec-39-e02-importacao` | [nord-tool-scripts-sql#136](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/136), [nord-tool-backend#257](https://github.com/nord-center-org/nord-tool-backend/pull/257) | 2026-12-28 |
| E03 | Leitores de OFX, CSV e XLSX | backend | concluida | zzNICK | `feature-spec-39-e03-ofx-csv-xlsx` | [nord-tool-backend#258](https://github.com/nord-center-org/nord-tool-backend/pull/258) | 2026-12-28 |
| E04 | Leitor de PDF de extrato | backend, frontend | em-andamento | zzNICK | `feature-spec-39-e04-pdf` | — | 2026-12-28 |
| E05 | Categorização automática com regras aprendidas | sql, backend, frontend | concluida | zzNICK | `feature-spec-39-e05-categorias` | [nord-tool-scripts-sql#137](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/137), [nord-tool-backend#259](https://github.com/nord-center-org/nord-tool-backend/pull/259), [nord-tool-frontend#437](https://github.com/nord-center-org/nord-tool-frontend/pull/437) | 2026-12-28 |
| E06 | Tela de anexar extrato e desfazer importação | frontend | concluida | zzNICK | `feature-spec-39-e06-tela-anexar` | [nord-tool-frontend#436](https://github.com/nord-center-org/nord-tool-frontend/pull/436) | 2026-12-28 |
| E07 | Recorrentes de entrada e saída detectados | backend, frontend | concluida | zzNICK | `feature-spec-39-e07-recorrentes` | [nord-tool-backend#260](https://github.com/nord-center-org/nord-tool-backend/pull/260), [nord-tool-frontend#438](https://github.com/nord-center-org/nord-tool-frontend/pull/438) | 2026-12-28 |
| E08 | Painel de fechamento do mês automático | frontend | concluida | zzNICK | `feature-spec-39-e08-painel-mes` | [nord-tool-frontend#439](https://github.com/nord-center-org/nord-tool-frontend/pull/439) | 2026-12-28 |
| E09 | Análise do passado e gasto sugerido | backend, frontend | concluida | zzNICK | `feature-spec-39-e09-gasto-sugerido` | [nord-tool-backend#261](https://github.com/nord-center-org/nord-tool-backend/pull/261), [nord-tool-frontend#440](https://github.com/nord-center-org/nord-tool-frontend/pull/440) | 2026-12-28 |
| E10 | Perfil de investidor | sql, backend, frontend | em-andamento | zzNICK | `feature-spec-39-e10-perfil` | — | 2026-12-28 |
| E11 | Prospecção de investimentos pelo perfil | backend, frontend | concluida | zzNICK | `feature-spec-39-e11-prospeccao` | [nord-tool-backend#265](https://github.com/nord-center-org/nord-tool-backend/pull/265), [nord-tool-frontend#444](https://github.com/nord-center-org/nord-tool-frontend/pull/444) | 2026-12-28 |
| E12 | Carteira com cotação e melhor aporte agora | backend, frontend | em-andamento | zzNICK | `feature-spec-39-e12-melhor-aporte` | — | 2026-12-28 |
| E13 | Conferência contra o que já está lançado | sql, backend | concluida | zzNICK | `feature-spec-39-e13-conferencia` | [nord-tool-scripts-sql#139](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/139), [nord-tool-backend#266](https://github.com/nord-center-org/nord-tool-backend/pull/266) | 2026-12-28 |
| E14 | Transferência entre contas próprias | backend | concluida | zzNICK | `feature-spec-39-e14-transferencia` | [nord-tool-backend#267](https://github.com/nord-center-org/nord-tool-backend/pull/267) | 2026-12-28 |
| E15 | Categorias criadas a partir dos lançamentos | backend | concluida | zzNICK | `feature-spec-39-e15-categorias-novas` | [nord-tool-backend#268](https://github.com/nord-center-org/nord-tool-backend/pull/268) | 2026-12-28 |
| E16 | Anexar dentro do Financeiro e revisar o que foi achado | frontend | concluida | zzNICK | `feature-spec-39-e16-anexar-no-financeiro` | [nord-tool-frontend#445](https://github.com/nord-center-org/nord-tool-frontend/pull/445) | 2026-12-28 |
