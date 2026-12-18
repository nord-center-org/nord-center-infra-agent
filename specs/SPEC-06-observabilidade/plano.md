# SPEC-06 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

| Etapa | Itens da spec | Repositórios | Dono | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Health check real (MVP) | 1 (Actuator e probes) | backend | Helena | 6–8 h | P2 |
| E02 Escolha da ferramenta (MVP) | decisão da ferramenta | infra | Helena | 3–4 h | — |
| E03 Captura de erros no backend (MVP) | error tracking (back) | backend | Helena | 8–10 h | E02, P1, P2 |
| E04 Captura de erros no front (MVP) | 4 (parte de erros), error tracking (front) | frontend | Bento | 6–8 h | E02, E03 (projeto criado) |
| E05 Alertas básicos (MVP) | 6 (parte básica) | infra | Helena | 4–6 h | E01, E03, P3 |
| E06 Logs em JSON, envio e guia de logs | 2, guia de logs | backend, infra | Helena | 12–16 h | SPEC-03 E04 |
| E07 Métricas, traces e dashboards | 1, 3, 5 | backend, frontend, infra | Helena (front revisado pelo Bento) | 24–32 h | SPEC-03, E06 |
| E08 Acesso de leitura para o diagnóstico | 7 | infra | Helena | 4–6 h | E06, SPEC-02 |

**MVP (item 12 da [divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "visibilidade mínima"):** E01 a E05. Plataforma com a Helena, e captura de erros no front com o Bento (E04), como na divisão. A E06 a E08 são a evolução.

**Ordem e paralelismo:**

- **Bloqueio pela SPEC-03 (P2):** a ficha põe a spec inteira atrás da SPEC-03, mas a E01 a E05 funcionam no Spring Boot 2.7 de hoje.
  - O Actuator existe no 2.7.
  - O SDK de captura de erros escolhido na E02 tem versão para o 2.7, e o ADR confere isso.
  - Só os logs em JSON nativos (E06) e o Micrometer novo com OTLP (E07) precisam do Spring Boot novo.
  - A P2 propõe mover a SPEC-03 de "Bloqueada por" para "Depende de", com a E06 e a E07 como etapas `bloqueada`.
- **A escolha da ferramenta é etapa própria (E02):** o ADR sai antes da etapa que usa a ferramenta. Assim a P1 é respondida com base no ADR antes de reservar a E03. O `pegar` recusa reservar uma etapa com pergunta pendente.
- **Ordem:** a E01 e a E02 andam em paralelo. Depois vêm a E03, a E04, que usa o projeto do front criado na E03, e a E05.
- **Troca do Spring Boot (SPEC-03 E03/E04):** as dependências do Actuator e do SDK acompanham a troca. A SPEC-03 sobe as versões, sem refazer nada aqui.
- **Cada etapa de backend** sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03).

## E01 — Health check real (MVP)

**Hoje:** `HealthReadController` (`GET /nord-tool/health`) devolve sempre "Retornando com sucesso", sem olhar o banco. O `pom.xml` não tem Actuator.

**O que fazer:**
- **Actuator só com `health`:** `liveness` (a aplicação responde) e `readiness` (o banco responde, pelo indicador do pool).
- **Exposição:** só o resumo é público, sem detalhes nem a lista de componentes. Os demais endpoints do Actuator ficam desligados, conforme a SPEC-04.
- **Rota antiga:** `GET /nord-tool/health` continua existindo e passa a devolver o resultado do `readiness` (D1). Os testes `ContratoSegurancaGuardTest` e `RotasProtegidasGuardTest` já tratam essa rota como pública.

**Execução:** (em ordem; 🤖 IA entrega por PR, 👤 só uma pessoa faz; a execução para no primeiro 👤 pendente)

1. 🤖 Actuator no `pom.xml`, configuração em `application.yaml`, `/nord-tool/health` ligada ao readiness e testes (banco fora responde 503; resposta sem detalhes). Num PR do backend.
2. 👤 **Nicolas:** no Railway, aponta o health check do serviço do backend para o readiness. Conferir: um deploy novo só recebe tráfego depois do health verde. **Confirmado:** pendente

**Aceite:**
- com o banco fora, o health responde 503, e com o banco de volta, 200;
- a resposta pública não mostra versão, componentes nem detalhes;
- o deploy no Railway espera o readiness.

