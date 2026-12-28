# SPEC-18 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Preparar o banco para volume maior, do mais barato ao mais caro: medir, indexar, otimizar consultas e formalizar a separação entre leitura e escrita (CQRS); réplica de leitura e particionamento só quando os números pedirem. A Helena faz a spec inteira, e o Bento revisa.

O código de hoje já tem o começo do CQRS: 67 controllers em `controller/read` e 64 em `controller/write`. Só 39 arquivos de `service` usam `@Transactional(readOnly = true)`, quatro controllers de `write` têm rotas `GET` e duas consultas usam `SELECT *`. Não há medição de consultas lentas. Os índices compostos com `id_conta` entram com a SPEC-21, e os arquivos saem do Postgres na SPEC-07 E06.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Medir as consultas | 1 | backend, infra | Helena | 10–14 h | SPEC-06, P1 |
| E02 Índices das consultas mais caras | 2 | sql | Helena | 16–20 h | E01 |
| E03 Consultas otimizadas | 3 | backend | Helena | 24–32 h | E01 |
| E04 CQRS verificado | 4 | backend, infra | Helena | 16–20 h | — |
| E05 Réplica de leitura com roteamento | 5, 7 | backend, infra | Helena | 24–30 h | E04, SPEC-07, SPEC-08, P2 |
| E06 Particionamento das tabelas que crescem | 6 | sql, backend | Helena | 16–20 h | E01, SPEC-20, P2 |

**Total:** 106 a 136 horas: 66 a 86 horas nas E01 a E04 (a spec estima 104) e 40 a 50 nas E05 e E06 (a spec estima 48), que só entram quando os números pedirem.

**Ordem e paralelismo.**

```text
E01 ──► E02
  └──► E03
E04 (a qualquer momento)
E04 + SPEC-07 + SPEC-08 ──► E05
E01 + SPEC-20 ──► E06
```

- **E04** não depende de medição e pode sair primeiro; ela é a base da réplica.
- **E05 e E06** ficam `bloqueada` até a carga medida pedir (P2).
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-06 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Medir as consultas

**O que fazer:** ligar o `pg_stat_statements` e o `auto_explain` para as consultas acima do limite (P1) e montar o painel das consultas mais caras na SPEC-06. Um script versionado lista as 10 piores com o plano.

**Execução:**

1. 🤖 Script de leitura do `pg_stat_statements` e o painel na SPEC-06.
2. 👤 **Nicolas (dono):** ligar as extensões `pg_stat_statements` e `auto_explain` no Postgres do Railway (painel do serviço ou `ALTER SYSTEM`, com reinício) e confirmar que o usuário do backend pode ler a visão. Conferir: `SELECT count(*) FROM pg_stat_statements` responde no banco. **Confirmado:** pendente

**Aceite:** critério 1 da spec, na parte do painel: as consultas mais caras aparecem no painel.

## E02 — Índices das consultas mais caras

**O que fazer:** `EXPLAIN ANALYZE` das 10 piores e índices compostos que batem com os filtros reais, criados com `CREATE INDEX CONCURRENTLY` no `nord-tool-scripts-sql`; os índices nunca usados (`pg_stat_user_indexes`) são removidos.

**Execução:**

1. 🤖 Scripts dos índices, com o plano antes e depois no PR e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente

**Aceite:** critério 1 da spec: as 10 piores têm o plano analisado e a ação registrada.

## E03 — Consultas otimizadas

**O que fazer:** tirar o N+1 dos serviços, trocar os `SELECT *` pelas colunas usadas (junto com a SPEC-14), paginação por chave nas listas grandes e nenhuma coluna de arquivo em consulta de listagem.

**Execução:**

1. 🤖 Ajustes por módulo, com o p95 das telas principais medido antes e depois.

**Aceite:** critério 4 da spec: o p95 das telas principais melhorou.

## E04 — CQRS verificado

**O que fazer:** formalizar a separação que já começa nos controllers. Comandos passam pelo caso de uso em transação no banco principal; consultas têm serviços e queries próprios, sempre em `@Transactional(readOnly = true)`. Uma guarda em `guard/` falha quando um controller de `read` chama um método de escrita ou quando uma rota `GET` grava. As quatro rotas `GET` dentro de `controller/write` são conferidas e mudam de lugar ou de método. A regra entra na steering da SPEC-01 e na arquitetura alvo da SPEC-09. Nada de *event sourcing*.

**Execução:**

1. 🤖 Guarda, `readOnly` nas leituras e a correção das rotas fora do lugar.

**Aceite:** critério 2 da spec: nenhum `GET` grava no banco, e todas as leituras rodam em transação `readOnly`.

