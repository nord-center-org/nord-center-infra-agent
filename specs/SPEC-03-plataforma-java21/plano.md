# SPEC-03 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A spec vira 10 etapas: cinco no backend (Helena) e cinco no frontend (Bento), conforme a [divisão do trabalho](../plano-unificado/divisao-do-trabalho.md). O backend sobe um degrau por etapa (Java 21 no Boot 2.7, jjwt 0.12, Boot 3.5, Boot 4.x) para que cada PR quebre uma coisa só e a suíte com 90% de cobertura diga qual foi. Os gates bloqueantes vêm por último em cada lado, porque só fazem sentido quando a versão nova tira as CVEs sem correção.

| Etapa | Itens da spec | Repositórios | Estimativa | Depende de |
|---|---|---|---|---|
| E01 Java 21 no Spring Boot 2.7 | back 3 | backend | 6–8 h | — |
| E02 jjwt 0.12 | parte do back 1 | backend | 4–6 h | E01 |
| E03 Spring Boot 3.5 e Jakarta | back 1 | backend | 24–32 h | E02 |
| E04 Spring Boot 4.x e Jackson 3 | back 1 e 2 | backend | 16–24 h | E03 |
| E05 Gates bloqueantes no backend | gates 1 a 3 | backend | 4–6 h | E04; o bloqueio no merge, SPEC-01 E02 |
| E06 Node 24, `npm ci`, nginx sem root e Dependabot | front 1 e 5 | frontend | 4–6 h | — |
| E07 Fim dos resíduos do Mocha | front 2 | frontend | 3–4 h | — |
| E08 Troca do `xlsx` | front 3 | frontend | 6–8 h | — |
| E09 Dependências com major atrasado | front 4 | frontend | 12–20 h | E06 |
| E10 Gates bloqueantes no frontend | gates 1 a 3 | frontend | 3–4 h | E08 e E09; o bloqueio no merge, SPEC-01 E02 |

**Total:** 82 a 118 horas, dentro dos 88 a 128 horas da spec (o `SecurityFilterChain` já existe, o que encurta a E03).

**Ordem e paralelismo.**

```text
Backend (Helena):  E01 ──► E02 ──► E03 ──► E04 ──► E05
Frontend (Bento):  E06 ──► E09 ──┐
                   E07           ├──► E10
                   E08 ──────────┘
```

- Backend e frontend andam em paralelo, sem arquivo em comum.
- No backend, cada etapa só começa com a anterior integrada: todas mexem no `pom.xml`.
- No frontend, E06, E07 e E08 são independentes; E07 e E09 mexem no `package.json`, então a segunda a entrar resolve o conflito do lockfile com `npm install` (nunca à mão).
- **Tamanho dos PRs:** a SPEC-01 E03 (limite de 500 linhas) ainda não está ativa. Cada etapa procura ficar perto de 500 linhas; a troca mecânica `javax` → `jakarta` da E03 passa disso (P1).
- **App Android:** o app é uma WebView do site publicado (`policies/app-android.md`), então nada aqui pede APK novo.

## E01 — Java 21 no Spring Boot 2.7

O Boot 2.7.18 roda em Java 21. Trocar só o Java primeiro separa os problemas de JVM dos de framework.

**O que fazer:** `java.version` 21 no `pom.xml`; `targetJdk` 21 no PMD; imagens `maven:…-eclipse-temurin-21` e `eclipse-temurin:21-jre` por digest no `Dockerfile`; `java-version: '21'` nos dois jobs do `pipeline-dev.yml`; `dependabot.yml` sem a trava das imagens no Java 11 (a trava do Spring Boot fica até a E03); `AGENTS.md` do backend e `steering/nord-tool-backend/` sem a regra de preservar Java 11.

**Execução:**

1. 🤖 `pom.xml`, `Dockerfile`, `.github/workflows/pipeline-dev.yml`, `.github/dependabot.yml` e `AGENTS.md` no backend; steering e perfil do projeto na infra.
2. 👤 **Nicolas (dono):** depois do merge, conferir que o deploy do backend no Railway subiu com a imagem nova (logs de inicialização sem erro e a tela inicial do NordTool abrindo). Conferir: a versão do Java nos logs de inicialização é 21. **Confirmado:** pendente

