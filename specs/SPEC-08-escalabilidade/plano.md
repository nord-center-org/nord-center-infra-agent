# SPEC-08 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

O backend pronto para várias réplicas atrás do balanceador do cluster da SPEC-07, com desligamento gracioso, autoscaling e testes de carga antes e depois. O trabalho real é tirar da memória de cada instância o que precisa valer para todas. A Helena faz a spec inteira, e o Bento revisa a reconexão do front.

O código de hoje confirma os pontos da spec: o limite de tentativas conta num cache Caffeine em memória (`LimiteTentativasServiceImpl`); dez serviços têm `@Scheduled` sem trava entre instâncias (a fila de e-mail já usa `FOR UPDATE SKIP LOCKED` e não duplica envio); a Lugia responde por SSE (`LugiaTempoRealServiceImpl`); não há `server.shutdown=graceful`. O cache entre réplicas está planejado na SPEC-15 E08 e não se repete aqui (D2).

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Limite de tentativas no Postgres | tabela, linha 1 | sql, backend | Helena | 8–10 h | — |
| E02 Tarefas agendadas com trava entre instâncias | tabela, linha 7 | sql, backend | Helena | 8–12 h | — |
| E03 SSE da Lugia e sessões do MCP | tabela, linhas 3 e 4 | backend, frontend | Helena | 12–16 h | P2 |
| E04 Desligamento gracioso | 2, L-67 | backend, infra | Helena | 8–10 h | SPEC-07 E03 |
| E05 Réplicas, HPA, PodDisruptionBudget e conexões | 3, tabela, linha 5 | infra | Helena | 10–14 h | E01 a E04, SPEC-07 E05, SPEC-15 E08, P3 |
| E06 Testes de carga com SLO | benchmarks 1 e 3 | backend, infra | Helena | 20–26 h | E05, SPEC-06, P1 |
| E07 Microbenchmarks com JMH | benchmarks 2 | backend | Helena | 12–16 h | — |
| E08 Escala a zero no MCP e no `develop` | L-67 | infra | Helena | 8–12 h | E05 |

**Total:** 86 a 116 horas, abaixo do prazo da spec (120 a 144 horas), porque o cache entre réplicas ficou na SPEC-15 e os arquivos na SPEC-07.

**Ordem e paralelismo.**

```text
E01, E02, E03, E07 (em paralelo, sem cluster)
SPEC-07 E03 ──► E04 ──► E05 ──► E06
                          └──► E08
```

- **E01, E02, E03 e E07** não precisam do cluster e podem sair antes da SPEC-07.
- **E05 a E08** precisam do cluster da SPEC-07.
- Na ficha, todas as etapas ficam `bloqueada` pelas SPEC-06 e 07 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Limite de tentativas no Postgres

**O que fazer:** o contador do `LimiteTentativasServiceImpl` sai do Caffeine para uma tabela do Postgres (decidido na spec), com `INSERT … ON CONFLICT` atômico por chave e janela, e a limpeza das janelas vencidas. O limite passa a valer no total das réplicas.

**Execução:**

1. 🤖 DDL da tabela de tentativas no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Serviço novo e testes, incluindo um `*IT` com duas instâncias contando juntas.

**Aceite:** critério 1 da spec, na parte do login: com três instâncias, o limite vale no total.

## E02 — Tarefas agendadas com trava entre instâncias

**O que fazer:** os dez serviços com `@Scheduled` ganham uma trava entre instâncias (ShedLock com a tabela no Postgres), para cada tarefa rodar numa instância só. O `AdminBootstrapRunner` passa a depender de uma constraint única, e não só da tabela vazia.

**Execução:**

1. 🤖 DDL da tabela de travas e da constraint, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Trava nos dez agendamentos e testes.

**Aceite:** com duas instâncias, cada tarefa agendada roda uma vez por ciclo.

## E03 — SSE da Lugia e sessões do MCP

**O que fazer:** a rota SSE da Lugia ganha um limite de leitura maior e manda um aviso de reconexão no desligamento; o chat do front reconecta sozinho e continua de onde parou, como o canal de avisos da Lugia (`utils/lugiaTempoReal`) já faz. O MCP segue com uma réplica, como o ADR-010 exige (P2).

**Execução:**

1. 🤖 Ajustes na rota e no front, com teste de reconexão.

**Aceite:** o chat da Lugia continua depois de um rollout, sem a pessoa recarregar a tela.

## E04 — Desligamento gracioso

**O que fazer:** `server.shutdown=graceful` e `spring.lifecycle.timeout-per-shutdown-phase` (30 s) no backend; `preStop` com pausa de 5 a 10 s e `terminationGracePeriodSeconds` maior que a soma dos dois nos manifests da SPEC-07. Durante esse tempo, o pod termina as requisições, avisa as conexões SSE e libera as travas.

**Execução:**

1. 🤖 Configuração no backend e nos manifests, com teste de rollout sob tráfego no cluster local.

**Aceite:** critério 2 da spec: um rollout com tráfego constante não gera 5xx.

## E05 — Réplicas, HPA, PodDisruptionBudget e conexões

**O que fazer:** em `prod`, no mínimo duas réplicas, HPA por CPU (e por latência quando a SPEC-06 tiver a métrica) e PodDisruptionBudget. O pool do Hikari é dimensionado pelo número de réplicas, para não passar do `max_connections` do Postgres (P3). O front é estático e escala sem mudança.

