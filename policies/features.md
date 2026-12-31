# Registro de features

Toda funcionalidade do NordTool é entregue e registrada como uma **feature** com um nome fixo, o *slug*. Uma melhoria de uma feature que já existe é uma nova **versão** dela (v2, v3…), nunca uma funcionalidade solta. O registro fica em [`features/`](../features/README.md) deste repositório, uma pasta por feature, com a especificação técnica e o porquê de cada decisão. Esta policy vale para qualquer agente, em qualquer repositório consumidor.

## 1. Classifique o pedido antes de criar a branch

Leia o [catálogo de features](../features/README.md), confira o código afetado e classifique o pedido:

| Pedido | Classificação | Branch | Registro |
|---|---|---|---|
| Funcionalidade que ainda não existe | feature nova (v1) | `feature-<slug>` | cria `features/<slug>/` com `README.md` e `v1.md` |
| Mudança ou ampliação do comportamento de uma feature existente | nova versão (vN) | `feature-<slug>-vN` | cria `features/<slug>/vN.md` e atualiza o `README.md` da feature |
| Comportamento que não segue as regras já registradas | correção | `fix-<slug>-<resumo>` | linha em "Correções" do `README.md` da feature; ajusta as regras se estavam erradas |
| Refatoração, testes, CI, dependências ou documentação, sem mudar o comportamento | manutenção | `refactor-…`, `test-…`, `ci-…`, `chore-…` ou `docs-…` | nenhum, salvo se mudar algo descrito numa feature |

- **Melhoria é nova versão.** Se o pedido muda, amplia ou complementa algo que já existe, ele é a próxima versão da feature existente, mesmo que não use a palavra "melhoria".
- **Feature existente sem pasta (legado).** Se a funcionalidade já está no código mas ainda não tem pasta, crie a pasta registrando o estado atual em `v1.md`, marcado como retroativo: ele descreve o que o código faz hoje, e as decisões antigas ficam como "não registradas". O pedido é entregue como v2.
- **Um pedido, uma feature.** Uma branch entrega uma única versão de uma única feature. Pedidos que misturam features diferentes viram branches separadas. Se não der para separar, a versão fica na feature principal, e o `README.md` da outra registra o impacto em "Dependências e impactos".
- **Dúvida na classificação.** Pergunte à pessoa que fez o pedido antes de criar a branch. Se não houver como perguntar, escolha e registre a escolha como a primeira decisão do `vN.md`.

## 2. Slug e nome da branch

- O slug identifica a feature para sempre: é o nome da pasta, o sufixo da branch e o escopo do commit. Depois de criado, não muda.
- Formato do slug: pt-br, minúsculas, sem acento, só `a-z`, `0-9` e hífens entre as palavras, descrevendo a funcionalidade e sem artigos ou preposições. Exemplos: `cronograma-semanal`, `controle-chaves`, `relatorio-fotografico`.
- O nome da branch tem **no máximo 50 caracteres** no total. Mantenha o slug com até 34 caracteres para que a parte `feature-<slug>-vNN-001` caiba no limite.
- A v1 não leva sufixo: `feature-cronograma-semanal`. A partir da v2: `feature-cronograma-semanal-v2`.
- O número da nova versão é o seguinte à maior versão já existente, considerando os arquivos em `features/<slug>/` e as branches remotas `feature-<slug>-v*` ainda abertas em qualquer repositório.
- Correções usam `fix-<slug>-<resumo>`, também com até 50 caracteres; abrevie o resumo, nunca o slug, e, se não couber, use `fix-<slug>`.
- Prefixos permitidos: `feature-`, `fix-`, `refactor-`, `test-`, `ci-`, `chore-` e `docs-`. O MCP só cria branches que seguem `^(feature|fix|refactor|test|ci|chore|docs)-[a-z0-9]+(-[a-z0-9]+)*$` com até 50 caracteres.
- Branches antigas no formato `tipo/nome` seguem até serem integradas; toda branch nova usa este padrão.

