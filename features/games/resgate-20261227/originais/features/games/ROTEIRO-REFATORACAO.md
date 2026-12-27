# Games — roteiro de refatoração para o multiplayer de sofá

Roteiro para refazer os jogos um por um até o multiplayer ficar bom de jogar na TV. Complementa o [ROTEIRO](ROTEIRO.md), que trata de como criar um jogo novo e do fluxo de Git, e a skill `skills/nord-tool-frontend/desenvolvimento-jogos`, que traz a teoria de design, arquitetura e QA. Aqui fica o que é próprio da Nord Games: **o caminho que uma turma percorre do menu ao fim da partida**, igual em todos os jogos.

Escrito em 25–27/12/2026, a partir da rodada de Natal do Nord Kart, que serve de **jogo de referência**.

## O que é "satisfatório"

Uma turma de 2 a 4 pessoas, com 2 gamepads Bluetooth e 2 celulares, sem tocar em teclado nem mouse, consegue:

1. abrir um jogo, entrar todo mundo e saber quem é quem;
2. escolher cenário e personagem ou veículo;
3. jogar com a tela legível para cada um;
4. pausar, sair ou recomeçar sem ninguém ficar preso;
5. ver o resultado e jogar de novo com um botão;
6. fazer a Copa inteira desse jeito.

Se qualquer pessoa da turma precisar de ajuda para passar de uma tela, o jogo **não** está pronto.

## 1. O caminho padrão de uma partida

Todo jogo segue as mesmas etapas, com os mesmos botões. Quem aprendeu num jogo sabe jogar todos.

| Etapa | O que acontece | Botões |
|---|---|---|
| Menu do jogo | Menu próprio do jogo, com elementos dele (o kart tem vitrine 3D, grid de largada e faixa de pistas). Abre com uma animação curta. | ↑↓ escolhe · A confirma · B volta |
| Entrada | Só o P1 é obrigatório. Cada controle extra aperta **Start (ou A)** para entrar. Quem não entra não ganha tela; as vagas vazias viram bots quando o modo pede adversários. | Start/A entra |
| Cenário | O P1 escolhe num quadro de cartões com miniatura. **Sempre há a opção Aleatória.** Na Copa o cenário é sorteado e a etapa não aparece. | ✥ escolhe · A confirma |
| Personagem ou veículo | Cada um escolhe na própria tela, com a ficha (barras de atributos). Com o seu ainda não confirmado, o B do P1 volta ao cenário. Começa quando todos que entraram confirmam, ou após 30 s. | ←→ troca · A pronto · B desfaz |
| Contagem | 3-2-1 igual para todos. | — |
| Partida | Tela dividida ou câmera compartilhada (seção 3). Cada jogador tem cor, nome e posição fixos na tela. | do jogo |
| Pausa | **Start (ou Esc)** abre o menu de pausa: Continuar, Reiniciar partida, Configurações, Voltar ao menu do jogo, Sair do jogo. **Home (ou Select)** abre as configurações direto. Qualquer controle navega. | ↑↓ · A · B/Start continua |
| Fim | Placar com o vencedor, A para a revanche, B para voltar ao menu. Na Copa, segue para a próxima rodada. | A revanche · B menu |

Peças prontas para usar em vez de refazer:

- `comum/MolduraPartida.tsx`: contagem, pausa com menu, configurações no Home, fim, revanche e autosave. O gancho `MotorJogo.start(indice)` recebe o Start de cada vaga, e o jogo devolve `true` quando usou o Start (por exemplo, para entrar na garagem).
- `comum/telaDividida3d.ts`: divisão em 1/2/3+mapa/4, menu de cenário (com Aleatória quando o jogo põe a opção), garagem com entrada por Start, refazendo a divisão na largada. Hoje só os jogos 3D usam.
- `entrada/entrada.ts`: teclado, gamepad do P1, gamepads extras por vaga, celulares e o toque rápido que nunca se perde.
- `central/ControlesConectados.tsx`: quem está com qual controle.
- A abertura da Copa, com o lobby de "A para entrar", a roleta e a vinheta.