**Aceite:** `mvn verify` (90%), PMD e SpotBugs verdes em Java 21; o backend publicado responde.

## E02 — jjwt 0.12

**O que fazer:** jjwt 0.11.5 → 0.12.x. Em `JwtServiceImpl`, `Jwts.parserBuilder()` vira `Jwts.parser().verifyWith(...)` e `signWith(chave, SignatureAlgorithm.HS256)` vira `signWith(chave)`, mantendo a rotação de chaves por `kid`. Atualizar `JwtServiceImplTest`. Os tokens emitidos antes continuam válidos (mesma chave e algoritmo), o que um teste prova.

**Execução:**

1. 🤖 `pom.xml`, `security/JwtServiceImpl.java`, `JwtServiceImplTest.java` e o teste de compatibilidade com token gerado pela versão antiga.

**Aceite:** testes verdes, inclusive o de token antigo; login e renovação de sessão funcionando no ambiente publicado.

## E03 — Spring Boot 3.5 e Jakarta

**O que fazer:**

1. Parent 2.7.18 → 3.5.x com as receitas do OpenRewrite (`UpgradeSpringBoot_3_5`). O grosso é mecânico: `javax.validation` → `jakarta.validation` em cerca de 200 arquivos de `src/`.
2. `springdoc-openapi-ui` 1.8.0 → `springdoc-openapi-starter-webmvc-ui` 2.x.
3. `spring.mvc.pathmatch.matching-strategy: ant_path_matcher` (`application.yaml`) deixa de existir no Boot 3: revisar as rotas com `**` no meio e as regras do `SecurityConfig`, com as guardas `RotasProtegidasGuardTest` e `ContratoSegurancaGuardTest` como rede.
4. Revisar `SecurityConfig` (já usa `SecurityFilterChain`) e `JwtAuthenticationFilter` para a API do Security 6 (`authorizeHttpRequests`, `requestMatchers`).
5. Trava do Spring Boot no `dependabot.yml` passa a aceitar a linha 3.5.

**Partes (P1):** parte 1, só a troca gerada pelo OpenRewrite, sem mudança manual; parte 2, springdoc, pathmatch, segurança e ajustes manuais. Cada parte é um PR que compila e passa os testes sozinho.

**Execução:**

1. 🤖 Parte 1: `javax` → `jakarta` pelo OpenRewrite, com o comando registrado no PR para quem revisa reproduzir.
2. 🤖 Parte 2: parent 3.5, springdoc, rotas, `SecurityConfig`, `JwtAuthenticationFilter` e `dependabot.yml`.
3. 👤 **Nicolas (dono):** depois do merge da parte 2, abrir o NordTool publicado e passar pelos fluxos principais (login, Obras, Lugia, anexos). Conferir: nenhum erro 403/404 novo nos fluxos e o Swagger abrindo. **Confirmado:** sim (2026-12-28, zzNICK; a Helena conferiu no site publicado, com a conta do Nicolas e a pedido dele, o login, a Entrega da obra, o Relatório fotográfico com as fotos carregando e a Lugia, sem erro. O Swagger fica desligado no publicado por configuração (`springdoc` desligado em `application-railway.yaml` e `application-docker.yaml`, e o `SecurityConfig` só libera as rotas dele no perfil local), então a conferência dele é local: o jar do develop, no perfil local e em Java 21, abriu `/swagger-ui/index.html` e `/v3/api-docs` com 377 rotas. Ligar o Swagger no publicado fica para decisão do Nicolas)

**Aceite:** `mvn verify`, PMD, SpotBugs e as duas guardas verdes no Boot 3.5; fluxos principais conferidos no ambiente publicado.

## E04 — Spring Boot 4.x e Jackson 3

