# SPEC-01 — Decisões

Decisões já tomadas no plano de origem, decisões do agente ao montar o plano de implementação e pontos que esperam a pessoa responsável. Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê.

## Tomadas no plano de origem (26/11/2026)

### D1 — Limite de 500 linhas por parte

- **Decisão:** até 500 linhas alteradas (inseridas e removidas) por parte. Lockfiles, arquivos gerados, cargas SQL e testes não contam. Mudança feita por ferramenta usa o rótulo `mecanico`, com o comando registrado e sem alteração manual junto.
- **Por quê:** partes pequenas são revisáveis sozinhas; testes fora da conta para não incentivar parte sem teste.
- **Alternativas descartadas:** 400 linhas (sugestão anterior, substituída pelo L-49).
- **Decidido por:** zzNICK.

### D2 — Autonomia começa no nível 0

- **Decisão:** o agente abre os PRs com o token dele; o dev confirma cada parte na mãe; a entrada em `develop` passa pelo responsável, pelo menos nas ondas 0 e 1. Nível 1 depois de 10 partes seguidas sem revert nem correção logo após o merge; nível 2 depois de mais 20; incidente volta um nível.
- **Por quê:** L-34 e L-58 pedem confirmação antes de mesclar; a confiança no agente é ganha com histórico.
- **Alternativas descartadas:** manter o merge automático da `git-workflow.md`.
- **Decidido por:** zzNICK.

### D3 — Lugia pelo MCP na SPEC-02; até lá, regras nativas

- **Decisão:** o modo agente da Lugia passa a operar pelo MCP na SPEC-02. Até lá, segue com o token do GitHub, contido pelos rulesets da E02.
- **Por quê:** a migração depende do MCP remoto publicado.
- **Decidido por:** zzNICK.

### D4 — Java 21 e Spring Boot 4 nas steerings junto com a SPEC-03

- **Decisão:** `AGENTS.md` e steerings do backend passam a citar Java 21 e Spring Boot 4 quando a SPEC-03 migrar.
- **Por quê:** documentação sempre igual ao código.
- **Decidido por:** zzNICK.

### D5 — ADR único da política de testes

- **Decisão:** um ADR aprova quatro exceções de uma vez: Testcontainers (repository, RLS e concorrência), novas guardas de segurança, entidades e objetos de valor do domínio, e JMH em profile separado.
- **Por quê:** as SPEC-04, 05, 08, 09, 13, 15 e 21 precisam dessas categorias.
- **Decidido por:** zzNICK.

### D6 — Hífen no nome da branch e sufixo de 3 dígitos para partes

- **Decisão:** manter `tipo-slug` (o MCP só aceita esse padrão), com `-001`, `-002`… para partes, diferente do `-vN` de versão.
- **Por quê:** compatível com a regex atual do MCP e com o limite de 50 caracteres.
- **Decidido por:** zzNICK.

## Tomadas pelo agente ao montar este plano (aguardam a aprovação do plano)

### D7 — Dez etapas, com a identidade do agente antes dos rulesets

- **Decisão:** a spec vira E01 a E10; o bloco do MVP (itens 1, 9, 10 e 12) vira E01 a E04, com a identidade do agente (E01) antes dos rulesets (E02).
- **Por quê:** o token em uso hoje é do dono do projeto, que é admin. Exigir aprovação antes de o agente ter identidade própria impediria o dono de aprovar os PRs abertos em nome dele.
- **Alternativas descartadas:** uma etapa por item da spec (13 etapas, várias pequenas demais para reservar sozinhas).
- **Decidido por:** agente (Claude Code com Claude Opus 5.5).

### D8 — Configurações em `config/*.json`

- **Decisão:** níveis de autonomia, limite de linhas e rulesets ficam em `config/` como JSON.
- **Por quê:** o MCP e os scripts leem esses valores; `policies/` é Markdown e entra inteiro no contexto dos agentes.
- **Alternativas descartadas:** valores dentro das policies (frágil de ler por código).
- **Decidido por:** agente.

### D9 — Hooks em `.githooks` com `core.hooksPath`

- **Decisão:** hooks Git em bash versionados, sem framework.
- **Por quê:** o backend não usa Node; bash roda no CI e no Git Bash do Windows; nada a instalar além do Git.
- **Alternativas descartadas:** husky (exige Node em todo repositório), pre-commit (exige Python), lefthook (binário extra).
- **Decidido por:** agente.

### D10 — Gate leve e gate completo

- **Decisão:** PR de parte para a mãe roda build, testes, lint, secret scan e limite; PR da mãe para `develop` roda o pipeline completo de hoje.
- **Por quê:** a parte intermediária não precisa estar pronta para `develop`, mas não pode quebrar o build nem vazar segredo.
- **Decidido por:** agente.

### D11 — ADR-014 para a política de testes

- **Decisão:** o ADR da política de testes recebe o número 014.
- **Por quê:** o ADR-013 foi usado pelo registro de specs, entregue junto com este plano.
- **Decidido por:** agente.

