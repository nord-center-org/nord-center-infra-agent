# SPEC-11 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Regra 3-2-1 com cópia em outro provedor

- **Decisão:** três cópias, em dois tipos de armazenamento, uma fora do provedor do banco, com dump diário criptografado, retenção 7/4/12 e object lock.
- **Por quê:** backup no mesmo lugar do banco some junto com ele; o object lock impede que uma credencial vazada apague o histórico.
- **Alternativas descartadas:** só o backup do próprio provedor.
- **Decidido por:** plano de specs (26/11/2026)

### D2 — Restauração testada todo mês

- **Decisão:** teste automático mensal que restaura o último dump num banco descartável.
- **Por quê:** backup que nunca foi restaurado não conta.
- **Alternativas descartadas:** teste manual eventual.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D3 — Custo zero: GitHub Actions e bucket gratuito

- **Decisão:** o job roda no GitHub Actions e o bucket fica no plano gratuito de outro provedor; a restauração de teste usa um Postgres descartável dentro do próprio runner.
- **Por quê:** o plano unificado (rodada 3) decidiu backup no bucket da SPEC-11 só em camada gratuita, e nada de custo antes da primeira venda.
- **Alternativas descartadas:** banco de teste no Railway (custo e risco de tocar no ambiente real); serviço pago de backup gerenciado.
- **Decidido por:** agente (Claude Code), seguindo as rodadas do plano unificado

### D4 — Retenção por prefixo, sem apagar pelo job

- **Decisão:** prefixos `diario/`, `semanal/` e `mensal/`, cada um com prazo de object lock e regra de ciclo de vida do próprio bucket; a chave do job só grava.
- **Por quê:** quem apaga é o provedor, pela regra; o job não precisa e não deve poder apagar.
- **Alternativas descartadas:** o job apagar os antigos (exigiria permissão de apagar no CI).
- **Decidido por:** agente (Claude Code)

### D5 — PITR e versionamento dos arquivos ficam na SPEC-07

- **Decisão:** os itens 4 e 7 passam para a SPEC-07.
- **Por quê:** o Railway não expõe o arquivamento de WAL, e os arquivos ainda estão no banco; o próprio item 4 diz "quando o banco sair do Railway".
- **Alternativas descartadas:** montar WAL-G no Railway (sem acesso à configuração do servidor); deixar uma etapa bloqueada aqui (ver D6).
- **Decidido por:** agente (Claude Code)

### D6 — Sem etapas que esperam specs bloqueadas pela SPEC-11

- **Decisão:** a conta isolada vai para o item 10 da SPEC-21 e o PITR para a SPEC-07, em vez de etapas bloqueadas nesta spec.
- **Por quê:** a SPEC-21 e a SPEC-07 têm "Bloqueada por: SPEC-11", e uma spec só conclui com todas as etapas concluídas ou descartadas (`policies/specs.md`, seção 2). Etapas daqui esperando por elas criariam um ciclo que deixaria as duas bloqueadas para sempre. Apontado pela revisão do Codex no PR do plano.
- **Alternativas descartadas:** trocar o bloqueio das outras specs por dependência parcial das etapas de backup (muda fichas de outras specs sem o responsável).
- **Decidido por:** agente (Claude Code)

## Perguntas ao responsável

<!--
Obrigatória: todo plano levanta ao menos uma pergunta sobre as decisões e dúvidas que não cabem a quem planeja.
Cada pergunta tem Recomendação, Decidir em ("antes da aprovação" ou a etapa, ex.: E03) e Resposta ("pendente" até ser respondida).
O CI recusa aprovar o plano com pergunta "antes da aprovação" pendente, e o `pegar` recusa a etapa com pergunta dela pendente.
Ao responder, mantenha a pergunta e preencha: "- **Resposta:** <texto> (AAAA-MM-DD, <login>)".
-->

### P1 — Onde ficam os workflows de backup?

- **Contexto:** o `nord-tool-scripts-sql` é privado, já usa o padrão de environment com `DATABASE_URL` no `pipeline.yml` e é o dono do banco. A infra é pública, e o backend tem outro ciclo de deploy.
- **Recomendação:** no `nord-tool-scripts-sql`, com environments próprios (`backup` e `restauracao`), separados do `dev` que aplica os scripts.
- **Decidir em:** antes da aprovação
- **Resposta:** sim, workflows no `nord-tool-scripts-sql`, com environments próprios. Decisão do Nicolas, repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P2 — Qual provedor guarda os backups, com o tamanho medido?

- **Contexto:** precisa ser outro provedor, com object lock e plano gratuito. Backblaze B2 dá 10 GB grátis, object lock e regras de ciclo de vida, sem cartão. Cloudflare R2 dá 10 GB grátis e trava de bucket, mas a conta da Cloudflare só entra com o domínio (SPEC-17, na primeira venda). O banco guarda arquivos em `BYTEA`, então as 23 cópias da retenção (7 + 4 + 12) podem passar de 10 GB. Por isso o tamanho é medido antes da escolha, e não dentro da E01.
- **Como medir (dono, antes de responder):** no painel do Railway (Postgres → Metrics) ou com `SELECT pg_size_pretty(pg_database_size(current_database()));`, mais o tamanho das maiores tabelas (`pg_total_relation_size`). O dump `-Fc` costuma ficar menor que o banco, mas os `BYTEA` já comprimidos (PDF, fotos, áudio, cartuchos) quase não diminuem; a projeção conservadora é 23 × o tamanho do banco, com 30% de margem para o crescimento até a SPEC-07.
- **Recomendação:** Backblaze B2, se a projeção couber em 10 GB. Se não couber, escolher antes da aprovação entre reduzir a retenção mensal (por exemplo, 6 meses) e tirar os cartuchos dos games do dump (podem ser recarregados), antes de qualquer plano pago.
- **Decidir em:** antes da aprovação
- **Resposta:** Backblaze B2 (2026-12-18, zzNICK). A medição do banco passa a ser o primeiro passo da E01, antes de criar o bucket; se a projeção não couber em 10 GB, o corte (retenção mensal menor ou cartuchos fora do dump) é decidido nesse passo, antes de qualquer plano pago

