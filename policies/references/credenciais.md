# Matriz de credenciais (SPEC-01 E07)

Referência da [policy de permissões](../permissions.md). No MCP, é lida sob demanda com `get_project_document` (ADR-016).

Cada credencial tem o menor escopo que a tarefa dela pede, validade definida e um dono que a rotaciona. Nenhum valor fica versionado: o lugar de cada uma é o ambiente local, o secret do GitHub ou a variável do Railway indicada.

| Credencial | Quem usa | Escopo | Onde fica | Validade e rotação |
|---|---|---|---|---|
| Token fine-grained da conta de máquina (`GITHUB_TOKEN` do MCP) | MCP local e agentes | Contents e Pull requests: escrita; Actions e Metadata: leitura. **Sem** Administration, Secrets nem Workflows | ambiente local de quem roda o MCP | até 90 dias; o dono recria antes de vencer, com lembrete |
| `LUGIA_GITHUB_TOKEN` | modo agente da Lugia, no backend | o mesmo escopo do token da conta de máquina, até a migração da SPEC-02 | variável do backend no Railway | até 90 dias, trocado junto com o do MCP |
| `MCP_CLIENT_TOKENS` | clientes do MCP remoto (frontend) | só os projetos listados em cada credencial e as ferramentas do `papel` dela (sem papel, só leitura); nunca recebe o `GITHUB_TOKEN` | variável do serviço MCP | trocado a cada atualização da variável |
| `GITHUB_TOKEN` do Actions | workflows | `permissions: contents: read` por padrão; escrita só no job que precisa (ex.: `issues: write` nos alertas do backup) | gerado pelo GitHub a cada run | expira no fim do run |
| `DATABASE_URL` | pipeline do `nord-tool-scripts-sql` (aplicar scripts) | dono do schema `nord_tool` no banco de desenvolvimento | secret do environment `dev`, só `develop` | rotacionada quando quem tem acesso muda |
| `BACKUP_DATABASE_URL` | workflow `Backup` | usuário só de leitura (`pg_read_all_data`) | secret do environment `backup`, só `develop` | idem |
| Chaves do bucket de backup | workflows `Backup`, `Restauração` e `Vigia do backup` | uma por job: só gravação, só leitura e listagem, só listagem | secrets dos environments `backup`, `restauracao` e `backup-vigia` | anual ou quando quem tem acesso muda |
| `BACKUP_AGE_PRIVATE_KEY` | workflow `Restauração` | descriptografa os backups | secret do environment `restauracao` e cópia com cada dono | trocada junto com o par de chaves, com novo backup em seguida |
| `RAILWAY_TOKEN` | deploy de desenvolvimento do backend e do frontend | deploy do serviço do próprio repositório | secret do repositório (backend: environment `develop`) | quando quem tem acesso muda |

**O que o agente não tem:** acesso ao banco de produção, shell em servidor, token do Railway, secrets do GitHub e permissão para mudar configuração de repositório, rulesets ou environments. Essas ações são do dono (`zzNICK`) ou do outro owner.

**Mudança de pipeline:** sem a permissão Workflows, o GitHub recusa qualquer push do token da conta de máquina que altere `.github/workflows/`. A mudança de pipeline entra numa branch `ci-` enviada por uma credencial que tenha essa permissão (uma pessoa ou uma integração revisada pelo dono). Como todo o resto, chega a `develop` só por PR com CI verde e aprovação.

**Vazamento:** quem perceber um valor exposto avisa o dono na hora. O dono revoga a credencial antes de qualquer outra coisa, cria outra e registra o caso. Um valor vazado nunca é "limpo" só no histórico do Git: ele é revogado.
