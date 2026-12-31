# Registro de decisões

> **Regra:** toda decisão de arquitetura vira um ADR aqui, no mesmo conjunto de PRs que a aplica, com o próximo número livre e uma linha correspondente em `architecture.md`. Decisão que não é de arquitetura fica na seção "Decisões" do PR e no `vN.md` ou `decisoes.md` da entrega (SPEC-01, item 11).

## ADR-001: MCP independente de agentes

O servidor expõe ferramentas pelo protocolo MCP sem dependência de Codex, Claude Code, Cursor, Gemini ou outro cliente.

## ADR-002: TypeScript/Node.js

O primeiro servidor será local e implementado em TypeScript/Node.js.

## ADR-003: GitHub como fonte remota de verdade

Operações GitHub consultam os repositórios remotos; alterações locais permanecem no workspace do projeto consumidor.

## ADR-004: Instruções versionadas

Skills, steering, policies e perfis de projeto são mantidos neste repositório compartilhado.

## ADR-005: Segredos fora do Git

Credenciais vêm de variáveis de ambiente ou secret managers e nunca são versionadas.

## ADR-006: Automação de alterações somente para develop

Qualquer projeto consumidor (backend, frontend, scripts SQL ou outro perfil adicionado futuramente) poderá receber uma solicitação de alteração por um agente. O agente aplica a mudança em uma branch de trabalho criada a partir de `develop`, cria o commit e pode mesclar automaticamente somente para `develop`, após as validações configuradas. `master` espelha produção; sua promoção segue um fluxo de release separado. `develop` pode continuar como branch padrão do GitHub. As proteções de branch nativas eram opcionais; desde o ADR-014 são obrigatórias nos repositórios públicos, e o MCP continua aplicando seus bloqueios. `main`, se existir, fica fora do fluxo automático. Se `develop` não existir, houver conflito ou as validações falharem, o processo deve parar sem escolher outro destino.

## ADR-007: Perfis por repositório

Cada consumidor possui um arquivo em `projects/` com stack e convenções verificadas nos arquivos disponíveis, revisável conforme os repositórios evoluem.

## ADR-008: Alterações de interface iniciadas pelo frontend

O frontend é a interface para solicitar alterações em qualquer repositório configurado. A solicitação deve identificar o projeto, a alteração desejada e o escopo; o agente prepara a mudança e só integra automaticamente em `develop` quando as verificações forem aprovadas.

## ADR-009: Skills e steering isoladas por projeto

Skills e steering ficam em diretórios nomeados pelo repositório consumidor (`skills/<projeto>/` e `steering/<projeto>/`). O agente seleciona o conjunto pelo projeto alvo e não mistura instruções específicas entre projetos. Policies de segurança e branch permanecem globais.

## ADR-010: Transporte HTTP remoto isolado por cliente

O MCP mantém o transporte `stdio` para clientes locais e adiciona Streamable HTTP para clientes remotos. Cada sessão pertence à credencial autenticada e só publica ferramentas e recursos dos projetos autorizados para ela. O token de cliente é separado de `GITHUB_TOKEN`. O servidor valida Host e Origin, pode exigir HTTPS atrás de proxy confiável, limita chamadas e não grava tokens ou corpos em log. As sessões ficam em memória nesta primeira versão.

## ADR-011: Promoção para master com aprovação humana

`master` representa produção e fica fora das ferramentas de escrita e merge automático. A promoção exige um PR de release revisto e integrado manualmente por um owner da organização, conforme `policies/release.md`.

## ADR-012: Registro de funcionalidades por feature e versão

Cada funcionalidade do NordTool tem um slug fixo e uma pasta em `features/<slug>/`, com a ficha do estado atual (`README.md`) e um arquivo por versão (`v1.md`, `v2.md`…) contendo a especificação técnica e o porquê de cada decisão, principalmente das tomadas por agentes. Uma melhoria de uma feature existente é uma nova versão, não uma feature nova. O slug aparece no nome da branch (`feature-<slug>` ou `feature-<slug>-vN`, com até 50 caracteres e o mesmo em todos os repositórios da entrega) e no título do squash commit (`feat(<slug>-vN): …`), o que liga código, PRs e documentação. A documentação fica centralizada nesta infra porque uma feature costuma atravessar SQL, backend e frontend. O MCP só cria branches nesse padrão. As regras estão em `policies/features.md`.

