# SPEC-02 — Plano de implementação

**Situação do plano:** aprovado em 2026-12-19 por zzNICK, pela decisão do Nicolas de usar as recomendações (campo `Plano` da [ficha](README.md)). Nada aqui gera custo novo sem a autorização expressa dele (D10).

## Visão geral

| Etapa | Itens da spec | Repositórios | Estimativa | Depende de | Pode começar já? |
|---|---|---|---|---|---|
| E01 Formato neutro e subagentes | 1 | infra | 20–24 h | — | sim |
| E02 Saída tipada | 2 | infra | 14–18 h | E01 (papéis) | sim, junto com a E01 |
| E03 Ferramentas por papel | critério "Revisor não escreve" | infra | 14–18 h | E01 | sim |
| E04 MCP remoto publicado | 5 (fases 8 e 9) | infra | 24–28 h | — | sim |
| E05 Lugia pelo MCP | 5 | backend, infra | 16–20 h | E03, E04 e SPEC-01 E01 | não (bloqueada) |
| E06 Fluxo orquestrado | 4 | infra, sql, backend, frontend | 36–40 h | E01–E03 e SPEC-01 E01–E03 | não (bloqueada) |
| E07 Review com Claude Code Action | 6 (L-31) | infra, sql, backend, frontend | 10–12 h | — (check obrigatório depois da SPEC-01 E02) | sim, como aviso |
| E08 Agente de diagnóstico | 3 | infra | 18–22 h | SPEC-06 | não (bloqueada) |
| E09 Grafo de código | 7 (L-30) | infra, sql, backend, frontend | 40–48 h | — | sim; melhor depois dos primeiros módulos da SPEC-09 |
| E10 Estudo de memória | 8 (L-6) | infra | 8–10 h | confirmar o termo | sim |

**Total:** 200 a 240 horas (25 a 30 dias úteis).

**Ordem.**

```text
E01 ──► E02 ──┐
  └───► E03 ──┼──► E06 ◄── SPEC-01 E01–E03
E04 ──────────┴──► E05 ◄── SPEC-01 E01
E07 (aviso já; obrigatório depois da SPEC-01 E02)
E08 ◄── SPEC-06
E09 e E10: independentes
```

**Prioridade no plano geral:** a SPEC-02 é P2 (onda C). As etapas que podem começar já não disputam arquivos com a SPEC-01, com duas exceções a combinar:

- E03 mexe em `mcp/server/factory.ts`, `config.ts` e `http.ts`, e a SPEC-01 E01, E03 e E06 mexem em `mcp/tools/github/*`. Não editar os mesmos arquivos em paralelo.
- E07 cria workflows. Depois da SPEC-01 E07, o token do agente não altera workflows, e o PR fica com uma pessoa.

## E01 — Formato neutro e definição dos subagentes

1. **`agents/README.md`:** o formato. Cabeçalho com:
   - `nome` e `papel`;
   - `projetos`;
   - `ferramentas` (nomes das ferramentas MCP);
   - `escreve`: `nao`, `docs`, `plano`, `testes` ou `codigo`;
   - `modelo`: `forte`, `medio` ou `rapido`;
   - `schema` (da E02);
   - `limites`, como voltas e arquivos.

   O corpo traz as instruções do papel.
2. **Definições:**
   - `orquestrador.md` e `planejador.md`;
   - `executor-backend.md`, `executor-frontend.md` e `executor-sql.md`;
   - `testador.md`, `revisor.md`, `seguranca.md`, `consertador.md` e `diagnostico.md`.

   Cada uma aponta para as policies e steerings que deve carregar, em vez de copiá-las.
3. **Conversor sem dependências** (`scripts/agentes/converter.mjs`):
   - **Claude Code:** gera `.claude/agents/<nome>.md` (nome, descrição, ferramentas e modelo);
   - **OpenCode:** gera o formato de agente dele;
   - **Managed Agents:** gera um JSON com prompt e ferramentas.

   A tabela `config/modelos.json` traduz `forte`, `medio` e `rapido` para o modelo de cada provedor.