## Mudanças depois da aprovação (2026-12-01)

### D12 — `vigia-issue` descartado

- **Decisão:** remover o `vigia-issue/` da infra. Ele deixa de ser caminho de agente, e a E01 e a E07 não tratam mais do prompt nem do token dele.
- **Por quê:** o responsável não vê necessidade nele. Era um script local que rodava o Gemini CLI com `--yolo` ou o Claude Code e fazia squash merge com o login `gh` pessoal do dono (admin). Removê-lo fecha um caminho de merge automático sem depender da E01.
- **Mudou no plano:** E01 (item 5 e passos 3 e 5), E02 (item 3) e E07 (item 2 e passo 3).
- **Decidido por:** zzNICK.

### D13 — `lugia-center` excluído; token da Lugia em `LUGIA_GITHUB_TOKEN`

- **Decisão:** o repositório `nord-center-org/lugia-center` foi excluído pelo responsável. A Lugia que o app usa é a do backend. O backend tirou o repositório da lista padrão do modo agente (`nord-tool-backend`, `fix-lugia-sem-lugia-center`), e a infra tirou o perfil `projects/lugia-center.md` e as menções nas policies.
- **Por quê:** ele tinha um único commit, de 25/10/2026, e nunca foi ligado ao app (`features/lugia/v2.md`, D6).
- **Mudou no plano:** o token da Lugia não fica num "vault" que a pessoa configura. Ele fica na variável `LUGIA_GITHUB_TOKEN` do serviço do backend no Railway, e o backend recria sozinho o vault da Anthropic quando o token muda (E01 passo 5 e E07 passo 3).
- **Decidido por:** zzNICK.

### D14 — Janela da E10: antes da SPEC-03

- **Decisão:** a E10 entra antes de qualquer etapa da SPEC-03 começar. Em 2026-12-18 a SPEC-03 tem plano aprovado e nenhuma etapa reservada. Quem reservar a SPEC-03 E01 parte de um `develop` que já tem o ruleset do PMD.
- **Por quê:** as duas mexem no `pom.xml`. Fazer a E10 agora evita conflito no meio da migração. O ruleset não depende da versão do Java: a regra XPath e as métricas valem no PMD 7 com Java 11 ou 21.
- **Mudou no plano:** E10, passo 1. Fica confirmado por esta decisão, e a data é a desta entrada.
- **Decidido por:** a recomendação do plano ("antes de a SPEC-03 começar"), aplicada por decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK).

## Entregas

### E01 — concluída em 2026-12-02

