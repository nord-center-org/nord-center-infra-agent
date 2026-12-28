# Games — banco (nord-tool-scripts-sql)

| | |
|---|---|
| Feature | [`games`](../README.md) |
| Atualizado na versão | [v62](../v62.md) |

Retrato atual, escrito na v62 (a v62 não muda o banco). O retroativo completo é da SPEC-24.

## Tabelas

| Tabela | Para que serve |
|---|---|
| `game_partida` | partidas registradas por jogador e jogo |
| `game_conquista` | conquistas do jogador |
| `game_favorito` | jogos favoritos |
| `game_copa` | copas e torneios |
| `game_cartucho_catalogo` | catálogo compartilhado de cartuchos importados |
| `game_carreira` | carreira privada da Fórmula 1 |
| `games_denuncia`, `games_banimento`, `games_recurso` | moderação das salas (SPEC-37 E04) |

## Scripts

| Arquivo | O que faz |
|---|---|
| `DDL/77.games_ddl.sql` | partidas, conquistas, favoritos e copas |
| `DDL/106.game_cartucho_catalogo_ddl.sql` | catálogo de cartuchos |
| `DDL/108.game_carreira_ddl.sql` | carreira da F1 |
| `DDL/123.games_moderacao_ddl.sql` | denúncias, banimentos e recursos |
| `DML/10.acesso_games_dml.sql` | dá o acesso `GAMES` com escrita aos perfis sem curinga; reexecutável |

## Cuidados

O ID do jogo guardado nas tabelas não muda quando o nome muda (SPEC-37).
