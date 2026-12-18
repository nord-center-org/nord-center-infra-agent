# SPEC-24 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

| Etapa | Itens da spec | Repositórios | Dono | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Estrutura, policy e templates (MVP) | 1, 2, 4 e 8 | infra | Helena | 8–10 h | — |
| E02 Validador da documentação no CI da infra (MVP) | 4 e 6 | infra | Helena | 6–8 h | E01 |
| E03 `get_feature_context` no MCP (MVP) | 5 | infra | Helena | 6–8 h | E01 |
| E04 Collections por funcionalidade (MVP) | 1 e 3 | infra | Helena | 8–10 h | E01, P1 |
| E05 Documentação obrigatória nos PRs (MVP) | 6 | infra, sql, backend, frontend | Helena | 8–10 h | E02, SPEC-01 E03 |
| E06 Retroativo: Vistoria e entrega (MVP) | 3 | infra | Bento | 12–16 h | E01, E04 |
| E07 Retroativo: Planejamento (MVP) | 3 | infra | Bento | 14–20 h | E06 |
| E08 Retroativo: Registro de campo (MVP) | 3 | infra | Bento | 14–20 h | E06 |
| E09 Retroativo: cadastros do MVP (MVP) | 3 | infra | Bento | 8–12 h | E06, P4 |
| E10 Retroativo: demais funcionalidades | 3 | infra | Bento, Helena revisa o contexto de backend e SQL | 40–64 h | E09 |
| E11 READMEs dos quatro repositórios e mapa do sistema | 7 | infra, sql, backend, frontend | Helena | 16–24 h | E01 |

**MVP:** E01 a E09 (item 3 da [divisão do trabalho](../plano-unificado/divisao-do-trabalho.md)). E10 e E11 ficam para depois do MVP, como a spec prevê.

**Ordem e paralelismo:**

- A E01 vem primeiro: define as pastas e os modelos que todas as outras usam.
- Depois dela, a E02, a E03 e a E04 andam em paralelo. Mexem em arquivos diferentes: `scripts/features/`, `mcp/tools/projects/` e `collections/nord-tool/fonte/`.
- A E05 mexe nas mesmas ferramentas de PR do MCP que a SPEC-01 E03 (`create_pr` e `apply_changes_and_merge`) e entra depois dela.
- A E06 (Bento) começa quando a E01 e a E04 estiverem integradas; serve de piloto do formato. A E07, a E08 e a E09 podem andar juntas depois da E06.
- Na E06 a E10, cada lote sai em partes de até uma funcionalidade por PR. Markdown e collections geradas não contam no limite de 500 linhas (SPEC-01 P4), mas um PR por funcionalidade mantém a revisão possível.

## E01 — Estrutura, policy e templates (MVP)

Hoje a infra já tem `features/<slug>/` com ficha e versões (43 pastas), `templates/feature/README.md` e `vN.md`, e `specs/SPEC-NN-*/` com `contexto/` por repositório. Falta o contexto por repositório nas features, o lugar das collections e a regra de segurança.

1. **`policies/features.md`, seção 4:**
   - a árvore ganha `contexto/<repositório>.md` (só dos repositórios tocados) e `collections/`;
   - o fluxo SDD em seis passos: spec, plano por repositório, partes de até 500 linhas, aprovação, implementação, atualização da ficha, do contexto e da collection no mesmo conjunto de PRs;
   - "v1 retroativo": descreve o código de hoje, com as decisões antigas marcadas "não registrada".
2. **Segurança fora da documentação aberta (item 4):**
   - seção nova na policy com a lista do que não entra em `features/` nem nas collections: autenticação, sessão, 2FA, permissões internas, limites de tentativa, WAF e rate limit, chaves e rotação;
   - a ficha dessas áreas tem só o que o usuário vê.
   - O lugar restrito do detalhe é a pergunta P2.
3. **Modelos:**
   - `templates/feature/contexto/nord-tool-scripts-sql.md`: tabelas, colunas, índices, scripts e ordem no `filelist.txt`;
   - `templates/feature/contexto/nord-tool-backend.md`: pacote, endpoints, services, queries e permissão exigida (nome da permissão, sem a regra interna);
   - `templates/feature/contexto/nord-tool-frontend.md`: rotas, telas, componentes, services e estados da tela;
   - `templates/feature/v1-retroativo.md`.
