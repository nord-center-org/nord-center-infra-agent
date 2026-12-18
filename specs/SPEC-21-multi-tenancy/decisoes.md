# SPEC-21 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Banco e esquema compartilhados, com coluna da conta e RLS

- **Decisão:** toda tabela de cliente ganha a conta, filtrada na aplicação, com RLS por conta como rede de segurança.
- **Por quê:** é o modelo mais barato de operar para muitos clientes pequenos e médios.
- **Alternativas descartadas:** um esquema por cliente (cada script DDL rodaria em N esquemas); um banco por cliente (caro e pesado).
- **Decidido por:** plano de specs (26/11/2026)

### D2 — "Conta", não "empresa"

- **Decisão:** o cliente do serviço se chama conta.
- **Por quê:** a tabela `empresas` já representa as empresas que trabalham nas obras.
- **Alternativas descartadas:** reaproveitar `empresas`.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D3 — Guarda antes do filtro

- **Decisão:** a guarda de isolamento (E03) entra antes do filtro (E04), com uma lista de rotas pendentes que só diminui.
- **Por quê:** cada PR do filtro prova o que fechou, e nenhuma rota nova nasce sem filtro.
- **Alternativas descartadas:** escrever a guarda no fim.
- **Decidido por:** agente (Claude Code)

### D4 — Gatilho temporário na expansão

- **Decisão:** durante a expansão, um gatilho preenche a conta interna em linhas novas; ele sai na contração.
- **Por quê:** o backend publicado só passa a mandar a conta na E04; sem o gatilho, linhas novas ficariam sem dono até lá.
- **Alternativas descartadas:** `DEFAULT` fixo na coluna (ficaria esquecido depois da contração).
- **Decidido por:** agente (Claude Code)

### D5 — Telas em etapas próprias, com o Bento

- **Decisão:** as telas viram as E12 a E14, separadas do backend.
- **Por quê:** divisão do plano unificado; cada etapa tem um responsável só.
- **Alternativas descartadas:** —
- **Decidido por:** plano unificado (rodada 6)

## Perguntas ao responsável

<!--
Obrigatória: todo plano levanta ao menos uma pergunta sobre as decisões e dúvidas que não cabem a quem planeja.
Cada pergunta tem Recomendação, Decidir em ("antes da aprovação" ou a etapa, ex.: E03) e Resposta ("pendente" até ser respondida).
O CI recusa aprovar o plano com pergunta "antes da aprovação" pendente, e o `pegar` recusa a etapa com pergunta dela pendente.
Ao responder, mantenha a pergunta e preencha: "- **Resposta:** <texto> (AAAA-MM-DD, <login>)".
-->

### P1 — Os módulos pessoais continuam por usuário, fora da conta?

- **Contexto:** os módulos pessoais já têm dono por usuário (`id_usuario_dono` nos lotes 110 e 111 e nas tabelas de treino, acadêmico, mapa mental, cronograma pessoal e caixinha individual), com rollout próprio (`docs/dados-por-dono-rollout.md`). O plano unificado vende planos pessoais a qualquer pessoa (SPEC-25), sem empresa.
- **Recomendação:** sim. A conta vale só para os módulos de empresa; os pessoais seguem por usuário, e a SPEC-25 define como uma pessoa usa o modo pessoal e o de empresa.
- **Decidir em:** antes da aprovação
- **Resposta:** sim. A conta vale só para os módulos de empresa; os pessoais seguem por usuário, e a SPEC-25 define como uma pessoa usa o modo pessoal e o de empresa. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P2 — Quais módulos cada conta enxerga: só Obras (spec) ou os nichos do plano unificado?

- **Contexto:** o item 8 da spec deixa gestão pessoal, Lugia, Davi Job e integrações só na conta interna. O plano unificado (rodadas 1 e 6) estreia os cinco nichos com demonstração e deixa a IA só para ADMs. É uma das divergências listadas no plano unificado, que esperam o autor do plano de specs.
- **Recomendação:** contas de empresa veem Obras e os módulos do plano contratado; os nichos pessoais seguem a SPEC-25, por usuário; Lugia continua só para ADMs. A E10 lê isso de uma tabela, então a decisão pode mudar sem código novo.
- **Decidir em:** antes da aprovação
- **Resposta:** contas de empresa veem Obras e os módulos do plano contratado; os nichos pessoais seguem a SPEC-25, por usuário; Lugia continua só para ADMs. A E10 lê isso de uma tabela, então a decisão pode mudar sem código novo. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P3 — Usuário da aplicação sem ser dono das tabelas: junto com a SPEC-13?

- **Contexto:** o `FORCE ROW LEVEL SECURITY` só protege se o usuário da aplicação não for dono das tabelas. A SPEC-13 também cria usuários com mínimo privilégio, e a SPEC-11 cria um só de leitura para o backup.
- **Recomendação:** criar o usuário da aplicação na E06 seguindo o desenho da SPEC-13, para não fazer duas trocas de credencial no Railway.
- **Decidir em:** E06
- **Resposta:** pendente

### P4 — O backoffice espera o 2FA da SPEC-12?

- **Contexto:** a spec pede 2FA obrigatório no backoffice; o 2FA é da SPEC-12, que vem depois no MVP.
- **Recomendação:** a E08 entrega o backoffice restrito aos dois donos e com acesso de suporte auditado; o 2FA obrigatório liga quando a SPEC-12 entregar.
- **Decidir em:** E08
- **Resposta:** pendente

### P5 — E-mails do cadastro pela SPEC-38 ou pelo SMTP que já existe?

- **Contexto:** o backend já tem `spring-boot-starter-mail` e um `EmailServiceImpl` com `SimpleMailMessage`. A SPEC-38 traz o e-mail transacional com domínio próprio, que só vem com o domínio (primeira venda).
- **Recomendação:** a E09 usa a interface do `EmailService`, com o SMTP atual enquanto a SPEC-38 não entra; a SPEC-38 só troca a implementação.
- **Decidir em:** E09
- **Resposta:** pendente

### P6 — Nome da coluna da conta, já que o marketing usa `id_conta`

- **Contexto:** `marketing_fila_privada` já tem `id_conta`, que aponta para `marketing_conta` (a conta da rede social). Usar o mesmo nome para o cliente do serviço gera ambiguidade em joins e revisões.
- **Recomendação:** renomear a coluna do marketing para `id_marketing_conta` na E02 (expandir e contrair, como o resto) e usar `id_conta` para o cliente, como a spec descreve.
- **Decidir em:** antes da aprovação
- **Resposta:** renomear a coluna do marketing para `id_marketing_conta` na E02 (expandir e contrair, como o resto) e usar `id_conta` para o cliente, como a spec descreve. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)