## ADR-013: Registro de specs com reserva de etapas

As specs do plano de evolução do NordTool (SPEC-01 a SPEC-24) ficam em `specs/`, com o painel `specs/todas-as-specs.md` (situação 🟢 🟡 🔴 e progresso de cada spec, calculados pelas fichas) e uma pasta por spec com ficha e spec; plano, decisões e contexto por repositório entram quando a spec começa. Cada spec é dividida em etapas, e cada etapa tem responsável, branch e status. O status em `develop` é a fonte da verdade: a reserva de uma etapa entra por PR antes do código, e uma etapa concluída aparece como implementada ou corrigida para quem chegar depois. O script `scripts/specs/specs.mjs` consulta, reserva e conclui etapas, e o workflow `Specs` recusa em todo PR formato inválido, painel divergente das fichas, mudança em etapa concluída, troca de dono de etapa em andamento e reserva da mesma etapa em outro PR aberto. As regras estão em `policies/specs.md`.

## ADR-014: Proteção nativa obrigatória com rulesets

Substitui o "opcional" do ADR-006. Nos repositórios públicos (`nord-tool-backend` e `nord-tool-frontend`), `develop` e `master` têm rulesets nativos do GitHub: PR com 1 aprovação, descarte da aprovação a cada push, aprovação do último push, checks obrigatórios, merge só por squash em `develop` e só por merge commit em `master` (a promoção, que assim preserva os commits de `develop`; SPEC-01, P8) e bloqueio de force push e de exclusão, sem bypass para ninguém, nem admin nem a identidade do agente. O bloqueio do MCP sozinho não impede push feito fora dele, e a SPEC-01 mostrou que uma camada só não basta. As definições ficam versionadas em `config/rulesets/` e o arquivo de importação é gerado por `scripts/rulesets/gerar.mjs`, para que a regra aplicada no GitHub e a documentada não divirjam. Repositórios privados ficam fora porque o plano gratuito não oferece ruleset neles (SPEC-01, resposta P2); entram se a organização mudar de plano. O passo a passo está em `policies/protected-branches.md`.

## ADR-015: Política de testes do backend com quatro exceções fechadas

O backend testa só `*ServiceImpl`, mais quatro exceções aprovadas na SPEC-01 (E05), com nomes e pastas da resposta P6: guardas de segurança em `guard/*GuardTest.java`; entidades e objetos de valor em `domain/**/*Test.java`; integração com Testcontainers em `repository/**/*IT.java`, só para repository, RLS e concorrência (RLS e concorrência testados pelo repository que os exercita), rodando pelo Failsafe; e benchmarks JMH em `src/jmh/java/**/*Benchmark.java`, no pacote da classe medida e no profile `jmh`. O script confere a pasta e a classe correspondente de cada exceção; não consegue conferir o assunto de um `*IT` dentro de `repository/`, e isso fica com a revisão do PR. Cada exceção cobre um risco que o teste de serviço com mocks não enxerga (contrato de segurança, invariante do domínio, comportamento real do banco, desempenho), e a lista fechada impede a volta dos testes de controller, DTO e configuração que a política tirou. O `scripts/verificar-politica-testes.sh` do backend aplica a regra no CI e tem teste próprio. O ADR substitui a "exceção única" das guardas fixas; o resto da política continua em `steering/nord-tool-backend/testing.md`.

## ADR-016: Padrões e referências sob demanda no contexto do projeto

`get_project_context` devolve inteiros só os documentos que valem para qualquer tarefa: policies, catálogos, perfil, steerings e `SKILL.md`. As pastas `padroes/` das steerings e `references/` das skills e das policies entram como índice (`sobDemanda`: caminho, título e tamanho), e o agente lê o arquivo da tarefa com `get_project_document`, que só aceita caminhos desse índice. Motivo: o contexto tem limite de 100 mil caracteres, e as `references/` do frontend sozinhas somavam 168 mil, de modo que o contexto do frontend falhava; os padrões por tipo de classe da SPEC-01 E08 levariam o backend ao mesmo ponto. Subir o limite só adiaria o problema e gastaria a janela do agente com material que a maioria das tarefas não usa. Alternativa descartada: resumir as referências, que perderia o detalhe que as skills mandam consultar.