4. **Catálogo `features/README.md`:**
   - tirar as linhas repetidas (hoje `bloco-notas` aparece duas vezes);
   - limpar a lista "ainda sem registro", que tem rotas duplicadas e uma já registrada (`/configuracoes`).
5. **Item 8:** a policy diz que cada spec do plano fica em `specs/` quando começa, o que já acontece pelo `policies/specs.md`. Só o link entre as duas policies.

**Execução:**

1. 🤖 `policies/features.md`, a seção de segurança, os modelos em `templates/feature/` e a limpeza do catálogo, num PR da infra.

**Aceite:** os modelos existem e a policy descreve a árvore inteira. O catálogo não tem linha repetida, e a lista "ainda sem registro" não tem duplicata nem rota já registrada.

## E02 — Validador da documentação no CI da infra (MVP)

Um script sem dependências, `scripts/features/validar.mjs`, com testes em `scripts/features/validar.test.mjs`. Roda num job novo `features` do workflow da infra. Ele confere:

- toda pasta de `features/` tem `README.md` e ao menos um `vN.md`;
- a versão atual do catálogo existe;
- há um `contexto/<repositório>.md` para cada repositório da coluna "Repositórios", para fichas novas e para as que ganharem versão depois desta etapa (as antigas são cobertas pelos lotes E06 a E10);
- as collections são JSON Postman v2.1 válido;
- as collections usam `{{baseUrl}}` e `{{token}}`, sem valor de token, senha ou e-mail real (padrões de JWT, `Bearer ` seguido de valor, `password`/`senha` com valor);
- nenhum arquivo de `features/` cita os termos da lista de segurança da E01 com detalhe de implementação. Esta parte é heurística: aponta para revisão e não substitui a pessoa.

**Execução:**

1. 🤖 Script, testes e o job `features` em `.github/workflows/specs.yml`, num PR da infra.

**Aceite:**

- Uma ficha sem `vN.md`, uma collection com token e um contexto faltando numa ficha nova fazem o job falhar.
- O catálogo atual, depois da E01, passa.

## E03 — `get_feature_context` no MCP (MVP)

Ferramenta nova em `mcp/tools/projects/`: `get_feature_context(slug, project)`. Devolve:

- a ficha `features/<slug>/README.md`;
- só o `contexto/<repositório>.md` do projeto pedido;
- o `vN.md` mais recente;
- a lista dos nomes de collection.

Sem escrita, então não exige `context_token`. Recusa slug fora do padrão e caminho fora de `features/`. `get_project_context` passa a citar a ferramenta, para a IA carregar só a funcionalidade da tarefa.

**Execução:**

1. 🤖 Ferramenta, testes (slug inexistente, path traversal, só o repositório pedido) e `mcp/README.md`, num PR da infra.

**Aceite:** pedir `controle-chaves` para o frontend devolve o contexto do frontend, sem o do backend.

## E04 — Collections por funcionalidade (MVP)

A infra já tem uma collection única, gerada, com as 339 operações do backend (`collections/nord-tool/`, com 733 requisições e cobertura em `cobertura.md`). O `scripts/api/newman-run.ps1` já aceita `-Feature <slug>` e roda `features/<slug>/collections/`. Em vez de escrever collections novas à mão (a spec fala em Bruno), o plano propõe:

- **Mapeamento:** cada domínio de `collections/nord-tool/fonte/dominios/*.mjs` declara as funcionalidades (slugs) que cobre.
- **Gerador:** `fonte/gerar.mjs` passa a gravar também `features/<slug>/collections/<slug>.postman_collection.json`, um recorte da collection única com a preparação de que as requisições precisam.
- **Uma fonte só:** a collection de cada funcionalidade nunca diverge da geral, e a cobertura continua num relatório só.
- **Segurança:** as requisições que testam permissão interna (ex.: usuário comum recebendo 403) ficam fora dos recortes publicados em `features/`, conforme a resposta P3.

**Execução:**

1. 🤖 Mapeamento domínio → slug, o gerador e os recortes das funcionalidades que já têm pasta, num PR da infra (as collections geradas não contam no limite).
2. 🤖 Rodar `newman-run.ps1 -Feature controle-chaves` contra o backend local com usuário de teste e registrar o resultado no PR.

**Aceite:** `newman-run.ps1 -Feature <slug>` roda só com `NORD_API_TOKEN` (ou e-mail e senha de teste) nas variáveis de ambiente. Nenhuma collection tem credencial.