4. **Saída nos consumidores:** os arquivos gerados entram em cada repositório consumidor por PR, como arquivos gerados (fora do limite de linhas). Um modo `--verificar` confere se estão iguais à infra.

**Execução:** (sem ação humana)

1. 🤖 `agents/README.md`, as definições e `config/modelos.json`.
2. 🤖 Conversor com `--verificar`, com testes.
3. 🤖 PRs dos arquivos gerados nos consumidores.

**Aceite:**

- O conversor valida o cabeçalho de todas as definições e falha com campo faltando.
- O Claude Code lista os subagentes gerados num repositório consumidor.

**Nota da execução (2026-12-23):** os passos 1 e 2 entraram com `agents/` (formato e os 10 papéis), `config/modelos.json` e `scripts/agentes/converter.mjs`, testado no workflow `Specs`. O passo 3 leva os arquivos do Claude Code (`.claude/agents/`) aos três repositórios de código, na mesma branch; o OpenCode e os Managed Agents ficam gerados sob demanda até algum repositório usar esses runtimes. A infra não recebe `.claude/agents/` neste passo, porque o agente que trabalha nela já lê as definições de `agents/`.

## E02 — Saída tipada com schema e grau de confiança

1. **Schema base** em `mcp/server/saida-agente.ts` (zod):
   - `resultado`, `arquivos[]`;
   - `decisoes[]` (o que, por quê, alternativas);
   - `confianca` (`baixa`, `media` ou `alta`);
   - `evidencias[]` (arquivo:linha, log ou link);
   - `pendencias[]`.

   Extensões por papel: o Revisor e o de Segurança ganham `apontamentos[]` com severidade e local; o Diagnóstico ganha `hipoteses[]`.
2. **Ferramenta MCP** `validar_saida_agente({ papel, tentativa, saida })`. Devolve `aceitar`, `repetir` (fora do schema, até a 2ª repetição) ou `perguntar` (confiança baixa, evidência vazia ou terceira falha), com os erros.
3. **JSON Schema** exportado em `agents/schema/` para os runtimes que validam sozinhos (decisão pendente P2).
4. **Testes** com `node --test` no MCP. Hoje ele só tem smoke.

**Execução:** (sem ação humana)

1. 🤖 Schema base, extensões por papel e JSON Schema exportado.
2. 🤖 `validar_saida_agente` e os testes com `node --test`.

**Aceite:**

- Saída inválida devolve `repetir` com os erros.
- Confiança baixa devolve `perguntar`.
- A terceira falha devolve `perguntar`.

**Nota da execução (2026-12-23):** o schema está em `mcp/server/saida-agente.ts` com o zod 4 que vem no pacote `zod` 3.25 (`zod/v4`), que exporta JSON Schema nativamente, sem migrar as outras ferramentas do MCP (P2). Os JSON Schemas ficam em `agents/schema/`, gerados por `npm run schemas` e conferidos pelo teste. A ferramenta é `validar_saida_agente`, e o conversor da E01 passa a recusar definição com schema que não existe.

## E03 — Ferramentas do MCP por papel

1. **`config/papeis.json`:** para cada papel, as ferramentas liberadas e, para quem escreve, os caminhos permitidos. Exemplo: o Testador só em `src/test/**` e `**/*.test.ts`.
2. **Credencial com papel:**
   - no HTTP, a credencial do cliente ganha `papel`, ao lado da allowlist de projetos que já existe;
   - no `stdio`, o papel vem de `MCP_PAPEL`.

   `mcp/server/factory.ts` registra só as ferramentas do papel.
3. **Checagem de caminho** em `update_file`, `apply_changes_and_merge` e `git_commit` antes de escrever.
4. **Sem papel = só leitura.**

**Execução:**

1. 🤖 `config/papeis.json`, o papel na credencial e em `MCP_PAPEL` e o registro por papel em `factory.ts`.
2. 🤖 Checagem de caminho nas ferramentas de escrita, com testes.
3. 👤 **Cada dev, depois do merge:** definir `MCP_PAPEL` na configuração local do cliente MCP (variável de ambiente ou `.mcp.json` fora do repositório). Sem ele, o MCP fica só leitura. Conferir: `update_file` aparece na lista de ferramentas do papel executor. **Confirmado:** pendente

