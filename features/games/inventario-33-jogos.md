# Games — inventário dos 33 jogos e dos emuladores

Etapa 7 do plano NordGames de 320 etapas ("Inventário dos 33 jogos e emuladores"). O plano pede uma matriz de modos, vagas, bots, entradas, câmera, rede e 2D ou 3D real, com os ocultos marcados e os nomes ligados ao ID certo. Esta é a matriz, para o painel de aceite x/320 (etapa 10) usar quando existir.

## Como foi feito

- Leitura do código do `develop` do `nord-tool-frontend` no commit `23d99ce` (28/12/2026), sem rodar o app e sem aparelho. O catálogo saiu de `src/react-app/utils/games/catalogo.ts`, lido pelo próprio Node. Os demais campos saíram das pastas `src/react-app/components/games/jogos/<pasta>/` e dos módulos de regras que cada jogo importa de `src/react-app/utils/games/`.
- Não muda nada no código, no catálogo, nos IDs nem nos saves. A Wilddraw v64 (frontend #452) e o Kart v63 (frontend #448) ainda não estavam no `develop` e não entram na contagem de linhas.
- O nome comercial de cada jogo segue a triagem da SPEC-37, em [`inventario-nomes.md`](../../specs/SPEC-37-games-nomes-eca/inventario-nomes.md). A coluna Nome é o nome que o catálogo mostra hoje, e alguns ainda divergem da triagem; quem decide o nome é a triagem, não esta tabela.
- É uma fotografia do `develop` em `23d99ce`: não substitui os IDs, não muda nenhum deles e não antecipa o aceite dos pilotos.

## O que vale para os 33

- **Vagas:** o código de todos aceita de 1 a 8 vagas. Isso não prova que 8 pessoas jogam no aparelho, no mesmo lugar ou pela rede: esse ensaio é das etapas 33 (multitap) e 49 (piloto de rede).
- **Bots:** todos aceitam vaga de bot (`VagaJogo.bot`), e o motor ou as regras de cada jogo leem esse campo. A qualidade dos bots não foi conferida.
- **Entradas:** todos rodam dentro da `MolduraPartida` (`components/games/comum/MolduraPartida.tsx`), que dá teclado, gamepad, controle virtual na tela e celular como controle. O `horda` também lê o mouse.
- **Salvar e retomar:** todos registram o estado com `criarSlotNativo` (`comum/estadoSlotNativo`).
- **Sem modelo carregado:** nenhum usa `GLTFLoader` ou arquivo `.glb`, e os modelos são gerados por código, como o ROTEIRO pede. Isso vale só para o código de modelos: não prova que não há ativo ou propriedade de terceiros em nomes, desenhos, sons ou textos, o que fica na triagem de nomes e licenças, separada.

## Matriz

Colunas:
- **Vitrine:** se aparece na biblioteca (`OCULTOS_NA_VITRINE` marca os ocultos).
- **Catálogo:** a dimensão que o catálogo declara.
- **Técnica no código:** o que o código usa de fato para desenhar. Canvas 2D junto do Three.js costuma ser HUD ou desenho de reserva sem WebGL.
- **Espelho:** se o jogo implementa `quadro` e `aplicar`, para outra tela (celular ou sala) mostrar a partida inteira.
- **Mão privada:** se o jogo manda a mão só para o celular da vaga (`privado`/`MaoPrivada`).
- **Linhas:** linhas de código da pasta do jogo mais os módulos de regras que ele importa. É só um sinal de tamanho.

| # | ID | Nome | Vitrine | Categoria | Vagas | Modos | Catálogo | Técnica no código | Espelho | Mão privada | Linhas |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `limiar` | Wilddraw | sim | Aventura | 1 a 8 | 4: Expedição, Surto, Selo, Arena | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 995 |
| 2 | `bombas` | Bombardeio | sim | Arena | 1 a 8 | 4: Sobrevivência, Times, Caça às Moedas, Campanha | 2D | Three.js, câmera perspectiva e ortográfica + Canvas 2D | sim | sim | 1820 |
| 3 | `cartas` | Four Colors | sim | Cartas | 1 a 8 | 3: Clássico, Empilhamento Caótico, Modo Rápido | 3D | Canvas 2D | sim | sim | 1435 |
| 4 | `duelo` | Duelo ao Meio-Dia | **oculto** | Ação | 1 a 8 | 2: Duelo, Torneio | 2D | Canvas 2D | sim | — | 621 |
| 5 | `encaixe` | Tetris | sim | Puzzle | 1 a 8 | 3: Versus, Maratona, Sprint | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 911 |
| 6 | `naval` | Naval war | sim | Estratégia | 1 a 8 | 3: Clássico, Salva, Especiais | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 1038 |
| 7 | `horda` | Last Horde | sim | Cooperativo | 1 a 8 | 4: Ondas, Resgate, Chefe, Infinito | 3D | Three.js, câmera perspectiva + Canvas 2D | sim | — | 1555 |
| 8 | `masmorra` | Dungeon Knight | sim | Aventura | 1 a 8 | 2: Fuga, Desafio Diário | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 1231 |
| 9 | `coroa` | Usurper | sim | Arena | 1 a 8 | 2: Coroa, Pega-Pega | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 749 |
| 10 | `espacial` | Space Run | sim | Corrida | 1 a 8 | 3: Corrida, Asteroides, Coleta | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 789 |
| 11 | `torres` | Worms | sim | Estratégia | 1 a 8 | 2: Duelo, Desafio | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 599 |
| 12 | `defesa` | Tower Defense | sim | Cooperativo | 1 a 8 | 2: Cooperativo, Infinito | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 976 |
| 13 | `pescaria` | Deep fishing | sim | Aventura | 1 a 8 | 2: Pescaria, Mergulho | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 945 |
| 14 | `mineracao` | Dinamite Rush | sim | Estratégia | 1 a 8 | 2: Corrida, Sobrevivência | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 741 |
| 15 | `kart` | Nord Kart | sim | Corrida | 1 a 8 | 2: Grande Prêmio, Arena de Balões | 3D | Three.js, câmera perspectiva | sim | — | 711 |
| 16 | `tanques` | Tank war | sim | Arena | 1 a 8 | 2: Mata-Mata, Times | 3D | Three.js, câmera perspectiva | sim | — | 644 |
| 17 | `caos` | Fast and Furious | sim | Corrida | 1 a 8 | 4: Fuga Policial, Entrega Expressa, Derby de Demolição, Corrida de Rua | 3D | Three.js, câmera perspectiva | sim | — | 759 |
| 18 | `hexagonos` | Splef Paf | sim | Arena | 1 a 8 | 2: Queda, Sumô | 3D | Three.js, câmera perspectiva + Canvas 2D | sim | — | 723 |
| 19 | `fps` | Pixel Shot | sim | Ação | 1 a 8 | 4: Mata-Mata, Captura de Bandeira, Rei da Colina, Contra Bots | 3D | Three.js, câmera perspectiva | sim | — | 773 |
| 20 | `cozinha` | Chaotic Kitchen | sim | Cooperativo | 1 a 8 | 3: Cooperativo, Duelo de Cozinhas, Desafio Solo | 3D | Three.js, câmera perspectiva | sim | — | 933 |
| 21 | `ritmo` | Fire Pick | sim | Ritmo | 1 a 8 | 3: Solo, Duelo, Banda | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 714 |
| 22 | `chefao` | Great Colossus | sim | Cooperativo | 1 a 8 | 3: Cooperativo, Competitivo, Boss Rush | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 999 |
| 23 | `truco` | Truco | sim | Cartas | 1 a 8 | 3: Paulista, Mineiro, Rápido (6 tentos) | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | sim | 590 |
| 24 | `domino` | Dominó | sim | Estratégia | 1 a 8 | 3: Individual, Duplas, Corrida até 50 | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | sim | 617 |
| 25 | `batata` | Hot Potato | sim | Arena | 1 a 8 | 2: Pega-Pega, Copa (90 s) | 2D | Three.js, câmera ortográfica + Canvas 2D | não | — | 618 |
| 26 | `arkanoid` | Arkanoid | sim | Puzzle | 1 a 8 | 3: Duelo, Muralha Coop, Copa (120 s) | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 497 |
| 27 | `micro` | Nord Grand Prix | sim | Corrida | 1 a 8 | 2: Corrida de 3 voltas, Copa (90 s) | 2D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 1026 |
| 28 | `parkour` | Parkour | sim | Ação | 1 a 8 | 3: Corrida, Copa (120 s), Coop | 2D | Three.js, câmera ortográfica + Canvas 2D | não | — | 493 |
| 29 | `futebol` | Street Soccer | sim | Ação | 1 a 8 | 3: Partida, Copa (120 s), Time Coop | 3D | Three.js, câmera ortográfica + Canvas 2D | não | — | 444 |
| 30 | `fighter` | Stray Bullet | sim | Arena | 1 a 8 | 2: Versus, Copa (99 s) | 2D | Three.js, câmera ortográfica + Canvas 2D | não | — | 434 |
| 31 | `run` | 1945 | sim | Ação | 1 a 8 | 2: Copa aérea (120 s), Campanha aérea (240 s) | 3D | Three.js, câmera ortográfica + Canvas 2D | sim | — | 581 |
| 32 | `reliquia` | Relíquias do Vórtice | **oculto** | Arena | 1 a 8 | 3: Versus, Copa (120 s), Campanha Coop | 2D | Canvas 2D | não | — | 15 |
| 33 | `tycoon` | New Business | sim | Estratégia | 1 a 8 | 3: Tabuleiro, Speed Tycoon (180 s), Aliança Coop | 3D | Three.js, câmera ortográfica + Canvas 2D | não | sim | 286 |
O ID `run` fica na pasta `runGun`; os outros 32 ficam na pasta com o mesmo nome do ID.

## Emuladores

- **SNES:** jogos da biblioteca da conta (`BibliotecaImportada.tsx`), com sala online própria (`rede/SalaSnesOnline.tsx` e `rede/useSessaoSnes.ts`), que liga e desliga pela variável `VITE_GAMES_SNES_ONLINE`.
- **PS2:** catálogo de ISOs da conta na mesma biblioteca, aberto como jogo importado. O código não tem sala online para o PS2.
- **Acesso:** a biblioteca separa quem pode emular (`podeEmular`) e quem pode publicar (`podePublicar`); a tela `EmulacaoNaoLiberada.tsx` cobre quem não pode. A regra de público é da SPEC-37.

## Achados para as próximas etapas

1. **Catálogo diz 3D, código desenha em 2D:** o `cartas` (Four Colors) declara 3D, mas a pasta só usa Canvas 2D.
2. **Catálogo diz 2D, código usa Three.js:** `bombas`, `batata`, `micro`, `parkour` e `fighter` declaram 2D e desenham com Three.js, quase sempre em câmera ortográfica (2.5D). Isso entra na decisão do Nicolas sobre os jogos 2D, listada no plano.
3. **Câmera perspectiva só em 8:** `bombas`, `horda`, `kart`, `tanques`, `caos`, `hexagonos`, `fps` e `cozinha` têm câmera perspectiva (o `bombas` tem também a ortográfica). Os outros que usam Three.js ficam em ortográfica.
4. **Sem espelho em 6:** `batata`, `parkour`, `futebol`, `fighter`, `reliquia` e `tycoon` não implementam `quadro` e `aplicar`, então a `MolduraPartida` não manda a partida para outra tela. A unidade 6 de cada um (Entrada e sala) precisa conferir como a sala online e o celular ficam nesses jogos.
5. **Jogos pequenos:** `reliquia` (oculto) tem 15 linhas entre pasta e regras e desenha retângulos em Canvas 2D. `parkour`, `futebol` e `fighter` têm regras com menos de 70 linhas. São os candidatos a mais trabalho na unidade 1 (Base e direção).
6. **Ocultos:** só `duelo` e `reliquia` estão fora da vitrine. O plano pede decidir quando mostrar ocultos (decisão do Nicolas).
7. **Modos do catálogo e do registro divergem em 3:** `torres` (catálogo 2, registro 1), `cozinha` (3 e 2) e `ritmo` (3 e 2). O catálogo anuncia um modo que o jogo não oferece; a unidade de modos de cada um decide qual dos dois corrigir. Achado no teste de invariantes do frontend #470.

## O que não foi conferido

- Nada foi jogado nem medido: fps, memória, peso e tempo até jogar são da etapa 9 (Linha de base), que depende dos aparelhos da etapa 8.
- Não conferi a qualidade dos bots, a câmera em movimento nem a sala online de cada jogo na prática.
- O questionário do Wilddraw e o placar dele seguem separados, como o plano manda.