## E05 — Documentação obrigatória nos PRs (MVP)

- **MCP:** `create_pr` e `apply_changes_and_merge`, num repositório de código e numa branch `feature-<slug>[-vN]` ou `fix-<slug>…`, conferem pela API de comparação que a branch de mesmo nome na infra altera `features/<slug>/`. Sem isso, recusam com a instrução.
  - Parte `<mãe>-NNN`: a conferência vale na mãe para `develop`, não em cada parte.
- **CI:** job `Documentação da feature` no backend, no frontend e no SQL, com a mesma conferência. A infra é pública, então a leitura não precisa de token.
  - Branch `chore-`, `ci-`, `test-`, `refactor-` e `docs-` fica fora.
- **Endpoint sem collection:** um PR do backend que altera `*Controller.java` e não tem na infra a branch de mesmo nome mexendo em `collections/` recebe aviso no job, não bloqueio. A conferência final é na revisão (checklist da SPEC-01 E06).

**Execução:**

1. 🤖 Regra no MCP, com testes, e o job nos três repositórios, num PR por repositório.
2. 👤 **Dono (admin), depois de o job rodar a 1ª vez e com a SPEC-01 E02 aplicada:** acrescentar `Documentação da feature` aos checks obrigatórios do ruleset do backend e do frontend. Conferir: o check aparece como "Required" num PR. **Confirmado:** pendente

**Aceite:** um PR `feature-x` no backend sem a pasta `features/x/` alterada na infra falha no CI e é recusado pelo MCP. Com a pasta alterada, passa.

## Como fica a documentação retroativa (E06 a E09, Bento)

Uma etapa por lote, na ordem do [inventário](inventario-mvp.md). Para cada funcionalidade do lote:

- se a ficha já existe, completar o `contexto/` dos repositórios e a collection, sem reescrever versão integrada;
- se não existe, criar ficha e `v1.md` retroativo pelo modelo da E01;
- seguir a "evidência mínima" do inventário: dados fictícios, sem documento de cliente, e o que foi observado separado do que foi previsto;
- tirar a rota da lista "ainda sem registro".

A IA gera o rascunho a partir do código. Helena revisa o contexto de backend e SQL, e uma pessoa (P5) revisa o lote. As collections saem do gerador da E04.

## E06 — Retroativo: Vistoria e entrega (MVP)

Aproveita `features/entrega` (sem reescrever a v1): agenda, tabela, situação da unidade, histórico de vistoria e termo de reprova numa ficha só, com o contexto dos três repositórios.

**Execução:**

1. 🤖 Fichas, `v1.md` retroativos e `contexto/`, um PR por funcionalidade na infra; collections pelo gerador da E04.
2. 🤖 Collections do lote rodando contra o backend local, com o resultado no PR.
3. 👤 **Revisor do lote (P5):** ler as fichas do lote e conferir com o app, em ambiente de teste. Conferir: comentário "lote revisado" no PR do último item do lote. **Confirmado:** pendente

**Aceite:** toda funcionalidade do lote tem ficha, versão, contexto por repositório e collection que roda localmente só com o token; a lista "ainda sem registro" não tem mais as rotas do lote.

## E07 — Retroativo: Planejamento (MVP)

Completa cronograma semanal, controle de projetos e escadinha, e decide se Medições ganha ficha própria. A hierarquia configurável (SPEC-26) não entra como comportamento atual.

**Execução:**

1. 🤖 Fichas, `v1.md` retroativos e `contexto/`, um PR por funcionalidade na infra; collections pelo gerador da E04.
2. 🤖 Collections do lote rodando contra o backend local, com o resultado no PR.
3. 👤 **Revisor do lote (P5):** ler as fichas do lote e conferir com o app, em ambiente de teste. Conferir: comentário "lote revisado" no PR do último item do lote. **Confirmado:** pendente

**Aceite:** toda funcionalidade do lote tem ficha, versão, contexto por repositório e collection que roda localmente só com o token; a lista "ainda sem registro" não tem mais as rotas do lote.

## E08 — Retroativo: Registro de campo (MVP)

Completa diário de obra, FVs, pendências do canteiro e relatório fotográfico. O RTE só ganha ficha depois de rastreado (hoje a rota carrega `ConcretagemInProgress`).

**Execução:**