**O que fazer:** parent 3.5 → 4.x (a mais recente na data, P2) pelas receitas do OpenRewrite; Jackson 2 → 3 (pacotes `tools.jackson`, `ObjectMapper` configurado no Boot 4); springdoc na versão compatível; SDK da Anthropic na versão atual e, se ela não precisar mais, retirada dos overrides de Kotlin e OkHttp do `pom.xml`; trava do Spring Boot no `dependabot.yml` liberada para minor.

**Execução:**

1. 🤖 `pom.xml`, ajustes de Jackson e de configuração, testes.
2. 👤 **Nicolas (dono):** depois do merge, conferir os fluxos principais no ambiente publicado, com atenção à Lugia (streaming SSE) e às exportações. Conferir: Lugia responde em streaming e nenhum fluxo quebra. **Confirmado:** pendente (2026-12-28: a Lugia respondeu no modo Automático, pelo Gemini, em cerca de um minuto; faltam as exportações, que ficam com a E08)

**Aceite:** critérios 1 e 2 da spec no Boot 4.x.

## E05 — Gates bloqueantes no backend

**O que fazer:** OSV-Scanner e Trivy rodam também no PR, sem `continue-on-error`, bloqueando HIGH e CRITICAL com correção disponível; entram no Resumo de Alertas como bloqueantes. Exceções só por arquivo versionado (`osv-scanner.toml`, `.trivyignore`), cada uma com CVE, justificativa e data de expiração; uma checagem no CI falha quando a data vence (P3).

**Execução:**

1. 🤖 `.github/workflows/pipeline-dev.yml`, `osv-scanner.toml`, `.trivyignore` e a checagem de expiração.
2. 👤 **Nicolas (dono):** marcar os jobs de scan como obrigatórios na proteção da `develop` do backend (Settings → Rules), se a SPEC-01 E02 já tiver criado o ruleset. Conferir: um PR de teste com dependência vulnerável fica bloqueado. **Confirmado:** pendente

**Aceite:** critério 4 da spec no backend. Como na E10, o bloqueio no merge só fecha depois da SPEC-01 E02.

## E06 — Node 24, `npm ci`, nginx sem root e Dependabot

**O que fazer:** `node:24-alpine` por digest no `dockerfile` e `node-version: 24` nos jobs do `pipeline.yml`; `npm ci` no build da imagem; `nginxinc/nginx-unprivileged` por digest. A porta externa não muda nesta etapa: o `nginx.conf` vira template e ouve na porta que o Railway passa em `PORT` (hoje 80 no arquivo), para imagem e roteador nunca esperarem portas diferentes; `.github/dependabot.yml` com npm, docker e github-actions, semanal, para `develop`.

**Execução:**

1. 🤖 `dockerfile`, `nginx.conf` (template com `PORT`), `.github/workflows/pipeline.yml` e `.github/dependabot.yml`, mais um teste de fumaça no CI que sobe a imagem e confere a raiz, uma rota aberta direto (por exemplo `/obras`), um asset do build e um arquivo de `/games-player/`. O PR traz o rollback: reimplantar no Railway o deploy anterior (Deployments → Redeploy).
2. 👤 **Nicolas (dono):** depois do merge, conferir no site publicado a raiz, uma rota aberta direto pelo endereço, os assets (tela sem erro de carregamento) e uma tela que chama a API (o nginx não faz proxy da API; o navegador chama o backend direto). Se algo falhar, reimplantar o deploy anterior. Conferir: as quatro checagens passam. **Confirmado:** sim (2026-12-28, zzNICK; conferido pela Helena no navegador, com a conta do Nicolas e a pedido dele: raiz, `/cadastro` e `/login` abertos direto, telas sem erro de carregamento, e login, Entrega, Relatório fotográfico e Lugia chamando a API)

**Aceite:** build da imagem em Node 24 com `npm ci`; o container roda sem root na mesma porta externa; o teste de fumaça do CI e as checagens no site publicado passam.

