# SPEC-20 — Contexto: nord-tool-frontend

Conferido em `origin/develop` (`fb2c3f0`) em 2026-12-18.

## Hoje

- Rotas em `src/react-app/App.tsx`: `/login`, `/cadastro` e as de conta (`conta/senha`, `conta/email`, `conta/dados`, `conta/avatar`). Não há `/privacidade`, `/cookies` nem `/termos`.
- Token da sessão em `sessionStorage`, por aba (`components/AuthProvider.tsx`); outros usos de `sessionStorage` para avisos já vistos.
- Cerca de 90 usos de `localStorage`: tema, filtros, preferências e progresso dos games. Nenhum `document.cookie` e nenhum analytics.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E03 | páginas `/privacidade`, `/cookies`, `/termos`; aceite no `/cadastro`; aviso de nova versão; novidades |
| E06 | "Baixar meus dados" e "Excluir minha conta" em Minha conta; novidades |
