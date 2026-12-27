# SPEC-26 — Contexto: nord-tool-frontend

Conferido em `origin/develop` (`b616981`) em 2026-12-27.

## Hoje

- `utils/contextoObra.ts`: `FASES_LEGADAS` (Nord 1, Nord 2 e Energy), usada em `hooks/useObra.tsx` e `pages/Deliveries.tsx` enquanto nenhuma obra está configurada.
- `utils/apartamentoNome.ts`: mapa das siglas N1, N2 e EN para os nomes.
- `pages/Apartamentos.tsx`: filtro salvo no navegador pelo nome da fase.
- `pages/Escadinha.tsx`: torres, pavimentos e ciclos (ver o [fluxo atual](../../plano-unificado/obras-fluxo-escadinha.md)).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E04 | `contextoObra.ts`, `apartamentoNome.ts`, `Apartamentos.tsx`, `Deliveries.tsx` e um teste contra fase escrita no código |
| E06 | cadastro da hierarquia e dos modelos de ciclos |