### Branch mãe e partes (programação incremental)

Nos repositórios de código (backend, frontend e SQL), cada PR muda **até 500 linhas** contadas (`config/programacao-incremental.json`, SPEC-01 E03). Inseridas e removidas somam; lockfiles, arquivos gerados, testes, cargas SQL (`DML/`) e Markdown não contam. A infra fica fora do limite.

- Entrega que passa de 500 linhas usa uma **branch mãe** com o nome da seção acima (`feature-<slug>`, `feature-<slug>-vN`, `fix-…`) e **partes** `<mãe>-001`, `<mãe>-002`… criadas a partir da mãe.
- Cada parte é um PR para a mãe, revisável sozinho: build, testes, lint, secret scan e limite (gate leve). A mãe vai para `develop` num PR só, com o pipeline completo (gate completo).
- No PR da mãe para `develop`, os squashes das partes já mescladas não contam de novo: o limite vale só para os commits feitos direto na mãe (merges de `develop` ficam fora).
- Antes de cada parte, atualize a mãe com `develop` (merge, nunca rebase de branch publicada).
- Cada parte entra na mãe por squash, como um commit com a seção "Decisões" (o porquê das escolhas daquela parte).
- Mudança feita por ferramenta (formatação, renomeação em massa, código gerado) leva o rótulo `mecanico` e a linha `Comando: <comando>` na descrição, sem alteração manual junto; com isso passa do limite.
- O job `Limite de linhas` do CI e as ferramentas `create_pr` e `apply_changes_and_merge` do MCP aplicam a mesma conta (`scripts/limite-linhas.sh` em cada repositório).

**Exceção extraordinária e não reutilizável — 31/12/2026:** o responsável autorizou a migração integral do Wilddraw/Nord Kart, somente nos commits, repositórios e tetos expressos no [registro de decisão](references/entrega-integral-games-20261231.md). O padrão de 500 linhas permanece; o CI só reconhece a exceção quando o registro exato já está integrado à base protegida. Mudança de SHA ou destino invalida a exceção. Nunca usar o rótulo mecânico para esta entrega. Todos os demais gates, revisão, merge humano e ordem SQL→backend→frontend→infra permanecem. Remover o mecanismo excepcional após a entrega.

## 3. A mesma branch em todos os repositórios da entrega

Uma feature costuma atravessar mais de um repositório. Use **o mesmo nome de branch** em cada repositório alterado (SQL, backend, frontend) e também neste repositório de infra, onde fica a documentação. Cada repositório tem seu próprio PR para `develop`, conforme o [fluxo Git global](git-workflow.md), e cada PR cita os demais e o caminho da documentação. Quando um repositório usa branch mãe, o nome comum da entrega é o da mãe; as partes `-001`, `-002`… existem só nele.

### Ordem de merge (obrigatória)

Decisão do Nicolas: os PRs de uma entrega são integrados **sempre** nesta ordem, **SQL → backend → frontend → infra** (a documentação vai por último, junto com ou depois do frontend). Mesclar fora de ordem pode deixar o `develop` com uma tela que chama um endpoint que ainda não existe, ou um backend que lê uma coluna que ainda não foi criada, e gera conflito entre as partes.

- **Nenhum PR é mesclado sem que o antecessor da mesma entrega já esteja mesclado.** O frontend espera o backend; o backend espera o SQL; a infra espera o frontend (ou o último PR de código, quando não há frontend).
- Quando a entrega não tem um dos repositórios, pule esse degrau: sem SQL, o backend é o primeiro.
- O corpo de cada PR traz a linha `Ordem de merge:` com a cadeia completa, os números dos PRs e qual deles vem antes. Quem for mesclar confere que o antecessor está mesclado.
- Se o antecessor foi fechado sem merge, o sucessor também não é mesclado: volta para revisão.
- Isso vale para todos os agentes e pessoas, em qualquer nível de autonomia ([autonomia.md](autonomia.md)).

A entrega só termina quando todos os PRs, inclusive o da documentação, estiverem integrados.

