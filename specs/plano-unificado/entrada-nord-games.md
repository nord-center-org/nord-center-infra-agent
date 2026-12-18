# Games: entrada do Nord Games

Proposta de navegação para reaproveitar o launcher existente. É independente do mapa geral e das outras entradas dos nichos. Não é plano nem implementação da [SPEC-37](../SPEC-37-games-nomes-eca/README.md); não muda nomes, capas, jogos, moderação, público elegível ou regras dos emuladores.

## Chegada ao nicho

**Nord Games** · Volte para um jogo, abra a biblioteca ou encontre uma sala.

| Ação | Destino atual | Comportamento esperado |
|---|---|---|
| **Abrir Nord Games** (principal) | `/gestao/games` | Abre **Início**, com recentes quando existirem e destaques. Não abre automaticamente o último jogo nem uma sala. |
| **Ver biblioteca** | `/gestao/games?aba=biblioteca` | Abre **Biblioteca**, com o catálogo e as entradas importadas conforme acesso. Não usar um jogo ou emulador específico como destino padrão. |
| **Encontrar sala** | `/gestao/games?aba=salas` | Mostra as listas existentes de salas. O clique no card não entra, não cria sala e não cria uma sala de espera. |

No desktop, manter um botão principal e dois atalhos. No celular, a mesma ordem em uma coluna; o carrossel de recentes fica dentro do launcher, com capas compactas, sem deslocar a navegação inteira para o lado. Sem recentes, dar destaque à Biblioteca, sem inventar partidas ou expor o histórico de outra conta. Hoje os recentes são lidos no armazenamento deste navegador por conta, não sincronizados pela entrada.

## O que preservar

- Links salvos no navegador para **Biblioteca** e **Salas** mantêm a aba após recarregar, e links válidos com `jogo` continuam indo à ficha/menu daquele jogo. O card geral não reaproveita parâmetros de partidas antigas nem muda identificadores de salas ou de saves.
- **Estrelas de jogo não são links salvos.** Hoje elas são gravadas numa chave de `localStorage` sem o dono e aparecem para outra conta no mesmo navegador. Na implementação, separar por conta, como nos recentes. Não atribuir automaticamente à conta ativa as estrelas antigas guardadas sem dono.
- A engrenagem continua **dentro do Nord Games**, acessível sem precisar entrar em partida. **Controle pelo celular** (`/gestao/games/controle`) é um destino específico para participar de uma sala; não confundir com configurações ou com jogar direto no aparelho.
- Entrar para jogar e usar o aparelho só como controle são ações distintas. Não prometer espelho, tela individual ou funcionamento on-line igual em todos os títulos. Onde houver tela de partida, preservar tela cheia e saída pelas configurações; a proposta não altera motor, lobby, reconexão ou vagas.
- Se o módulo estiver indisponível, não mostrar ação que pareça habilitada, jogos importados ou histórico. Links diretos continuam sujeitos ao controle de acesso existente. Não acrescentar cobrança, contas ou exceções de acesso.

## Aceite para a implementação

1. Testar desktop e celular: abrir e recarregar Início, Biblioteca, Salas e um link salvo de jogo. Confirmar que só um clique deliberado inicia o fluxo de partida e que a engrenagem abre antes de jogar.
2. Usar duas contas fictícias no mesmo navegador, uma com recentes e estrelas e outra sem. Conferir a troca de conta e a recarga: nenhum recente nem estrela da primeira aparece na segunda. Ao voltar à primeira conta, a lista e as estrelas dela continuam lá. Com teclado e toque, o carrossel mantém foco, cabe na tela e não cobre a navegação.
3. Testar lista vazia, falha de carregamento e sala disponível num ambiente de testes. Verificar que **Encontrar sala** não cria outra sala, e que **Controle pelo celular** é diferente de uma tela de jogo. Com ajustes abertos no Android, Voltar deve fechar a camada antes de sair da partida; validar no aparelho antes de prometer.

**Conferido no frontend `develop` (`b6d5b90`):** `App.tsx` registra Games e Controle; `utils/navegacao.ts` já aponta o menu para Games; `pages/Games.tsx` resolve abas, menu por jogo, recentes por conta e ajustes; `pages/GamesControle.tsx` trata o celular na sala. Os aceites acima não foram executados neste trabalho.
