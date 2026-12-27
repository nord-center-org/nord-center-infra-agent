# nord-center-infra-agent

Infraestrutura compartilhada para apoiar agentes de desenvolvimento nos projetos Nord, sem acoplamento a um fornecedor ou modelo específico.

## O que é

O lugar das regras e da documentação do NordTool: as policies e o steering que todo agente segue, o servidor MCP que aplica essas regras ao abrir PRs, o painel das specs do plano de evolução e a ficha de cada funcionalidade. O código do produto fica no `nord-tool-frontend`, no `nord-tool-backend` e no `nord-tool-scripts-sql`; como eles se ligam está no [mapa do sistema](docs/mapa-do-sistema.md).

## Stack

Node.js 24 e TypeScript no MCP (`@modelcontextprotocol/sdk`, `zod`) · scripts em Node e bash · Markdown para policies, specs e features · GitHub Actions (`Specs` e `mcp-ci`).

## Arquitetura

- `mcp/`: servidor MCP local `stdio` e remoto Streamable HTTP, além de ferramentas para GitHub, Git e CI.
- `skills/<projeto>/`: procedimentos especializados, separados por repositório consumidor.
- `agents/`: os subagentes (orquestrador, planejador, executores, testador, revisor, segurança, consertador e diagnóstico) num formato neutro; o conversor gera o arquivo de cada runtime ([agents/README.md](agents/README.md)).
- `steering/<projeto>/`: regras de arquitetura, código, segurança e validação próprias de cada projeto.
- `policies/`: limites operacionais e proteções de branches.
- `projects/`: contexto específico de cada repositório consumidor.
- `features/`: registro de cada funcionalidade do NordTool, com a ficha atual e um arquivo por versão ([catálogo](features/README.md)).
- `specs/`: specs do plano de evolução (regras dos agentes, segurança, plataforma), com etapas, responsável e status, para ninguém refazer o que já foi entregue ([todas as specs](specs/todas-as-specs.md)).
- `templates/`: modelos da documentação de feature, de spec e dos workflows de CI.
- `scripts/`: ferramentas de linha de comando ([scripts/README.md](scripts/README.md)): registro de specs, Maven e testes pelo IntelliJ (`java/java-local-run.ps1`) e collections com o Newman (`api/newman-run.ps1`).

## Projetos configurados

- [nord-tool-backend](projects/nord-tool-backend.md)
- [nord-tool-frontend](projects/nord-tool-frontend.md)
- [nord-tool-scripts-sql](projects/nord-tool-scripts-sql.md)

## Estado do MCP

A estrutura das ferramentas está definida; as integrações serão implementadas incrementalmente. Solicitações de alteração em qualquer projeto consumidor poderão gerar commit e merge automático exclusivamente para `develop`, após as verificações configuradas passarem. `master` espelha produção e recebe promoção por um fluxo de release separado; `develop` pode continuar como branch padrão. O MCP aplica os bloqueios mesmo quando não há proteção nativa configurada no GitHub. `main`, se existir, e outras branches não são destinos permitidos.

O servidor mantém o transporte local `stdio` e está iniciando o modo remoto Streamable HTTP. O modo remoto usa credenciais de cliente independentes do token GitHub e limita cada credencial aos projetos autorizados. A implantação pública no Railway e a configuração final de HTTPS continuam pendentes. Credenciais devem vir de variáveis de ambiente ou gerenciador de segredos. Consulte [mcp/README.md](mcp/README.md) para configuração e estado de implementação.

## Padrões

- Todo trabalho começa numa branch a partir de `develop` e entra só por PR ([policies/git-workflow.md](policies/git-workflow.md)); nome da branch e documentação da feature em [policies/features.md](policies/features.md); nível de autonomia dos agentes em [policies/autonomia.md](policies/autonomia.md).
- O que vale para os agentes vale aqui: checklist de código de IA ([policies/validacao-codigo-ia.md](policies/validacao-codigo-ia.md)) e detalhe de segurança fora da documentação aberta ([policies/specs.md](policies/specs.md)).

## Como rodar e testar localmente

```bash
cd mcp
npm ci
npm test           # compila e roda os testes do MCP
npm run dev        # servidor MCP local (stdio)
cd ..
node scripts/specs/specs.mjs status SPEC-24      # situação de uma spec
node scripts/specs/specs.mjs validar --base origin/develop
node scripts/features/validar.mjs                # catálogo de features
```

O workflow `Specs` roda essas validações em todo PR; a configuração do MCP (tokens, modo remoto) está em [mcp/README.md](mcp/README.md).

## Funcionalidades

O [catálogo de features](features/README.md) lista cada funcionalidade do NordTool, com a pasta dela em `features/<slug>/`: a ficha, as regras, o contexto de cada repositório e um arquivo por versão. As collections de API por funcionalidade ficam em [`collections/`](collections/).

## Uso das instruções

Identifique primeiro o repositório alvo. Carregue somente o perfil em `projects/`, as steering em `steering/<projeto>/` e as skills em `skills/<projeto>/` correspondentes a ele. Consulte `policies/` para as regras globais de permissão e branch. Para pedidos de funcionalidade, consulte o [catálogo de features](features/README.md) e siga [policies/features.md](policies/features.md). Para trabalhar numa spec do plano, consulte o painel [todas-as-specs.md](specs/todas-as-specs.md), reserve a etapa e siga [policies/specs.md](policies/specs.md). Essas instruções não substituem revisão de código nem os comandos oficiais de build e teste de cada projeto.
