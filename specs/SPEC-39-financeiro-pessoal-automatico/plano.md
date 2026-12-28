# SPEC-39 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-27 por zzNICK, pelas recomendações (campo `Plano` da [ficha](README.md)).

## Visão geral

| Etapa | Itens da spec | Repositórios | Dono | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Registro da feature e dados por dono | 1 | infra | Helena | 2–3 h | P1 |
| E02 Importação de extrato: dados e processamento seguro | 2 | sql, backend | Helena | 10–12 h | E01, P4, P5 |
| E03 Leitores de OFX, CSV e XLSX | 2 | backend | Helena | 10–12 h | E02, P2 |
| E04 Leitor de PDF de extrato | 2 | backend, frontend | Helena | 8–10 h | E02, P3 |
| E05 Categorização automática com regras aprendidas | 3 | sql, backend, frontend | Helena | 8–10 h | E02 |
| E06 Tela de anexar extrato e desfazer importação | 2, 3 | frontend | Helena | 8–10 h | E03, E05 |
| E07 Recorrentes de entrada e saída detectados | 4 | backend, frontend | Helena | 8–10 h | E05 |
| E08 Painel de fechamento do mês automático | 4 | frontend | Helena | 6–8 h | E07, P6 |
| E09 Análise do passado e gasto sugerido | 5 | backend, frontend | Helena | 8–10 h | E07 |
| E10 Perfil de investidor | 6 | sql, backend, frontend | Helena | 8–10 h | E01, P8 |
| E11 Prospecção de investimentos pelo perfil | 6 | backend, frontend | Helena | 10–12 h | E10, P8 |
| E12 Carteira com cotação e melhor aporte agora | 6 | backend, frontend | Helena | 8–10 h | E01, P7, P9 |
| E13 Conferência contra o que já está lançado | 7 | sql, backend | Helena | 8–10 h | E02, P11 |
| E14 Transferência entre contas próprias | 7 | backend | Helena | 6–8 h | E13, P12 |
| E15 Categorias criadas a partir dos lançamentos | 7 | backend | Helena | 4–6 h | E05, P13 |
| E16 Anexar dentro do Financeiro e revisar o que foi achado | 7 | frontend | Helena | 6–8 h | E13, E14, E15 |

**Ordem e paralelismo:**

- **Caminho do extrato:** E01 → E02 → (E03, E04 e E05 em paralelo, cada uma em arquivos próprios) → E06 → E07 → (E08 e E09).
- **Leitura como contador (D6):** E13 → (E14 e E15) → E16. Pedido de 28/12/2026 depois da primeira entrega.
- **Caminho dos investimentos:** E10 → E11, e a E12 anda sozinha depois da E01. Pode correr junto com o caminho do extrato.
- **Telas:** as telas desta spec são da própria Gestão financeira e ficam com a Helena. O Bento segue nos jogos; se ele assumir telas no futuro, a divisão fica registrada em [divisao-do-trabalho.md](../plano-unificado/divisao-do-trabalho.md), sem duplicar.
- **Cada etapa** sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03), na ordem SQL → backend → frontend → infra.
- **Dados reais:** nenhum extrato real entra em PR, teste, log ou fixture. Os testes usam arquivos fictícios gerados no próprio teste (bancos, nomes e valores inventados).

## E01 — Registro da feature e dados por dono

Cria `features/gestao-financeira/` com a ficha e o `v1.md` retroativo (o que o código faz hoje, decisões antigas como "não registrada") e a `v2.md` com este pedido (policies/features.md, "Feature existente sem pasta"). Na parte de dados, as tabelas novas desta spec (importação, regras, perfil) usam o mesmo escopo de dono do módulo (`id_usuario_dono` pelo `JdbcComDono`), conforme a P1 e a D5. Os dados de equipe de hoje continuam como estão.

**Execução:**

1. 🤖 infra: `features/gestao-financeira/README.md`, `v1.md` (retroativo) e `v2.md`; linha no índice de features; registro do extrato no inventário de dados da SPEC-20 (`specs/SPEC-20-privacidade-lgpd/inventario-dados.md`).
2. 🤖 infra: confirmar no contexto que o escopo `JdbcComDono` já cobre a Gestão financeira (D5); as colunas `id_usuario_dono` das tabelas novas entram nas etapas que as criam.

**Aceite:** a ficha da feature existe e aponta para esta spec.

## E02 — Importação de extrato: dados e processamento seguro

