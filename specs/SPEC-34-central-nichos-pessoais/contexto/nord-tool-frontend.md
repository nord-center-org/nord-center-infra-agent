# SPEC-34 — Contexto: nord-tool-frontend

Conferido em `origin/develop` (`b616981`) em 2026-12-27.

## Hoje

- `src/react-app/utils/navegacao.ts`: `GRUPOS_NAVEGACAO` (Visão Geral, Ferramentas, Pessoal, Estúdio e divulgação, Planejamento da obra, Campo, Qualidade e materiais, Entrega, Equipe e Ajuda), `CARDS_DO_INICIO`, `gruposPermitidos` e `buscarNoMenu`. Menu e início saem da mesma lista.
- `src/react-app/pages/Home.tsx`: cards por grupo, filtrados por `podeAbrirRota` (`utils/sessao`).
- `src/react-app/App.tsx`: rotas atuais; Casamento em `/gestao/casamento`, Central da Equipe em `/central-equipe`.
- Treinos (`/gestao/treinos`) leva a parte de saúde: `components/treinos/Dieta.tsx`, `Medidas.tsx` e `services/TreinoSaudeService.ts`.
- `useObra.tsx`: obra atual, lista, carregamento, troca e recarga; a falha esvazia a lista, sem estado próprio (mapa de navegação).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `utils/nichos.ts` (novo), `utils/navegacao.ts`, `pages/Home.tsx`, testes |
| E02 | página da Central (endereço pela P7), `App.tsx`, testes |
| E03 | `hooks/useObra.tsx`, entradas de Obras e de Pessoal, testes |
| E04 | Central e menu lendo `GET /nichos` |
| E08 | telas da demonstração |
| E10 | telas do Eventos, alias de `/gestao/casamento` |