- **Infra** (nord-center-infra-agent#136): `config/autonomia.json` com todos os projetos no nível 0; `mcp/server/autonomia.ts` (`podeMesclar`, falha fechada no nível 0) com 8 testes no `mcp-ci.yml`; `merge_pull_request` e `apply_changes_and_merge` devolvem `merged: false` e `aguardando: "confirmação humana"` quando o nível não permite; `policies/autonomia.md` nova e o merge automático retirado do `AGENTS.md`, das policies, do `mcp/README.md`, das skills e das steerings.
- **Backend** (nord-tool-backend#145): o prompt do modo agente da Lugia abre o PR, acompanha o CI e para com o link, sem merge.
- **GitHub:** conta de máquina `tester-machine` com papel Write (sem admin) nos 4 repositórios; token fine-grained dela no `GITHUB_TOKEN` local e em `LUGIA_GITHUB_TOKEN` no Railway.
- **Conferência:** PR de teste pelo MCP (nord-tool-scripts-sql#85) saiu com autor e commit da `tester-machine`, e `merge_pull_request` devolveu `merged: false`, nível 0; o PR foi fechado sem merge e a branch apagada.
- **Limite até a E02:** a Lugia ainda tem a ferramenta de merge do MCP do GitHub e um token com Write; o que a segura é o prompt. A trava nativa vem com os rulesets da E02.

## Perguntas ao responsável

Cada pergunta diz quando precisa de resposta: `antes da aprovação` do plano ou antes de a etapa indicada entrar em andamento. O CI e o `pegar` cobram as respostas nesse momento (policies/specs.md, seção 3).

### P1 — Identidade do agente: conta de máquina ou GitHub App

- **Contexto:** hoje o agente usa o token do dono do projeto, que é admin. Uma **conta de máquina** é um usuário comum do GitHub criado só para o agente, com token pessoal fine-grained. Um **GitHub App** é uma integração instalada na organização, que gera tokens de 1 hora a partir de uma chave privada e aparece como `<nome>[bot]`.
- **Recomendação:** conta de máquina agora: é gratuita no plano Free e não exige mudar código, porque o MCP, a Lugia e o `vigia-issue` já usam token. GitHub App junto com o MCP remoto (SPEC-02 E04), quando valer a pena o código de emissão de token.
- **Decidir em:** E01
- **Resposta:** conta de máquina, com token fine-grained por repositório. O GitHub App fica para quando o MCP remoto for publicado (SPEC-02 E04), se valer a pena. (2026-11-26, zzNICK)

### P2 — Plano da organização no GitHub

- **Contexto:** ruleset e proteção de branch em repositório privado exigem plano pago. A infra e o SQL são privados.
- **Recomendação:** plano Team. Sem ele, os dois repositórios privados ficam protegidos só pelo MCP.
- **Decidir em:** antes da aprovação
- **Resposta:** fica no plano gratuito por enquanto. Os rulesets valem só nos repositórios públicos (backend e frontend); infra e SQL seguem protegidos pelo MCP e pelo token de mínimo privilégio (E07). (2026-11-26, zzNICK)

### P3 — Bypass do admin no modo "somente por PR"

- **Recomendação:** sim, enquanto houver um só mantenedor.
- **Decidir em:** antes da aprovação
- **Resposta:** sem bypass para ninguém. A aprovação do PR só acontece depois de todas as validações passarem. (2026-11-26, zzNICK)

### P4 — Markdown conta no limite de 500 linhas?

- **Recomendação:** não contar `*.md`.
- **Decidir em:** antes da aprovação
- **Resposta:** o limite conta só linhas de código do backend, do frontend e do nord-tool-scripts-sql. Markdown e o repositório de infra ficam fora. (2026-11-26, zzNICK)

### P5 — MapStruct

- **Contexto:** o pacote `builder` tem uma única classe; o mapeamento é manual e explícito.
- **Recomendação:** não adotar agora. Reavaliar na SPEC-09, que redesenha os módulos e os mapeadores. Ao decidir, tirar o MapStruct dos requisitos ou registrar a adoção como ADR.
- **Decidir em:** E10
- **Resposta:** adiar, como recomendado: não adotar o MapStruct agora e reavaliar na SPEC-09. Na E10, o ADR registra o adiamento e tira o MapStruct dos requisitos até lá. (2026-12-01, zzNICK)

### P6 — Nomes e pastas das quatro categorias de teste

- **Recomendação:** Testcontainers em `*IT.java`; guardas em `guard/`; testes de domínio em `dominio/`; benchmarks em `src/jmh/`, no profile `jmh`.
- **Decidir em:** E05
- **Resposta:** usar os nomes mais conhecidos do ecossistema Java/Maven e os padrões que o backend já usa (2026-12-01, zzNICK). Conferido no `nord-tool-backend` (`develop`): os testes espelham o pacote de `src/main` e terminam em `*Test` (62 arquivos), as guardas ficam em `guard/*GuardTest.java`, e o pacote de domínio se chama `domain`, não `dominio`. Ficou assim:
  - **Integração com Testcontainers** (repository, RLS e concorrência): sufixo `*IT.java` no pacote espelhado da classe testada (ex.: `repository/UsuarioRepositoryIT.java`), rodando no `mvn verify` pelo Failsafe, separado dos unitários do Surefire;
  - **Guardas de segurança:** `guard/*GuardTest.java`, como as duas que já existem;
  - **Domínio** (entidades e objetos de valor): `domain/*Test.java`, espelhando o pacote `domain`;
  - **Benchmarks JMH:** `src/jmh/java`, com sufixo `*Benchmark.java`, só no profile Maven `jmh`.

### P7 — PRs feitos à mão nos repositórios públicos

- **Contexto:** com aprovação obrigatória e sem bypass (P3), o GitHub não deixa o autor aprovar o próprio PR. Um PR aberto pelo próprio dono no backend ou no frontend fica sem quem aprove enquanto ele for o único mantenedor.
- **Recomendação:** todo PR desses dois repositórios passa a ser aberto pela identidade do agente (P1), e o dono aprova. Quando entrar um segundo dev, um aprova o do outro.
- **Decidir em:** E02
- **Resposta:** seguir a recomendação: os PRs do backend e do frontend são abertos pela identidade do agente, e o dono aprova depois de todas as validações passarem. (2026-11-26, zzNICK)

### P8 — Método de merge na promoção `develop` → `master`

- **Contexto:** com "merge só por squash" também em `master`, cada promoção vira um commit só em `master`, que deixa de ter os commits de `develop`. Na promoção seguinte o GitHub compara histórias diferentes: o diff repete mudanças já promovidas e pode dar conflito sem motivo.
- **Recomendação:** `develop` continua só squash; o ruleset de `master` aceita só merge commit, já que nela entra apenas o PR de promoção (`policies/release.md`). Nos repositórios, ficam ligados squash e merge commit, e o rebase fica desligado.
- **Decidir em:** E02
- **Resposta:** seguir a recomendação. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### D2 — Complemento de 31/12/2026 (nível 3)

Nicolas autorizou permanentemente o merge de PRs de trabalho em Develop após CI e revisão no SHA atual. Os quatro projetos atuais passam ao nível 3 por PR de governança, sem modificar as proteções de main/master, a ordem de dependências, a trava de banco/backup, nem a exigência de merge humano para mudanças de autonomia. Novos projetos continuam no nível 0.