Tabela `financeiro_importacao` (dono, data, banco detectado, formato, quantidade, situação, hash do arquivo) e coluna `id_importacao` + `cd_hash_linha` no lançamento. O hash da linha (data, valor, descrição normalizada, conta) evita duplicar quando o mesmo extrato ou um período sobreposto é anexado de novo. O arquivo é lido em memória, com limite de tamanho, tipo conferido pelo conteúdo e não pela extensão, e não é gravado (P5). Lançamentos entram já como importados e realizados (P4). "Desfazer importação" apaga só os lançamentos daquela importação, se o mês não estiver fechado.

**Execução:**

1. 🤖 sql: DDL da `financeiro_importacao`, colunas novas no lançamento e índice único por dono + hash.
2. 🤖 backend: `POST /financeiro/importacoes` (multipart), `GET /financeiro/importacoes`, `DELETE /financeiro/importacoes/{id}`; porta `LeitorExtrato` (uma implementação por formato nas E03 e E04); log só com contagens, nunca com descrição ou valor; testes com arquivo fictício.

**Aceite:** importar duas vezes o mesmo arquivo fictício gera os lançamentos uma vez; desfazer remove só eles; o log do teste não tem valor nem descrição.

## E03 — Leitores de OFX, CSV e XLSX

OFX é o formato padrão que quase todo banco exporta e já traz data, valor, tipo e um identificador da transação (FITID), que vira o hash. CSV e XLSX variam por banco: um leitor genérico detecta as colunas pelo cabeçalho (data, descrição, valor ou crédito/débito, saldo) e aceita perfis prontos para os bancos que ele usa (P2). XLSX usa o Apache POI que já está no backend.

**Execução:**

1. 🤖 backend: `LeitorOfx` (SGML e XML), `LeitorCsv` (separador, decimal e codificação detectados), `LeitorXlsx`; perfis de banco em configuração versionada; testes com arquivos fictícios gerados no teste.

**Aceite:** um OFX, um CSV e um XLSX fictícios de cada perfil viram as mesmas movimentações esperadas.

## E04 — Leitor de PDF de extrato

PDF é o formato mais comum para quem baixa pelo app do banco, e o mais difícil: precisa extrair o texto e reconhecer as linhas por perfil de banco. Entra a biblioteca Apache PDFBox (Apache 2.0, roda no servidor, sem serviço externo). PDF escaneado (só imagem) é recusado com aviso para baixar o OFX. Usar IA para ler o que o leitor não entender depende da P3.

**Execução:**

1. 🤖 backend: dependência `pdfbox` no `pom.xml`, `LeitorPdf` com perfis de banco e teste com PDF fictício gerado no próprio teste.
2. 👤 **Nicolas:** anexar, no NordTool de develop, um extrato real em PDF de cada banco que usa e dizer se as movimentações bateram (o arquivo nunca vai para o repositório). Conferir: a importação aparece na lista com a quantidade certa. **Confirmado:** pendente
3. 🤖 backend: ajustar os perfis pelo que ele relatar (só a regra, sem copiar dado do extrato).

**Aceite:** PDFs fictícios dos perfis lidos certo; o teste real do passo 2 confirmado.

## E05 — Categorização automática com regras aprendidas

Cada movimentação recebe categoria por regras na ordem: regra da própria pessoa (aprendida), palavras-chave padrão (mercado, combustível, salário, Pix recebido…), e "A classificar" quando nada bate. Quando a pessoa troca a categoria de um lançamento importado, o NordTool pergunta se vale para os próximos com a mesma descrição e grava a regra (`financeiro_regra_categoria`, por dono).

**Execução:**

1. 🤖 sql: DDL da `financeiro_regra_categoria`.
2. 🤖 backend: `CategorizadorExtrato`, regras padrão versionadas, endpoint para criar regra a partir de uma correção; testes com descrições fictícias.

**Aceite:** depois de corrigir uma vez, a mesma descrição numa nova importação já vem com a categoria certa.

## E06 — Tela de anexar extrato e desfazer importação

Botão "Anexar extrato" na Gestão financeira (aceita arrastar o arquivo e, no celular, escolher do aparelho). Depois do envio, mostra o resumo: quantas movimentações entraram, quantas já existiam, quantas ficaram "A classificar", com atalho para elas. Lista de importações com "Desfazer". Atualiza as novidades da tela inicial (policies/novidades.md) e o APK, se a tela do app mudar (policies/app-android.md).

**Execução:**