**Aceite:**

- Com a credencial do Revisor, `update_file` não existe na lista de ferramentas.
- O Testador escrevendo em `src/main` é recusado.

**Nota da execução (2026-12-23):** os papéis ficam em `config/papeis.json`, com `executor` para quem desenvolve (todas as ferramentas, qualquer caminho) e um papel por subagente de `agents/`, com as ferramentas da definição dele. O Testador ganha `git_commit` no papel, restrito aos caminhos de teste. `factory.ts` registra tudo e remove o que o papel não libera, então a ferramenta some da lista. O caminho é conferido antes do `context_token`, para a recusa sair mesmo sem contexto carregado. Os smokes passam `executor`.

## E04 — MCP remoto publicado (fases 8 e 9 do roadmap)

1. **Serviço no Railway** a partir de `mcp/`, só com HTTPS e domínio próprio.
2. **Segredos:** o token do GitHub vem da identidade do agente (SPEC-01 E01), e as credenciais dos clientes ficam em secret. O health check usa o `/healthz` que já existe.
3. **Ferramentas `git_*`:** dependem de clones locais. No serviço remoto, ficam desligadas ou passam a clonar num diretório temporário (conferir antes).
4. **Testes da fase 9 em sandbox:**
   - autenticação e escopo de projeto;
   - negação das operações não permitidas;
   - fluxo branch, PR e CI, parando no nível 0 da SPEC-01;
   - nenhuma operação em `master`;
   - validação SQL em banco descartável.
5. **Avaliar OAuth 2.1** para clientes que exigem a autorização MCP padrão. A avaliação é um documento, não código.
6. **Procedimento de pausa e rollback** antes de ampliar o uso.

**Execução:**

1. 🤖 Configuração de deploy versionada (build e start do `mcp/`) e o ajuste das ferramentas `git_*` para o modo remoto, com a lista dos nomes de variáveis que o serviço precisa.
2. 👤 **Dono, no Railway:** criar o serviço ligado à infra e aprovar o custo mensal. Só com a autorização expressa do Nicolas para esse custo (D10); sem ela, a E04 para depois do passo 1. Conferir: o primeiro deploy aparece no painel. **Confirmado:** pendente
3. 👤 **Dono:** registrar o domínio (ou subdomínio) e apontar o DNS para o Railway. Conferir: o certificado HTTPS aparece como emitido. **Confirmado:** pendente
4. 👤 **Dono:** cadastrar nas variáveis do serviço o token da conta de máquina (SPEC-01 E01) e as credenciais dos clientes MCP. O agente não vê os valores. Conferir: `https://<domínio>/healthz` responde. **Confirmado:** pendente
5. 🤖 Testes de sandbox, com o resultado em `decisoes.md`.
6. 🤖 Documento de OAuth 2.1 e o procedimento de pausa e rollback.

**Aceite:**

- `https://<domínio>/healthz` responde.
- Um cliente sem o projeto na allowlist é recusado.
- O cenário de sandbox está registrado com o resultado em `decisoes.md`.

**Nota da execução (2026-12-23):** o passo 1 é a imagem `mcp/Dockerfile` (com `.dockerignore` na raiz), e não `railway.json`: o Railway não aceita mais config as code em serviço novo e passa a usar infraestrutura como código pelo CLI, que é passo do dono. A imagem também serve para a SPEC-07. As ferramentas `git_*` ficam desligadas no serviço remoto (`MCP_REMOTO=true` ou `RAILWAY_ENVIRONMENT`), e a lista das variáveis está em `mcp/README.md`. Conferido rodando o servidor com a mesma árvore de arquivos da imagem: `/healthz` responde, a lista de ferramentas vem sem `git_*` e o contexto do projeto carrega. A etapa para no passo 2 até a autorização de custo (D10).

## E05 — Modo agente da Lugia pelo MCP (bloqueada)

