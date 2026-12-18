# SPEC-11 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-18 por zzNICK (campo `Plano` da [ficha](README.md)).

## Visão geral

A spec vira 4 etapas, o item 1 do MVP, que entregam os quatro critérios de aceite com o banco ainda no Railway. Os itens que só existem depois de outras specs foram passados para elas (D6): restaurar uma conta isolada fica no item 10 da SPEC-21; PITR com WAL e versionamento dos arquivos ficam na SPEC-07. Assim a SPEC-11 pode ser concluída e destravar as specs que esperam por ela.

Regra do plano unificado: **custo zero**. Tudo roda no GitHub Actions do repositório privado `nord-tool-scripts-sql` (cota gratuita de minutos) e num bucket de outro provedor no plano gratuito.

| Etapa | Itens da spec | Repositórios | Estimativa | Depende de |
|---|---|---|---|---|
| E01 Dump diário criptografado fora do Railway (MVP) | 1, 2 e 3 | sql, provedor do bucket, GitHub | 6–8 h | — |
| E02 Teste mensal de restauração (MVP) | 5 | sql, GitHub | 4–6 h | E01 |
| E03 Alertas mínimos de backup (MVP) | 8, sem a SPEC-06 | sql | 2–3 h | E01 (e E02 para o alerta da restauração) |
| E04 Metas, runbook e ensaio (MVP) | 6 | sql, infra | 3–4 h | E02 |

**Total:** 15 a 21 horas, perto dos 2 a 3 dias da spec.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E04
  └───► E03
