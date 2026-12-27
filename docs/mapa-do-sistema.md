# Mapa do sistema

Como as partes do NordTool se ligam: repositórios, serviços, banco e integrações externas. Este mapa é público, então não tem endereço interno, nome de máquina nem segredo; as variáveis e a configuração de cada serviço ficam no README do repositório. Detalhe de segurança fica fora (policies/specs.md, "Segurança fora do detalhe aberto").

```
           navegador / app Android
                     │
            nord-tool-frontend  ── só fala com a API ──┐
                                                       ▼
                                            nord-tool-backend ──► integrações externas
                                                       │
                                                       ▼
                                               PostgreSQL (schema nord_tool)
                                                       ▲
                                            nord-tool-scripts-sql (DDL, DML, backup)

 nord-center-infra-agent: regras dos agentes, MCP, specs, features e modelos de CI dos três acima
```

## Repositórios

| Repositório | O que tem | Visibilidade |
|---|---|---|
| [nord-tool-frontend](https://github.com/nord-center-org/nord-tool-frontend) | telas (React, Vite, TypeScript) e o app Android | público |
| [nord-tool-backend](https://github.com/nord-center-org/nord-tool-backend) | API REST (Java 21, Spring Boot 4, Spring JDBC), regras, permissões e integrações | público |
| `nord-tool-scripts-sql` | schema e dados (PostgreSQL), backup diário, restauração e alertas | privado |
| [nord-center-infra-agent](https://github.com/nord-center-org/nord-center-infra-agent) | MCP, policies, steering, skills, specs, features, collections e modelos de CI | público |

Uma entrega com mais de um repositório usa a mesma branch em todos e entra na ordem SQL → backend → frontend → infra ([policies/features.md](../policies/features.md)).

## Serviços

| Serviço | Onde roda | Como chega lá |
|---|---|---|
| Frontend | Railway, ambiente de desenvolvimento, servido pelo Caddy | job CD do pipeline do frontend, depois do merge em `develop` |
| Backend | Railway, ambiente de desenvolvimento | job CD do pipeline do backend, depois do merge em `develop` |
| Banco PostgreSQL | Railway, ambiente de desenvolvimento | o pipeline do `nord-tool-scripts-sql` aplica os scripts do `filelist.txt` no merge em `develop` |
| Backup do banco | GitHub Actions do `nord-tool-scripts-sql`, com o dump criptografado num bucket do Backblaze B2 | agendado todo dia; a configuração do bucket e dos secrets é passo do dono (SPEC-11 E01) |

O auto-deploy do Railway fica desligado nos três serviços: só o pipeline publica. Produção separada, com release de `master` aprovada por pessoa, ainda não existe ([policies/release.md](../policies/release.md), item 7 do MVP).

## Banco

- Um PostgreSQL com o schema `nord_tool`. Os scripts são idempotentes e ficam em `DDL/` (estrutura) e `DML/` (dados) do `nord-tool-scripts-sql`.
- O backend acessa o banco por Spring JDBC, com as consultas em `src/main/resources/query/`.
- Arquivos (PDFs, fotos, comprovantes) ficam, por enquanto, numa tabela do próprio banco, atrás da interface `ArmazenamentoService` do backend.
- Mudança de schema entra primeiro no `nord-tool-scripts-sql` e só depois no backend que depende dela.

## Integrações externas

Todas passam pelo backend; o frontend não chama serviço de fora com credencial.

| Integração | Para quê |
|---|---|
| Anthropic (Claude), OpenAI, Google Gemini, Groq, OpenRouter, Mistral e NVIDIA | Lugia: chat com vários modelos; o modo agente usa Claude, com o MCP do GitHub |
| GitHub | Central da Equipe (PRs e Actions) e o modo agente da Lugia |
| brapi.dev | cotação dos fundos no Financeiro |
| Resend | e-mail transacional (SPEC-38) |
| Web Push (Firebase Cloud Messaging) | notificações e lembretes no navegador e no app |
| Instagram, TikTok e YouTube | publicação no módulo Marketing |
| Backblaze B2 | destino do backup criptografado (SPEC-11) |
| Sentry | captura de erros, escolhida no ADR-018 (SPEC-06); entra quando o dono criar a conta |

## CI e qualidade

- Cada repositório de código tem o pipeline com Build & Testes, Qualidade, Secret Scanning, Análise de Vulnerabilidades e, no backend e no frontend, Container Image; o Resumo de Alertas junta tudo e o CD só publica se todas as etapas bloqueantes passarem.
- Em todo PR: Limite de linhas (SPEC-01 E03) e Documentação da feature (SPEC-24 E05), com os modelos em [`templates/`](../templates/).
- Os agentes trabalham pelo MCP desta infra, que aplica as mesmas regras antes de abrir o PR ([mcp/README.md](../mcp/README.md)).