**Bloqueada até:** E03, E04 e a SPEC-01 E01 (nível 0).

1. **`LugiaAgenteClaudeClient`:**
   - troca o MCP do GitHub pelo MCP da infra (URL configurável);
   - a credencial no vault passa a ser a do cliente MCP com papel de executor e allowlist de projetos;
   - a montagem dos repositórios, se ainda precisar de token, usa um token só de leitura.
2. **Prompt:** `get_project_context` antes de escrever, `context_token` nas escritas, `get_workflow` e `get_logs` para acompanhar o CI, e merge só pelo nível de autonomia.
3. **Revogação:** depois de uma semana estável, revogar a credencial antiga do GitHub da Lugia.
4. **Feature `lugia`:** atualizar `features/lugia/` (nova versão ou correção, conforme [policies/features.md](../../policies/features.md)).
5. **Janela no backend:** combinar com a SPEC-03, porque as duas mexem no backend.

**Execução:**

1. 🤖 `LugiaAgenteClaudeClient` com a URL configurável e o prompt novo, e a versão nova de `features/lugia/`.
2. 👤 **Dono, antes do deploy do backend:** gravar no vault da Lugia a credencial do cliente MCP com papel executor (e, se a montagem dos repositórios ainda pedir, um token só de leitura) e definir a variável com a URL do MCP no serviço do backend no Railway. Conferir: a variável aparece no serviço. **Confirmado:** pendente
3. 🤖 Sessão de teste do modo agente criando branch e PR pelo MCP da infra.
4. 👤 **Dono, uma semana depois de estável:** revogar a credencial antiga do GitHub da Lugia. Conferir: ela aparece como revogada na página de tokens. **Confirmado:** pendente

**Aceite:**

- Uma sessão do modo agente cria branch e PR pelo MCP da infra, sem nenhuma escrita pelo MCP do GitHub.
- A credencial antiga aparece como revogada.

## E06 — Fluxo orquestrado de ponta a ponta (bloqueada)

**Bloqueada até:** E01 a E03 e a SPEC-01 E01 a E03 (níveis e partes).

1. **`agents/fluxo.md`:**
   - etapas: Orquestrador, Planejador, aprovação humana, Executor, Testador, Revisor e Segurança, depois Consertador;
   - no máximo 3 voltas antes de chamar uma pessoa;
   - PR e merge pelo nível de autonomia;
   - consolidação em "Decisões".
2. **Primeiro runtime:** Claude Code local com os subagentes gerados na E01 (decisão pendente P1).
3. **Piloto:** um pedido real pequeno que atravessa SQL, backend e front, medindo voltas, tempo e tokens.

**Execução:**

1. 🤖 `agents/fluxo.md`.
2. 👤 **Dono:** escolher o pedido real do piloto. Conferir: o pedido fica registrado em `decisoes.md`. **Confirmado:** pendente
3. 🤖 Orquestrador e Planejador montam o plano do pedido.
4. 👤 **Dono:** aprovar o plano do Planejador (o passo de aprovação humana do fluxo). Conferir: a aprovação aparece no `vN.md`. **Confirmado:** pendente
5. 🤖 Executores, Testador, Revisor e Segurança até os três PRs, e o relatório com voltas, tempo e tokens.
6. 👤 **Dono:** revisar e mesclar os três PRs. Conferir: aparecem como merged. **Confirmado:** pendente

**Aceite:** o piloto gera três PRs com o mesmo nome de branch e o `vN.md` preenchido pelo orquestrador. Uma saída inválida foi repetida e uma confiança baixa parou com pergunta.

## E07 — Revisão de PR com Claude Code Action

1. **Workflow `revisao-ia.yml`:**
   - modelo em `templates/github-workflows/`;
   - em cada repositório, roda em `pull_request` (aberto, atualizado, fora de rascunho);
   - permissões só `contents: read` e `pull-requests: write`.
