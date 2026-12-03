# Desenvolvimento acadêmico

| | |
|---|---|
| Slug | `academico` |
| Status | ativa |
| Versão atual | [v1](v1.md) |
| Repositórios | sql, backend, frontend |

## O que faz

Organizador de cursos: matérias por semestre, material do Bloco de notas com etiqueta da matéria e provas/entregas sincronizadas com o Cronograma semanal

## Regras de negócio vigentes

| RN | Regra |
|---|---|
| RN-01 | Cada pessoa só vê e altera os próprios cursos. `ACADEMICO` com LEITURA vê, com ESCRITA altera. |
| RN-02 | No máximo 30 cursos por pessoa. |
| RN-03 | Semestre de 1 a 20 (opcional). As matérias aparecem agrupadas por semestre, e as sem semestre ficam no fim. |
| RN-04 | O material da matéria são os itens do Bloco de notas com a etiqueta dela. Excluir a matéria ou o curso não apaga esses itens. |
| RN-05 | Criar material na matéria exige `BLOCO_NOTAS` com ESCRITA e segue os limites do Bloco. |
| RN-06 | Toda prova, entrega ou trabalho vira uma demanda Acadêmica no Cronograma semanal, a menos que a pessoa desmarque. A data e o status lidos vêm do cronograma. |
| RN-07 | Excluir a prova, a matéria ou o curso tira as demandas ligadas do cronograma. |

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-03 | Organizador de cursos: matérias por semestre, material do Bloco de notas com etiqueta da matéria e provas/entregas sincronizadas com o Cronograma semanal | `feature-academico` | sql#95, backend#158, frontend#274 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