## ADR-017: MapStruct adiado para a SPEC-09

O backend continua convertendo entre camadas à mão: fábrica `de(...)` no DTO, `converter(...)` no `*ServiceImpl` e `BeanPropertyRowMapper` nas queries ([`padroes/mapper.md`](steering/nord-tool-backend/padroes/mapper.md)). O MapStruct não entra agora (SPEC-01, P5, resposta do dono de 2026-12-01). Motivo: o pacote `builder` tem uma classe só, a conversão manual é explícita e testada pelos `*ServiceImplTest`, e a SPEC-09 vai redesenhar os módulos e com eles os pontos de conversão. Adotar antes seria refazer os mapeadores na reorganização. Mexer no `pom.xml` agora também competiria com a migração para Java 21 da SPEC-03. A SPEC-09 reavalia e registra a adoção num ADR novo, se for o caso. Até lá, a dependência e as classes `*Mapper` ficam fora, e o MapStruct sai dos requisitos da SPEC-01.


## ADR-018: Sentry no plano gratuito para a captura de erros (SPEC-06)

**Decisão:** a captura de erros do backend (SPEC-06 E03) e do front (E04) usa o Sentry no plano gratuito Developer, com os dados na região da UE (Frankfurt). O Grafana Cloud fica como candidato para logs, métricas e traces (E06 e E07), reavaliado quando essas etapas saírem do bloqueio da SPEC-03.

**Limites conferidos em 2026-12-18**, nas páginas oficiais:

| Critério do plano (E02) | Sentry Developer | Grafana Cloud Free |
|---|---|---|
| Custo e cartão | US$ 0, sem prazo; o teste do plano Business não pede cartão e, ao acabar, a conta cai no Developer ([signup](https://sentry.io/signup/), [docs de preço](https://docs.sentry.io/pricing/)) | US$ 0, "no credit card required" ([free tier](https://grafana.com/products/cloud/free-tier/)) |
| Cota de erros | 5.000 erros por mês, 30 dias de retenção, 1 usuário ([preço](https://sentry.io/pricing/)) | Sem produto próprio de captura de erros confirmado; os erros iriam por logs ou traces. Cotas em GB e séries não confirmadas: a página de preço respondeu 502 nas tentativas do dia. Retenção de 14 dias ([produto](https://grafana.com/products/cloud/)) |
| Acima da cota | Os eventos são descartados, sem cobrança: o Developer não tem orçamento pay-as-you-go ([docs de preço](https://docs.sentry.io/pricing/)) | Não confirmado; a página do produto só fala em "pay as you go above the free tier" |
| SDK Java e navegador | `sentry-spring-boot-4` (Spring Boot 4) e `@sentry/browser` ([Spring Boot](https://docs.sentry.io/platforms/java/guides/spring-boot/), [JavaScript](https://docs.sentry.io/platforms/javascript/)) | OpenTelemetry no Java e Faro no navegador; não conferidos na documentação no dia |
| Remoção de dados pessoais antes do envio | `beforeSend` no Java e no navegador, que pode reescrever ou descartar o evento; a coleta automática de usuário e IP pode ser desligada ([opções](https://docs.sentry.io/platforms/javascript/configuration/options/)) | Por um OpenTelemetry Collector próprio ([Faro](https://grafana.com/docs/grafana-cloud/observe-and-act/monitor-applications/frontend-observability/configure/process-faro-telemetry/)), que exigiria hospedar mais um serviço |
| Alerta por e-mail | Sim; integrações (Slack etc.) não ([preço](https://sentry.io/pricing/)) | Grafana Alerting existe; o plano não foi confirmado |
| Servidor (SPEC-20, E07) | Escolha entre EUA (Iowa) e UE (Frankfurt) na criação da conta; não muda depois ([região](https://docs.sentry.io/organization/data-storage-location/)) | Não confirmado; a página de suboperadores respondeu 404 |
| Logs e consulta por API (E06, E08) | Logs: 5 GB por mês. API: a página de preço se contradiz ("API access" em todos os planos, mas "API: No" na tabela do Developer) | Não confirmado |

**Por quê:**
- O Sentry atende, com fonte, os critérios do MVP: cota com descarte sem cobrança, SDK para Spring Boot 4 e navegador, `beforeSend` para a allowlist do evento (decisão D2 da SPEC-06) e alerta por e-mail.
- No Grafana Cloud, os limites do plano gratuito não puderam ser conferidos no dia e não há captura de erros dedicada. A recomendação da P1 era preferir o Grafana "se as duas atenderem", o que não ficou demonstrado.
- A região da UE (Frankfurt) é a opção mais próxima das regras da LGPD entre as duas oferecidas. Em qualquer região há transferência internacional, registrada com o Sentry como suboperador na SPEC-20 (E07).

**Limites aceitos e como lidar:**
- **1 usuário:** a conta é do Nicolas (passo 👤 da E03). A Helena e o Bento leem os erros por ele, ou pelo MCP do Sentry se ele liberar. O alerta por e-mail vai para esse usuário (P3).
- **5.000 erros por mês:** o volume de `log.error` dos últimos 30 dias não foi medido, porque os logs do Railway não estão acessíveis aos agentes. A E03 confere o consumo na primeira semana; acima de 50% da cota, a amostragem de eventos repetidos entra antes de qualquer plano pago.
- **API de logs incerta:** a E06 reavalia Sentry Logs contra Grafana Cloud quando sair do bloqueio, e registra a escolha num ADR novo se mudar a ferramenta.

**Alternativas descartadas:** GlitchTip ou Sentry hospedado por nós (exigiria mais um serviço no Railway, com custo); só logs no Railway (sem alerta nem agrupamento de erros).

## ADR-019: Resend no plano gratuito para o e-mail transacional (SPEC-38)

**Decisão:** o adaptador por API da SPEC-38 E04 usa o Resend no plano Free. O Mailjet Free fica como segunda opção, se o volume passar de 100 e-mails por dia antes de haver orçamento. O SMTP de hoje continua como padrão (`NORD_EMAIL_PROVEDOR=SMTP`) até a E05, e a troca é só de variável, sem deploy de código.

**Limites conferidos em 2026-12-18**, nas páginas oficiais de preço:

| Critério do plano (E03) | Resend Free | Mailjet Free | Brevo Free |
|---|---|---|---|
| Custo e cartão | US$ 0, "free-forever plan"; a página não exige cartão no Free ([preço](https://resend.com/pricing)) | US$ 0, "no credit card required for the free plan" ([preço](https://www.mailjet.com/pricing/)) | US$ 0, "Free forever, no credit card needed" ([preço](https://www.brevo.com/pricing/)) |
| Cota | 100 por dia, 3.000 por mês | 200 por dia, 6.000 por mês | Não confirmada: a página de preço só mostra a cota dos planos pagos, e a central de ajuda respondeu 403 |
| API HTTP | Sim (API REST, também SMTP) | Sim (Send API, também SMTP) | Não confirmado na página; a página cita "Free SMTP server" |
| DKIM, SPF e DMARC no domínio próprio | Sim | Não citado na página de preço | Não citado na página de preço |
| Rejeições e reclamações | Detalhe de rejeições, 1 webhook com todos os eventos | Webhooks citados no Free; rejeições não detalhadas | Não confirmado |
| Marca do provedor no e-mail | Não citada | O "No Mailjet Logo" só aparece do Essential para cima, o que indica logo no Free | Selo "Sent by Brevo" no Free; removê-lo é pago |
| Retenção dos registros | 30 dias | Não citada | Não citada |
| Servidor (SPEC-20) | "Multi-region", com escolha da região de envio; GDPR | DPA no rodapé; região não citada | Não confirmado |

**Por quê:**
- **O Resend é o único com fonte para os critérios técnicos:** API HTTP, DKIM/SPF/DMARC no domínio próprio, detalhe de rejeições e webhook. É também o único sem a marca do provedor no e-mail, o que importa para os avisos de cobrança da SPEC-22.
- **A cota menor (100 por dia) cabe no MVP:** os envios de hoje são cadastro, confirmação, nova senha, aprovação e exclusão, e a fila da E01 segura o excedente para o dia seguinte, em vez de perder.
- **O Mailjet tem o dobro da cota,** mas põe o logo no Free, e o DKIM não aparece na página.
- **O Brevo ficou sem a cota do Free confirmada,** e também põe o selo no Free.

**Limites aceitos e como lidar:**
- **Volume não medido:** os 90 dias de cadastros e avisos não foram contados, porque o banco de produção não está acessível aos agentes. A fila registra cada envio (`email_envio`), e a contagem diária entra no log do job. Se passar de 80 por dia, o Mailjet é reavaliado antes de qualquer plano pago.
- **Envio sem domínio próprio:** a página não diz se o Free envia para qualquer destinatário sem domínio verificado. Isso é conferido na criação da conta (passo 👤 da E04). Se exigir domínio, a ativação espera a E05, como a P2 já prevê.
- **Transferência internacional:** o Resend entra como suboperador na SPEC-20 E07, com a região escolhida na criação da conta.

**Alternativas descartadas:** Gmail pessoal (o critério da spec é sair dele); servidor SMTP próprio (custo de VPS e reputação de IP).

## ADR-020: Regra de dados por provedor na Lugia (SPEC-10 E03)

**Decisão:** cada modelo da Lugia diz se recebe dado pessoal. Numa conversa com dado sensível, quem não recebe some do seletor, sai da cadeia do modo Automático e, pedido pelo id, é recusado com uma mensagem que manda abrir uma conversa nova. Conta como sensível, pela P3 da SPEC-10: qualquer anexo na mensagem atual ou em mensagem anterior da pessoa, e o chat dos cadernos, que leva as notas da pessoa no prompt. A conversa fica marcada no banco (`lugia_conversa.fl_dado_sensivel`) e não volta atrás, mesmo que o anexo saia da tela. O modo agente não muda.

**Quem recebe:** os provedores fixos, que já estão na lista de suboperadores (SPEC-20), recebem. Não recebem: no OpenRouter, os modelos de empresa chinesa (DeepSeek, Qwen, Kimi, GLM, MiniMax), mesmo com a lista fechada de endpoints da E02, e os roteadores `openrouter/*`, como o `openrouter/free`, que escolhe sozinho um modelo gratuito e pode cair num deles; um provedor ligado só por configuração, até ela dizer `"dadosPessoais": "sim"`. O Qwen pelo Ollama da máquina do dono (P6) recebe, porque nada sai para terceiros.

**Por quê:** a Lugia recebe dados de Financeiro, Casamento e anexos, e mandar isso a um modelo servido por terceiros sem garantia de onde roda é transferência internacional (LGPD, art. 33). A marca por modelo, e não por provedor, deixa o OpenRouter servir os modelos de hoje a qualquer conversa e protege só onde há dúvida. A marca no banco cobre o caso do anexo que a pessoa tira da tela e de uma conversa reaberta em outro aparelho. O "na dúvida, conta como sensível" da P3 vale para o chat dos cadernos inteiro, porque o Bloco de notas não diz de qual módulo é cada caderno.

**Alternativas descartadas:** marca por provedor (tiraria o OpenRouter inteiro de toda conversa com anexo); detectar o caderno por módulo (o Bloco de notas não guarda essa informação); só olhar o histórico, sem coluna (o título "Cadernos ·" pode ser renomeado e perderia a marca).


## ADR-021: Limite do contexto do projeto em 120 mil caracteres

**Decisão:** o `get_project_context` passa de 100 mil para 120 mil caracteres por projeto (`MAX_CONTEXT_CHARS` em `mcp/server/contexto.ts`). O contexto de uma feature (`get_feature_context`) continua em 100 mil. O que já é sob demanda pela ADR-016 continua sob demanda.

**Por quê:** em 30/12/2026 o contexto do frontend já estava em 99.708 caracteres na develop, e as duas specs novas do painel (SPEC-40 e SPEC-41) passavam do limite. As policies, o `features/README.md` e o `specs/todas-as-specs.md` entram inteiros porque valem para qualquer tarefa. Decisão do Nicolas em 30/12/2026 ("Subir o limite").

**Alternativas descartadas:** passar o painel das specs para o índice sob demanda (o agente deixaria de ver o painel sem pedir); cortar texto das policies.
