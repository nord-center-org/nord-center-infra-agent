# Hooks que falham fechado (SPEC-01 E04)

Modelos dos hooks de cada repositório. Cada repositório tem uma **cópia idêntica**: mudou aqui, mude nas cópias no mesmo conjunto de PRs.

| Modelo | Cópia no repositório | O que faz |
|---|---|---|
| `pre-commit` | `.githooks/pre-commit` | Gitleaks no que está staged; ESLint nos JS/TS staged onde houver ESLint |
| `pre-push` | `.githooks/pre-push` | recusa push em `develop`/`master`/`main`; limite de linhas da E03 contra a base (a mãe, para `<mãe>-NNN`; senão `develop`); Gitleaks nos commits novos |
| `instalar-hooks.sh` | `scripts/instalar-hooks.sh` | `git config core.hooksPath .githooks` no clone |
| `bloquear-git.sh` | `.claude/hooks/bloquear-git.sh` | `PreToolUse` do Claude Code: bloqueia `--no-verify`, `commit -n`, push para `develop`/`master`/`main`, push forçado e `core.hooksPath` |
| `settings.json` | `.claude/settings.json` | registra o `bloquear-git.sh` no Bash |

## Falha fechada

- `set -euo pipefail` e um `trap` de erro que bloqueia.
- Gitleaks, `timeout` ou ESLint ausentes bloqueiam, com a instrução na mensagem.
- Tempo esgotado (`HOOK_TEMPO_LIMITE`, padrão 120 s) bloqueia.
- O `bloquear-git.sh` converte qualquer erro em código 2, o único que o Claude Code trata como bloqueio.
- O MCP (`git_commit`) roda o git com `-c core.hooksPath=.githooks` e recusa `--no-verify`/`-n` (`mcp/server/hooks-git.ts`).

Hook local pode ser pulado por quem tem o clone. **O CI é a garantia**: o Gitleaks já roda no CI e o limite de linhas vem da E03.

## Instalar (cada dev, uma vez por máquina)

1. Instale o Gitleaks 8.19 ou mais novo (https://github.com/gitleaks/gitleaks#installing) e confira: `gitleaks version`.
2. No macOS, instale também o `coreutils` (`brew install coreutils`), que traz o `timeout`.
3. Em cada clone: `scripts/instalar-hooks.sh`. Confira: `git config core.hooksPath` responde `.githooks`.

## Limites conhecidos

- O `bloquear-git.sh` lê o texto do comando: um `-n ` solto numa mensagem de `git commit -m` também é bloqueado. Reescreva a mensagem.
- O ESLint do `pre-commit` lê o arquivo do disco, não a versão staged.
- Uma branch mãe com partes já mescladas pode passar do limite no `pre-push`, porque o hook não consulta os PRs das partes como o CI. Nesse caso, envie pelo fluxo das partes ou rode o push com `MECANICO=true COMANDO='<motivo>'` só se a mudança for mecânica; o CI confere de novo.

Os testes ficam em `mcp/server/hooks-git.test.ts` (rodam no `npm test` do MCP).
