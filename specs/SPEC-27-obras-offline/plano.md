# SPEC-27 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Hoje o NordTool só funciona com internet: o service worker (`public/sw.js`) só recebe notificações push e não guarda nada, e as telas de campo gravam direto no servidor. O plano traz o registro sem internet para as telas de campo (vistorias, pendências, fotos e contagens), com uma fila no aparelho, uma chave de idempotência por registro e o envio em lote quando a rede volta. O padrão da chave já existe na Caixinha (`cdRequisicao`, envio idempotente do comprovante) e vira o padrão da SPEC-15. O backend e o SQL ficam com a Helena; as telas e a fila no aparelho, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP").

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Chave de idempotência nas rotas de campo | 2, critério 1 | sql, backend | Helena | 12–16 h | SPEC-21 E04, SPEC-15, P1 |
| E02 Envio em lote e conflitos no servidor | 3 | sql, backend | Helena | 12–16 h | E01, P2 |
| E03 Fila no aparelho e service worker | 1, 4 | frontend | Bento | 16–24 h | E01 |
| E04 Fotos e anexos pendentes | 1, critério 2 | frontend, backend | Bento e Helena | 10–14 h | E03 |
| E05 Telas de pendentes e de conflito | 3 | frontend | Bento | 8–12 h | E02, E03 |
| E06 Teste em campo antes de anunciar | critério 3 | — | Nicolas | 4–6 h | E01 a E05 |

**Total:** 62 a 88 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E04 + SPEC-15 ──► E01 ──► E02 ──► E05
                           └──► E03 ──► E04 ──┘
                                         └──► E06
```

- **E01** vem primeiro: sem a chave aceita pelo servidor, o reenvio duplica registros.
- **E03 e E04** são a parte grande do aparelho; andam em paralelo à E02.
- **E06** é um passo de pessoa: só depois dele o modo sem internet é anunciado.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-21 e pela SPEC-09 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Chave de idempotência nas rotas de campo

**O que fazer:** cada registro de campo (vistoria, pendência, foto, contagem) leva uma chave gerada no aparelho. O servidor guarda a chave por conta e devolve o mesmo resultado quando ela chega de novo, como a Caixinha já faz. As rotas de campo que entram estão na P1.

**Execução:**

1. 🤖 DDL da tabela de chaves por conta, com prazo de guarda, no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Filtro de idempotência nas rotas da P1, com testes de reenvio.

**Aceite:** critério 1 da spec: um registro reenviado três vezes aparece uma vez só no servidor.

## E02 — Envio em lote e conflitos no servidor

**O que fazer:** uma rota recebe vários registros de uma vez e responde um resultado por registro. Quando o registro mudou no servidor depois que o aparelho o leu, o servidor não sobrescreve: guarda as duas versões e marca o conflito, para o último editor resolver na tela (P2).

**Execução:**

1. 🤖 Rota de lote, versão de cada registro (quem e quando mudou), guarda das duas versões e testes.

**Aceite:** dois aparelhos que mudam o mesmo registro sem internet geram um conflito com as duas versões, e nada se perde.

## E03 — Fila no aparelho e service worker

**O que fazer:** nas telas de campo, o registro vai para uma fila no IndexedDB e sobe quando há rede. A fila sobrevive à queda da sessão única (SPEC-12): o registro pendente fica no aparelho, ligado à pessoa, e sobe depois do novo login dela. O service worker passa a guardar as telas de campo para abrirem sem rede.

**Execução:**

1. 🤖 Fila no IndexedDB, envio quando a rede volta, telas de campo abrindo sem rede pelo service worker e testes.

**Aceite:** um registro feito sem rede sobe depois, inclusive depois de a sessão cair e a pessoa entrar de novo; outra pessoa no mesmo aparelho não vê nem envia o registro dela.

## E04 — Fotos e anexos pendentes

**O que fazer:** as fotos ficam no aparelho, reduzidas como hoje, e sobem uma a uma com a chave do registro. A tela mostra cada anexo como pendente até ele subir.

**Execução:**

1. 🤖 Fila de anexos no aparelho e envio com retomada, com testes.
2. 🤖 No backend, a chave também no envio de anexos, para não guardar a mesma foto duas vezes.

**Aceite:** critério 2 da spec: o anexo pendente aparece como pendente até subir.

## E05 — Telas de pendentes e de conflito

**O que fazer:** um indicador do que ainda não subiu, a lista de pendentes por tela e a tela de conflito, com as duas versões lado a lado e a escolha de quem editou por último.

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** com um conflito fictício, a pessoa vê as duas versões e escolhe uma, e a outra fica no histórico.

## E06 — Teste em campo antes de anunciar

**O que fazer:** o modo sem internet só é anunciado depois de testado no canteiro, com rascunho, conflito e evidência (critério 3).

**Execução:**

1. 👤 **Nicolas (dono):** num canteiro com sinal ruim, registrar uma vistoria e uma pendência com fotos sem rede, provocar um conflito com dois aparelhos e voltar à rede. Conferir: o registro aparece uma vez só, as fotos sobem e o conflito mostra as duas versões, com prints no PR da etapa. **Confirmado:** pendente
2. 🤖 Entrada em Novidades anunciando o modo sem internet.

**Aceite:** critério 3 da spec, com o comentário e os prints no PR.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-27-e01-idempotencia` |
| E02 | `feature-spec-27-e02-lote-conflitos` |
| E03 | `feature-spec-27-e03-fila-aparelho` |
| E04 | `feature-spec-27-e04-anexos-pendentes` |
| E05 | `feature-spec-27-e05-telas-pendentes` |
| E06 | `docs-spec-27-e06-teste-campo` |

## Riscos

- **Dados no aparelho:** registros e fotos ficam guardados no celular até subir. Ao sair da conta, a fila da pessoa fica presa a ela e não aparece para outra (E03); apagar o app apaga o que não subiu, e a tela avisa.
- **Service worker com cache:** hoje ele não guarda nada de propósito, para o app sempre buscar a versão publicada. Guardar as telas de campo exige trocar a versão do cache a cada publicação.
- **Espaço no aparelho:** muitas fotos sem rede enchem o armazenamento; a fila mostra o espaço usado.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Quais telas de campo entram na primeira versão sem internet? (decidir antes da aprovação)
- P2 — Em conflito, quem resolve? (decidir na E02)
- P3 — Quanto tempo o registro pode ficar no aparelho sem subir? (decidir na E03)
