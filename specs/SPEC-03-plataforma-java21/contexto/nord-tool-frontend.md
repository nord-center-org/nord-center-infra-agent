# SPEC-03 — Contexto: nord-tool-frontend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- **Build:** `dockerfile` com `node:20-alpine` e `npm install`; produção em `nginx:alpine` sem digest, como root. O CI (`.github/workflows/pipeline.yml`) usa Node 22 e `npm ci`.
- **Vulnerabilidades:** `npm audit --omit=dev --audit-level=high` e Trivy com `continue-on-error`; sem `.github/dependabot.yml`.
- **Mocha:** `package.json` com nome `mocha-app`, `hono`, `@hono/zod-validator`, `@getmocha/users-service`, `@getmocha/vite-plugins` e scripts com `wrangler`; `vite.config.ts` usa o plugin. O `index.html` já não aponta para `static.getmocha.com`.
- **Planilhas:** `xlsx@^0.18.5`, importado em 16 arquivos.
- **Versões:** Vite 6, Tailwind 3.4, ESLint 9.25, React 19.0.
- **App Android:** WebView do site publicado; mudanças do site não pedem APK novo.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E06 | `dockerfile`, `nginx.conf`, `.github/workflows/pipeline.yml`, `.github/dependabot.yml` |
| E07 | `package.json`, `package-lock.json`, `vite.config.ts`, `nginx.conf` |
| E08 | `package.json`, `package-lock.json`, arquivos que importam `xlsx` |
| E09 | `package.json`, `package-lock.json` e ajustes de cada família |
| E10 | `.github/workflows/pipeline.yml`, arquivo de exceções |