**Falta construir:** a mesma etapa de entrada e escolha para os jogos 2D (canvas). A proposta é uma `comum/salaDeEntrada.ts` com a garagem do `telaDividida3d` sem three.js: cartões de cenário, cartões por jogador e entrada por Start. Fazer primeiro, antes de refazer os jogos 2D.

## 2. Regras de controle (valem para todos)

- O primeiro gamepad conectado é o P1. Teclado e mouse (ou toque) só viram P1 se a pessoa mudar nas configurações. Um celular nunca vira P1.
- Qualquer controle Bluetooth precisa funcionar: o mapeamento padrão (A 0, B 1, Select 8, Start 9, cruz 12–15, Home 16) cobre a maioria, e os botões de cima e da direita fazem B.
- O Nord Games inteiro se navega como um console. Quando um controle conecta, aparece um aviso pequeno no canto.
- Botão apertado por um instante sempre conta (borda), mesmo entre dois passos do jogo.
- Quem é quem: a cor e o nome do jogador aparecem na tela dele, no placar e no cartão de controles.
- Nada no jogo exige segurar dois botões ao mesmo tempo, ou apertar sem parar, para avançar uma tela.

## 3. Tela e câmera

| Pessoas na tela | Tela dividida (corrida, exploração) | Câmera compartilhada (arena, mesa, plataforma) |
|---|---|---|
| 1 | tela cheia | tela cheia |
| 2 | lado a lado | a câmera afasta até caber os dois |
| 3 | três quadros e o mapa no quarto | idem, com limite de zoom; quem sai da tela aparece numa seta na borda |
| 4 | quatro quadrantes | idem |

- Os bots nunca ganham tela.
- Num celular com o jogo espelhado, a tela é só a do dono.
- O HUD de cada quadro fica no canto dele e não cobre a pista nem o personagem.

## 4. Passo a passo para refatorar um jogo

Um jogo por vez, na ordem da seção 5. Cada passo só termina com o seu critério cumprido.

**Passo 0 — diagnóstico de sofá (15 min).** Jogar com 2 gamepads e 1 celular, pelo caminho real (biblioteca → menu → partida → pausa → fim → revanche → sair), e preencher a ficha do fim deste arquivo. Critério: a ficha lista os problemas com gravidade.

**Passo 1 — regras e bots.**
- As regras ficam puras e determinísticas, com testes de 1, 4 e 8 jogadores e a partida terminando.
- Os bots parecem gente: volante ou mira com tempo de reação, ruído (FastNoiseLite em `utils/games/ruido.ts`), erros de vez em quando, ritmo que se ajusta à posição, e os mais habilidosos veem antes.
- Critério: os testes passam e uma simulação só com bots termina em todos os cenários (ver `checapista.ts` na rodada do kart).

**Passo 2 — caminho padrão.**
- Menu próprio do jogo, entrada por Start, escolhas, pausa e fim como na seção 1.
- Critério: o caminho inteiro é feito só com gamepad, por 2 pessoas, sem ajuda.

**Passo 3 — tela e câmera.**
- A seção 3 aplicada, sem tremer, sem cortar em telas estreitas e com a câmera suave nos saltos e trechos especiais.
- Critério: capturas em 1, 2, 3 e 4 jogadores, mais uma em tela estreita.

**Passo 4 — celular.**
- O espelho (`quadro`/`aplicar`) sem segredos dos outros, botões com nome por modo, vibração na batida e na morte.
- Critério: uma partida com o celular como controle até o fim.

**Passo 5 — conteúdo e variedade.**
- Cada cenário muda a jogabilidade, não só as cores: traçado ou mapa, obstáculos, armadilhas e física.
- Personagens ou veículos têm atributos diferentes, para as partidas não ficarem iguais.
- Critério: duas partidas em cenários diferentes parecem jogos diferentes.

