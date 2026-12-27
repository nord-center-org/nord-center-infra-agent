# SPEC-15 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Operações simultâneas e falhas parciais sem dado duplicado, perdido ou pela metade: idempotência geral, as races conhecidas resolvidas no banco, efeitos externos depois do commit, chamadas externas com limite de tempo e um cache que não derruba o banco. O backend fica com a Helena; a geração da chave no front, com o Bento. Cada um revisa as etapas do outro.

O código de hoje já tem peças que entram no plano: a chave `cdRequisicao` na Caixinha e no Financeiro (3 dos formulários, de 137 rotas `POST`), a fila de e-mail gravada na mesma transação do cadastro e enviada depois com `FOR UPDATE SKIP LOCKED` (`EmailFilaServiceImpl`), e *advisory locks* do Postgres na biblioteca de games, nas gravações do estúdio e na fila do Marketing. Faltam o Resilience4j, o Testcontainers, o `statement_timeout`, e o cache cobre só duas chaves de vistoria. Os arquivos ainda ficam no Postgres (`ArmazenamentoPostgresServiceImpl`), então o dual-write com o bucket só aparece na SPEC-07.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Idempotência geral pela chave do pedido | 1 | sql, backend, frontend | Helena e Bento | 16–20 h | P1 |
| E02 Inventário das races e testes com Postgres real | 2, 7 | backend | Helena | 14–18 h | — |
| E03 Races do Financeiro: venda de cotas e fechar mês | 2 | sql, backend | Helena | 14–18 h | E02 |
| E04 Races restantes: agente da Lugia e o inventário | 2 | sql, backend | Helena | 14–18 h | E02 |
| E05 Efeitos externos depois do commit | 3 | backend | Helena | 14–18 h | SPEC-09 E03 |
| E06 Limite de tempo, novas tentativas e disjuntor | 4 | backend | Helena | 18–22 h | E02, P2 |
| E07 Cache revisado, com renovação antes de vencer | 5, 6 | backend | Helena | 14–18 h | E06 |
| E08 Cache entre réplicas | 5, 6 | backend | Helena | 10–14 h | E07, SPEC-08 |

**Total:** 114 a 146 horas, dentro do prazo da spec (120 a 144 horas).

**Ordem e paralelismo.**

```text
E01
E02 ──► E03, E04 (em paralelo)
  └──► E06 ──► E07 ──► E08 (com a SPEC-08)
SPEC-09 E03 ──► E05
```

- **E01** e **E02** andam juntas: uma mexe em filtro e formulários, a outra em testes.
- **E03 e E04** dependem dos testes com Postgres real da E02, porque lock e constraint não aparecem em teste com mock.
- **E05** usa o registro de publicação de eventos da SPEC-09 E03, que faz o papel da outbox.
- **E08** só faz sentido com mais de uma réplica (SPEC-08).
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-03 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Idempotência geral pela chave do pedido

**O que fazer:** o cabeçalho `Idempotency-Key` em todo `POST` que cria algo. Uma tabela guarda a chave, o usuário, o hash do corpo e a resposta por 24 horas; a mesma chave devolve a mesma resposta, e a mesma chave com outro corpo recebe 422. O `cdRequisicao` de hoje vira a mesma regra. O front gera a chave por envio de formulário no `apiClient`. Na transição, um `POST` sem chave continua aceito, sem a proteção, para o app Android já instalado (P1). A SPEC-27 E01 (registro sem internet) usa esta mesma chave.

**Execução:**

1. 🤖 DDL da tabela de chaves, com a limpeza das vencidas, no `nord-tool-scripts-sql` e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Filtro no backend e a chave no `apiClient` do front, com testes de reenvio e de corpo diferente.

**Aceite:** critério 3 da spec: reenviar o mesmo `POST` com a mesma chave não cria um segundo registro.

## E02 — Inventário das races e testes com Postgres real

**O que fazer:** listar toda operação de verificar e depois agir, a partir da tabela da spec, com o lugar no código e a solução escolhida (constraint, `SELECT … FOR UPDATE` no agregado, versão otimista ou *advisory lock*). E ligar o Testcontainers para os `repository/**/*IT.java` que o ADR-015 já aceita, rodando pelo Failsafe no CI.

**Execução:**

1. 🤖 Inventário no contexto do backend da spec e o Testcontainers no `pom.xml`, com um primeiro `*IT` de exemplo.

**Aceite:** o inventário está no PR, e um `*IT` roda contra um Postgres real no CI.

## E03 — Races do Financeiro: venda de cotas e fechar mês

**O que fazer:** a venda de cotas trava a posição do ativo com `SELECT … FOR UPDATE` antes de conferir o saldo, e uma constraint impede posição negativa. Fechar e reabrir o mês viram uma transação única, com trava na conta do mês, e uma constraint impede dois fechamentos do mesmo mês.

