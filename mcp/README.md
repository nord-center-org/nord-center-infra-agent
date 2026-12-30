# MCP local e remoto

Servidor MCP em TypeScript/Node.js, independente do agente cliente. `stdio` continua disponível para clientes locais; o modo remoto usa Streamable HTTP em `/mcp`.

## Configuração

- Node.js 20 ou superior.
- `npm install` e `npm run build` a partir de `mcp/`.
- Configure `GITHUB_TOKEN` no ambiente do processo para ferramentas GitHub autenticadas. No modo HTTP, o serviço exige esse token.
- O argumento `project` seleciona um repositório da allowlist em `mcp/server/projects.ts`.
- `GITHUB_TOKEN` é opcional para leituras de repositórios públicos via `stdio`; configure um token Fine-grained com `Contents: read/write`, `Pull requests: read/write`, `Actions: read` e `Metadata: read`, validade de até 90 dias e sem `Administration`, `Secrets` nem `Workflows` (matriz de credenciais em `policies/references/credenciais.md`, SPEC-01 E07). Sem `Workflows`, o GitHub recusa alterações em `.github/workflows/` feitas por esse token: mudança de pipeline segue pelo caminho descrito na matriz. O merge valida o CI pelas execuções do Actions associadas ao SHA do PR e não depende da API Checks ou de Commit statuses.
- Não salve tokens nem credenciais em arquivos versionados.
- **Papel (SPEC-02 E03):** defina `MCP_PAPEL` na configuração local do cliente MCP (variável de ambiente ou `.mcp.json` fora do repositório). Quem desenvolve usa `executor`, que libera todas as ferramentas; os subagentes usam o próprio nome (`revisor`, `testador`…). Sem `MCP_PAPEL`, o MCP fica só leitura. Os papéis, as ferramentas de cada um e os caminhos em que podem escrever estão em [`config/papeis.json`](../config/papeis.json); `update_file`, `apply_changes_and_merge` e `git_commit` recusam caminho fora do papel antes de escrever.

## Transporte remoto Streamable HTTP

O modo HTTP pode ser executado localmente para validação, sem Railway:

```powershell
cd mcp
npm ci
$env:GITHUB_TOKEN = "<token-fine-grained-do-servico>"
$env:MCP_CLIENT_TOKENS = '[{"id":"frontend","token":"<segredo-aleatorio-de-pelo-menos-32-bytes>","projects":["nord-tool-frontend"],"papel":"executor"}]'
$env:MCP_ALLOWED_HOSTS = "127.0.0.1,localhost"
npm run start:http
```

O servidor escuta `127.0.0.1` por padrão e atende em `http://127.0.0.1:3000/mcp`; `/healthz` é o health check. `PORT` escolhe a porta. A credencial bearer configurada em `MCP_CLIENT_TOKENS` é separada de `GITHUB_TOKEN`; cada item contém `id`, `token`, uma lista explícita de `projects` e, opcionalmente, `papel` (SPEC-02 E03; sem ele, a sessão fica só leitura). O MCP só publica as ferramentas, schemas e recursos dos projetos liberados para aquela credencial. Gere tokens aleatórios longos, não os inclua em código frontend e rotacione-os ao atualizar a variável.

Variáveis opcionais:

- `MCP_HOST`: interface de bind; use `0.0.0.0` apenas atrás de uma plataforma/proxy público configurado.
- `MCP_ALLOWED_HOSTS`: hostnames exatos, sem esquema ou wildcard; obrigatório para bind público. Em Railway, inclua o domínio público do serviço.
- `MCP_ALLOWED_ORIGINS`: origens HTTPS exatas separadas por vírgula, somente se um cliente browser precisar de CORS. Requisições sem `Origin` são aceitas para clientes servidor-a-servidor; origens não listadas recebem 403.
- `MCP_REQUIRE_HTTPS=true`: obrigatório em implantação pública. O serviço valida `X-Forwarded-Proto: https` do proxy e rejeita HTTP direto. Deixe falso somente no desenvolvimento local.
- `MCP_ENDPOINT_PATH`: caminho MCP, padrão `/mcp`.
- `MCP_RATE_LIMIT_WINDOW_MS` e `MCP_RATE_LIMIT_MAX`: limites por IP e credencial; padrão 120 chamadas por minuto.
- `MCP_MAX_SESSIONS`, `MCP_SESSION_IDLE_MS` e `MCP_MAX_BODY_BYTES`: limites de sessão, inatividade e payload.

