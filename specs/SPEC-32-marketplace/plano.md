# SPEC-32 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Um marketplace para todos os nichos, com vendedores pessoais e empresas, pagamento dentro do app e divisão automática (split) pelo gateway da SPEC-22: o comprador paga, o gateway manda a parte do vendedor direto para a subconta dele e a comissão para o NordTool. O NordTool nunca segura dinheiro de terceiros nem guarda documento do vendedor; a verificação é do gateway. O backend, o banco e o gateway ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP"). A vitrine dentro do Fitness já está planejada na SPEC-35 E07 e usa o que sai daqui.

Hoje não há loja, anúncio nem split no código. O que já existe e serve: o padrão de interface de provedor (`ArmazenamentoService`, `ProvedorEmailService`), a fila com novas tentativas (`EmailFilaServiceImpl`) e, depois da SPEC-22, o gateway, os webhooks e a conciliação.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 ADR do split e da subconta no gateway | 1, 3 | infra, backend | Helena | 8–12 h | SPEC-22 E01, P2 |
| E02 Vendedor como subconta verificada | 1 | sql, backend | Helena | 14–18 h | E01, SPEC-22 E05 |
| E03 Anúncios por nicho, proibidos e denúncia | 2 | sql, backend | Helena | 14–18 h | E02, P3, P4 |
| E04 Pedido, pagamento com split e conciliação | 3 | sql, backend | Helena | 20–26 h | E02, SPEC-22 E04 e E07, P1 |
| E05 Publicidade marcada e sugestões sem dado sensível | 4 | backend | Helena | 6–8 h | E03 |
| E06 Telas: vitrine, compra e painel do vendedor | 2 a 4 | frontend | Bento | 20–26 h | E03 a E05 |
| E07 Termos do marketplace e ensaio no sandbox | aceite | backend, infra | Helena | 8–12 h | E06 |

**Total:** 90 a 120 horas.

**Ordem e paralelismo.**

```text
SPEC-22 E05 ──► E01 ──► E02 ──► E03 ──► E05 ──┐
                          └──► E04 ───────────┼──► E06 ──► E07
```

- **E01** registra como o Asaas faz subconta e split e estende a interface `GatewayPagamentoProvider` da SPEC-22, com o gateway falso.
- **E03 e E04** andam em paralelo depois da E02.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-22 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — ADR do split e da subconta no gateway

**O que fazer:** registrar no ADR como o gateway cria a subconta do vendedor, verifica o CPF ou o CNPJ, divide o pagamento e desfaz a divisão no estorno, e quais taxas incidem. A interface `GatewayPagamentoProvider` ganha criar subconta, consultar a verificação e cobrar com divisão; o gateway falso responde a elas.

**Execução:**

1. 🤖 ADR novo em `decisions.md` no `nord-center-infra-agent`, com a comissão (P2) e o plano B no Stripe.
2. 🤖 Extensão da interface e do gateway falso no backend, com testes.

**Aceite:** os testes criam um vendedor e dividem uma venda pelo gateway falso.

## E02 — Vendedor como subconta verificada

**O que fazer:** uma pessoa (pelos nichos pessoais, por usuário) ou uma conta de empresa vira vendedora. O cadastro cria a subconta no gateway; os documentos vão direto do vendedor ao gateway, e o NordTool guarda só o id da subconta e a situação da verificação. Sem verificação aprovada, não há anúncio publicado.

**Execução:**

1. 🤖 DDL do vendedor e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Serviço do vendedor e a leitura da verificação pelos webhooks da SPEC-22, com testes.

**Aceite:** um vendedor com a verificação pendente não publica; com ela aprovada, publica.

## E03 — Anúncios por nicho, proibidos e denúncia

**O que fazer:** o anúncio tem nicho, título, descrição, fotos (pelo `ArmazenamentoService`, com o `ArquivoValidador`), preço e tipo (P3). A lista de itens proibidos é versionada e conferida na publicação (P4). Qualquer pessoa denuncia um anúncio; a denúncia tira o anúncio do ar até um ADM revisar, e a decisão fica registrada.

**Execução:**

1. 🤖 DDL de anúncio, foto e denúncia, e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Serviços de anúncio, proibidos e denúncia, com testes: um anúncio com item proibido é recusado; um anúncio denunciado sai do ar.

