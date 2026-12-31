# SPEC-41 — Contexto: nord-tool-frontend

Conferido em `origin/develop` em 2026-12-30.

## Hoje

- O catálogo dos 33 jogos está em `src/react-app/utils/games/catalogo.ts` (`JOGOS`) e os modos e cenários em `registroJogos.ts` (`JOGAVEIS`).
- O kit comum (NordRender, qualidade, pós, luz, materiais, malhas, terreno, partículas, animação, som, câmera, medidor, recursos, NordInput, hub, canal, latência, preferências, convite, tempo real, telemetria, orçamento de peso, invariantes e liberação) entrou pelo #481 em 30/12/2026.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E011 a E037 | `src/react-app/utils/games/` (kit comum) |
| etapas de cada jogo | a pasta de cada jogo |
