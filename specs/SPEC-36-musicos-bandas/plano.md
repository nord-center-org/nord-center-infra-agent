# SPEC-36 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

O Músicos ganha a banda (ou ministério, ou igreja) como conta de empresa, os limites de armazenamento por plano com espaço extra e o Modo Palco seguindo o VS. O ponto de partida que mais pesa: desde a v16 do Repertório, **toda pessoa logada vê e edita as músicas e criações de todas as outras** (`RepertorioServiceImpl`). O critério da spec ("um integrante vê o repertório da banda e nada das contas pessoais dos outros") exige separar isso primeiro (E01). O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Repertório de cada pessoa e da banda | 1, critério 1 | sql, backend | Helena | 14–18 h | SPEC-21 E01 e E04, P1 |
| E02 Conta de banda com integrantes | 1 | sql, backend | Helena | 10–14 h | E01, SPEC-25 E01 e E02, SPEC-21 E08 e E09, P5 |
| E03 Desconto de trabalho social | — | backend | Helena | 4–6 h | E02, SPEC-22, SPEC-33, P3 |
| E04 Limites de armazenamento por plano e espaço extra | 2 | backend | Helena | 8–10 h | E01, SPEC-21 E10, SPEC-22, P4 |
| E05 Faixas do VS no servidor | 3 | sql, backend | Helena | 10–14 h | E04, P2 |
| E06 Modo Palco | 3 | frontend | Bento | 16–24 h | E05 |
| E07 Telas da banda e do espaço | 1, 2 | frontend | Bento | 10–14 h | E02, E04 |

**Total:** 72 a 100 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E04 ──► E01 ──► E02 ──► E03
                  │        └──► E07
                  └──► E04 ──► E05 ──► E06