1. 🤖 Fichas, `v1.md` retroativos e `contexto/`, um PR por funcionalidade na infra; collections pelo gerador da E04.
2. 🤖 Collections do lote rodando contra o backend local, com o resultado no PR.
3. 👤 **Revisor do lote (P5):** ler as fichas do lote e conferir com o app, em ambiente de teste. Conferir: comentário "lote revisado" no PR do último item do lote. **Confirmado:** pendente

**Aceite:** toda funcionalidade do lote tem ficha, versão, contexto por repositório e collection que roda localmente só com o token; a lista "ainda sem registro" não tem mais as rotas do lote.

## E09 — Retroativo: cadastros do MVP (MVP)

Só os cadastros usados pelos lotes anteriores (obra, equipe, unidade), mais Controle de Chaves e Treinamentos conforme a resposta P4. O `/cadastro` público não é cadastro de obra.

**Execução:**

1. 🤖 Fichas, `v1.md` retroativos e `contexto/`, um PR por funcionalidade na infra; collections pelo gerador da E04.
2. 🤖 Collections do lote rodando contra o backend local, com o resultado no PR.
3. 👤 **Revisor do lote (P5):** ler as fichas do lote e conferir com o app, em ambiente de teste. Conferir: comentário "lote revisado" no PR do último item do lote. **Confirmado:** pendente

**Aceite:** toda funcionalidade do lote tem ficha, versão, contexto por repositório e collection que roda localmente só com o token; a lista "ainda sem registro" não tem mais as rotas do lote.

## E10 — Retroativo: demais funcionalidades (depois do MVP)

Gestão pessoal, Lugia, Davi Job e integrações, no mesmo formato da E06. A segurança fica só no resumo do que o usuário vê.

**Execução:**

1. 🤖 Fichas, versões, contexto e collections, um PR por funcionalidade.
2. 👤 **Revisor (P5):** revisão de cada lote. Conferir: comentário "lote revisado". **Confirmado:** pendente

**Aceite:** a lista "ainda sem registro" está vazia.

## E11 — READMEs e mapa do sistema (depois do MVP)

- **READMEs dos quatro repositórios** com o mesmo esqueleto: o que é, stack, arquitetura, padrões, como rodar e testar localmente, e links para `features/`. Hoje o README do frontend tem uma seção e o da infra quatro.
- **Mapa do sistema** em `docs/mapa-do-sistema.md`: repositórios, serviços, banco e integrações, sem endereço interno nem segredo.

**Execução:**

1. 🤖 Um PR por repositório e o mapa na infra.
2. 👤 **Pessoa nova no projeto (ou o dono):** subir o projeto local só com o README e contar o que faltou. Conferir: comentário no PR com o resultado. **Confirmado:** pendente

**Aceite:** uma pessoa sobe o projeto local só com o README e entende uma funcionalidade só com a pasta dela.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-24-e01-estrutura` |
| E02 | `ci-spec-24-e02-validador` |
| E03 | `feature-spec-24-e03-feature-context` |
| E04 | `chore-spec-24-e04-collections` |
| E05 | `ci-spec-24-e05-doc-obrigatoria` |
| E06 a E10 | `docs-spec-24-eNN-<lote>` |
| E11 | `docs-spec-24-e11-readmes` |

## Riscos

- **Documentação retroativa errada:** um `v1.md` que descreve o que o código deveria fazer, e não o que faz, engana a próxima IA. Reduz com a evidência mínima do inventário, o observado separado do previsto e a revisão humana por lote.
- **Detalhe de segurança na infra pública:** a heurística da E02 e a revisão; na dúvida, fica fora. A collection geral já tem testes de permissão (P3).
- **Bloqueio de PR legítimo na E05:** correção urgente sem tempo para a ficha. O MCP recusa, mas a mensagem diz o que fazer (um `fix` exige só a linha em "Correções" da ficha).
- **Volume:** 30 a 40 funcionalidades. Um PR por funcionalidade evita revisão impossível.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Collections em Postman (o que já existe) ou Bruno (o que a spec diz)? (decidir antes da aprovação)
- P2 — Onde fica o detalhe de segurança: repositório privado novo agora, ou quando a primeira spec restrita começar? (decidir antes da aprovação)
- P3 — Os testes de permissão (403) da collection geral podem ficar na infra pública? (decidir na E04)
- P4 — Controle de Chaves e Treinamentos entram no lote de cadastros do MVP? (decidir na E09)
- P5 — Quem revisa a documentação retroativa? (decidir na E06)