Os logs de acesso incluem método, rota sem query string, status, duração, request ID e identificador público da credencial; não incluem bearer token, `GITHUB_TOKEN` nem corpo JSON. Sessões ficam em memória nesta versão; mantenha uma instância enquanto não houver store compartilhado. O `smoke:http` valida autenticação, scopes por projeto, sessões, HTTPS atrás do proxy, limites e logs sem segredos. A implantação Railway e os secrets públicos ainda não foram configurados. Antes de clientes que exijam o fluxo padrão de autorização MCP, será necessário avaliar OAuth 2.1 e descoberta de metadados.

## Publicação remota (SPEC-02 E04)

A imagem do serviço é `mcp/Dockerfile`, com a raiz da infra como contexto, porque o MCP lê `config/`, `policies/`, `projects/`, `steering/`, `skills/`, `features/`, `specs/` e `templates/` em tempo de execução:

```bash
docker build -f mcp/Dockerfile -t nord-center-infra-mcp .
```

No Railway, o serviço aponta para a raiz do repositório, com `RAILWAY_DOCKERFILE_PATH=mcp/Dockerfile` e o health check em `/healthz`. O `/healthz` passa pelas mesmas travas do `/mcp`: a sonda precisa chegar com um host de `MCP_ALLOWED_HOSTS` e como HTTPS (`X-Forwarded-Proto: https`), senão recebe 403 ou 426. Confira isso no passo 2, ao criar o serviço; por isso a imagem não traz `HEALTHCHECK` próprio. Criar o serviço, o domínio e as variáveis é do dono (passos 2 a 4 da E04), e só com a autorização de custo do Nicolas.

No serviço remoto (`MCP_REMOTO=true`, já definido na imagem, ou quando existe `RAILWAY_ENVIRONMENT`), `git_status`, `git_diff` e `git_commit` ficam desligadas, porque dependem de clones locais. A escrita segue por `create_branch`, `update_file`, `create_pr` e `apply_changes_and_merge`, pela API do GitHub.

Variáveis do serviço (só os nomes; os valores ficam no painel e o agente não os vê):

| Variável | Obrigatória | Para quê |
|---|---|---|
| `GITHUB_TOKEN` | sim | token da conta de máquina do agente (SPEC-01 E01) |
| `MCP_CLIENT_TOKENS` | sim | credenciais dos clientes, cada uma com `id`, `token`, `projects` e `papel` |
| `MCP_REQUIRE_HTTPS` | sim, `true` | recusa pedido sem HTTPS na borda |
| `MCP_ALLOWED_HOSTS` | sim, se o domínio não for o `RAILWAY_PUBLIC_DOMAIN` | hostnames aceitos |
| `MCP_ALLOWED_ORIGINS` | não | origens de navegador aceitas |
| `PORT` | não | o Railway define |
| `MCP_RATE_LIMIT_WINDOW_MS`, `MCP_RATE_LIMIT_MAX`, `MCP_MAX_SESSIONS`, `MCP_SESSION_IDLE_MS`, `MCP_MAX_BODY_BYTES` | não | limites; os padrões estão em `server/http-config.ts` |

## Ferramentas previstas

