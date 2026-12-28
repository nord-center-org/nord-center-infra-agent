# SPEC-39 — Spec

**Origem:** pedido de Nicolas em 27/12/2026: módulo de gestão financeira, categoria Pessoal, em que o trabalho dele é só anexar o extrato.

## O que é

Hoje a Gestão financeira é preenchida à mão: cada lançamento, cada recorrência e cada fechamento. O pedido é inverter isso. A pessoa anexa o extrato do banco e o NordTool:

1. identifica cada movimentação e já faz os lançamentos, sem duplicar o que já existe;
2. separa os itens recorrentes de entrada e de saída e monta o painel de fechamento do mês sozinho;
3. analisa os meses passados e projeta os próximos, com um gasto sugerido por categoria;
4. numa aba de preferências de investimento, faz um questionário de perfil e, na prospecção, compara as opções que mais rendem para esse perfil;
5. numa aba de investimentos, mostra as ações da carteira com cotação atualizada e destaca qual delas está mais interessante para aportar naquele momento.

Tudo é análise. O NordTool não executa compra, venda ou aplicação, e não guarda dado real de extrato em PR, log ou teste.

## Situação atual (conferida no código em 2026-12-27)

| Ponto do pedido | Conferido | Observação |
|---|---|---|
| Módulo financeiro existe | confirmado | `pages/Financeiro.tsx` com abas Resumo, Painel, Extrato e Investimentos; módulo `FINANCEIRO` em `security/Modulo.java`; API `/api/v1/nord-tool/financeiro`. Sem pasta em `features/` (legado). |
| Lançamento automático a partir de extrato | não encontrado | A aba "Extrato" é a lista de lançamentos digitados. Não há upload, nem leitor de OFX, CSV ou PDF. O backend já tem Apache POI (XLSX) e `MultipartFile` em outros módulos. |
| Recorrentes | diferente | Existem recorrências cadastradas à mão (`FinanceiroRecorrencia*`) e a geração dos lançamentos do mês (`/recorrencias/gerar/{competencia}`). Nada detecta recorrência no histórico. |
| Fechamento do mês | diferente | `FinanceiroProjecaoService.fechar` grava o saldo real, trava o mês e gera os fixos do mês seguinte. O fechamento é manual e o painel (`DashboardTab`, `PainelMes`) já existe. |
| Análise do passado e projeção | diferente | Há projeção do mês corrente e futuros pelas recorrências e estimativas. Não há gasto sugerido por categoria nem análise de tendência. |
| Perfil de investidor | não encontrado | Nenhum questionário nem preferência guardada. |
| Prospecção de investimentos | não encontrado | Nenhuma comparação de produtos ou taxas. |
| Carteira e cotação | diferente | `FinanceiroInvestimento*`: ativos, operações, proventos e sincronização; cotação pela brapi.dev no plano gratuito (`BrapiCotacaoProvider`, `NORD_COTACAO_TOKEN`, cache de 60 s). Não há indicador de "melhor aporte". |
| Dados por pessoa | diferente | `EscopoDono`: os perfis da equipe veem os dados da equipe (dono nulo); só o perfil Básico vê os próprios, atrás de `nord.dados.por.dono.basico.habilitado`. Categoria Pessoal pede dados por dono (features/acessos v4 já anotava isso). |
| Cotação em tempo real grátis | diferente | A brapi tem atraso mínimo de 15 minutos em todos os planos e, no gratuito, atualiza a cada 30 minutos; nenhum plano público é tempo real (FAQ da brapi, conferida em 27/12/2026). |

## O que fazer

1. Registrar a feature `gestao-financeira` (v1 retroativo) e entregar o pedido como v2; dados da parte pessoal por dono.
2. Importar extrato (OFX, CSV, XLSX e PDF) com lançamento automático, sem duplicar, e desfazer a importação inteira.
3. Categorizar sozinho e aprender com cada correção.
4. Detectar recorrentes de entrada e saída e gerar o painel do mês.
5. Analisar os meses anteriores e sugerir o gasto do mês seguinte por categoria.
6. Perfil de investidor, prospecção pelo perfil e carteira com o melhor aporte do momento, só como análise.
7. Ler o extrato como um contador (pedido de 28/12/2026): conferir cada movimentação contra o que já está lançado, inclusive à mão, e não duplicar; separar a mesma compra lançada duas vezes de duas compras iguais legítimas; reconhecer transferência entre contas próprias cruzando extratos de bancos diferentes, que não conta como gasto nem como receita; criar as categorias a partir dos lançamentos; anexar o extrato como opção dentro do Financeiro, sem aba própria; e se adaptar a cada novo extrato.

## Critérios de aceite

- [ ] Anexar um extrato fictício em OFX, CSV, XLSX e PDF lança todas as movimentações uma vez; anexar o mesmo arquivo de novo não duplica nada.
- [ ] "Desfazer importação" remove exatamente os lançamentos daquela importação.
- [ ] O arquivo original não fica gravado no servidor depois do processamento (ou fica só pelo prazo da P5), e nenhum valor de extrato aparece em log.
- [ ] Movimentações que se repetem por 3 meses aparecem como recorrentes, separadas em entrada e saída.
- [ ] O painel do mês fecha os números sozinho a cada importação.
- [ ] Gasto sugerido por categoria com base nos últimos meses, com a conta explicada na tela.
- [ ] Questionário de perfil grava o perfil; a prospecção só mostra opções compatíveis, com aviso de que não é recomendação.
- [ ] Carteira mostra cotação com a hora da última atualização e o atraso escrito, e destaca a ação com melhor aporte pelo critério da P9.
- [ ] Nada no módulo executa operação financeira.
- [ ] Um extrato fictício de outro banco com a mesma transferência é pareado com o primeiro e os dois lados saem dos totais de entrada e saída.
- [ ] Um lançamento manual igual a uma movimentação do extrato não se repete; duas compras iguais no mesmo extrato entram as duas; uma parecida fica marcada para revisar.
- [ ] Uma movimentação sem categoria conhecida cria a categoria sozinha quando o tipo de gasto é reconhecido.
- [ ] Testes só com dados fictícios.

## Depende de

SPEC-20 para o inventário de dados pessoais (o extrato entra como dado financeiro). Não depende da SPEC-21: os dados por dono usam o `EscopoDono` que já existe.

## Prazo estimado

Cerca de 18 dias úteis (140 horas), em 16 etapas (E13 a E16 entraram em 28/12/2026, ver D6).