## 4. Documentação da feature

```
features/
  README.md        catálogo de todas as features
  <slug>/
    README.md      ficha: o que a feature faz hoje, regras vigentes, onde está no código, versões e correções
    v1.md          especificação técnica e decisões da v1
    v2.md          especificação técnica e decisões da v2
    contexto/
      nord-tool-scripts-sql.md   tabelas, colunas, índices, scripts e ordem no filelist.txt
      nord-tool-backend.md       pacote, endpoints, services, queries e permissão exigida
      nord-tool-frontend.md      rotas, telas, componentes, services e estados da tela
    collections/
      <slug>.postman_collection.json   requisições da feature (Postman v2.1, roda com Newman)
```

- Parta dos modelos em [`templates/feature/`](../templates/feature/): `README.md` para a ficha, `vN.md` para cada versão, `v1-retroativo.md` para registrar uma funcionalidade que já existia e `contexto/<repositório>.md` para o contexto de cada repositório.
- `contexto/` tem um arquivo só para cada repositório que a feature toca. É o retrato **atual** daquela parte do código, como a ficha, e é reescrito a cada versão que muda o repositório. O agente que trabalha num repositório carrega a ficha e o contexto dele, sem os dos outros.
- `collections/` guarda o recorte da collection geral com as requisições da feature, em Postman v2.1 (SPEC-24, P1). Usa só as variáveis `{{baseUrl}}` e `{{token}}`, sem valor de token, senha ou e-mail real. Endpoint novo ou alterado atualiza a collection no mesmo conjunto de PRs.
- Escreva o `vN.md` **no início** do trabalho, com o pedido, o escopo e o plano técnico, e finalize-o **antes de abrir os PRs** com o que foi de fato entregue: decisões, arquivos, validação e pendências. Acrescente os links dos PRs depois de abri-los.
- O `vN.md` registra **o porquê de cada decisão**, principalmente das tomadas pelo agente: o que foi decidido, por quê, as alternativas descartadas e quem decidiu (a pessoa ou o agente). Registre também as decisões pequenas que mudam o comportamento, como nome de endpoint, regra de validação, valor padrão ou permissão exigida.
- O `README.md` da feature é sempre o retrato **atual**. A cada versão, reescreva "O que faz" e "Regras de negócio vigentes" para refletir o comportamento depois da entrega, indicando em cada regra a versão que a criou ou alterou. Quem lê o `README.md` não precisa ler todas as versões para saber como a feature funciona hoje.
- Um `vN.md` já integrado é histórico e não é reescrito, exceto para corrigir um erro de registro. Uma versão nova descreve o que mudou em relação à anterior e por quê.
- Antes de planejar uma nova versão, leia o `README.md` e todos os `vN.md` da feature. Uma decisão anterior só é desfeita de forma consciente, com o motivo registrado na nova versão.
- Atualize o catálogo [`features/README.md`](../features/README.md), uma linha por feature em ordem alfabética do slug, ao criar uma feature ou mudar sua versão atual.
- Escreva em pt-br, para quem não participou da conversa com o agente. Nunca copie segredos, dados pessoais ou valores de ambiente.

### Fluxo SDD

Toda feature nova e toda spec do plano seguem o mesmo fluxo, com a documentação escrita antes e corrigida depois da entrega (SPEC-24, D2):

1. **Spec:** o pedido e o escopo, no `vN.md` (feature) ou no `spec.md` (spec do plano).
2. **Plano por repositório:** o que muda em cada repositório, no `vN.md` ou no `plano.md`.
3. **Partes de até 500 linhas** contadas, conforme a seção 2 (branch mãe e partes).
4. **Aprovação** do plano por uma pessoa, antes do código.
5. **Implementação.**
6. **Atualização** da ficha, do `contexto/` dos repositórios tocados e da collection, no mesmo conjunto de PRs.

As specs do plano de evolução ficam em `specs/` desde que começam, com plano, decisões e contexto por repositório. As regras delas estão em [specs.md](specs.md).

