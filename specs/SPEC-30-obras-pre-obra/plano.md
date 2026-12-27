# SPEC-30 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A pré-obra e o orçamento ainda não existem. O que existe e o plano reaproveita é o Controle de projetos (v1), que registra para quem cada folha de projeto foi liberada, com as reentregas em destaque. A fila de liberação da spec (até "liberado para obra") passa a valer para projetos e orçamento, e só a revisão liberada aparece no canteiro. A primeira onda tem o checklist de documentos, a viabilidade econômica, o orçamento por versões e a fila de liberação; as ondas seguintes (estudo de massa, solo, estudo social, laudo de vizinhança e geração de projeto) ficam registradas como etapas bloqueadas. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Checklist de documentos com validade e alerta | 1 | sql, backend | Helena | 10–14 h | SPEC-21 E04, SPEC-26 E03, P1 |
| E02 Viabilidade econômica com versões e três cenários | 2, critério 3 | sql, backend | Helena | 12–16 h | E01, P2 |
| E03 Orçamento por versões | critério 2 | sql, backend | Helena | 14–18 h | SPEC-26 E03, P3 |
| E04 Fila de liberação comum | 3, critério 1 | sql, backend | Helena | 12–16 h | E03, SPEC-21 E08 |
| E05 Telas da pré-obra, do orçamento e da fila | 1 a 3 | frontend | Bento | 20–28 h | E01 a E04 |
| E06 Ondas seguintes da pré-obra | 4 | — | Helena e Bento | — | E05, P4 |

**Total da primeira onda:** 68 a 92 horas.

**Ordem e paralelismo.**

```text
SPEC-26 E03 ──► E01 ──► E02
          └──► E03 ──► E04
E01 a E04 ──► E05 ──► E06 (bloqueada)
```

- **E01 e E03** andam em paralelo: a pré-obra e o orçamento não dependem um do outro.
- **E04** liga a fila ao orçamento (E03) e ao Controle de projetos que já existe.
- **E06** fica `bloqueada` até a P4 dizer qual onda vem primeiro.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 e pela SPEC-09 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Checklist de documentos com validade e alerta

**O que fazer:** o empreendimento (SPEC-26) ganha o checklist de documentos da pré-obra (por exemplo matrícula, certidões, alvará e licenças), cada um com arquivo, data de emissão e validade. O alerta avisa antes de vencer, pelas notificações que o app já tem.

**Execução:**

1. 🤖 DDL do checklist e dos documentos por empreendimento no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Backend do checklist, do alerta de validade e testes.

**Aceite:** um documento a 30 dias de vencer gera o alerta, e o vencido aparece em vermelho.

## E02 — Viabilidade econômica com versões e três cenários

**O que fazer:** a viabilidade calcula VGV, custo, margem e o resultado em três cenários (pessimista, base e otimista), a partir de premissas que ficam guardadas por versão. Mudar uma premissa cria uma versão nova.

**Execução:**

1. 🤖 SQL e backend das premissas por versão, do cálculo e dos três cenários, com testes do cálculo.

**Aceite:** critério 3 da spec: a viabilidade mostra três cenários; uma premissa mudada gera versão nova e a anterior continua consultável.

## E03 — Orçamento por versões

**O que fazer:** o orçamento do empreendimento em quatro tipos de versão (paramétrico, preliminar, executivo e definitivo), com itens ligados ao local da hierarquia (SPEC-26). Cada versão fica preservada; a nova nasce de uma cópia da anterior.

**Execução:**

1. 🤖 SQL e backend do orçamento, dos itens e das versões, com testes de que uma versão salva não muda.

**Aceite:** critério 2 da spec: cada versão do orçamento fica preservada.

## E04 — Fila de liberação comum

**O que fazer:** uma fila de liberação única para orçamento e projetos: em elaboração, em revisão, aprovada e liberada para obra, com quem liberou e quando. O Controle de projetos passa a registrar a revisão da folha e a liberar pela fila; no canteiro, só a revisão liberada aparece.

**Execução:**

1. 🤖 SQL e backend da fila, do vínculo com o Controle de projetos e com o orçamento, e testes.
2. 🤖 Versão v2 da feature `controle-projetos`, com a revisão da folha e a fila.

**Aceite:** critério 1 da spec: só a revisão liberada aparece no canteiro.

## E05 — Telas da pré-obra, do orçamento e da fila

**O que fazer:** checklist de documentos, viabilidade com os três cenários lado a lado, orçamento com as versões e a fila de liberação, com o canteiro vendo só o liberado.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, uma parte por tela.

**Aceite:** com um empreendimento fictício, montar a viabilidade, duas versões do orçamento e liberar uma revisão de projeto para obra.

## E06 — Ondas seguintes da pré-obra

**O que fazer:** estudo de massa, sondagem e solo, estudo social, laudo de vizinhança e geração de projeto. Cada onda vira etapas próprias quando a P4 disser a ordem.

**Execução:**

1. 🤖 Plano das ondas seguintes, como etapas novas desta spec, depois da P4.

**Aceite:** as ondas seguintes ficam planejadas, cada uma com o seu aceite.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-30-e01-documentos` |
| E02 | `feature-spec-30-e02-viabilidade` |
| E03 | `feature-spec-30-e03-orcamento` |
| E04 | `feature-controle-projetos-v2` |
| E05 | `feature-spec-30-e05-telas-pre-obra` |
| E06 | `docs-spec-30-e06-ondas` |

## Riscos

- **Folha antiga no canteiro:** é o risco que a fila resolve; a E04 precisa garantir que a revisão anterior some do canteiro na hora da nova liberação.
- **Cálculo da viabilidade:** um erro de fórmula leva a decisão errada de investimento; os testes do cálculo comparam com uma planilha de referência (P2).
- **Escopo das ondas seguintes:** são grandes; ficam fora até a P4.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Quais documentos entram no checklist padrão? (decidir na E01)
- P2 — Qual planilha de viabilidade serve de referência para o cálculo? (decidir na E02)
- P3 — O orçamento usa uma base de composições? (decidir antes da aprovação)
- P4 — Qual onda da pré-obra vem depois? (decidir na E06)
