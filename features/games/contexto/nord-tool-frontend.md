# Games — frontend (nord-tool-frontend)

| | |
|---|---|
| Feature | [`games`](../README.md) |
| Atualizado na versão | [v64](../v64.md) |

Retrato atual, atualizado na v64. O detalhe jogo a jogo das versões anteriores fica nos `vN.md`; o retroativo completo é da SPEC-24.

## Rotas e telas

| Rota | Página | Quem vê | O que mostra |
|---|---|---|---|
| `/gestao/games` | `src/react-app/pages/Games.tsx` | quem tem o acesso `GAMES` | Central, Biblioteca, salas online, Modo Tela e os jogos nativos |
| `/gestao/games/controle` | `GamesControle` | quem entra numa sala pelo celular | só o controle virtual da partida |

## Componentes

- `src/react-app/components/games/central`, `entrada` e `comum`: Central, telas de entrada temáticas e peças comuns.
- `src/react-app/components/games/jogos/<id>/`: um diretório por jogo nativo (34 hoje). O Wilddraw fica em `jogos/limiar/` (`CenaLimiar.ts`, `motorLimiar.ts`, `LimiarDosArcos.tsx`).
- `src/react-app/components/games/motor2d`, `rede` e `audio`: motor 2D, sincronização das salas e som.
- `src/react-app/utils/games/catalogo.ts`: nomes, regras, controles e vitrine; `temasEntrada.ts`: textos e cores das telas de entrada; `limiar.ts` e `cartasLimiar.ts`: regras do Wilddraw.
- `src/react-app/utils/novidades.ts`: entradas de Novidades dos jogos.

- Wilddraw v64: `avatarPintadoWilddraw.ts` cria malha skinned original, 18 articulações e atributos de pintura; `avatarPintado2d.ts` mantém fallback vetorial. CenaLimiar e motorLimiar apenas leem o estado da partida e AvatarConfig.

## Services e chamadas de API

- `src/react-app/services/GamesService.ts`: partidas, resumo, conquistas, favoritos, copas, biblioteca, carreira, salas nativas e SNES e moderação, nas rotas de `/api/v1/nord-tool/games` (tabela no [contexto do backend](nord-tool-backend.md)).

## Estados da tela

- **Carregando:** fallback com o nome do jogo enquanto o motor abre.
- **Vazio:** Biblioteca sem cartuchos importados.
- **Erro:** falha ao criar ou entrar na sala, com opção de tentar de novo ou cancelar.
- **Sucesso:** partida aberta em tela cheia.

## Cuidados

O ID do jogo (`limiar` para o Wilddraw) é a chave de saves, recentes, salas e links: troca de nome muda só a apresentação (SPEC-37). O merge em `develop` publica no Railway Develop.
