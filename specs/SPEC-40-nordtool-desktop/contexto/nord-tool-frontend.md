# SPEC-40 — Contexto: nord-tool-frontend

Conferido em `origin/develop` em 2026-12-30.

## Hoje

- O Web é o NordTool atual (React e Vite). O service worker só cuida das notificações.
- O Apk existe como app Android sobre o mesmo build (features/app-android, v19 com a logo nova).
- A divisão do arquivo principal em telas carregadas sob demanda (etapa 3) entrou pelo frontend #469, consolidado no #481 em 30/12.
- Repertório, Drumcam, Design, rascunhos de PDF e os saves dos jogos já guardam dados no aparelho (IndexedDB), o modelo que a etapa 115 estende.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E001 | casca do Exe (`src-tauri/`, pela P2) |
| E115 | service worker, fila de mudanças e aviso de sem internet |
| E114 | app Android: serviço de acessibilidade, botão flutuante e scripts |
| demais | uma pasta por módulo, conforme cada etapa |
