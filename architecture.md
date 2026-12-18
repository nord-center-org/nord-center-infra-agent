# Arquitetura e decisões

O `nord-center-infra-agent` é a infraestrutura compartilhada de agentes para os repositórios em `ProjectsNord`.

## Componentes

- `mcp/`: servidor MCP em TypeScript/Node.js com transporte local `stdio` e modo remoto Streamable HTTP em implementação.
- `skills/<projeto>/`: procedimentos especializados isolados por projeto consumidor.
- `steering/<projeto>/`: regras de arquitetura, código e validação selecionadas por projeto.
- `policies/`: limites de permissões e proteção de branches.
- `projects/`: stack, comandos e convenções específicas de cada repositório consumidor.
- `features/`: registro de cada funcionalidade do NordTool, com a ficha atual e um arquivo por versão.
- `specs/`: specs do plano de evolução, cada uma com ficha (etapas e status), spec, plano, decisões e contexto por repositório; validado por `scripts/specs/` e pelo workflow `Specs`.
- `templates/`: modelos da documentação de feature e dos workflows de CI.

Agentes devem identificar o repositório alvo e carregar somente o perfil, steering e skills daquele projeto. As policies em `policies/` são globais e continuam válidas para todos.

## Decisões

- **ADR-001 — MCP independente de agentes:** clientes diferentes consomem o mesmo servidor.
- **ADR-002 — TypeScript/Node.js:** linguagem do servidor local inicial.
- **ADR-003 — GitHub como source of truth:** integrações remotas consultam os repositórios GitHub.
- **ADR-004 — Instruções versionadas:** skills, steering, policies e perfis ficam neste repositório.
- **ADR-005 — Segredos fora do Git:** usar ambiente ou secret manager.
- **ADR-006 — Integração e produção separadas:** alterações de agentes partem de `develop`, são validadas por PR e podem ser mescladas automaticamente somente para `develop`. `master` espelha produção; promovê-la é um fluxo de release separado. `develop` pode continuar como branch padrão. O MCP sempre aplica seus próprios bloqueios; as regras nativas passaram a ser obrigatórias pelo ADR-014. `main`, se existir, não é branch canônica de produção.
- **ADR-010 — HTTP remoto com escopo por cliente:** O transporte Streamable HTTP cria uma sessão por cliente autenticado. Credenciais remotas são distintas de `GITHUB_TOKEN` e cada uma recebe uma allowlist explícita de projetos. O serviço valida Host/Origin, impõe HTTPS quando implantado publicamente, limita chamadas e não registra tokens nem corpos MCP. Sessões são mantidas em memória; a primeira implantação Railway deve usar uma instância até existir armazenamento compartilhado de sessão.
- **ADR-011 — Release de produção manual:** A promoção de `develop` para `master` exige PR e aprovação humana conforme `policies/release.md`; nenhuma operação MCP pode realizá-la.
- **ADR-012 — Registro de features:** cada funcionalidade tem um slug fixo e uma pasta em `features/<slug>/` com a ficha atual e um arquivo por versão; melhorias são novas versões (`feature-<slug>-vN`). O mesmo nome de branch, com até 50 caracteres, é usado em todos os repositórios da entrega, conforme `policies/features.md`.
- **ADR-013 — Registro de specs com reserva de etapas:** cada spec do plano tem ficha em `specs/SPEC-NN-<slug>/` com etapas, responsável e status; o status em `develop` é a verdade, a reserva entra antes do código e o workflow `Specs` recusa reservas duplicadas e mudanças em etapas concluídas, conforme `policies/specs.md`.
- **ADR-014 — Proteção nativa obrigatória:** `develop` e `master` dos repositórios públicos têm rulesets do GitHub (PR com aprovação, checks obrigatórios, sem force push, exclusão nem bypass), definidos em `config/rulesets/` e aplicados conforme `policies/protected-branches.md`. Repositórios privados ficam com o MCP e os hooks enquanto a organização estiver no plano gratuito.
- **ADR-015 — Política de testes do backend:** só `*ServiceImpl`, mais quatro exceções fechadas (guardas, domínio, `*IT` com Testcontainers só em `repository/` e JMH da classe medida), com nomes e pastas fixos, aplicadas por `scripts/verificar-politica-testes.sh` no CI do backend.
- **ADR-018 — Captura de erros no Sentry gratuito:** backend e front mandam erros ao Sentry no plano Developer (região UE), com a allowlist da SPEC-06 D2 no `beforeSend`; o Grafana Cloud é reavaliado para logs, métricas e traces na E06 e na E07.