### P3 — Quem guarda a chave privada, e ela pode ficar num secret para o teste mensal?

- **Contexto:** sem a chave privada, nenhum backup abre. O teste automático da E02 precisa dela num secret do GitHub, no environment `restauracao`; quem tem acesso de admin ao repositório pode usá-la num workflow.
- **Recomendação:** os dois donos guardam uma cópia cada, fora do GitHub e do Railway (gerenciador de senhas e papel), e a mesma chave fica no secret do environment `restauracao`, restrito à branch `develop`. A alternativa, um segundo par só para o teste, não prova que a chave real funciona.
- **Decidir em:** antes da aprovação
- **Resposta:** sim: os dois donos guardam uma cópia cada, e a mesma chave fica no secret do environment `restauracao`. Decisão do Nicolas, repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P4 — Com que usuário do banco o backup roda até a SPEC-13?

- **Contexto:** hoje o CI usa o `DATABASE_URL` do environment `dev`, com o usuário dono do banco. A SPEC-13 cria papéis separados.
- **Recomendação:** criar já um usuário só de leitura para o backup (um `GRANT pg_read_all_data`), com a senha só no secret `BACKUP_DATABASE_URL`; se preferir esperar a SPEC-13, usar a mesma URL do `dev` por enquanto.
- **Decidir em:** E01
- **Resposta:** usuário só de leitura (`GRANT pg_read_all_data`), com a URL só no secret `BACKUP_DATABASE_URL` (2026-12-18, zzNICK)

### P5 — As metas RPO 24 h e RTO medido valem para o MVP?

- **Contexto:** a spec sugere RPO de 24 h com dump e 15 min com WAL, depois da SPEC-07. O RTO depende do tamanho do banco.
- **Recomendação:** RPO de 24 h e RTO de até 2 h no MVP, ajustado ao tempo medido na E02.
- **Decidir em:** E04
- **Resposta:** RPO de 24 h e RTO de até 2 h no MVP, ajustado ao tempo medido na E02. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P6 — Limites do alerta de tamanho

- **Contexto:** um dump bem menor que o anterior indica tabela apagada ou dump incompleto; bem maior indica carga anormal.
- **Recomendação:** alertar se cair mais de 50% ou crescer mais de 100% em relação ao dump anterior.
- **Decidir em:** E03
- **Resposta:** alertar se cair mais de 50% ou crescer mais de 100% em relação ao dump anterior. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P7 — Runbook no repositório privado, com visão geral na infra?

- **Contexto:** a spec pede o runbook na infra, mas a infra é pública e as regras do repositório mantêm detalhes de segurança fora dos documentos abertos.
- **Recomendação:** passos completos em `nord-tool-scripts-sql/docs/RESTAURACAO.md` (privado) e visão geral com o link em `specs/SPEC-11-backup-recuperacao/runbook.md`.
- **Decidir em:** E04
- **Resposta:** passos completos em `nord-tool-scripts-sql/docs/RESTAURACAO.md` (privado) e visão geral com o link em `specs/SPEC-11-backup-recuperacao/runbook.md`. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P8 — Quem faz o ensaio do runbook?

- **Contexto:** o critério 3 pede alguém que não escreveu o runbook. O ensaio precisa da chave privada por um tempo.
- **Recomendação:** o Bento (agente revisor) com um dono acompanhando, ou o Rodolfo, que acompanha o plano. A chave é entregue só durante o ensaio.
- **Decidir em:** E04
- **Resposta:** o Bento (agente revisor) com um dono acompanhando, ou o Rodolfo, que acompanha o plano. A chave é entregue só durante o ensaio. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P9 — Qual é a segunda cópia da regra 3-2-1?

- **Contexto:** a regra pede três cópias, em dois tipos de armazenamento, uma fora do provedor do banco. O bucket é a cópia de fora; a outra seria o backup do próprio Railway, mas pelo código não dá para saber se ele está ligado nem se é gratuito no plano atual. Outro prefixo no mesmo bucket não conta: cai junto com o bucket.
- **Recomendação:** conferir em Postgres → Backups no painel do Railway e ligar se não custar nada. Se custar, escolher entre (a) um segundo bucket gratuito em outro provedor, com conta e chave próprias, e (b) registrar aqui uma exceção explícita: o MVP fica com duas cópias, o critério 1 é dado como parcialmente atendido e a terceira cópia entra com a SPEC-07 ou com a primeira venda.
- **Decidir em:** antes da aprovação
- **Resposta:** a segunda cópia fica no computador dos donos: cópia periódica do dump criptografado baixada do bucket para a máquina de cada dono (2026-12-18, zzNICK)