**Passo 6 — som.**
- Efeitos para cada ação importante, gerados por código (sem arquivos).
- A troca do sintetizador está em estudo: ZzFX para efeitos e um tocador próprio para as músicas 8-bit, ainda sem decisão.
- Critério: dá para jogar de olho fechado e saber quando pegou item, bateu ou ganhou.

**Passo 7 — verificação e registro.**
- `npx tsc --noEmit -p tsconfig.app.json`, eslint nos arquivos tocados e os testes do jogo.
- O laboratório `qa/copa.html?jogo=<id>&bots=<0..3>` (e `&pista=` no kart) e o menu em `qa/menu.html?jogo=<id>`.
- Uma partida real com controles na TV, a novidade em `novidades.ts`, o `vN.md` desta pasta e o branch publicado.
- Critério: o Nick joga e aprova.

## 5. Ordem sugerida

Primeiro, a etapa de entrada para jogos 2D (seção 1). Depois, os jogos da Copa, porque são os que a turma mais joga junto:

1. **Nord Kart** (`kart`): referência. Falta só o passo 6 (som) e a confirmação do Nick com controles reais.
2. **Apex Run** (`caos`): já tem tela dividida e garagem; aplicar a entrada por Start e a variedade de cenários.
3. **Splef Paf** (`hexagonos`) e **Bombas** (`bombas`): arenas de câmera compartilhada, as primeiras a usar a sala de entrada 2D/3D.
4. **Street Soccer** (`futebol`), **Stray Bullet** (`fighter`), **Hot Potato** (`batata`) e **Usurper** (`coroa`): disputas curtas da Copa.
5. **Nord Grand Prix** (`micro`), **Parkour** (`parkour`), **Space Run** (`espacial`), **Tank war** (`tanques`), **Pixel Shot** (`fps`) e **Dinamite Rush** (`mineracao`).
6. Os de mesa e turno: **Four Colors** (`cartas`), **Truco**, **Dominó**, **Naval war** (`naval`), **Trench** (`torres`), **Blockline** (`encaixe`), **Duelo ao Meio-Dia** (`duelo`), **Fire Pick** (`ritmo`), **Great Colossus** (`chefao`), **Arka-Nord** (`arkanoid`), **Arena Relíquia** (`reliquia`), **Run** (`run`) e **Tycoon** (`tycoon`).

O diagnóstico do passo 0 pode mudar a ordem: um jogo que trava a turma passa na frente.

## 6. Lições da rodada do Nord Kart

- Esperar todos os humanos confirmarem trava a partida quando alguém não está jogando. Só o P1 é obrigatório.
- Trocar só as cores dos cenários não convence. Cada cenário precisa de traçado e armadilhas próprios.
- Um menu genérico, compartilhado entre os jogos, não empolga. Cada jogo tem o próprio menu, com elementos dele.
- O Windows pode estar com "reduzir movimento" ligado. Nos menus que a pessoa pediu animados, as animações não dependem disso.
- Um cartão com posição absoluta dentro de uma barra com `overflow` some. Use posição fixa.
- Os nomes Bluetooth chegam com a acentuação quebrada pelo Windows. `consertarAcentos` em `entrada.ts` resolve.
- A Barra de Jogo do Windows toma o botão Home do controle Xbox. O Select abre as configurações como reserva.
- Os toques do teste automatizado são curtos demais para um jogo que lê a 60 Hz. Teste com aperto segurado e, no fim, com controle real.

## Ficha de diagnóstico (copiar por jogo)

```
Jogo:            Data:            Quem jogou (sem nomes completos):
Controles: gamepads __  celulares __  teclado __
Caminho: menu [ ] entrada [ ] cenário [ ] personagem [ ] partida [ ] pausa [ ] fim [ ] revanche [ ] sair [ ]
Travou ou precisou de ajuda em:
Quem é quem ficou claro?            A tela ficou legível com __ pessoas?
Bots: parecem gente?  muito fáceis / difíceis?
Cenários: diferentes de verdade?
Som: faltou algum aviso?
Problemas (gravidade alta/média/baixa):
1.
2.
```