| Área | Ferramenta | Acesso |
|---|---|---|
| GitHub | `get_file`, `search_code`, `get_pull_request` | leitura |
| GitHub | `create_branch`, `update_file`, `create_pr` | escrita delimitada; exigem `context_token` obtido por `get_project_context`; PR para `develop`, ou de uma parte `<mãe>-NNN` para a mãe, dentro do limite de linhas |
| GitHub | `merge_pull_request` | exige `context_token`; merge somente em `develop`, exige execuções do Actions concluídas com sucesso e ausência de conflitos |
| GitHub | `apply_changes_and_merge` | exige `context_token`; commit atômico com vários arquivos, PR para `develop`, espera por Actions e merge squash condicionado |
| Git | `git_status`, `git_diff` | leitura local |
| Git | `git_commit` | escrita explícita com `context_token` |
| CI | `get_workflow`, `get_logs` | leitura |
| Contexto | `get_project_context`, `get_project_document`, `get_feature_context` e recursos `nord-center-infra://projects/<projeto>/context` | leitura |
| Subagentes | `validar_saida_agente` (SPEC-02 E02): confere a saída de um subagente contra o schema do papel e devolve `aceitar`, `repetir` ou `perguntar` | leitura |

## Fluxo obrigatório de desenvolvimento

Toda tarefa começa com uma branch criada a partir de `develop` atualizado, antes de escrever código, plano, documentação ou configuração. Mantenha nessa branch o plano completo e todo o trabalho. Não trabalhe em `develop`, não faça commit ou push direto nela e não use merge local para integrá-la. Só publique a branch e abra PR para `develop` depois que todo o plano estiver concluído, o diff revisado e as verificações aprovadas. Depois, siga o nível de autonomia do projeto (`policies/autonomia.md`): no nível 0 o agente abre o PR e para, e uma pessoa mescla. Se houver aprovação humana obrigatória, mantenha o PR aberto aguardando-a. Se a branch não puder ser criada/atualizada, o plano estiver incompleto, houver conflitos ou as verificações falharem, pare e reporte sem publicar nem integrar. Use `apply_changes_and_merge` somente depois de concluir o escopo inteiro, pois essa ferramenta abre o PR e, só quando o nível de autonomia permite, aguarda CI e faz squash merge.

## Contexto específico por projeto

O MCP publica um recurso de contexto separado para cada projeto allowlistado e a ferramenta `get_project_context` recebe o argumento `project`. A resposta contém as policies globais em `policies/`, o catálogo `features/README.md`, o perfil `projects/<projeto>.md`, as steerings de `steering/<projeto>/` e as skills de `skills/<projeto>/`. A ferramenta também emite um `context_token` aleatório, vinculado ao projeto e válido por até duas horas. Toda ferramenta MCP que altera repositório exige esse token; sem carregar o contexto, a chamada é recusada. O cliente deve selecionar o projeto da tarefa e solicitar somente o contexto correspondente. O conteúdo é limitado a 120.000 caracteres por projeto (ADR-021) e a arquivos Markdown nas pastas allowlistadas. As pastas `padroes/` das steerings e `references/` das skills e das policies não entram inteiras: vêm no índice `sobDemanda` (caminho, título e tamanho) e são lidas com `get_project_document`, que recusa qualquer caminho fora desse índice (ADR-016).

Para uma tarefa em uma funcionalidade, chame **get_feature_context** com o slug mostrado no catálogo (por exemplo, controle-chaves) e o projeto solicitado (por exemplo, nord-tool-frontend). A ferramenta retorna somente a ficha e a última versão publicada da feature, o Markdown de contexto daquele projeto quando existe (caso contrário, nulo) e os nomes das collections Postman. Não devolve o conteúdo das collections ou outros arquivos, não emite nem exige token e não altera repositórios. Slugs e projetos fora do catálogo e da allowlist são recusados. Continue usando get_project_context se precisar das policies ou do contexto de escrita.

Essa barreira vale para alterações feitas pelas ferramentas MCP via `stdio` e Streamable HTTP, para todos os clientes conectados. Ela não controla edição direta pelo filesystem, terminal ou outras ferramentas do cliente; para cobrir esses caminhos, configure o agente em ambiente sem escrita direta nos repositórios e exponha somente as ferramentas controladas.