**Execução:**

1. 🤖 HPA, PDB e a conta do pool nos manifests e no backend.

**Aceite:** critério 3 da spec: o HPA escala sob carga e volta ao mínimo depois.

## E06 — Testes de carga com SLO

**O que fazer:** cenários em k6 versionados (login e renovação, extrato e conta do mês, listagem de apartamentos, upload de termo e o chat da Lugia com provedor simulado), rodando contra `develop` sob demanda e toda semana, nunca no PR. Antes, o SLO acordado (P1). O resultado de cada rodada fica como artefato do CI, comparado com o anterior, com alerta em regressão. A SPEC-05 usa esse resultado como gate de release.

**Execução:**

1. 🤖 Cenários, workflow semanal e a comparação com a rodada anterior.

**Aceite:** critério 4 da spec: o relatório de carga com o SLO atingido e a capacidade máxima registrada.

## E07 — Microbenchmarks com JMH

**O que fazer:** benchmarks do código quente e puro (`PermissaoCalculator`, projeção do Financeiro, leitura de XLSX e montagem de PDF) em `src/jmh/java/**/*Benchmark.java`, no profile `jmh`, fora do `mvn verify`, como o ADR-015 já permite.

**Execução:**

1. 🤖 Profile, benchmarks e o resultado no PR.

**Aceite:** os benchmarks rodam pelo profile e o resultado fica registrado.

**Nota da execução (2026-12-28):** o passo 1 está no backend, na branch `test-spec-08-e07-jmh`.
- **Profile `jmh`:** JMH 1.37 entra só no profile, com o `build-helper` acrescentando `src/jmh/java` às fontes de teste e o `exec-maven-plugin` 3.5.0 rodando o `org.openjdk.jmh.Main`. O `mvn verify` comum não compila nem roda os benchmarks. Comando: `mvn -Pjmh test-compile exec:exec`, ou `-Djmh.args="<Benchmark>"` para um só.
- **Benchmarks:** `PermissaoCalculatorBenchmark`, `ProjecaoCalculatorBenchmark`, `LeitorXlsxBenchmark` e `LeitorPdfBenchmark`, cada um no pacote da classe medida (ADR-015).
- **Montagem de PDF:** o plano pedia a montagem de PDF, mas o backend não monta PDF hoje: a montagem fica no frontend. Do lado do servidor, o PDF que vale medir é a leitura do extrato da SPEC-39, que é o benchmark que entrou.
- **Resultado na máquina de teste** (4 vCPUs, OpenJDK 21.0.13, 1 fork, 3 aquecimentos e 5 medições de 1 s; valores sintéticos):

| Benchmark | Caso | Média |
|---|---|---|
| Permissões | perfil completo com exceções | 10,4 µs ± 0,9 |
| Permissões | administrador por curinga | 9,2 µs ± 1,1 |
| Projeção do mês | com estimativa (40 categorias, 12 meses) | 8,2 µs ± 1,3 |
| Projeção do mês | mês fechado | 3,3 µs ± 0,4 |
| Extrato XLSX | 100 linhas | 2,6 ms ± 1,1 |
| Extrato XLSX | 2.000 linhas | 26,3 ms ± 5,1 |
| Extrato PDF | 2 páginas | 2,4 ms ± 0,6 |
| Extrato PDF | 20 páginas | 20,5 ms ± 5,0 |

Nenhum dos quatro pede otimização agora: as permissões e a projeção ficam em microssegundos, e, nas amostras sintéticas de até 2.000 linhas e 20 páginas, a leitura do extrato fica abaixo de 30 ms. Cada benchmark de extrato confere no `@Setup`, fora da medição, que todos os lançamentos da amostra são lidos (revisão do Bento). A etapa é concluída depois do merge do backend.

## E08 — Escala a zero no MCP e no `develop`

**O que fazer:** KEDA (ou Knative) desliga o MCP e o ambiente `develop` sem tráfego e liga na primeira requisição. O backend de produção não escala a zero, porque a JVM leva segundos para subir.

**Execução:**

1. 🤖 Configuração e o tempo de partida medido no PR.

**Aceite:** o `develop` desliga fora do horário e liga na primeira requisição, com o tempo de partida registrado.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-08-e01-tentativas-postgres` |
| E02 | `feature-spec-08-e02-shedlock` |
| E03 | `feature-spec-08-e03-sse-reconexao` |
| E04 | `chore-spec-08-e04-desligamento` |
| E05 | `chore-spec-08-e05-replicas` |
| E06 | `test-spec-08-e06-carga` |
| E07 | `test-spec-08-e07-jmh` |
| E08 | `chore-spec-08-e08-escala-zero` |

## Riscos

- **Teste de carga em produção:** os cenários rodam só contra `develop`, com dados fictícios.
- **Tarefa agendada que deixa de rodar:** se a instância com a trava cair, a trava vence e outra instância assume; o teste da E02 cobre isso.
- **Pool estourando o banco:** a conta da E05 fica no PR, com o `max_connections` do Postgres de produção.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Qual é o SLO das rotas principais? (decidir na E06)
- P2 — O MCP continua com uma réplica? (decidir na E03)
- P3 — Pool por réplica ou PgBouncer? (decidir na E05)
