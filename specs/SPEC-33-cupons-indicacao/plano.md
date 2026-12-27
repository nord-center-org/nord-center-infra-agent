# SPEC-33 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Um motor único de descontos sobre a tabela `plano` da SPEC-22, com quatro origens: cupom de parceria, indicação, campanha e desconto concedido (trabalho social da SPEC-36 E03, membros de construtora, combo de nichos e assento pago pela empresa). O motor decide, num lugar só, que dois descontos não se somam sem aprovação e que nenhum preço fica abaixo do piso. O backend e o banco ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP"). Cada um revisa as etapas do outro.

Hoje não há cupom, indicação nem campanha no código; o módulo Marketing (`MarketingServiceImpl`) só publica vídeos nas redes da pessoa e não entra aqui.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Motor de descontos, soma e piso | regra geral | sql, backend | Helena | 14–18 h | SPEC-22 E02 e E03, P1, P2 |
| E02 Cupons de parceria | 1 | sql, backend | Helena | 10–12 h | E01 |
| E03 Código de indicação | 2 | sql, backend | Helena | 12–16 h | E01, SPEC-22 E04 e E06, P3 |
| E04 Descontos concedidos: membros, combo e assento | regra geral | backend | Helena | 10–14 h | E01, SPEC-21 E08, P4 |
| E05 Campanhas com aprovação dos donos | 3 | sql, backend | Helena | 10–12 h | E01, SPEC-21 E08 |
| E06 Telas: cupom, indicação e painel de campanhas | 1 a 3 | frontend | Bento | 14–18 h | E02 a E05, SPEC-22 E09 |

**Total:** 70 a 90 horas.

**Ordem e paralelismo.**

```text
SPEC-22 E03 ──► E01 ──► E02 ──┐
                  ├──► E03 ──┤
                  ├──► E04 ──┼──► E06
                  └──► E05 ──┘
```

- **E01** é a base: todas as outras origens só criam descontos que o motor aplica.
- **E02 a E05** andam em paralelo depois da E01; mexem em tabelas e serviços diferentes.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-22 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Motor de descontos, soma e piso

**O que fazer:** as tabelas `desconto` (origem, percentual ou valor, nichos, validade, quem criou e quem aprovou) e `desconto_aplicado` (assinatura, desconto, ciclo, valor). O serviço calcula o preço do ciclo: aplica um desconto por vez, recusa a soma de dois sem a aprovação de um dono e nunca passa do piso de cada plano (P1). O piso fica na tabela `plano`. A fatura da SPEC-22 mostra o desconto em linha própria.

**Execução:**

1. 🤖 DDL das duas tabelas e do piso no `plano`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Serviço de preço com testes: dois descontos sem aprovação ficam no maior, com aprovação somam até o piso, e nenhum resultado fica abaixo dele.

**Aceite:** critério 1 da spec: dois descontos não se somam por acidente.

## E02 — Cupons de parceria

**O que fazer:** o ADM cria o cupom com código, validade, limite de usos, nichos e parceiro. Cada uso fica registrado com quem usou e em que assinatura. O cupom entra no checkout da SPEC-22 e o motor da E01 decide o preço.

**Execução:**

1. 🤖 DDL do cupom e do registro de uso, e o serviço, com testes de validade vencida, limite esgotado e nicho errado.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente

**Aceite:** um cupom vencido ou esgotado é recusado com mensagem clara, e cada uso aparece no registro.

## E03 — Código de indicação

**O que fazer:** cada usuário tem um código. Quem é indicado ganha o desconto da indicação; quem indicou ganha o prêmio só depois que o indicado paga e passa o prazo de devolução de 7 dias, lido dos eventos de pagamento da SPEC-22. O prêmio é desconto ou mensalidades isentas, com um teto por pessoa (P3). Indicar a si mesmo, ou uma conta que já existia, não vale.

**Execução:**

1. 🤖 DDL do código e da indicação, o serviço e os testes: indicação com devolução em 7 dias não gera prêmio; indicação paga depois dos 7 dias gera.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente

**Aceite:** critério 2 da spec: uma indicação com devolução em 7 dias não gera prêmio.

## E04 — Descontos concedidos: membros, combo e assento

**O que fazer:** as regras das rodadas que não nascem de um código: combo de 10% (2 nichos) a 25% (5 nichos) para quem assina vários nichos pessoais; desconto para membros de uma construtora cliente; e a empresa pagando o nicho pessoal de uma pessoa por assento (P4). O trabalho social da SPEC-36 E03 usa o mesmo caminho: o pedido aprovado vira um desconto concedido aqui.

**Execução:**

1. 🤖 Regras e testes de cada desconto, incluindo a soma com um cupom (só com aprovação) e o piso.

**Aceite:** quem assina Pessoal e Músicos tem 10% nos dois; quem é membro de uma construtora cliente vê o desconto de membro na própria assinatura.

## E05 — Campanhas com aprovação dos donos

**O que fazer:** a campanha é um conjunto de cupons ou descontos com período e público. A Helena (ou um ADM) propõe; só um dos dois donos aprova, e só então ela vale. A trilha guarda quem propôs, quem aprovou e quando.

**Execução:**

1. 🤖 DDL da campanha e da aprovação, e o serviço, com teste de que uma campanha sem aprovação não aplica desconto.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente

**Aceite:** critério 3 da spec: o painel mostra a campanha proposta, e ela só vale depois da aprovação de um dono.

## E06 — Telas: cupom, indicação e painel de campanhas

**O que fazer:** o campo de cupom no checkout, com o preço final antes de pagar; "Meu código de indicação" com o que já rendeu; o painel do ADM com cupons, usos e campanhas, e a aprovação para os donos.

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** o preço final aparece antes do pagamento, igual ao da fatura.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-33-e01-motor-descontos` |
| E02 | `feature-spec-33-e02-cupons` |
| E03 | `feature-spec-33-e03-indicacao` |
| E04 | `feature-spec-33-e04-descontos-concedidos` |
| E05 | `feature-spec-33-e05-campanhas` |
| E06 | `feature-spec-33-e06-telas` |

## Riscos

- **Prêmio por fraude:** contas criadas só para render indicação. O prêmio só vem depois do pagamento e dos 7 dias, e as defesas da SPEC-23 E04 valem no cadastro.
- **Preço abaixo do custo:** o piso por plano cobre a taxa do gateway somada por dentro (plano unificado, regra de preço).
- **Cupom vazado:** o limite de usos e a validade cortam o dano; o ADM pode encerrar o cupom na hora.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Qual é o piso de preço de cada plano? (decidir antes da aprovação)
- P2 — Quando dois descontos valem ao mesmo tempo sem aprovação, qual fica? (decidir na E01)
- P3 — Qual é o prêmio da indicação e o teto por pessoa? (decidir na E03)
- P4 — Combos, membros e assento ficam aqui, como a SPEC-22 propõe? (decidir antes da aprovação)