1. 🤖 frontend: componente de anexo, resumo da importação, lista com desfazer, testes de componente com dados fictícios, novidade.

**Aceite:** anexar um arquivo fictício no develop mostra o resumo e os lançamentos na aba Extrato; desfazer limpa.

## E07 — Recorrentes de entrada e saída detectados

Analisa o histórico do dono: descrição parecida, valor estável (até ±10%) e intervalo mensal em pelo menos 3 meses vira recorrente sugerido, separado em entrada (salário, aluguel recebido) e saída (aluguel, assinaturas, contas). Um toque confirma e cria a recorrência que já existe hoje (`FinanceiroRecorrencia`), que passa a gerar os fixos do mês.

**Execução:**

1. 🤖 backend: `DetectorRecorrencia` e `GET /financeiro/recorrencias/sugeridas`; testes com históricos fictícios.
2. 🤖 frontend: bloco "Recorrentes encontrados" no Resumo, com entrada e saída separadas e confirmar ou ignorar.

**Aceite:** um histórico fictício de 4 meses com 3 contas fixas e 1 salário mostra as 4 sugestões, nos lados certos.

## E08 — Painel de fechamento do mês automático

O painel do mês (`DashboardTab`, `PainelMes`) se recalcula a cada importação: entradas, saídas, recorrentes x variáveis, maiores categorias, comparação com o mês anterior e saldo. No primeiro dia útil do mês seguinte (ou quando o extrato já cobre o mês inteiro), o NordTool avisa que o mês está pronto para fechar. Fechar continua sendo a ação que trava o mês, conforme a P6.

**Execução:**

1. 🤖 backend: resumo de fechamento com recorrentes x variáveis e aviso de mês pronto (job diário já existente em `AgendamentoConfig`).
2. 🤖 frontend: painel com os blocos novos e o aviso.

**Aceite:** com extrato fictício de um mês inteiro, o painel mostra todos os blocos e o aviso aparece.

## E09 — Análise do passado e gasto sugerido

Para cada categoria de saída: média e mediana dos últimos 3 e 6 meses, tendência (subindo, estável, caindo) e meses fora da curva. O gasto sugerido do mês seguinte é a mediana de 6 meses, ajustada para que o total caiba nas entradas recorrentes menos uma reserva (percentual da P10, padrão 10%). A tela mostra a conta de cada sugestão, sem caixa-preta.

**Execução:**

1. 🤖 backend: `AnaliseFinanceira` e `GET /financeiro/analise/{competencia}`; testes com séries fictícias.
2. 🤖 frontend: bloco "Próximo mês" na projeção, com sugerido x projetado por categoria.

**Aceite:** com 6 meses fictícios, os sugeridos batem com o cálculo manual do teste e a soma cabe nas entradas.

## E10 — Perfil de investidor

Aba "Preferências de investimento" com um questionário curto (objetivo, prazo, reserva de emergência, reação a perdas, experiência, renda comprometida), no espírito da suitability, que gera um perfil (conservador, moderado ou arrojado) e preferências (liquidez, classes que aceita, gosta de dividendos). Pode refazer quando quiser; guarda a data. O texto das perguntas depende da P8.

**Execução:**

1. 🤖 sql e backend: `financeiro_perfil_investidor` (por dono), cálculo do perfil e endpoints; testes.
2. 🤖 frontend: questionário, resultado com explicação e opção de refazer.
3. 👤 **Nicolas:** ler as perguntas e o resultado no develop e aprovar o texto. Conferir: comentário dele no PR do frontend da etapa. **Confirmado:** pendente

**Aceite:** respostas fictícias geram o perfil esperado; texto aprovado no passo 3.

## E11 — Prospecção de investimentos pelo perfil

Compara, para o perfil e o prazo, o que rende mais líquido de imposto e taxa: Tesouro Direto (Selic, IPCA+, prefixado), CDB e LCI/LCA por percentual do CDI, fundos e ações da carteira. Fontes gratuitas e públicas: taxas do Tesouro Direto e séries do Banco Central (Selic, CDI e IPCA, API SGS). Taxas de CDB/LCI de bancos não têm fonte pública gratuita estável: entram como faixa de referência editável pela pessoa. Mostra simulação de valor no prazo, com a regra do IR regressivo. Aviso fixo: análise educativa, não é recomendação de investimento, e o NordTool não aplica dinheiro (P8).

**Execução:**