**Nota da execução (2026-12-18):** o passo 1 entrou em [nord-tool-backend#220](https://github.com/nord-center-org/nord-tool-backend/pull/220). O Actuator expõe só `/actuator/health`, `/liveness` e `/readiness`, sem componentes nem detalhes; os outros endpoints respondem 401. Rodando local, `/nord-tool/health` e o readiness responderam 200, 503 com o banco parado e 200 de novo. O indicador de e-mail foi desligado, porque um SMTP fora derrubava a raiz do health com o banco no ar. A etapa segue em andamento até o passo 👤 2: no Railway, o health check do backend aponta para `/actuator/health/readiness`.

## E02 — Escolha da ferramenta (MVP)

**Ferramenta (P1):**
- O ADR compara Sentry e Grafana Cloud no plano gratuito, sem cartão e sem custo.
- Os limites atuais são conferidos nas páginas de preço no dia do ADR e copiados nele com a data.
- **Critérios:**
  - cota de eventos com folga sobre o volume dos últimos 30 dias de `log.error`;
  - SDK para Java e para o navegador;
  - remoção de dados pessoais antes do envio;
  - alerta por e-mail;
  - servidor e transferência internacional registrados para a SPEC-20 (suboperadores, E07);
  - envio de logs e consulta deles por API no plano gratuito, para a E06 e a E08 usarem a mesma ferramenta.

**Execução:** (em ordem; 🤖 IA entrega por PR, 👤 só uma pessoa faz; a execução para no primeiro 👤 pendente)

1. 🤖 ADR em `decisions.md` (próximo número livre) com a comparação e a recomendação, num PR do infra.
2. 👤 **Nicolas:** aprova a ferramenta no PR do ADR e responde a P1 em `decisoes.md`. Conferir: ADR mesclado e P1 respondida. **Confirmado:** pendente

**Aceite:** o ADR está mesclado, com os limites e a data da conferência, e a P1 está respondida.

**Nota da execução (2026-12-18):** o passo 1 entrou com o [ADR-018](../../decisions.md#adr-018-sentry-no-plano-gratuito-para-a-captura-de-erros-spec-06): Sentry Developer (5.000 erros por mês, 1 usuário, região UE). A página de preço do Grafana Cloud respondeu 502 no dia, e os limites gratuitos dele ficaram sem conferência; ele volta na E06 e na E07. A P1 e a P3 foram respondidas pela recomendação, com a autorização do Nicolas repassada pelo Rodolfo. A etapa segue em andamento até o passo 👤 2 (o Nicolas aprova a ferramenta no PR).

## E03 — Captura de erros no backend (MVP)

**Hoje:** um erro 500 vira `log.error` no `GlobalExceptionHandler` (linha 47) e fica só no log do Railway, sem agrupamento nem aviso.

**O que fazer:**
- **Evento por erro 500:** cada 500 e cada exceção não tratada vira um evento com `idCorrelacao`, rota como padrão (`/obras/{id}`, sem os valores), método, versão da aplicação e a classe do erro. Sem id do usuário no MVP (D2).
- **Sem dados pessoais:** o envio de dados pessoais do SDK fica desligado. Corpo da requisição, cabeçalhos de autenticação e parâmetros não vão no evento.
- **4xx previsível não vira evento:** validação, permissão e não encontrado continuam só no log.

**Execução:**

1. 🤖 SDK no backend, ligado só quando `NORD_ERROS_DSN` existir, com o filtro de dados pessoais e testes. Os testes conferem que o evento não leva e-mail, corpo nem token, e que um 4xx não gera evento. Num PR do backend. Não precisa da conta.
2. 👤 **Nicolas:** cria a conta da ferramenta escolhida no plano gratuito, cria os projetos "backend" e "frontend" e guarda o endereço de envio do backend em `NORD_ERROS_DSN` nas variáveis do serviço do backend no Railway. O valor não vai para o repositório nem para o chat. Conferir: o nome da variável aparece no painel do Railway. **Confirmado:** pendente

**Aceite:**
- um erro 500 provocado em `develop` aparece na ferramenta com `idCorrelacao`, rota e versão;
- o mesmo `idCorrelacao` aparece no log e na tela de erro;
- o evento não tem e-mail, nome, corpo nem token;
- sem `NORD_ERROS_DSN`, a aplicação sobe normalmente e nada é enviado.

**Nota da execução (2026-12-18):** o passo 1 entrou em [nord-tool-backend#221](https://github.com/nord-center-org/nord-tool-backend/pull/221), com o SDK base do Sentry (sem o starter do Spring) e o evento montado no `ErroMonitoradoServiceImpl`. Num coletor HTTP falso local, o evento real teve 1,5 KB: exceções e frames sem mensagem, `rota`, `metodo`, `idCorrelacao`, versão (`RAILWAY_GIT_COMMIT_SHA`) e ambiente, e nenhum dos canários das mensagens. Sem `NORD_ERROS_DSN`, a aplicação sobe e registra "Captura de erros desligada". A etapa segue em andamento até o passo 👤 2. Na criação da conta, vale ligar em *Security & Privacy* a opção de não guardar endereço IP.

## E04 — Captura de erros no front (MVP, Bento)

**Hoje:** o `ErrorBoundary` (`components/ErrorBoundary.tsx`) só faz `console.error`. Erros fora da renderização, como uma promessa rejeitada sem tratamento, não são capturados.

**O que fazer:**
- **O que vai para a ferramenta da E02 (projeto "frontend" criado na E03):** o SDK do navegador (projeto "frontend") recebe os erros do `ErrorBoundary`, `window.onerror` e `unhandledrejection`.
- **Evento mínimo por allowlist (D2):** só sai do navegador o que está na lista:
  - a rota como padrão (`/obras/:id`), sem URL real, query nem hash;
  - a versão do build;
  - a categoria do erro (renderização, erro global, rejeição, API);
  - o código de correlação (`X-Request-Id`) quando o erro veio de uma chamada à API.
  Não vão: id do usuário, mensagem e stack brutas, breadcrumbs, storage, cabeçalhos, corpo ou resposta. Se forem precisos frames, só arquivo do build e linha, sem parâmetros nem valores.
  O filtro vale para os três caminhos (boundary, `window.onerror`, `unhandledrejection`) e para o contexto automático do SDK (`beforeSend` com integrações padrão desligadas). Evento que não puder ser limpo é descartado.
- **A captura não atrapalha a recuperação:**
  - o mesmo erro visto por mais de um caminho vira um evento só;
  - falha do coletor não trava a página nem gera outro evento em cascata;
  - em falha de API, a tela mostra só a mensagem segura e o código de correlação existente, nunca stack nem erro bruto. Erro só do navegador não inventa código de backend;
  - cancelamentos (`AbortError`) e falhas esperadas (401, validação) não são capturados como exceção inesperada.
- **Desligado sem chave:** a chave pública do projeto entra no build como `VITE_ERROS_DSN`. Sem ela, nada é enviado.
  - O build no Railway usa as variáveis do serviço como argumentos do `dockerfile`, como o `VITE_API_BASE_URL`, então o `dockerfile` ganha o `ARG` correspondente.
  - É uma chave pública de envio, feita para ir no navegador, e não um segredo. Mesmo assim, não é versionada.

**Execução:**

1. 🤖 SDK, ligação com o `ErrorBoundary` e os eventos globais, `ARG VITE_ERROS_DSN` no `dockerfile`, allowlist do evento com deduplicação e testes com dados canário, num PR do frontend.
2. 👤 **Nicolas:** guarda a chave pública do projeto "frontend" como `VITE_ERROS_DSN` nas variáveis do serviço do frontend no Railway e dispara um novo deploy. Conferir: o build novo terminou, e o nome da variável aparece no painel. **Confirmado:** pendente
3. 🤖 Provoca um erro numa tela de teste em `develop` e registra no PR o evento recebido, com a rota e a versão.

**Aceite:**
- um erro provocado numa tela de teste em `develop` aparece na ferramenta com a rota e a versão;
- um erro de API mostra o mesmo código de correlação no front e no back;
- o evento não tem texto digitado nem dados pessoais. Teste com dados canário fictícios em URL, query, mensagem, stack e contexto: o payload final, capturado localmente, não leva nenhum, inclusive antes do login;
- sem `VITE_ERROS_DSN`, o SDK não faz nenhuma requisição;
- o mesmo erro por dois caminhos gera um evento; falha do coletor não trava a página; `AbortError` e 401 não viram evento.

## E05 — Alertas básicos (MVP)

**O que fazer:**
- **Alertas, todos na ferramenta da E02, sem servidor novo:**
  - erro novo (primeira ocorrência);
  - erro em alta (o mesmo erro mais de N vezes em 10 minutos);
  - health check fora do ar por mais de 2 minutos, pelo monitor de disponibilidade da ferramenta, se o plano gratuito tiver. Se não tiver, o ADR registra a alternativa sem custo.
- **Versionado:** as regras ficam descritas em `docs/observabilidade/alertas.md` (infra). Se a ferramenta exportar as regras como arquivo, o arquivo também fica versionado.

**Execução:**

1. 🤖 `docs/observabilidade/alertas.md` com as regras, os limites e o passo a passo para criá-las, num PR do infra.
2. 👤 **Nicolas:** cria as regras na ferramenta, com o destino definido na P3. Conferir: as regras aparecem na ferramenta. **Confirmado:** pendente
3. 🤖 Dispara o alerta de teste (um erro provocado em `develop`) e registra no PR que ele chegou ao destino, com horário.

**Aceite:** o alerta de teste chega ao destino da P3, e as regras estão descritas no repositório (critério da spec).

**Nota da execução (2026-12-18):** o passo 1 entrou com [docs/observabilidade/alertas.md](../../docs/observabilidade/alertas.md). O Sentry gratuito tem 1 monitor de disponibilidade (checagem por minuto, aviso depois de 3 falhas seguidas), usado no readiness do backend. O filtro de frequência não tem janela de 10 minutos, então o erro em alta ficou em mais de 10 eventos em 15 minutos. A etapa segue em andamento até o passo 👤 2 (o Nicolas cria as regras).

## E06 — Logs em JSON, envio e guia de logs (depois do MVP)

**Depende da SPEC-03 E04:** o logging estruturado nativo é do Spring Boot novo.

**O que fazer:**
- **Logs em JSON** com `traceId`, `idCorrelacao` e módulo, e nada de dado pessoal (sem id do usuário, D2).
- **Envio dos logs para a ferramenta da E02:** hoje não há envio nenhum, e os logs ficam só no Railway. Pelo exportador OTLP de logs ou pelo meio que o ADR indicar, sem servidor novo.
- **Guia de logs** em `steering/nord-tool-backend/logs.md`, com os níveis e o que nunca vai para o log.
- **Revisão dos logs atuais** contra o guia, um módulo por parte.

**Execução:**

1. 🤖 Configuração do formato e do envio, guia e revisão dos logs, em partes pela branch mãe.
2. 👤 **Nicolas:** guarda a credencial de envio de logs nas variáveis do backend no Railway, com o nome que o PR indicar. Conferir: o nome aparece no painel. **Confirmado:** pendente
3. 🤖 Confere que um log comum de `develop` (não só erro) aparece na ferramenta e pode ser buscado por `idCorrelacao`, e registra no PR.

**Aceite:**
- uma amostra de 200 linhas de log de `develop` sai em JSON, sem e-mail, nome, token nem corpo de requisição;
- um log comum é consultado na ferramenta pelo `idCorrelacao`.

## E07 — Métricas, traces e dashboards (depois do MVP)

**Depende da SPEC-03 e da E06.**

**O que fazer:**
- **Backend:** Micrometer com exportação OTLP (HTTP por rota, JVM, Hikari, Caffeine) e traces OpenTelemetry, com o `X-Request-Id` como atributo.
- **Métricas de negócio:** logins recusados, 403 por módulo e chamadas de IA da Lugia por provedor.
- **Front:** Web Vitals, com o Bento revisando.
- **Dashboards** em JSON no infra.

**Execução:**

1. 🤖 Instrumentação, métricas e dashboards, em partes pela branch mãe, com o front revisado pelo Bento.

**Aceite:** uma requisição do front é seguida até a query no banco num único trace (critério da spec).

## E08 — Acesso de leitura para o diagnóstico (depois do MVP)

**Depende da E06 (logs já enviados e consultáveis na ferramenta) e da SPEC-02.**

**O que fazer:** uma credencial só de leitura da ferramenta para o subagente de diagnóstico, guardada como secret e nunca no repositório.

**Execução:**

1. 👤 **Nicolas:** cria a credencial só de leitura na ferramenta e guarda no secret indicado pela SPEC-02. Conferir: o secret existe (só o nome). **Confirmado:** pendente
2. 🤖 Ligação do subagente com a API ou o MCP da ferramenta e o teste de consulta de uma janela de tempo.

**Aceite:** o subagente consulta os logs de uma janela de tempo com a credencial de leitura (critério da spec).

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-06-e01-health` |
| E02 | `docs-spec-06-e02-ferramenta` |
| E03 | `feature-spec-06-e03-erros-back` |
| E04 | `feature-spec-06-e04-erros-front` |
| E05 | `docs-spec-06-e05-alertas` |
| E06 | `feature-spec-06-e06-logs` |
| E07 | `feature-spec-06-e07-metricas` |
| E08 | `chore-spec-06-e08-diagnostico` |

## Riscos

- **Dado pessoal na ferramenta:** um erro pode carregar e-mail ou corpo de requisição. Por isso o envio de dados pessoais fica desligado, há filtro antes do envio e os testes da E03 e da E04 conferem. A ferramenta entra na lista de suboperadores da SPEC-20.
- **Cota gratuita estourada:** um erro em laço gera milhares de eventos. Usar a amostragem e o limite de taxa do SDK, e o alerta de "erro em alta" avisa antes.
- **Health que derruba o deploy:** um readiness muito sensível reinicia a aplicação quando o banco oscila. O readiness só tira de tráfego, e o liveness não olha o banco.
- **Troca do Spring Boot:** o Actuator e o SDK mudam de versão na SPEC-03 E03/E04. As versões ficam fixadas no `pom.xml`, e a SPEC-03 as sobe junto, com os testes da E01 e da E03 como rede.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Qual ferramenta de captura de erros, no plano gratuito? (decidir na E03, com base no ADR da E02)
- P2 — A parte do MVP (E01 a E05) sai do bloqueio da SPEC-03? (decidir antes da aprovação)
- P3 — Para onde vão os alertas? (decidir na E05)