**Execução:**

1. 🤖 DDL das constraints e entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Travas no serviço e `*IT` com duas requisições ao mesmo tempo.

**Aceite:** critérios 1 e 2 da spec: das duas vendas simultâneas que passam da posição, uma é recusada; dois "fechar mês" simultâneos geram um fechamento só.

## E04 — Races restantes: agente da Lugia e o inventário

**O que fazer:** a criação do agente da Lugia no primeiro uso passa a usar *advisory lock*, como a biblioteca de games já faz, e a confirmar o recurso antes de gravar, para não ficar órfão. As outras races do inventário (por exemplo, a liberação de chaves) ganham a solução da E02.

**Execução:**

1. 🤖 DDL do que o inventário pedir, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Travas e `*IT` de cada race.

**Aceite:** dois primeiros usos simultâneos da Lugia criam um agente só; cada race do inventário tem um `*IT` verde.

## E05 — Efeitos externos depois do commit

**O que fazer:** o e-mail já é gravado na fila dentro da transação e enviado depois (o padrão de outbox), e fica como está. Os outros efeitos externos (notificação, push e chamadas a provedores depois de gravar) passam a sair depois do commit, pelo registro de eventos da SPEC-09 E03 ou por `@TransactionalEventListener(AFTER_COMMIT)` onde o evento ainda não existe. O caso dos arquivos no bucket fica com a SPEC-07, quando eles saírem do Postgres (D2).

**Execução:**

1. 🤖 Troca dos efeitos externos para depois do commit, com teste de que uma transação desfeita não dispara nada.

**Aceite:** uma transação desfeita não envia notificação nem chama provedor.

## E06 — Limite de tempo, novas tentativas e disjuntor

**O que fazer:** o Resilience4j em toda chamada externa (cotação, provedores de IA, e-mail, GitHub): limite de tempo explícito, nova tentativa só em operação idempotente, com espera crescente e aleatória e um limite, e disjuntor para parar de insistir num serviço lento. Nenhuma chamada externa dentro de transação de banco. O `statement_timeout` do Postgres e o `connectionTimeout` do Hikari ficam definidos em todos os perfis, com o limite total da requisição menor que o do proxy (P2).

**Execução:**

1. 🤖 Configuração, a retirada das chamadas externas de dentro das transações e testes com um provedor lento falso.

**Aceite:** critério 4 da spec: com o provedor de IA lento, o pool de conexões não esgota e o resto do sistema responde.

## E07 — Cache revisado, com renovação antes de vencer

**O que fazer:** revisar os dois caches de hoje e incluir os candidatos da spec (cargos, empresas, colaboradores, ferramentas, obras, permissões efetivas e cotações), com invalidação na escrita, renovação antes de vencer (`refreshAfterWrite`), prazo com variação aleatória por chave e as métricas de acerto na SPEC-06. Dados pessoais que mudam o tempo todo ficam fora.

**Execução:**

1. 🤖 Caches e testes de carregamento único por chave.

**Aceite:** critério 5 da spec numa instância: ao vencer uma chave muito acessada, o banco recebe uma consulta, não uma por requisição.

## E08 — Cache entre réplicas

**O que fazer:** com mais de uma réplica (SPEC-08), a invalidação passa pelo `LISTEN/NOTIFY` do Postgres e o carregamento único entre réplicas usa *advisory lock*. Sem Redis, como a spec decidiu.

**Execução:**

1. 🤖 Invalidação entre réplicas e teste com duas instâncias.

**Aceite:** critério 5 da spec com duas réplicas.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-15-e01-idempotencia` |
| E02 | `test-spec-15-e02-inventario-races` |
| E03 | `fix-spec-15-e03-races-financeiro` |
| E04 | `fix-spec-15-e04-races-restantes` |
| E05 | `refactor-spec-15-e05-pos-commit` |
| E06 | `feature-spec-15-e06-resiliencia` |
| E07 | `feature-spec-15-e07-cache` |
| E08 | `feature-spec-15-e08-cache-replicas` |

## Riscos

- **Trava demais:** um `FOR UPDATE` no lugar errado serializa o módulo todo. A trava fica só no agregado (a posição de um ativo, a conta de um mês), e o `*IT` mede o tempo.
- **Chave de idempotência guardando dado pessoal:** a resposta guardada pode ter dado pessoal. Ela vence em 24 horas e entra na retenção da SPEC-20.
- **Nova tentativa que cobra duas vezes:** só operações idempotentes têm nova tentativa; a cobrança da SPEC-22 usa a chave da E01.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Um `POST` sem a chave de idempotência continua aceito na transição? (decidir antes da aprovação)
- P2 — Quais limites de tempo valem para a requisição, o banco e o pool? (decidir na E06)
