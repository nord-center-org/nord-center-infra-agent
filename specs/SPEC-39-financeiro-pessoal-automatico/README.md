# SPEC-39 — Gestão financeira pessoal automática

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
| E01 | Registro da feature e dados por dono | infra | planejada | — | — | — | — |
| E02 | Importação de extrato: dados e processamento seguro | sql, backend | planejada | — | — | — | — |
| E03 | Leitores de OFX, CSV e XLSX | backend | planejada | — | — | — | — |
| E04 | Leitor de PDF de extrato | backend | planejada | — | — | — | — |
| E05 | Categorização automática com regras aprendidas | sql, backend | planejada | — | — | — | — |
| E06 | Tela de anexar extrato e desfazer importação | frontend | planejada | — | — | — | — |
| E07 | Recorrentes de entrada e saída detectados | backend, frontend | planejada | — | — | — | — |
| E08 | Painel de fechamento do mês automático | backend, frontend | planejada | — | — | — | — |
| E09 | Análise do passado e gasto sugerido | backend, frontend | planejada | — | — | — | — |
| E10 | Perfil de investidor | sql, backend, frontend | planejada | — | — | — | — |
| E11 | Prospecção de investimentos pelo perfil | backend, frontend | planejada | — | — | — | — |
| E12 | Carteira com cotação e melhor aporte agora | backend, frontend | planejada | — | — | — | — |
