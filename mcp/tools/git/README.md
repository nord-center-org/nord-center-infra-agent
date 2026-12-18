# Ferramentas Git locais

Implementadas: `git_status`, `git_diff` (somente leitura) e `git_commit`. As ferramentas atuam apenas nos três diretórios locais configurados em `server/projects.ts`; comandos são executados sem shell. `git_commit` exige os caminhos explicitamente selecionados e bloqueia `main`, `master` e `develop`.

`git_commit` roda os hooks versionados: com `.githooks/` no projeto, usa `-c core.hooksPath=.githooks` e recusa `--no-verify`/`-n` (SPEC-01 E04, `server/hooks-git.ts`). O tempo do commit é de 180 s por causa do Gitleaks e do ESLint.
