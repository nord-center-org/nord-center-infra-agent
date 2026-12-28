# Games — backend (nord-tool-backend)

| | |
|---|---|
| Feature | [`games`](../README.md) |
| Atualizado na versão | [v62](../v62.md) |
| Raiz | `src/main/java/br/com/nord_tool_backend/` (pacotes por camada) |

Retrato atual, escrito na v62 (a v62 não muda o backend). O retroativo completo é da SPEC-24.

## Endpoints

Base `/api/v1/nord-tool/games`. Módulo de acesso `GAMES`; a emulação usa `GAMES_EMULACAO`, que herda de `GAMES`.

| Método | Rota | Permissão exigida | Saída |
|---|---|---|---|
| `GET` | `/resumo?jogo=` | `GAMES` | resumo do jogador no jogo |
| `GET` | `/conquistas` · `/favoritos` · `/copas` | `GAMES` | listas do jogador |
| `POST` | `/partidas` · `/copas`; `PUT` `/favoritos` | `GAMES` | registro da partida, da copa ou dos favoritos |
| `GET` · `POST` | `/carreiras/f1`, `/carreiras/f1/resultado`, `/melhorias`, `/avancar` | `GAMES` | carreira privada da Fórmula 1 |
| `GET` · `POST` · `PATCH` · `PUT` · `DELETE` | `/biblioteca`, `/biblioteca/{id}/arquivo`, `/capa`, `/nome` | `GAMES_EMULACAO` | cartuchos importados |
| `GET` · `POST` · `DELETE` | `/salas`, `/salas/{codigo}/entrar`, `/salas/snes/...` | `GAMES` / `GAMES_EMULACAO` | salas nativas e de SNES |
| `GET` · `POST` | `/moderacao/meu-banimento`, `/denuncias`, `/recursos`, revisão, revogação, recurso e decisão | `GAMES` | moderação (SPEC-37 E04) |

A collection da feature está em `../collections/`.

## Classes

- **Controllers:** `controller/read/Game*ReadController.java` e `controller/write/Game*WriteController.java` (partidas, biblioteca, carreira, salas) e `GamesModeracao{Read,Write}Controller.java`.
- **Services:** `service/GameSalaService.java` e os services de cada controller; o tempo real das salas passa por `config/WebSocketConfig.java`.

## Cuidados

A lógica de cada jogo nativo roda no frontend; o backend guarda partidas, carreira, biblioteca e salas. Respostas pessoais usam `Cache-Control: no-store`.
