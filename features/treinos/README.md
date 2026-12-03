# Treinos

| | |
|---|---|
| Slug | `treinos` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Gestão Individual → Treinos (`/gestao/treinos`, subabas `?aba=dieta` e `?aba=medidas`) |

## O que faz

Área pessoal de condicionamento físico, em três subabas:
- **Treino**: fichas de exercícios, treino do dia, modo treino e histórico, com a faixa do mês.
- **Dieta**: calculadora, metas, pratos, receitas e o painel do dia.
- **Medidas corporais**: peso e circunferências, com gráfico e % de gordura estimado.

## Regras de negócio vigentes

- **RN-01** Dado pessoal: cada pessoa só vê e altera o que é seu. Ver exige o módulo `TREINOS` com LEITURA; alterar, com ESCRITA. Um registro de outra pessoa responde como não encontrado. _(v1, v2)_
- **RN-02** A ficha tem nome, dias da semana, observação, ativo e exercícios com séries (1–20), repetições, carga e descanso (0–900 s). Alterar exige `nrVersao` (conflito se mudou). Excluir a ficha mantém as sessões, sem o vínculo. _(v1)_
- **RN-03** "Treino de hoje" mostra as fichas ativas marcadas para o dia da semana. O modo treino registra a sessão; "atualizar cargas" leva a carga usada para a ficha. _(v1)_
- **RN-04** A faixa do mês mostra todos os dias, e os dias futuros não podem ser marcados.
  - Tocar num dia marca o treino feito: registra uma sessão sem exercícios, com a ficha escolhida (as do dia da semana aparecem primeiro).
  - Também dá para desmarcar, o que apaga a sessão, com confirmação.
  - O resumo mostra os dias treinados no mês e a sequência atual de dias seguidos. Hoje ainda sem treino não quebra a sequência. _(v2)_
- **RN-05** Calculadora:
  - Entradas: peso (20–400 kg), altura (100–250 cm), idade (14–100), sexo, peso desejado, treinos por semana (sugerem o nível) e nível de atividade.
  - Taxa basal pela fórmula de Mifflin-St Jeor; gasto do dia = basal × fator do nível (1,2 a 1,9).
  - Objetivo pelo peso desejado (diferença maior que 0,5 kg).
  - Meta de calorias: −20% para perder (nunca abaixo da basal), +10% para ganhar.
  - Macros: proteína 2 g/kg (1,6 para manter), gordura 0,9 g/kg e carboidrato no restante.
  - Cada meta manual substitui a calculada. _(v2)_
- **RN-06** Prato do dia:
  - nome e de 1 a 60 alimentos, cada um com gramas, kcal e macros;
  - a tabela fixa de alimentos (por 100 g, aproximada) preenche os macros, e mudar a quantidade reescala;
  - os totais somam sozinhos.
  - "Salvar também como receita" guarda o prato para "Lançar" em outro dia. _(v2)_
- **RN-07** O painel do dia mostra consumido × meta de calorias e de cada macro, com quanto falta ou quanto passou. Pratos de até 62 dias por consulta. _(v2)_
- **RN-08** Medidas corporais:
  - Um registro por dia, com peso, pescoço, cintura, quadril, peito, braço e coxa (faixas validadas); lançar de novo no mesmo dia substitui.
  - É preciso pelo menos uma medida, e a data não pode ser no futuro.
  - Há gráficos de peso e de % de gordura, um eixo cada. _(v2)_
- **RN-09** O % de gordura é calculado pela fórmula da Marinha dos EUA: o homem usa cintura e pescoço; a mulher, cintura, quadril e pescoço; ambos com a altura da Calculadora ou, sem ela, a informada no aparelho.
  - A tela mostra a massa gorda e a magra.
  - A tela avisa que é estimativa de referência, não bioimpedância.
  - Medidas que não fecham não geram número. _(v2)_

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-10-22 | Fichas, treino do dia, modo treino e histórico (retroativa) | — | anteriores ao registro |
| [v2](v2.md) | 2026-12-03 | Subabas Treino (faixa do mês), Dieta (calculadora, macros, pratos, receitas, painel) e Medidas corporais (gráfico e % de gordura estimado) | `feature-treinos-v2` | [sql#94](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/94), [backend#157](https://github.com/nord-center-org/nord-tool-backend/pull/157), [frontend#273](https://github.com/nord-center-org/nord-tool-frontend/pull/273), infra (este PR) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