**Nota da execução (2026-12-18):** o log do CD mostrou que o Railway monta o site pelo Railpack, servido pelo Caddy com o `Caddyfile` do repositório, e não pelo `dockerfile`. A E06 levou o Node 24 ao site por `.node-version`, que o Railpack, o CI e o `dockerfile` leem. A imagem nginx sem root (porta em `PORT`, 8080 por padrão) é a do CI e a da futura saída do Railway (SPEC-07). Cabeçalhos e rotas mudam nos dois arquivos, `Caddyfile` e `nginx.conf` ([nord-tool-frontend#383](https://github.com/nord-center-org/nord-tool-frontend/pull/383)).

## E07 — Fim dos resíduos do Mocha

**O que fazer:** retirar `hono`, `@hono/zod-validator`, `@getmocha/users-service`, `@getmocha/vite-plugins`, os scripts `cf-typegen` e `check` com `wrangler`, o nome `mocha-app` (vira `nord-tool-frontend`) e o uso do plugin no `vite.config.ts`. O `index.html` já não aponta para `static.getmocha.com`; conferir a CSP do `nginx.conf` e tirar o domínio se ainda estiver lá.

**Execução:**

1. 🤖 `package.json`, `package-lock.json` (regenerado), `vite.config.ts` e `nginx.conf`.

**Aceite:** `grep -ri mocha` sem resultado fora do histórico; build e testes verdes.

## E08 — Troca do `xlsx`

**O que fazer:** `xlsx@0.18.5` (abandonado no npm, com vulnerabilidades) é usado em 16 arquivos. Trocar pela versão atual do SheetJS, pelo tarball do CDN oficial fixado no lockfile, mantendo a mesma API (P4). A mesma API não garante o mesmo comportamento nas telas: antes da troca entram fixtures sintéticas (sem dados reais) de Entrega, Treinamentos e Cronograma, com testes de importação e de reexportação que cobrem datas brasileiras, zeros à esquerda, células vazias e planilha inválida; os testes rodam na versão antiga e na nova.

**Execução:**

1. 🤖 Fixtures e testes de importação e reexportação (Entrega, Treinamentos, Cronograma), verdes na versão atual.
2. 🤖 `package.json`, `package-lock.json` e os ajustes nos 16 arquivos, com os mesmos testes verdes na versão nova.
3. 👤 **Nicolas (dono):** no ambiente publicado, importar e exportar uma planilha em duas telas que usam (por exemplo convidados e relatório de Obras). Conferir: os arquivos abrem no Excel e no LibreOffice. **Confirmado:** pendente

**Aceite:** nenhum `xlsx@0.18.5` no lockfile; importação e exportação conferidas.

## E09 — Dependências com major atrasado

**O que fazer:** atualizar todas as dependências (L-61), uma família por PR: Vite 6 → 7, ESLint e plugins, React e tipos, e o restante. Tailwind 3 → 4 muda a configuração e pode mexer no visual de todas as telas (P5).

**Execução:**

1. 🤖 Um PR por família, cada um com build, testes e capturas das telas principais antes e depois.

**Aceite:** `npm outdated` só com majors que P5 deixou para depois, registrados.

**Nota da execução (2026-12-18):** a etapa entrou em dez partes, uma família por PR ([nord-tool-frontend#404](https://github.com/nord-center-org/nord-tool-frontend/pull/404)). O `npm audit --omit=dev` caiu de 6 achados (1 crítico, 2 altos) para 3 moderados do `uuid`, que chega pelo `@fortune-sheet` sem correção. O `npm outdated` ficou só com estes itens:

- `tailwindcss` 4: depois do MVP (P5).
- `typescript` 7: o `typescript-eslint` mais novo (8.76) aceita só `typescript <6.1.0`; o frontend foi ao 6.0.3.
- `@types/node` 26: fica no 24, o mesmo major do runtime (`.node-version`).
- `onnxruntime-web` 1.31.1: fica na versão dev que o `@huggingface/transformers` 4.3.2 exige, porque o worker de letras importa os arquivos dela.

O pdfjs 6 passou ao build legacy: o moderno chama `Map.prototype.getOrInsertComputed` sem polyfill, o que quebraria o PDF em WebViews antigos.

## E10 — Gates bloqueantes no frontend

**O que fazer:** `npm audit --omit=dev --audit-level=high` e Trivy sem `continue-on-error`, também no PR, entrando no resumo como bloqueantes. Exceções por arquivo versionado com CVE, justificativa e expiração (P3).

**Execução:**

1. 🤖 `.github/workflows/pipeline.yml`, arquivo de exceções e checagem de expiração.
2. 👤 **Nicolas (dono):** marcar os jobs de scan como obrigatórios na proteção da `develop` do frontend, se o ruleset da SPEC-01 E02 existir. Conferir: um PR de teste com dependência vulnerável fica bloqueado. **Confirmado:** pendente

**Aceite:** critério 4 da spec no frontend; com a E05, a spec inteira. O bloqueio no merge (check obrigatório) só fecha depois da SPEC-01 E02, que cria os rulesets; até lá, a etapa entrega o scanner falhando no CI e fica `em-andamento` no passo 2.

**Nota da execução (2026-12-18):** o passo 1 entrou em [nord-tool-frontend#405](https://github.com/nord-center-org/nord-tool-frontend/pull/405). O `npm audit --omit=dev` (aviso high ou critical) e o Trivy bloqueiam o PR para `develop` e o deploy; as exceções ficam em `vulnerabilidades-excecoes.json` e `.trivyignore`, conferidas por `scripts/vulnerabilidades.mjs` no CI e no `scripts/verificar.sh`. A base `nginx-unprivileged:alpine` mais nova é de outubro e trazia 33 falhas altas ou críticas já corrigidas no Alpine; a imagem passou a rodar `apk upgrade` e voltar ao usuário 101, e o Trivy ficou em zero. A etapa segue em andamento até o passo 👤 2.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `chore-spec-03-e01-java21` |
| E02 | `chore-spec-03-e02-jjwt-012` |
| E03 | `chore-spec-03-e03-boot35` |
| E04 | `chore-spec-03-e04-boot4` |
| E05 | `ci-spec-03-e05-gates-backend` |
| E06 | `chore-spec-03-e06-node24-nginx` |
| E07 | `chore-spec-03-e07-sem-mocha` |
| E08 | `chore-spec-03-e08-xlsx` |
| E09 | `chore-spec-03-e09-dependencias` |
| E10 | `ci-spec-03-e10-gates-frontend` |

## Riscos

- **Rotas que dependiam do `ant_path_matcher`:** uma regra de segurança que deixa de casar pode abrir ou fechar uma rota. As duas guardas cobrem as rotas protegidas; a E03 roda a lista completa de rotas antes e depois.
- **Boot 4.0 sai do suporte em 31/12/2026:** a E04 mira a 4.1 ou a mais recente; se a E04 começar antes da 4.1 sair, P2 decide.
- **Sessões em uso na troca do jjwt:** coberto pelo teste de token antigo da E02.
- **Porta do nginx sem root:** evitada na E06 mantendo a porta externa (template com `PORT`); teste de fumaça no CI e rollback pelo deploy anterior.
- **Gates que bloqueiam no primeiro dia:** o que já estiver vulnerável sem correção entra como exceção com prazo, nunca com `continue-on-error`.
- **Deploy direto em `develop`:** hoje o Railway publica a partir da `develop`. Se a produção separada (MVP item 7) vier antes, as conferências 👤 passam a ser no ambiente de desenvolvimento.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — A troca mecânica `javax` → `jakarta` pode passar de 500 linhas num PR só? (decidir antes da aprovação)
- P2 — Se a E04 começar antes da 4.1 sair, usar a 4.0 ou esperar? (decidir na E04)
- P3 — Prazo máximo de uma exceção de vulnerabilidade (decidir na E05)
- P4 — SheetJS pelo CDN oficial ou `exceljs`? (decidir na E08)
- P5 — Tailwind 4 entra nesta spec ou fica para depois do MVP? (decidir na E09)