1. 🤖 backend: provedores `TesouroDiretoProvider` e `BancoCentralSgsProvider` com cache, simulador e `GET /financeiro/prospeccao`; testes com respostas simuladas (sem chamar a internet no teste).
2. 🤖 frontend: aba de prospecção com ranking pelo perfil e a conta de cada linha.

**Aceite:** com o perfil fictício "moderado, 3 anos", o ranking só mostra opções compatíveis, com rendimento líquido calculado e o aviso.

## E12 — Carteira com cotação e melhor aporte agora

A aba Investimentos já tem ativos, operações, proventos e cotação da brapi. Ela passa a mostrar, para cada ação: cotação com a hora da última atualização e o atraso escrito na tela ("atualizado às 14:32, até 30 min de atraso"), preço médio, ganho, dividend yield dos últimos 12 meses pelos proventos já sincronizados, e um indicador de aporte. O critério do indicador depende da P9; a proposta é combinar distância da alocação-alvo da pessoa, desconto do preço atual contra a média de 52 semanas e dividend yield, e destacar no topo "a ação da sua carteira que mais vale aportar agora", com o porquê em uma linha. Atualiza sozinha enquanto a tela está aberta, no ritmo do plano gratuito (P7).

**Execução:**

1. 🤖 backend: histórico de 52 semanas pela brapi (mesmo token), cálculo do indicador e `GET /financeiro/investimentos/aporte`; testes com cotações simuladas.
2. 👤 **Nicolas:** conferir se `NORD_COTACAO_TOKEN` está preenchida no Railway (develop e produção), porque sem token só alguns tickers respondem. Conferir: aba Investimentos mostra cotação de todas as ações da carteira. **Confirmado:** pendente
3. 🤖 frontend: destaque do melhor aporte, colunas novas, hora e atraso, atualização automática.

**Aceite:** com cotações simuladas, o destaque cai na ação esperada pelo critério; a hora e o atraso aparecem; nenhum botão compra ou vende.

## E13 — Conferência contra o que já está lançado

O extrato passa a dizer de que conta é (nome livre, como "Banco A"; o OFX já traz o banco). Antes de lançar, cada movimentação é conferida contra os lançamentos do mesmo dono no mesmo tipo e valor, de 5 dias antes a 3 dias depois (P11):

- **Repetida:** a mesma linha de um extrato anterior da mesma conta (mesma data e descrição parecida) não entra de novo.
- **Já lançada à mão:** um lançamento manual com o mesmo valor e data próxima conta como a mesma movimentação. O manual fica, é marcado como pago ou recebido, e o extrato não cria outro. Cada lançamento existente só casa com uma movimentação.
- **Iguais legítimas:** duas linhas iguais dentro do mesmo extrato são duas compras e entram as duas, porque o banco não repete linha.
- **Parecida:** mesmo valor e data próxima, mas descrição diferente e não manual: entra marcada "Revisar", com o motivo, para a pessoa manter ou apagar.

**Execução:**

1. 🤖 sql: colunas novas em `financeiro_importacao` (conta e contagens: já lançadas, transferências, para revisar, categorias novas) e em `financeiro_lancamento` (conta, revisar e motivo, transferência e par).
2. 🤖 backend: `ConciliadorExtrato` (regra acima), conta no upload, `POST /financeiro/lancamentos/{id}/revisado` e a lista do que foi achado na resposta da importação; testes com extratos fictícios.

**Aceite:** com um manual fictício e duas compras iguais no extrato, uma casa com o manual e a outra entra; o mesmo extrato de novo não lança nada; uma parecida entra marcada.

## E14 — Transferência entre contas próprias

Uma saída numa conta e uma entrada no mesmo valor em outra conta, com até 3 dias de diferença e descrição de transferência (Pix, TED, DOC, transferência, o nome da própria pessoa) nos dois lados, viram um par de transferência (P12). O par vai para "Transferência entre contas" e sai dos totais de entrada e saída, do resumo e da análise. Funciona também depois: quando o extrato do segundo banco chega dias depois, ele pareia com o que o primeiro já lançou. "Não é transferência" desfaz o par, e desfazer uma importação solta o outro lado.

**Execução:**

1. 🤖 backend: `ParTransferencia`, totais sem transferência no resumo e na análise, `POST /financeiro/lancamentos/{id}/desfazer-transferencia`; testes com dois bancos fictícios.

**Aceite:** dois extratos fictícios de bancos diferentes com uma transferência de um para o outro: o par aparece e o resumo do mês não muda com ela.