### v1 retroativo

Uma funcionalidade que já existia sem registro ganha um `v1.md` retroativo, a partir de [`templates/feature/v1-retroativo.md`](../templates/feature/v1-retroativo.md). Ele descreve o código de hoje, sem inventar histórico: as decisões antigas aparecem como "não registrada", e as regras levam a data em que foram encontradas no código. O pedido que levou ao registro vira a v2.

### Segurança fora da documentação aberta

Esta infra é pública, e detalhe de controle de segurança ajuda quem ataca (SPEC-24, D1). Não entram em `features/`, em `contexto/` nem nas collections:

- autenticação e sessão (como o token é gerado, validado, renovado e revogado);
- 2FA e recuperação de conta;
- permissões internas: a regra que decide quem pode o quê (o **nome** da permissão exigida por um endpoint pode entrar);
- limites de tentativa, bloqueios e regras de WAF e rate limit;
- chaves, segredos, algoritmos de assinatura e a rotação deles.

A ficha dessas áreas tem só o que o usuário vê: as telas, as mensagens e o que acontece para ele. O detalhe fica num repositório privado, fora do MCP e do `get_project_context`, criado pelo dono quando a primeira spec restrita começar (SPEC-24, P2). Até lá, o detalhe não é escrito em lugar nenhum da infra; na dúvida, deixe de fora e pergunte ao dono.

## 5. Commit e PR

O que fica em `develop` é o squash do PR, então o título e a descrição do PR são o commit da entrega.

- Título com até 72 caracteres: `feat(<slug>): <resumo>` na v1, `feat(<slug>-vN): <resumo>` nas versões seguintes e `fix(<slug>): <resumo>` nas correções. Manutenção usa o tipo do prefixo da branch: `refactor:`, `test:`, `ci:`, `chore:` ou `docs:`.
- O resumo, em pt-br, diz o que a funcionalidade passa a fazer. Exemplo: `feat(cronograma-semanal-v2): filtro de demandas por equipe`.
- A descrição tem de duas a cinco linhas com o que foi entregue, o caminho da documentação (`Doc: features/<slug>/vN.md`) e os links dos PRs irmãos.
- Na branch, faça poucos commits, com mensagens no mesmo formato.
- Na branch mãe, o PR de cada parte usa o mesmo formato de título com o número da parte no fim (`feat(<slug>): <resumo> (parte 2)`) e traz a seção "Decisões"; o PR da mãe para `develop` lista as partes.
- **Documentação obrigatória (SPEC-24 E05):** nos repositórios de código, um PR `feature-…` ou `fix-…` para `develop` só passa quando a branch de mesmo nome na infra altera `features/<slug>/`. O MCP (`create_pr` e `apply_changes_and_merge`) recusa sem isso, e o job `Documentação da feature` falha no CI. Abra a branch da infra antes dos PRs de código e rode o job de novo depois de atualizá-la. Um PR do backend que altera `*Controller.java` sem mexer em `collections/` na infra recebe só aviso. As partes `<mãe>-NNN` ficam fora: a conferência vale na mãe. Numa etapa de spec (`feature-spec-NN-eMM-…`), vale a mudança na pasta da spec em `specs/` ou em qualquer `features/<slug>/`. Regra no MCP em `mcp/server/documentacao-feature.ts`; modelo do job em `templates/documentacao-feature/`.

## 6. Antes de abrir os PRs

- [ ] Pedido classificado; slug e versão conferidos no catálogo e nas branches remotas.
- [ ] Mesmo nome de branch, com até 50 caracteres, em todos os repositórios tocados e na infra.
- [ ] `vN.md` com pedido, escopo, especificação técnica, regras, decisões com o porquê, validação e pendências.
- [ ] `README.md` da feature e catálogo atualizados.
- [ ] Título e descrição dos PRs no formato da seção 5.
- [ ] Entrada nas novidades da tela inicial quando a mudança for visível para quem usa o app ([novidades.md](novidades.md)).
