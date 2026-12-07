# Emulação no Nord Games

| | |
|---|---|
| Slug | `emulacao-games` |
| Status | Piloto experimental |
| Versão atual | [v1](v1.md) |
| Repositório de produto | nord-tool-frontend |
| Onde no app | Individual → Nord Games → Abrir ISO de PS2 |

O player PS2 lê uma ISO selecionada diretamente do aparelho. Ele não envia
o arquivo, não publica jogos de terceiros e não cadastra nada na biblioteca.
O catálogo de jogos próprios continua independente, em [Games](../games/README.md).

## Regras vigentes

- **RN-01:** arquivo local, sem upload, compartilhamento ou catálogo externo.
- **RN-02:** WASM, WebGL 2, workers e isolamento são requisitos; suporte a PS2 é experimental.
- **RN-03:** não há save permanente neste piloto; há aviso antes de trocar o disco.

## Código e testes

- Entrada em `src/react-app/pages/Games.tsx`; player e leitor em
  `src/react-app/games-player/`; página em `games-player/ps2/`.
- Origem/licença do Play! em `public/games-player/ps2/runtime/`.
- Diagnóstico sintético reproduzível em `qa/games-emulacao/`, sem imagem de jogo versionada.
- Próximas etapas: testar o tablet físico, integrar saves persistentes e biblioteca privada;
  SNES segue como núcleo em protótipo, sem player entregue nesta versão.