## E15 — Categorias criadas a partir dos lançamentos

Quando a movimentação é de um tipo de gasto reconhecido e a pessoa não tem categoria para ele, a categoria é criada sozinha com o nome das planilhas mais usadas (P13): Mercado, Alimentação fora, Transporte, Combustível, Moradia, Contas da casa, Saúde, Educação, Lazer, Compras, Assinaturas, Pets, Viagem, Cuidados pessoais, Impostos e tarifas, Investimentos; e nas entradas Salário, Rendimentos e Estornos. O que não for reconhecido continua em "A classificar", e as regras que a pessoa ensina continuam valendo primeiro.

**Execução:**

1. 🤖 backend: dicionário de tipos de gasto com o nome da categoria a criar, contagem de categorias novas na importação; testes.

**Aceite:** um extrato fictício com uma compra de farmácia e nenhuma categoria de saúde cria "Saúde" e lança nela.

## E16 — Anexar dentro do Financeiro e revisar o que foi achado

A aba "Anexar extrato" sai. Anexar vira um botão no topo do Financeiro, que abre a janela de anexar com o nome da conta. Depois de ler, a janela mostra o que o contador achou: quantos entraram, quantos já estavam lançados (à mão ou antes), as transferências entre contas e as parecidas para revisar, cada uma com "Manter" ou "Apagar" (e "Não é transferência"). O Extrato mostra a marca "Revisar" e "Transferência", e os totais da tela não contam transferência. O endereço antigo `?aba=anexar` abre a janela.

**Execução:**

1. 🤖 frontend: botão e janela de anexar, painel do que foi achado, marcas no Extrato e totais sem transferência; testes.

**Aceite:** a tela não tem mais a aba; anexar pelo botão mostra os números e as listas; as ações de revisar funcionam.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-39-e01-registro-dono` |
| E02 | `feature-spec-39-e02-importacao` |
| E03 | `feature-spec-39-e03-ofx-csv-xlsx` |
| E04 | `feature-spec-39-e04-pdf` |
| E05 | `feature-spec-39-e05-categorias` |
| E06 | `feature-spec-39-e06-tela-anexar` |
| E07 | `feature-spec-39-e07-recorrentes` |
| E08 | `feature-spec-39-e08-painel-mes` |
| E09 | `feature-spec-39-e09-gasto-sugerido` |
| E10 | `feature-spec-39-e10-perfil` |
| E11 | `feature-spec-39-e11-prospeccao` |
| E12 | `feature-spec-39-e12-melhor-aporte` |
| E13 | `feature-spec-39-e13-conferencia` |
| E14 | `feature-spec-39-e14-transferencia` |
| E15 | `feature-spec-39-e15-categorias-novas` |
| E16 | `feature-spec-39-e16-anexar-no-financeiro` |

## Riscos

- **Dado financeiro sensível.** Arquivo só em memória, limite de tamanho, log só com contagens, dados por dono, inventário na SPEC-20, nada real em PR, teste ou fixture.
- **Formatos de banco mudam.** Perfis em configuração versionada e "A classificar" em vez de erro; OFX recomendado na tela por ser o mais estável.
- **Lançamento automático errado.** Desfazer a importação inteira, mês fechado não é tocado, hash impede duplicar.
- **Cotação não é tempo real.** Atraso escrito na tela; contratar dado em tempo real é decisão dele (P7).
- **Aparência de recomendação de investimento.** Aviso fixo, critérios explicados e nenhuma execução de ordem (P8).
- **Limite da brapi gratuita.** Cache do backend (60 s hoje) e atualização da tela no ritmo do plano; uma consulta por ticker.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Os dados da parte pessoal são de cada dono ou da equipe? (decidir antes da aprovação)
- P2 — Quais bancos ganham perfil pronto de CSV e PDF? (decidir na E03)
- P3 — Pode usar IA para ler o que o leitor não entender? (decidir na E04)
- P4 — Lançar direto, sem tela de revisão? (decidir antes da aprovação)
- P5 — Guardar o arquivo original do extrato? (decidir antes da aprovação)
- P6 — O mês fecha sozinho ou só avisa? (decidir na E08)
- P7 — Aceitar a cotação com até 30 min de atraso? (decidir na E12)
- P8 — Texto do perfil e aviso de que não é recomendação (decidir na E10)
- P9 — Critério do "melhor aporte agora" (decidir na E12)
- P10 — Reserva do gasto sugerido (decidir na E09)