2. **Instruções do Revisor** vêm da definição da E01. Enquanto ela não existir, um prompt próprio com os eixos: corretude, segurança, testes, steerings, desempenho e legibilidade.
3. **Repositórios públicos:**
   - só o evento `pull_request`, nunca `pull_request_target`;
   - PR de fork não recebe o secret, e o job é pulado.
4. **Custo:**
   - não roda em rascunho nem em PR `mecanico`;
   - limite de turnos.
5. **Do aviso ao obrigatório:** começa como aviso. Depois de cerca de 4 semanas de calibragem, entra nos checks obrigatórios (`config/rulesets/checks.json`, da SPEC-01 E02).

**Execução:**

1. 🤖 Modelo `revisao-ia.yml` em `templates/github-workflows/` e o prompt do Revisor.
2. 👤 **Dono:** cadastrar a chave da API do modelo como secret de Actions em cada repositório e definir um limite de gasto no console do provedor. Só com a autorização expressa do Nicolas para esse custo (D10); sem ela, a E07 para depois do passo 1. Conferir: o secret aparece em Settings > Secrets. **Confirmado:** pendente
3. 👤 **Dono:** enviar e mesclar os commits que criam o workflow em cada repositório (depois da SPEC-01 E07, o token do agente não altera `.github/workflows/`). Conferir: o workflow aparece na aba Actions. **Confirmado:** pendente
4. 🤖 PR de teste em cada repositório, conferindo o comentário por eixo e que a chave não consegue fazer push.
5. 👤 **Dono (admin), depois de cerca de 4 semanas:** incluir o check no ruleset do backend e do frontend. Conferir: aparece como "Required" num PR. **Confirmado:** pendente
6. 🤖 Atualizar `config/rulesets/checks.json`.

**Aceite:**

- Um PR de teste em cada repositório recebe o comentário por eixo.
- A chave do workflow não consegue fazer push.

**Nota da execução (2026-12-23):** o passo 1 está em `templates/github-workflows/revisao-ia.yml`, um modelo só para os quatro repositórios, com o teste `revisao-ia.test.mjs` (só `pull_request`, permissões `contents: read` e `pull-requests: write`, sem rascunho, sem PR `mecanico`, sem fork, limite de 20 turnos e 15 minutos). A Action usa o `GITHUB_TOKEN` do workflow, então não consegue fazer push, e o prompt manda seguir `.claude/agents/revisor.md` com os seis eixos da spec. O modelo é `opus`, porque o Revisor é `forte` (D5); trocar para `sonnet` baixa o custo. A etapa para no passo 2 até a autorização de custo (D10).

## E08 — Agente de diagnóstico (bloqueada)

**Bloqueada até:** SPEC-06 (stack de observabilidade escolhida e no ar).

1. **Ferramentas MCP só de leitura:**
   - `consultar_logs`, `consultar_metricas` e `consultar_traces` na stack da SPEC-06;
   - `analisar_har` e `analisar_log` para arquivos enviados.
2. **Limpeza antes de devolver ao modelo:** remover cookies, cabeçalhos de autorização, tokens e dados pessoais.
3. **Saída** com `hipoteses[]` e evidências (E02).

**Execução:**

1. 👤 **Dono:** criar na stack da SPEC-06 uma credencial só de leitura e cadastrá-la nas variáveis do MCP (local e remoto). Conferir: a credencial não consegue apagar nem gravar dados na stack. **Confirmado:** pendente
2. 🤖 Ferramentas de leitura e a limpeza dos dados sensíveis, com testes.
3. 🤖 Extensão da saída com `hipoteses[]` e o incidente simulado.

**Aceite:** um incidente simulado gera hipótese com evidência apontando a causa; as ferramentas não têm escrita.

## E09 — Grafo de código para contexto

1. **Extração no CI:**
   - **nós:** classes, métodos, endpoints, queries de `query/*.properties`, tabelas do DDL e telas e services do front;
   - **arestas:** quem chama quem, qual endpoint usa qual service, qual query toca qual tabela, qual tela chama qual endpoint;
   - **ferramentas:** JavaParser ou tree-sitter, mais a leitura dos `.properties` e do DDL;
   - **saída:** SQLite publicado como artefato do CI (decisão pendente P5).
