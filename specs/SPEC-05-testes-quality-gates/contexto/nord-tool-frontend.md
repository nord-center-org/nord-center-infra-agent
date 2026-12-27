# SPEC-05 — Contexto: nord-tool-frontend

Conferido em `origin/develop` (`b616981`) em 2026-12-27.

## Hoje

- `scripts/testar-suite.mjs` e `scripts/testar-suite.txt`.
- `.github/workflows/pipeline.yml` com lint, build e testes.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | Vitest e a migração dos testes |
| E02 | `scripts/verificar-politica-testes.mjs` |
| E03 | cobertura e resumo no CI |
| E04 | testes de `services/`, hooks e componentes críticos |
| E05 | `tsc --noEmit`, `jsx-a11y`, `complexity` e `jscpd` |
| E07 | Playwright e axe |
| E08 | checagem do chunk inicial |
| E09 | análise do painel no CI |
