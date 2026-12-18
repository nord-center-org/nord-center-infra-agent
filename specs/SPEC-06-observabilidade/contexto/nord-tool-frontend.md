# SPEC-06 — Contexto: nord-tool-frontend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- `components/ErrorBoundary.tsx` envolve as páginas em `Layout.tsx` (linha 393). Ele só faz `console.error` em `componentDidCatch`.
- **Não existe:** captura de `window.onerror` ou `unhandledrejection`, SDK de captura de erros (nem Sentry, nem Faro) e Web Vitals.
- O cliente da API envia o `X-Request-Id` e mostra o código de correlação no erro 500.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E03 | SDK no `package.json`, inicialização no ponto de entrada, `ErrorBoundary.tsx` e testes (Bento) |
| E06 | Web Vitals |
