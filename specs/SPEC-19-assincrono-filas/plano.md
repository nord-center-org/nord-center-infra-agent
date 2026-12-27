# SPEC-19 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Tirar da requisição o trabalho que demora ou que depende de serviço externo: a tarefa vai para uma fila, um worker processa com novas tentativas, e a que sempre falha sai para uma fila de mensagens mortas (DLQ) sem travar as outras. A spec manda medir antes e só adotar um broker se os números pedirem. A Helena faz o backend e o banco; a tela de reprocessar e o status das tarefas longas, o Bento. Cada um revisa as etapas do outro.

O código já andou desde a spec: o e-mail não sai mais por SMTP dentro da requisição. O cadastro grava na tabela `email_envio`, e o `EmailFilaServiceImpl` envia a cada 15 segundos, reservando um lote com `FOR UPDATE SKIP LOCKED`, com até 5 tentativas (esperas de 1, 5, 15 e 60 minutos) e a situação `FALHOU` no fim. Os critérios 1 e 2 da spec, no e-mail, provavelmente já valem; a E01 confere com teste. O plano generaliza esse padrão, que já roda em produção, em vez de trazer uma biblioteca nova (P1).

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Medir as candidatas e conferir a fila de e-mail | 1 | backend | Helena | 8–10 h | SPEC-06 |
| E02 Fila genérica de tarefas no Postgres | 2, 4 | sql, backend | Helena | 20–26 h | E01, SPEC-15 E01, P1 |
| E03 Fila de mensagens mortas e mensagem envenenada | 5, 6 | sql, backend, frontend | Helena e Bento | 16–20 h | E02 |
| E04 Tarefas longas com status para a pessoa | 7 | backend, frontend | Helena e Bento | 16–22 h | E02 |
| E05 Métricas e alertas da fila | 8 | backend | Helena | 6–8 h | E03, SPEC-06 |
| E06 Broker dedicado, só com gatilho | 3 | backend, infra | Helena | 24–32 h | E05, SPEC-07, P2 |

**Total:** 66 a 86 horas com a fila no Postgres (a spec estima 80 a 112) e mais 24 a 32 com o broker (a spec estima 32), que só entra com o gatilho.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E03 ──► E05 ──► E06 (só com o gatilho)
          └──► E04
```

- **E03 e E04** andam em paralelo depois da E02.
- **E06** fica `bloqueada` até o gatilho da P2.
- Na ficha, todas as etapas ficam `bloqueada` pelas SPEC-06 e 15 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Medir as candidatas e conferir a fila de e-mail

**O que fazer:** listar as rotas com p95 acima de 1 a 2 segundos e as chamadas externas dentro da requisição (com a SPEC-06), cada uma numa linha com tarefa, tempo, volume e impacto. As candidatas conhecidas são a exportação de dados da SPEC-20 (`ExportacaoDadosServiceImpl`), a importação de proventos e os avisos de sessão. E testes que provam os critérios 1 e 2 na fila de e-mail: o cadastro responde sem esperar o envio, e com o provedor fora do ar os e-mails esperam e saem quando ele volta.

**Execução:**

1. 🤖 A lista no contexto do backend da spec e os testes da fila de e-mail.

**Aceite:** critérios 1 e 2 da spec provados por teste na fila de e-mail, e a lista de candidatas no PR.

## E02 — Fila genérica de tarefas no Postgres

**O que fazer:** uma tabela de tarefas (tipo, carga, situação, tentativas, próxima tentativa, último erro e um id único por mensagem) e um worker no mesmo padrão da fila de e-mail: lote reservado com `FOR UPDATE SKIP LOCKED`, espera crescente e limite de tentativas. Cada tipo de tarefa tem um consumidor idempotente, que registra o id já processado (com a chave da SPEC-15 E01). A fila de e-mail passa a ser um tipo da fila genérica, sem mudar o comportamento. A trava entre instâncias vem da SPEC-08 E02 quando houver réplicas.

**Execução:**

1. 🤖 DDL da tabela de tarefas e do registro de processados no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Worker, consumidores e a migração do e-mail para a fila genérica, com os testes da E01 verdes.

**Aceite:** critério 4 da spec: a mesma mensagem entregue duas vezes produz um único efeito.

## E03 — Fila de mensagens mortas e mensagem envenenada

**O que fazer:** depois do limite de tentativas, a tarefa vai para a DLQ com o erro e o histórico. Erro que não se recupera (formato inválido, registro apagado) vai direto para a DLQ, sem gastar tentativas, e nunca entra em laço. Uma tela do ADM lista a DLQ e permite reprocessar ou descartar, com o registro de quem fez.

**Execução:**

1. 🤖 DDL da DLQ e do registro de ações, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Regras no worker, rotas do ADM e a tela, com testes.

**Aceite:** critério 3 da spec: uma mensagem malformada vai para a DLQ sem atrasar as outras, e dá para reprocessar pela tela.

## E04 — Tarefas longas com status para a pessoa

**O que fazer:** a tarefa longa devolve um id na hora; o front mostra o andamento e avisa quando termina, pelo canal de avisos que a Lugia já usa ou por consulta ao status. Começa pela exportação de dados da SPEC-20 e pela importação de proventos.

**Execução:**

1. 🤖 Rotas de status, a mudança das duas tarefas para a fila e as telas, com testes.

**Aceite:** pedir a exportação devolve um id na hora, e a pessoa recebe o aviso quando o arquivo fica pronto.

## E05 — Métricas e alertas da fila

**O que fazer:** tamanho da fila, idade da mensagem mais antiga, taxa de falha e itens na DLQ, no painel e com alertas da SPEC-06.

**Execução:**

1. 🤖 Métricas e alertas, com teste de que cada métrica muda quando a fila muda.

**Aceite:** um item novo na DLQ dispara o alerta.

## E06 — Broker dedicado, só com gatilho

**O que fazer:** quando o gatilho da P2 for atingido, RabbitMQ no cluster da SPEC-07 (ou gerenciado), atrás de uma interface de fila, para o resto do sistema não mudar. O SQS fica de fora, porque a SPEC-07 aponta para VPS.

**Execução:**

1. 🤖 Interface, implementação com RabbitMQ e testes com um broker local.
2. 👤 **Nicolas (dono):** aprovar o custo do broker no provedor da SPEC-07, se for gerenciado. Conferir: o broker responde no ambiente de `develop`. **Confirmado:** pendente

**Aceite:** os quatro critérios da spec com o broker no lugar da fila no Postgres.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `test-spec-19-e01-medicao-fila-email` |
| E02 | `feature-spec-19-e02-fila-tarefas` |
| E03 | `feature-spec-19-e03-dlq` |
| E04 | `feature-spec-19-e04-tarefas-longas` |
| E05 | `feature-spec-19-e05-metricas-fila` |
| E06 | `feature-spec-19-e06-broker` |

## Riscos

- **Mexer no e-mail que já funciona:** a migração da E02 mantém o comportamento, com os testes da E01 provando antes e depois.
- **Fila no Postgres pesando no banco:** o lote é pequeno, a reserva usa `SKIP LOCKED` e as tarefas concluídas são apagadas pela retenção da SPEC-20.
- **Dado pessoal na carga da tarefa:** como a fila de e-mail já faz, a carga é apagada quando a tarefa termina.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Generalizar a fila de e-mail ou usar uma biblioteca (db-scheduler ou JobRunr)? (decidir na E02)
- P2 — Qual é o gatilho para um broker dedicado? (decidir na E06)
