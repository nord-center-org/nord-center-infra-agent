# Base de interface

| | |
|---|---|
| Slug | `interface-base` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Repositórios | ver as versões |

## O que faz

Menu e cards do início com fonte única, busca no menu lateral e telas em largura total (v1). Alvo de toque de 40px no celular e no tablet, espaço livre para os botões flutuantes, componentes base de botão e seletor e o roteiro de padronização visual das telas (v2).

## Regras de negócio vigentes

Ver [v1](v1.md) e [v2](v2.md). Na v2: todo controle tem 40px no ponteiro grosso, exceto áreas com `data-denso`; botões novos usam `components/ui/Botao` e filtros de uma opção usam `components/ui/Segmentado`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-03 | Menu e cards do início com fonte única, busca no menu lateral e telas em largura total. | `feature-interface-base` | nord-tool-frontend#258 |
| [v2](v2.md) | 2026-12-05 | Revisão geral de layout e toque: regra de 40px no celular/tablet, espaço para SAC/Pix, `Botao` e `Segmentado`, Gravação 2×2 no celular, roteiro E1–E7 para o Nexus. | `feature-interface-base-v2` | nord-tool-frontend#301, nord-center-infra-agent#173 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-12-04 | `fix-interface-base-foco-menu` | VIS-05: o menu fechado deixa de receber Tab; Esc fecha e restaura foco ao botão de abrir. Sem alteração visual. | [frontend #297](https://github.com/nord-center-org/nord-tool-frontend/pull/297) |