```

- **E01** vem antes de tudo: sem separar o repertório, uma banda veria as músicas de quem não é dela.
- **E04 e E05** andam em paralelo à E02 depois da E01.
- Na ficha, todas as etapas ficam `bloqueada` até as specs e etapas da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Repertório de cada pessoa e da banda

**O que fazer:** cada música e cada criação passa a ter dono: a pessoa (por usuário, como os outros módulos pessoais da SPEC-21) ou a conta da banda. A leitura e a edição seguem o dono; o compartilhamento de cifra por cópia (v12) continua. As músicas que hoje estão abertas a todos vão para quem criou, ou para a conta que a P1 indicar.

**Execução:**

1. 🤖 DDL e DML do dono no repertório e da migração das músicas atuais no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Leitura e edição pelo dono no `RepertorioServiceImpl`, com testes: uma pessoa recebe 404 na música pessoal de outra.

**Aceite:** ninguém vê nem edita música pessoal de outra pessoa; quem criou continua vendo tudo o que criou.

## E02 — Conta de banda com integrantes

**O que fazer:** banda, ministério ou igreja é uma conta de empresa (SPEC-25) com o papel `INTEGRANTE` (SPEC-21 E08), convidado pelo convite da SPEC-21 E09. O integrante vê e edita o repertório da banda; as músicas pessoais dele continuam dele, e a banda não as vê.

**Execução:**

1. 🤖 Tipo de conta de banda, papel de integrante e testes no SQL e no backend, entrando na guarda de isolamento da SPEC-21.

**Aceite:** critério da spec: um integrante vê o repertório da banda e nada das contas pessoais dos outros.

## E03 — Desconto de trabalho social

**O que fazer:** a conta de banda, ministério ou igreja que faz trabalho social tem 40% de desconto (plano unificado). O pedido entra pela conta e só vale depois de aprovado por um dos donos, como as outras liberações de pagamento (P3). O desconto em si é um cupom da SPEC-33 aplicado na assinatura da SPEC-22.

**Execução:**

1. 🤖 Pedido de desconto, aprovação pelos donos e testes.
2. 👤 **Nicolas (dono):** aprovar ou recusar cada pedido de desconto no backoffice da SPEC-21 E08. Conferir: o pedido aparece aprovado e o desconto vale no próximo ciclo. **Confirmado:** pendente

**Aceite:** sem aprovação, a conta paga o preço cheio; com aprovação, o próximo ciclo sai com 40% de desconto.

## E04 — Limites de armazenamento por plano e espaço extra

**O que fazer:** hoje o espaço é de 300 MB por pessoa (`NORD_REPERTORIO_COTA_MB`), com até 300 músicas, 200 criações e áudio de até 15 MB. Esses limites passam para o serviço único de limites da SPEC-21 E10, por plano, com os valores de hoje no plano básico (spec). O espaço extra é vendido à parte pela SPEC-22, nos tamanhos da P4.

**Execução:**

1. 🤖 Limites do repertório no serviço de limites e testes: o servidor recusa o envio que passa do espaço do plano, mesmo com o front adulterado.

**Aceite:** com o plano básico, os limites são os de hoje; com o espaço extra comprado, o limite sobe.

## E05 — Faixas do VS no servidor

**O que fazer:** o VS é uma sequência multipista tocada ao vivo: cada música pode ter faixas separadas (por exemplo bateria, baixo, teclado, voz guia e click), guardadas no armazenamento atual e contadas no espaço do plano. Sem clonagem de voz: o servidor guarda e entrega as faixas que a pessoa enviou, e nada gera ou imita voz (spec).

**Execução:**

1. 🤖 SQL e backend das faixas por música, conferência do conteúdo do áudio como já se faz com o áudio de até 15 MB, e testes.

**Aceite:** uma música com faixas abre em outro aparelho da mesma pessoa ou da mesma banda, e o espaço usado conta as faixas.

## E06 — Modo Palco

**O que fazer:** a tela para tocar ao vivo: a sequência de músicas do show, as faixas do VS em sincronia, com volume e mudo por faixa, o click só para quem toca e a cifra rolando (`CifraRolando.tsx`) no mesmo tempo. Funciona sem internet depois de baixar as faixas, porque palco não tem rede garantida.

**Execução:**

1. 🤖 Tela do Modo Palco e testes de sincronia e de reprodução sem rede, em desktop e celular.

**Aceite:** com uma sequência fictícia de três músicas com faixas, o Modo Palco toca em sincronia com a cifra, sem rede, e passa de uma música para a outra.

## E07 — Telas da banda e do espaço

**O que fazer:** criar a banda, convidar integrantes, separar "Meu repertório" do "Repertório da banda", ver o espaço usado e comprar espaço extra.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, partindo da [entrada do Estúdio](../plano-unificado/entrada-musicos-estudio.md).

**Aceite:** com uma banda fictícia de dois integrantes, cada um vê o repertório da banda e o próprio, e nada do outro.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-36-e01-repertorio-dono` |
| E02 | `feature-spec-36-e02-banda` |
| E03 | `feature-spec-36-e03-trabalho-social` |
| E04 | `feature-spec-36-e04-limites-espaco` |
| E05 | `feature-spec-36-e05-faixas-vs` |
| E06 | `feature-spec-36-e06-modo-palco` |
| E07 | `feature-spec-36-e07-telas-banda` |

## Riscos

- **Repertório aberto a todos hoje:** separar por dono muda o que as pessoas veem. Quem hoje usa a música de outra pessoa deixa de ver, se ela não for da banda dele. A P1 decide o que vai para onde, e a mudança entra com aviso em Novidades.
- **Faixas pesadas:** multipistas ocupam muito espaço; sem os limites da E04, a E05 não começa.
- **Palco sem rede:** o Modo Palco precisa tocar com as faixas baixadas antes; o teste sem rede é parte do aceite.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Para onde vão as músicas que hoje estão abertas a todos? (decidir antes da aprovação)
- P2 — Quantas faixas o VS aceita por música, e em que formato? (decidir na E05)
- P3 — Como a banda comprova o trabalho social? (decidir na E03)
- P4 — Quais tamanhos e preços de espaço extra? (decidir na E04)
- P5 — O integrante convidado precisa assinar o Músicos? (decidir antes da aprovação)