2. **Ferramentas MCP:** `quem_usa_tabela`, `impacto_endpoint` e `chamadores`.
3. **Piloto** com 5 tarefas, medindo tokens e acerto antes e depois.
4. **Momento:** melhor depois dos primeiros módulos da SPEC-09, que mudam os pacotes. O extrator precisa aceitar as duas estruturas durante a migração.

**Execução:**

1. 🤖 Extrator e o job de extração (o workflow vai num commit separado).
2. 👤 **Dono, se a SPEC-01 E07 já estiver ativa:** enviar e mesclar o commit que cria o job em `.github/workflows/`. Conferir: o artefato SQLite aparece num run do CI. **Confirmado:** pendente
3. 🤖 Ferramentas MCP de consulta e o relatório do piloto.

**Aceite:** as consultas acertam 3 casos conhecidos, e o relatório do piloto está registrado.

**Nota da execução (2026-12-23):** o passo 1 está em `scripts/grafo/extrair.mjs` (com README e teste sobre o exemplo em `scripts/grafo/exemplo/`) e no modelo `templates/github-workflows/grafo-codigo.yml`, que cada repositório de código copia no passo 2. Leitura por expressões regulares sobre as convenções, sem dependência, com `node:sqlite`; JavaParser e tree-sitter ficam para se o piloto mostrar erro. Cada repositório gera o próprio SQLite, e os ids de endpoint e de tabela batem entre eles. Rodado nos três repositórios em 2026-12-23: 365 das 366 chamadas do front casam com um endpoint do backend, todas as 152 tabelas citadas nas queries existem no DDL e 752 das 837 queries têm quem as use (as outras têm a chave montada em partes, na exportação de dados).

## E10 — Estudo de memória de longo prazo

1. **Antes de começar:** confirmar com quem pediu se "neural memory" é uma ferramenta específica.
2. **Documento** `estudo-memoria.md` nesta pasta, comparando:
   - a memória explícita atual (`vN.md`, ADRs, steerings);
   - a busca vetorial sobre a infra;
   - as abordagens de memória neural.

   Para cada uma: custo, risco de informação errada ou desatualizada e esforço.
3. **Recomendação** do que adotar.

**Execução:**

1. 👤 **Dono:** confirmar com quem pediu o que é "neural memory". Conferir: a resposta fica em `decisoes.md`. **Confirmado:** pendente
2. 🤖 `estudo-memoria.md` com a comparação e a recomendação.
3. 👤 **Dono:** aprovar o documento. Conferir: a recomendação fica registrada em `decisoes.md`. **Confirmado:** pendente

**Aceite:** documento aprovado pelo responsável, com a recomendação registrada em `decisoes.md`.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `chore-spec-02-e01-subagentes` |
| E02 | `chore-spec-02-e02-saida-tipada` |
| E03 | `chore-spec-02-e03-ferramentas-papel` |
| E04 | `chore-spec-02-e04-mcp-remoto` |
| E05 | `fix-spec-02-e05-lugia-mcp` |
| E06 | `chore-spec-02-e06-fluxo-orquestrado` |
| E07 | `ci-spec-02-e07-revisao-ia` |
| E08 | `chore-spec-02-e08-diagnostico` |
| E09 | `chore-spec-02-e09-grafo-codigo` |
| E10 | `docs-spec-02-e10-estudo-memoria` |

## Riscos

- **Confiança declarada:** o modelo pode errar com confiança alta. A confiança só faz triagem; Revisor, Segurança e CI continuam valendo.
- **Custo de tokens:** subagentes multiplicam as chamadas. O piloto da E06 mede isso antes de ampliar.
- **Lugia com "sempre permitir":** a migração não pode deixar a Lugia sem MCP e sem token por um período; manter as duas credenciais até a E05 estar estável e revogar depois.
- **Repositórios públicos:** workflows com secret não podem rodar código de PR de fork.
- **Grafo desatualizado:** o grafo é gerado a cada push em `develop`; consulta sobre branch em andamento pode não refletir o diff.