As ferramentas GitHub e CI consultam os repositórios canônicos de `nord-center-org` pela REST API; as ferramentas Git atuam somente nos caminhos locais allowlistados. Escritas remotas nunca alteram diretamente `main`, `master` ou `develop`, mesmo sem regras nativas de proteção no GitHub. `create_pr` abre PR para `develop`, ou de uma parte `<mãe>-NNN` para a sua branch mãe; `merge_pull_request` só mescla nesses mesmos destinos, e exige PR aberto, não draft, sem conflito, pelo menos uma execução do Actions para o SHA exato do PR, uma execução concluída com sucesso e nenhuma execução pendente ou reprovada. `master` espelha produção e fica fora do merge automático; a promoção de `develop` para `master` pertence a um fluxo de release separado. `get_logs` limita o arquivo baixado e o texto retornado.

`apply_changes_and_merge` recebe o projeto, uma branch no padrão de [policies/features.md](../policies/features.md) (`feature-<slug>`, `feature-<slug>-vN`, `fix-…`, `refactor-…`, `test-…`, `ci-…`, `chore-…` ou `docs-…`, com até 50 caracteres), arquivos e metadados de commit/PR. Ele grava todos os arquivos em um único commit, reusa a branch/PR quando a mesma solicitação já foi aplicada, consulta o nível de autonomia (`config/autonomia.json`) e, se ele permitir, acompanha as Actions do SHA atual e faz squash merge em `develop` usando o SHA como trava contra atualização concorrente; no nível 0 devolve o PR com `merged: false` e `aguardando: "confirmação humana"`. Aceita até 100 arquivos, 1 MiB por arquivo e 5 MB no total; bloqueia caminhos de `.git` e nomes comuns de credenciais. Falha de CI, ausência de Actions, conflito, fechamento do PR ou timeout interrompe o fluxo e deixa o PR aberto.

**Limite de linhas (SPEC-01 E03).** Nos repositórios de código, `create_pr` e `apply_changes_and_merge` contam as linhas pela API de comparação do GitHub (`mcp/server/limite-linhas.ts`, regra em `config/programacao-incremental.json`) e recusam acima de 500 linhas; `apply_changes_and_merge` conta antes de criar a branch. No PR da branch mãe, os squashes das partes `<mãe>-NNN` já mescladas não contam de novo, só os commits feitos direto na mãe. Execução cancelada porque outra do mesmo workflow a substituiu não reprova o merge. Lockfiles, arquivos gerados, testes, cargas SQL e Markdown não contam, e a infra fica fora. Mudança feita por ferramenta passa com `mecanico: true` e `comando`: o PR recebe o rótulo `mecanico` e a linha `Comando:` na descrição. O CI repete a conta no job `Limite de linhas` (`templates/limite-linhas/`).

Os workflows em `../templates/github-workflows/` são templates versionados para os repositórios consumidores. Eles já foram instalados nos repositórios canônicos `nord-tool-frontend` (PR #40) e `nord-tool-scripts-sql` (PR #13), ambos integrados em `develop` após aprovação das respectivas Actions. O template frontend roda lint, build e testes em PR/push para `develop` e `master`. O template SQL valida o `filelist.txt` e faz parse dos SQL alterados sem executá-los nem acessar banco. O workflow de migração SQL existente só roda quando arquivos SQL, `filelist.txt` ou `executa-sql.sh` mudam.

## Exemplo de conexão de cliente MCP

Use o caminho absoluto para o JavaScript compilado; cada cliente MCP tem seu próprio arquivo de configuração:

```json
{
  "mcpServers": {
    "nord-center-infra-agent": {
      "command": "node",
      "args": ["<caminho-absoluto>/nord-center-infra-agent/mcp/dist/server/index.js"],
      "env": {
        "GITHUB_TOKEN": "<token-fine-grained-opcional>"
      }
    }
  }
}
```

Não versione um token real na configuração. Para leitura de repositórios públicos, omita `GITHUB_TOKEN`.

## Validar conexão MCP/GitHub

Com dependências instaladas e acesso de rede liberado, execute `npm run smoke:github`. O comando compila o servidor, conecta por `stdio` como cliente MCP e testa `get_file` e `get_workflow` no repositório público `nord-tool-backend`, branch `develop`. Para repositórios privados ou `search_code`, configure `GITHUB_TOKEN` no ambiente que inicia o servidor.