```

- **Divisão do trabalho** ([plano unificado](../plano-unificado/divisao-do-trabalho.md)): a Helena faz E01 a E04; o Bento revisa e é quem executa o runbook no ensaio da E04, porque o critério pede alguém que não o escreveu.
- E02 e E03 podem andar juntas depois da E01: mexem em workflows diferentes.
- Nenhuma etapa passa de 500 linhas; cada uma é um PR direto para `develop`.
- **Integrar não é concluir.** Nas etapas E01 a E04, o aceite depende de rodar o workflow já em `develop`. O PR de código é integrado com a etapa ainda `em-andamento`; o último passo da `Execução` é um 👤 de aceite depois do merge, e o `concluir` recusa a etapa enquanto ele estiver pendente ([policies/specs.md](../../policies/specs.md), seção 3). A etapa só vira `concluida` num PR da infra depois desse passo confirmado.
- **Agenda:** o GitHub só roda `schedule` a partir da branch padrão (`develop`). Por isso o aceite da E01 pede um run com evento `schedule` na lista de runs do Actions, além do run manual. Antes do merge, o workflow é validado só pela checagem estática do YAML; o primeiro run real é o manual, já em `develop`.

## E01 — Dump diário criptografado fora do Railway (MVP)

**O que fazer:**

1. Script `backup/backup.sh` no `nord-tool-scripts-sql`: `pg_dump -Fc` com o mesmo cliente do Postgres 17 do `dockerfile`, criptografia com `age` usando a chave pública (o arquivo só sai do runner já criptografado), soma SHA-256 e upload para o bucket.
2. Workflow `.github/workflows/backup.yml`: `schedule` diário (madrugada, horário de Brasília) e `workflow_dispatch`, no environment `backup`, com `permissions: contents: read`, actions fixadas por SHA como no `pipeline.yml` e `concurrency` sem cancelamento.
3. **Retenção por prefixo:** `diario/` (todo dia), `semanal/` (domingo) e `mensal/` (dia 1). O bucket tem *object lock* em modo de conformidade (7, 28 e 365 dias) e regras de ciclo de vida que apagam cada prefixo depois do prazo. A chave de aplicação do job de backup só grava: não lista, não lê e não apaga. Conferir o tamanho fica com o vigia da E03, com outra chave, só de listagem.
4. O resumo do run mostra tamanho, duração e o nome do objeto, sem dados do banco.

**Riscos:** o tamanho do dump. Os arquivos ficam no banco (`BYTEA` em `arquivo_armazenado`, cartuchos e capas dos games, estúdio, marketing), e 23 cópias guardadas (7 + 4 + 12) precisam caber no plano gratuito. Por isso a medição é o primeiro passo, antes de criar o bucket (resposta à P2).

**Execução:**

1. 👤 **Nicolas (dono):** medir o tamanho do banco no painel do Railway (Postgres → Metrics) ou com `SELECT pg_size_pretty(pg_database_size(current_database()));` e o das maiores tabelas (`pg_total_relation_size`), e informar no chat ou no PR da etapa. Se 23 × o tamanho, mais 30% de margem, passar de 10 GB, decidir o corte (retenção mensal menor ou cartuchos fora do dump) e registrar em `decisoes.md`. Conferir: o número e a projeção estão no PR. **Confirmado:** pendente
2. 👤 **Nicolas (dono):** criar a conta gratuita do provedor escolhido em P2, o bucket privado com object lock e uma chave de aplicação só de gravação nesse bucket. Conferir: o bucket aparece com object lock ligado. **Confirmado:** pendente
3. 👤 **Nicolas (dono):** gerar o par de chaves `age` (`age-keygen`) no próprio computador, guardar a chave privada em dois lugares fora do GitHub e do Railway (P3) e enviar só a chave pública. Conferir: a chave pública começa com `age1`. **Confirmado:** pendente
4. 👤 **Nicolas (dono):** no GitHub do `nord-tool-scripts-sql`, criar o environment `backup` restrito à branch `develop`, com os secrets `BACKUP_DATABASE_URL` (P4), as credenciais do bucket e a variável `BACKUP_AGE_PUBLIC_KEY`. Conferir: Settings → Environments mostra `backup` com os nomes (os valores não aparecem). **Confirmado:** pendente
5. 🤖 `backup/backup.sh`, `.github/workflows/backup.yml` e a seção "Backup" no `README.md` do `nord-tool-scripts-sql`.
6. 👤 **Nicolas (dono):** depois do merge, rodar `Backup` manualmente uma vez (Actions → Backup → Run workflow) e, no dia seguinte, conferir o primeiro run com evento `schedule`. Conferir: os dois runs passam e os objetos aparecem em `diario/` no bucket, com object lock. **Confirmado:** pendente
7. 👤 **Os dois donos:** baixar o último dump de `semanal/` (já criptografado) para o próprio computador, fora de pastas sincronizadas com o mesmo provedor do bucket. É a segunda cópia da regra 3-2-1 (P9); a rotina periódica fica no runbook da E04. Conferir: cada dono confirma no PR da etapa que tem o arquivo e que a soma SHA-256 bate com a do run. **Confirmado:** pendente

**Aceite:** um run agendado e um manual passam em `develop`; o objeto no bucket está criptografado (`age` sem a chave privada não abre) e com object lock; uma tentativa de apagar ou ler com a chave do job é recusada. A regra 3-2-1 fica: o banco no Railway, o bucket no B2 e a cópia no computador dos donos (P9).

## E02 — Teste mensal de restauração (MVP)

**O que fazer:**

1. Workflow `.github/workflows/restauracao.yml`: `schedule` mensal e `workflow_dispatch`, no environment `restauracao`. Sobe um Postgres 17 descartável como *service container* do próprio runner (nada é criado no Railway), baixa o dump mais recente, confere o SHA-256, descriptografa, roda `pg_restore` e destrói tudo no fim do job.
2. Script `backup/conferir.sql`: contagens das tabelas principais (usuários, obras, arquivos) e consultas de conferência (o maior `id` e a data mais recente de algumas tabelas, para provar que o dump é do dia). O resumo mostra só números e o tempo de cada fase.
3. O tempo total da restauração é o RTO medido, registrado no resumo do run e copiado para o runbook na E04.

**Execução:**

1. 👤 **Nicolas (dono):** criar o environment `restauracao` restrito à branch `develop`, com o secret `BACKUP_AGE_PRIVATE_KEY` e as credenciais de leitura do bucket (P3). Conferir: Settings → Environments mostra `restauracao` com os nomes. **Confirmado:** pendente
2. 🤖 `.github/workflows/restauracao.yml` e `backup/conferir.sql`.
3. 👤 **Nicolas (dono):** depois do merge, rodar `Restauração` manualmente uma vez. Conferir: o run passa em `develop` e o resumo mostra as contagens e o tempo. O primeiro run com evento `schedule` é conferido no mês seguinte, como acompanhamento, sem segurar a conclusão. **Confirmado:** pendente

**Aceite:** o teste rodou com sucesso pelo menos uma vez e o tempo está registrado (critério 2).

## E03 — Alertas mínimos de backup (MVP)

**O que fazer:** até a SPEC-06 existir, o alerta é o próprio GitHub, que já avisa por e-mail quem disparou ou agendou o workflow, mais uma issue aberta automaticamente no `nord-tool-scripts-sql` (custo zero):

1. **Backup falhou:** passo final `if: failure()` no `backup.yml` e no `restauracao.yml` abre ou comenta a issue "Backup com falha" com o link do run.
2. **Backup não rodou:** workflow `backup-vigia.yml`, diário, algumas horas depois do backup, confere a data do último objeto em `diario/`; mais de 26 horas sem objeto novo abre a issue.
3. **Tamanho fora do normal:** o mesmo vigia compara o tamanho dos dois objetos mais recentes pelos metadados da listagem, sem baixar nem ler o conteúdo, e abre a issue se cair mais de 50% ou crescer mais de 100% (limites em P6). Ele usa uma chave própria, só de listagem do bucket, no environment `backup-vigia`; o job de backup continua só gravando.
4. **Simulação:** `workflow_dispatch` com a entrada `simular_falha` que faz o backup falhar de propósito, para provar o critério 4.

**Execução:**

1. 👤 **Nicolas (dono):** criar no provedor uma chave só de listagem do bucket e o environment `backup-vigia` restrito à branch `develop`, com essa chave. Conferir: Settings → Environments mostra `backup-vigia` com os nomes. **Confirmado:** pendente
2. 🤖 Passo de falha nos dois workflows, `.github/workflows/backup-vigia.yml` (atraso e tamanho) e a entrada `simular_falha`. Permissão `issues: write` só nesses jobs.
3. 👤 **Nicolas (dono):** depois do merge, rodar `Backup` com `simular_falha` ligado e rodar o vigia manualmente. Conferir: a issue aparece, o e-mail do GitHub chega e o vigia passa com o backup do dia. **Confirmado:** pendente

**Aceite:** a falha simulada gera alerta (critério 4).

## E04 — Metas, runbook e ensaio (MVP)

**O que fazer:**

1. **Metas:** RPO de 24 h (dump diário) e RTO medido na E02, escritos no runbook (P5).
2. **Cópia dos donos:** rotina periódica para os dois donos baixarem o dump semanal criptografado para o próprio computador, guardando os últimos (P9), com a conferência da soma SHA-256.
3. **Runbook** de restauração passo a passo: onde está o dump, como baixar, como descriptografar, como restaurar num banco novo do Railway ou local, como apontar o backend e como conferir. Os passos com nomes de bucket, hosts e comandos ficam no repositório privado (`nord-tool-scripts-sql/docs/RESTAURACAO.md`); a infra, que é pública, guarda só a visão geral e o link (P7).
4. **Ensaio:** alguém que não escreveu o runbook o executa do zero num banco local e registra no PR o tempo e o que faltou; o que faltar é corrigido no mesmo PR.

**Execução:**

1. 🤖 `docs/RESTAURACAO.md` no `nord-tool-scripts-sql` e a visão geral em `specs/SPEC-11-backup-recuperacao/runbook.md` na infra.
2. 👤 **Bento ou Rodolfo (P8):** executar o runbook num banco local, com a chave privada entregue por um dono só para o ensaio, e registrar no PR o tempo e as dúvidas. Conferir: comentário no PR com o tempo e o resultado das consultas de conferência. **Confirmado:** pendente
3. 🤖 Correções do runbook a partir do ensaio.

**Aceite:** o runbook foi executado por alguém que não o escreveu (critério 3).

## Fora desta spec

Para não criar dependência circular (a SPEC-21 e a SPEC-07 esperam a SPEC-11 inteira), estes itens passam para as specs em que o trabalho acontece:

- **Exportar e restaurar uma conta isolada** (acréscimo do MVP): item 10 da SPEC-21, que já prevê "restaurar uma conta sem afetar as outras". Usa o backup desta spec como rede de segurança.
- **PITR com WAL e versionamento dos arquivos** (itens 4 e 7): SPEC-07, junto do Postgres gerenciado (item 2) e do bucket de arquivos (item 9). O Railway não dá acesso ao arquivamento de WAL, e os arquivos ainda estão no banco.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `ci-spec-11-e01-dump-diario` |
| E02 | `ci-spec-11-e02-teste-restauracao` |
| E03 | `ci-spec-11-e03-alertas-backup` |
| E04 | `docs-spec-11-e04-runbook` |

## Riscos

- **Dump maior que o plano gratuito:** medido antes da aprovação, na resposta à P2. Se não couber, reduzir a retenção mensal ou tirar os cartuchos dos games do dump (eles podem ser recarregados), sempre com decisão do responsável (P2).
- **Cópia dos donos esquecida:** a segunda cópia depende de uma rotina manual (P9). O runbook da E04 fixa a frequência, e o vigia da E03 pode lembrar quando for a hora.
- **Perda da chave privada:** sem ela, nenhum backup abre. Duas cópias fora do GitHub e do Railway, com os dois donos (P3).
- **Credencial do banco com escrita no CI:** usar um usuário só de leitura quando a SPEC-13 criar os papéis (P4).
- **Minutos do Actions:** dump diário e restauração mensal ficam bem abaixo da cota gratuita do repositório privado; o resumo do run mostra a duração para acompanhar.
- **Dados pessoais no runner:** o dump só existe no runner efêmero e sai já criptografado; o resumo do run nunca mostra linhas do banco.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Onde ficam os workflows de backup? Respondida: `nord-tool-scripts-sql`
- P2 — Qual provedor guarda os backups? Respondida: Backblaze B2, com a medição no primeiro passo da E01
- P3 — Quem guarda a chave privada? Respondida: os dois donos, com cópia no secret do environment `restauracao`
- P4 — Com que usuário do banco o backup roda até a SPEC-13? (decidir na E01)
- P5 — As metas RPO 24 h e RTO medido valem para o MVP? (decidir na E04)
- P6 — Limites do alerta de tamanho (decidir na E03)
- P7 — Runbook no repositório privado, com visão geral na infra? (decidir na E04)
- P8 — Quem faz o ensaio do runbook? (decidir na E04)
- P9 — Qual é a segunda cópia da regra 3-2-1? Respondida: o computador dos donos