**Nota da execução (2026-12-28):** o passo 1 está no backend, na branch `refactor-spec-18-e04-cqrs`.
- **Guarda:** a `CqrsGuardTest` lê o bytecode de cada rota `GET` (com métodos privados e lambdas do controller) e da implementação do serviço chamado. Ela reprova controller fora de `read`/`write`, verbo errado em cada pacote, serviço com transação de escrita, chamada a método de repository que grava e leitura do banco sem `readOnly`. Ela detecta padrões conhecidos, não analisa o SQL: acesso ao banco é chamada a `repository/` ou a `JdbcTemplate`, e gravação é reconhecida pelo nome do método. O que escapar esbarra na transação `readOnly`, que o Postgres recusa para gravação. A varredura não avalia `@ConditionalOnProperty`, então os controllers desligados por padrão também são conferidos.
- **Rotas fora do lugar:** as rotas `GET` de Salas dos Games (4), Gravações do estúdio (2, com o controller saindo da raiz de `controller`), Orquestração da Lugia (1) e Renderizações do marketing (2) foram para controllers de leitura, no mesmo endereço. O retorno do OAuth do GitHub (`GET /central-equipe/entregas/github/callback`) fica em `write`, porque o provedor só chama por `GET` e a rota grava.
- **`readOnly`:** 64 leituras chamadas por `GET` ganharam `@Transactional(readOnly = true)`. As leituras que não tocam o banco (salas em memória, APIs externas) ficaram sem transação, para não segurar conexão.
- **O que ainda grava em `GET`:** 13 leituras, numa lista fechada da guarda, com o motivo. A primeira visita do Financeiro da conta Básica semeia pessoa, categorias e configuração (5). Também gravam: a cotação de investimento, a conclusão da exportação de dados, o último uso do token da integração (2), a conversa da Lugia marcada como lida, os tokens renovados das redes do marketing (2) e as publicações presas. Tirar a gravação dessas rotas muda o contrato com o frontend (um `POST` à parte) ou o momento em que o dado nasce. Isso fica para uma etapa nova, e a E04 segue em andamento até lá.
- **Achado:** `FinanceiroProjecaoServiceImpl#obterMes` já roda em `readOnly` e pode chamar `garantirConfiguracao` (um `INSERT`) quando a conta ainda não tem configuração. No Postgres, isso falha dentro de uma transação somente leitura.
- **SPEC-09:** a E01 (arquitetura alvo) leva a mesma regra para a estrutura nova de contextos.

## E05 — Réplica de leitura com roteamento

**O que fazer:** quando o banco principal for um gargalo medido (P2), escrita no primário e leitura na réplica, roteada por `AbstractRoutingDataSource` pela transação `readOnly`. Depois de uma escrita, as leituras daquele usuário vão ao primário por alguns segundos, e as telas críticas (saldo, conta do mês) leem sempre do primário. No cluster da SPEC-07, o CloudNativePG cuida do primário, das réplicas e do backup.

**Execução:**

1. 🤖 Roteamento e testes, com a regra de leitura depois da escrita.
2. 👤 **Nicolas (dono):** contratar ou ligar a réplica de leitura no provedor escolhido na SPEC-07. Conferir: a réplica responde com atraso registrado no painel. **Confirmado:** pendente

**Aceite:** critério 3 da spec: leituras roteadas e nenhum caso de "salvei e não apareceu" nas telas críticas.

## E06 — Particionamento das tabelas que crescem

**O que fazer:** particionamento declarativo por intervalo de data, com o `pg_partman`, só nas tabelas que crescem sem parar e passam do tamanho combinado (P2): mensagens da Lugia, histórico de vistoria, auditoria e logs. O expurgo da SPEC-20 passa a apagar partições inteiras.

**Execução:**

1. 🤖 Scripts de particionamento com migração dos dados e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Ajuste do expurgo da SPEC-20 e das consultas que filtram por data.

**Aceite:** a tabela particionada responde às mesmas consultas, e o expurgo apaga partições.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `chore-spec-18-e01-medicao` |
| E02 | `chore-spec-18-e02-indices` |
| E03 | `refactor-spec-18-e03-consultas` |
| E04 | `refactor-spec-18-e04-cqrs` |
| E05 | `feature-spec-18-e05-replica` |
| E06 | `chore-spec-18-e06-particionamento` |

## Riscos

- **Índice que trava a tabela:** todo índice novo usa `CONCURRENTLY`, fora de transação, e entra num script próprio.
- **Leitura velha na réplica:** a regra de leitura depois da escrita e as telas críticas no primário cobrem o atraso.
- **Particionar cedo demais:** só entra com o tamanho combinado medido; antes disso, custa mais do que ajuda.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — A partir de quanto tempo uma consulta é lenta? (decidir na E01)
- P2 — Quando a réplica e o particionamento entram? (decidir na E05)