**Aceite:** a lista de proibidos é conferida no servidor, e a denúncia chega ao ADM com o anúncio fora do ar.

## E04 — Pedido, pagamento com split e conciliação

**O que fazer:** o pedido gera uma cobrança no gateway com a divisão entre a subconta do vendedor e o NordTool. Os eventos chegam pelos webhooks da SPEC-22 E04 (assinatura verificada, idempotência e reconsulta). A devolução em 7 dias estorna e desfaz a divisão. A conciliação diária da SPEC-22 E07 passa a incluir os pedidos. Quem responde pelo produto e pela entrega é o vendedor (P1).

**Execução:**

1. 🤖 DDL do pedido e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Pedido, cobrança com divisão, estorno e conciliação, com testes pelo gateway falso.

**Aceite:** critério 1 da spec, pelo gateway falso: a venda divide o valor certo entre vendedor e NordTool, e o estorno desfaz a divisão.

## E05 — Publicidade marcada e sugestões sem dado sensível

**O que fazer:** anúncio pago e link de afiliado sempre aparecem marcados. As sugestões de produtos usam só o nicho e o que a pessoa vê no marketplace; nunca usam dado de saúde (Fitness), de finanças (Pessoal) nem nenhum outro dado sensível dos módulos.

**Execução:**

1. 🤖 Marcação e serviço de sugestões, com teste de que nenhuma tabela de dado sensível é lida.

**Aceite:** critério 2 da spec: nenhuma sugestão usa dado sensível.

## E06 — Telas: vitrine, compra e painel do vendedor

**O que fazer:** a vitrine de cada nicho, a página do anúncio com a marcação de publicidade, a compra pelo checkout hospedado, o "Meus pedidos", o painel do vendedor (verificação, anúncios, vendas e repasses lidos do gateway) e o botão de denunciar.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, contra o gateway falso.

**Aceite:** uma compra de ponta a ponta pela tela, com o pedido no painel do vendedor.

## E07 — Termos do marketplace e ensaio no sandbox

**O que fazer:** a Helena redige os termos do marketplace (papel de intermediador, responsabilidade do vendedor, devolução, proibidos e denúncia), que entram no `documento_versao` da SPEC-20 e são aceitos pelo vendedor e pelo comprador. Depois, o ensaio no sandbox com uma subconta de teste.

**Execução:**

1. 🤖 Rascunho dos termos e o tipo do documento no backend, com teste do aceite.
2. 👤 **Nicolas (dono):** confirmar com o Asaas que a conta do NordTool pode criar subcontas e dividir pagamentos, e liberar isso no sandbox. Conferir: uma subconta de teste criada no sandbox. **Confirmado:** pendente
3. 👤 **Advogado (contratado pelo Nicolas):** revisar os termos do marketplace antes da primeira venda. Conferir: versão revisada publicada no `documento_versao`. **Confirmado:** pendente
4. 🤖 Venda de teste no sandbox, com o resultado da divisão no PR.

**Aceite:** critério 1 da spec no sandbox: uma venda de teste divide o valor certo entre vendedor e NordTool.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-32-e01-split` |
| E02 | `feature-spec-32-e02-vendedor` |
| E03 | `feature-spec-32-e03-anuncios` |
| E04 | `feature-spec-32-e04-pedido-split` |
| E05 | `feature-spec-32-e05-publicidade` |
| E06 | `feature-spec-32-e06-telas` |
| E07 | `docs-spec-32-e07-termos-ensaio` |

## Riscos

- **Dinheiro de terceiros:** o split no gateway faz o dinheiro do vendedor nunca passar pela conta do NordTool. Um gateway sem split obrigaria a segurar o valor, o que muda a natureza do negócio; o ADR da E01 confirma antes de qualquer código.
- **Produto ilegal ou golpe:** a verificação do vendedor pelo gateway, a lista de proibidos e a denúncia que tira o anúncio do ar.
- **Dado sensível em sugestão:** o teste da E05 confere que o serviço não lê nenhuma tabela dos módulos.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Quem responde pelo produto, pela entrega e pela devolução? (decidir antes da aprovação)
- P2 — A comissão é de 10% em todos os nichos? (decidir antes da aprovação)
- P3 — Que tipos de oferta entram no começo: produto físico, serviço ou produto digital? (decidir na E03)
- P4 — Qual é a lista inicial de itens proibidos? (decidir na E03)
