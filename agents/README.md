# Subagentes

Definições neutras dos subagentes do NordTool (SPEC-02 E01, decisões D1, D5 e D6). Cada arquivo descreve um papel uma vez só; o conversor gera o formato de cada runtime:

```bash
node scripts/agentes/converter.mjs validar
node scripts/agentes/converter.mjs gerar --runtime claude-code --projeto nord-tool-backend --saida ../nord-tool-backend
node scripts/agentes/converter.mjs verificar --runtime claude-code --projeto nord-tool-backend --saida ../nord-tool-backend
```

| Runtime | Arquivo gerado | Observação |
|---|---|---|
| `claude-code` | `.claude/agents/<nome>.md` | entra no repositório consumidor por PR, como arquivo gerado |
| `opencode` | `.opencode/agent/<nome>.md` | idem, quando o repositório usar o OpenCode |
| `managed-agents` | `agents/managed/<nome>.json` | prompt e ferramentas para os Managed Agents (Lugia, SPEC-02 E05) |

Não edite os arquivos gerados: mude a definição aqui e rode `gerar` de novo. `verificar` sai com erro quando o gerado no consumidor está diferente do que a infra geraria.

## Formato

Cada definição é um Markdown com um cabeçalho entre `---`, uma chave por linha. Valores que começam com `[` ou `{` são JSON; os outros são texto.

| Campo | Obrigatório | Valor |
|---|---|---|
| `nome` | sim | igual ao nome do arquivo, minúsculas e hífen |
| `papel` | sim | uma frase: o que o subagente faz e quando chamá-lo (vira a descrição no runtime) |
| `projetos` | sim | lista dos repositórios em que ele entra (`nord-tool-backend`, `nord-tool-frontend`, `nord-tool-scripts-sql`, `nord-center-infra-agent`) |
| `ferramentas` | sim | lista de ferramentas do MCP desta infra (nomes de `registerTool`); o conversor recusa nome que não existe |
| `escreve` | sim | `nao`, `docs`, `plano`, `testes` ou `codigo` |
| `modelo` | sim | `forte`, `medio` ou `rapido`, traduzido por [`config/modelos.json`](../config/modelos.json) |
| `schema` | sim | nome do schema da saída, um dos arquivos de [`schema/`](schema/) (SPEC-02 E02) |
| `limites` | sim | JSON com `voltas` (máximo de interações) e `arquivos` (máximo de arquivos alterados; `0` em quem não escreve) |

O corpo traz as instruções do papel.

## Modelos abertos (SPEC-10 E04)

Revisor e Testador podem rodar num modelo de pesos abertos pelo Ollama local, sem custo e sem mandar código para fora. Como configurar e quais papéis podem: [`docs/agentes/modelos-abertos.md`](../docs/agentes/modelos-abertos.md).

## Saída tipada (SPEC-02 E02)

Todo subagente devolve um JSON no schema do seu papel: `resultado`, `arquivos`, `decisoes` (o que, por quê, alternativas), `confianca` (`baixa`, `media` ou `alta`), `evidencias` (arquivo:linha, log ou link) e `pendencias`. Revisor e Segurança acrescentam `apontamentos` (severidade, local, descrição); Diagnóstico acrescenta `hipoteses`. Quem orquestra confere com a ferramenta `validar_saida_agente` do MCP: `aceitar`, `repetir` (fora do schema, até a 2ª repetição) ou `perguntar` (confiança baixa, sem evidência ou terceira falha). A confiança é declarada pelo modelo e só serve para triagem (D2).

Os arquivos de [`schema/`](schema/) são gerados do código (`mcp/server/saida-agente.ts`) por `cd mcp && npm run schemas`; o teste do MCP falha se ficarem diferentes. Ele aponta para as policies e o steering que o subagente deve carregar, em vez de copiá-los.

### O que `escreve` libera

| `escreve` | Claude Code | OpenCode |
|---|---|---|
| `nao` | `Read`, `Grep`, `Glob` | sem `write`, `edit` e `bash` |
| `docs` e `plano` | também `Edit` e `Write` | `write` e `edit` |
| `testes` e `codigo` | também `Bash` | `write`, `edit` e `bash` |

As ferramentas do MCP entram com o prefixo do servidor (`mcp__nord-center-infra-agent__<ferramenta>` no Claude Code). Quem revisa não escreve (D1): Revisor, Segurança e Diagnóstico ficam em `nao`.

## Papéis

| Subagente | Escreve | Modelo |
|---|---|---|
| [orquestrador](orquestrador.md) | `nao` | `forte` |
| [planejador](planejador.md) | `plano` | `forte` |
| [executor-backend](executor-backend.md) | `codigo` | `forte` |
| [executor-frontend](executor-frontend.md) | `codigo` | `forte` |
| [executor-sql](executor-sql.md) | `codigo` | `medio` |
| [testador](testador.md) | `testes` | `medio` |
| [revisor](revisor.md) | `nao` | `forte` |
| [seguranca](seguranca.md) | `nao` | `forte` |
| [consertador](consertador.md) | `codigo` | `medio` |
| [diagnostico](diagnostico.md) | `nao` | `medio` |
