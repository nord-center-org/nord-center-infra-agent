# Controle de projetos

| | |
|---|---|
| Slug | `controle-projetos` |
| Status | ativa |
| Versão atual | [v1](v1.md) |
| Repositórios | ver as versões |

## O que faz

Registro de para quem cada folha de projeto foi liberada, só com nomes ativos do TRC da obra, com reentregas (2ª, 3ª…) em destaque, histórico e dashboard por pessoa, equipe e disciplina.

## Regras de negócio vigentes

Ver [v1](v1.md).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-03 | Registro de para quem cada folha de projeto foi liberada, só com nomes ativos do TRC da obra, com reentregas (2ª, 3ª…) em destaque, histórico e dashboard por pessoa, equipe e disciplina. | `feature-controle-projetos` | sql#90, back#152, front#265 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-12-04 | `fix-controle-projetos-combobox` | O campo “Liberado para” mantém o foco na entrada, anuncia a sugestão destacada pelas setas e limpa a referência quando a lista some. Escape fecha as sugestões sem perder o formulário. Navegação, filtro, seleção e fechamento conferidos em 390 e 1280 px com TRC simulado; sem ensaio com leitor de tela nativo. | [front#296](https://github.com/nord-center-org/nord-tool-frontend/pull/296) |
