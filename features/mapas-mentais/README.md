# Mapas mentais e Fluxo de atividades

| | |
|---|---|
| Slug | `mapas-mentais` |
| Status | ativa |
| Versão atual | [v1](v1.md) |
| Repositórios | sql, backend, frontend |

## O que faz

Editor de mapas mentais (Ferramentas) e Fluxo de atividades da equipe com etapas no Cronograma semanal

## Regras de negócio vigentes

| RN | Regra |
|---|---|
| RN-01 | Mapas de Ferramentas (LIVRE) são pessoais: só o dono vê e altera. `MAPAS_MENTAIS` com LEITURA vê, com ESCRITA cria e altera. |
| RN-02 | Fluxos de atividades (FLUXO) são da equipe: `FLUXO_ATIVIDADES` com LEITURA vê todos, com ESCRITA cria e altera; apagar o fluxo de outra pessoa exige ADMIN. |
| RN-03 | Salvar exige a versão aberta (`nrVersao`); se o mapa mudou em outro lugar, nada é sobrescrito e a tela oferece recarregar. |
| RN-04 | Até 200 mapas por pessoa e 2 MB por mapa. |
| RN-05 | Toda etapa de um fluxo com prazo é um item do Cronograma semanal do dono do fluxo (categoria Engenharia); o mapa manda no nome, prazo e status, e tirar o prazo, o nó ou o fluxo apaga o item. |
| RN-06 | O Editor de imagem de Ferramentas usa o acesso do Bloco de notas. |

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-03 | Editor de mapas mentais (Ferramentas) e Fluxo de atividades da equipe com etapas no Cronograma semanal | `feature-mapas-mentais` | sql#96, sql#97, backend#159, frontend#275 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
