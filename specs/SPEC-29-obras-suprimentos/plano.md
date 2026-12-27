# SPEC-29 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A esteira de suprimentos ainda não existe. O que já existe e o plano reaproveita: o cadastro de `empresas` (as empresas que trabalham nas obras, que a SPEC-21 manteve separado da conta) e as Medições (`/organizacional/medicoes`), que hoje são lançadas à mão com contrato, razão social, valor, memorial, status e versão. O plano monta a esteira em duas trilhas que partem do mesmo pedido aprovado: material (ordem de compra e recebimento no almoxarifado) e mão de obra (minuta, contrato e medições). Não executa pagamento. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Fornecedores e solicitações | 1 | sql, backend | Helena | 12–16 h | SPEC-21 E04, SPEC-26 E03, P1 |
| E02 Cotação lado a lado e pedido | 2 | sql, backend | Helena | 14–18 h | E01 |
| E03 Aprovação por valor e papel | 2, critério 1 | sql, backend | Helena | 10–14 h | E02, SPEC-21 E08, SPEC-25 E02, P2 |
| E04 Material: ordem de compra e recebimento | trilha material | sql, backend | Helena | 12–16 h | E03 |
| E05 Mão de obra: minuta, contrato e medições | 3, critério 2 | sql, backend | Helena | 14–18 h | E03, P3 |
| E06 Exportação opcional para o Sienge | critério 3 | backend | Helena | 6–8 h | E04, E05, P4 |
| E07 Telas da esteira | 1 a 3 | frontend | Bento | 20–28 h | E01 a E05 |

**Total:** 88 a 118 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E04 + SPEC-26 E03 ──► E01 ──► E02 ──► E03 ──► E04 ──► E06
                                                  └──► E05 ──┘
E01 a E05 ──► E07 (por partes, cada tela depois do seu backend)
```

- **E04 e E05** são as duas trilhas e andam em paralelo depois da aprovação.
- **E07** sai em partes, uma por tela, logo depois da etapa de backend correspondente.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 e pela SPEC-09 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Fornecedores e solicitações

**O que fazer:** o fornecedor é uma das `empresas` da conta, com os dados de compra (categoria, contato e condições). A solicitação de material ou serviço fica ligada à obra, ao local da hierarquia (SPEC-26) e ao item do orçamento quando ele existir (SPEC-30, P1).

**Execução:**

1. 🤖 DDL dos dados de fornecedor e da solicitação no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Backend de fornecedores e solicitações, com testes e a guarda de isolamento da SPEC-21.

**Aceite:** uma solicitação nasce ligada à obra e ao local, e só aparece na conta dela.

## E02 — Cotação lado a lado e pedido

**O que fazer:** a solicitação recebe cotações de vários fornecedores, comparadas lado a lado por item (preço, prazo e condição). A escolhida vira o pedido.

**Execução:**

1. 🤖 SQL e backend das cotações e do pedido, com testes.

**Aceite:** três cotações de uma solicitação aparecem lado a lado, e a escolhida vira um pedido.

## E03 — Aprovação por valor e papel

**O que fazer:** o pedido passa por aprovação em etapas, conforme o valor e o papel (faixas da P2), e cada aprovação fica no histórico com quem, quando e o valor. No modo pessoal (SPEC-25), a própria pessoa confirma, sem etapas.

**Execução:**

1. 🤖 Regras de aprovação por faixa e papel, histórico e testes nos dois modos.

**Aceite:** critério 1 da spec: uma solicitação vira pedido aprovado com o histórico de quem aprovou.

## E04 — Material: ordem de compra e recebimento

**O que fazer:** o pedido de material gera a ordem de compra e, na chegada, o recebimento no almoxarifado (quantidade recebida, divergência e foto da nota).

**Execução:**

1. 🤖 SQL e backend da ordem de compra e do recebimento, com testes de recebimento parcial e divergente.

**Aceite:** uma ordem de compra recebida em duas entregas mostra o saldo e a divergência.

## E05 — Mão de obra: minuta, contrato e medições

**O que fazer:** o pedido de serviço gera a minuta pelo modelo da conta (P3), que vira o contrato. O contrato passa a ser a base das Medições: cada medição aponta para o contrato e mede contra o valor e os itens dele, em vez de digitar contrato e razão social à mão.

**Execução:**

1. 🤖 SQL e backend da minuta, do contrato e do vínculo com as Medições, mantendo as medições já lançadas como estão.
2. 🤖 Registro retroativo da feature `medicoes` (v1) e a versão v2 com o vínculo ao contrato.

**Aceite:** critério 2 da spec: um contrato gerado alimenta a medição.

## E06 — Exportação opcional para o Sienge

**O que fazer:** exportar pedidos, contratos e medições num arquivo que o Sienge importa, ligado por conta e desligado por padrão. Hoje a tela de Medições só monta o texto da observação para copiar no Sienge, e isso continua. Nada no NordTool depende do Sienge (P4).

**Execução:**

1. 🤖 Exportação em arquivo e testes do formato.

**Aceite:** critério 3 da spec: a exportação para o Sienge continua opcional, e a esteira funciona sem ela.

## E07 — Telas da esteira

**O que fazer:** fornecedores, solicitações, cotação lado a lado, pedido e aprovação, ordem de compra e recebimento, minuta e contrato, e a Medição apontando para o contrato.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, uma parte por tela.

**Aceite:** com uma obra fictícia, levar uma solicitação até o pedido aprovado e um contrato até a primeira medição.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-29-e01-solicitacoes` |
| E02 | `feature-spec-29-e02-cotacao-pedido` |
| E03 | `feature-spec-29-e03-aprovacao` |
| E04 | `feature-spec-29-e04-compra-recebimento` |
| E05 | `feature-medicoes-v2` |
| E06 | `feature-spec-29-e06-exportacao-sienge` |
| E07 | `feature-spec-29-e07-telas-esteira` |

## Riscos

- **Medições já lançadas:** o vínculo ao contrato não pode mudar as medições antigas; elas continuam com o contrato digitado.
- **Aprovação sem segunda pessoa no modo pessoal:** segue a regra da SPEC-25 (a própria pessoa confirma).
- **Formato do Sienge:** muda com a versão do Sienge do cliente; por isso a exportação é opcional e em arquivo.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — O fornecedor é uma das empresas que já estão no cadastro? (decidir antes da aprovação)
- P2 — Quais são as faixas de valor e quem aprova cada uma? (decidir na E03)
- P3 — De onde vem o modelo de minuta de contrato? (decidir na E05)
- P4 — Quais dados vão para o Sienge? (decidir na E06)
