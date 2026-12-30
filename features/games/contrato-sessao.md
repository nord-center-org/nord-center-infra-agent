# Contrato de sessão dos games

Etapa 38 do plano NordGames (Fase 3, multiplayer online). Este documento descreve o protocolo de sala que existe hoje (aqui chamado de v0) e o contrato v1 que todos os jogos passam a seguir, com um adaptador por gênero.

**Aceite da etapa:** nenhum jogo tem duas formas de abrir sala. Todo jogo online usa este contrato por meio do adaptador do seu gênero, e nenhum abre um WebSocket próprio.

## 1. Como é hoje (v0, sem número de versão)

Fotografia histórica do v0, tirada antes do espectador nativo do backend #274 (etapa 47), que ainda está em revisão. Quando ele entrar, esta seção não é atualizada: o v1 abaixo é que descreve o espectador para todos os jogos.

Conferido no `develop` do backend (`GameSalaServiceImpl`, `GameSalaSnesProtocolo` e `GameSalaWriteController`) e do frontend (`ClienteSala.ts`, `useSessaoSnes.ts` e `Espelho.ts`) em 29/12/2026.

### Entrada na sala

| Passo | Como |
| --- | --- |
| Criar | `POST /api/v1/nord-tool/games/salas` devolve o código de 4 letras e o bilhete |
| Entrar | `POST /api/v1/nord-tool/games/salas/{codigo}/entrar` devolve um bilhete novo |
| Listar | `GET /api/v1/nord-tool/games/salas` (salas nativas) e `GET .../salas/snes` |
| Conectar | WebSocket com o bilhete, que vale 60 s; quem cai pede um bilhete novo e volta para a mesma vaga |

### Duas famílias de mensagem no mesmo servidor

**Família nativa** (os jogos do NordTool):
- **Autoridade:** a vaga 0 é a tela que hospeda. As vagas de 1 a 7 são os celulares.
- **Celular para a tela:** `entrada` e `sinal`. O servidor repassa à vaga 0 com o número da vaga; o `sinal` é a negociação WebRTC do Espelho.
- **Tela para os outros:**
  - `fase` (`emPartida`);
  - `todos` (difusão);
  - `para` (uma vaga);
  - `fechar`.

  O servidor entrega `todos` e `para` aos celulares como `host`.
- **Comuns:** `ping`/`pong`, `sair` e `erro`.

**Família SNES** (emulador online):
- **Autoridade:** o líder (`lider()`) pode mudar.
- **Vagas:** até 4 jogadores e 12 espectadores.
- **Mensagens:**
  - `snes-pronto`;
  - `snes-presente`;
  - `snes-comecar`;
  - `snes-entrada`;
  - `snes-quadros`;
  - `snes-pulso`.
- **Relógio:** opcional, no servidor.
- **Estado:** pode recomeçar de um estado salvo (`/snes/restaurar`).

### Limites aplicados pelo servidor

| Limite | Valor |
| --- | --- |
| Vagas por sala nativa | 8 |
| Salas abertas | 500 (32 com estado) |
| Mensagem do celular | 8 KB, 90 por segundo |
| Mensagem da tela (quadros do Espelho pela sala) | 48 KB, 400 por segundo |
| Mensagem SNES | 1 KB |
| Sala ociosa | fecha em 5 min |
| Duração máxima | 6 h |

### O que falta no v0

- **Sem versão:** uma tela nova com um celular velho falha calada.
- **Duas famílias com regras diferentes:** espectador só existe no SNES, e o líder só muda no SNES.
- **Autoridade fixa:** o servidor não decide nada da partida, só repassa. Jogos de turno com mão secreta dependem da tela não vazar a mão (etapa 43).
- **Estado em memória** (`HashMap` no serviço): a sala some quando o servidor reinicia (etapa 39).

## 2. Contrato v1

### Envelope

Toda mensagem é um objeto JSON com `v` (versão do contrato) e `t` (tipo):

```json
{ "v": 1, "t": "entrada", "d": { } }
```

- **Versão diferente da do servidor** (`v` maior que a suportada): o servidor responde `erro` com `codigo: "versao"` e fecha a conexão. Quem recebe mostra "Atualize a página para jogar nesta sala".
- **Versão malformada** (`v` que não é inteiro positivo, como `"1"`, `1.5`, `0`, negativo ou nulo): `erro` com `codigo: "versao"` e a conexão fecha, igual à versão maior. Não é tratada como v0.
- **Versão menor que a da sala:** quando a sala nasceu em v1, uma mensagem v0 (sem `v`) nela é recusada com `codigo: "versao"`, porque a sala não muda de versão no meio. Salas v0 seguem aceitando v0 até a migração terminar.
- **Mensagem sem `v`:** é tratada como v0 durante a migração, enquanto o servidor aceita os dois. Os jogos migram um piloto por vez; quando nenhum usar v0, o servidor deixa de aceitá-lo.

### Abertura

1. O cliente conecta com o bilhete e manda `ola`:

   ```json
   { "v": 1, "t": "ola", "jogo": "four-colors", "modo": "online", "papel": "jogador", "versaoJogo": "64" }
   ```

2. O servidor responde `boasvindas`:

   ```json
   { "v": 1, "t": "boasvindas", "vaga": 2, "papel": "jogador", "autoridade": "host", "anfitriao": 0, "limites": { "mensagem": 8192, "porSegundo": 90 } }
   ```

3. Se o `versaoJogo` da pessoa não for o da sala, o servidor responde `erro` com `codigo: "versao-jogo"`. A lista de salas (etapa 41) já filtra por versão.

### Papéis e vagas

| Papel | Vaga | Pode mandar |
| --- | --- | --- |
| `anfitriao` | a vaga que hospeda (0 nos jogos nativos) | `estado`, `para`, `fase`, `fechar`, `transferir` (etapa 42) |
| `jogador` | 0 a 7 | `entrada`, `acao` (turno), `sinal`, `sair` |
| `espectador` | nenhuma, até 12 por sala | só `sair` e `ping`; recebe o que é público |

O espectador passa a valer para todos os jogos, não só para o SNES. Ele entra numa vaga na rodada seguinte (etapa 47).

### Autoridade

| Valor | Quem decide | Uso |
| --- | --- | --- |
| `host` | a tela ou o anfitrião simula e manda o estado; o servidor repassa e aplica limites | arena, corrida, FPS, cooperativo |
| `servidor` | o servidor valida a vez e a ação e guarda a informação privada | cartas, tabuleiro e turno |
| `local` | cada um simula; o servidor só sincroniza o placar | ritmo |

A sala guarda a autoridade quando é criada e não troca no meio da partida.

**Autenticação e autoridade por sala:** o bilhete de uso único (60 s, preso à pessoa que o recebeu) é a única forma de abrir o socket, e o papel vem do servidor no `boasvindas`, nunca do `ola`. Quem não tem o papel não manda a mensagem dele: um `jogador` que manda `estado` ou um `espectador` que manda `entrada` recebe `erro` com `codigo: "invalida"`, e o servidor não repassa.

**O que fica sempre no servidor, em qualquer autoridade:** economia (saldo, prêmio, compra), ranking, conquistas e checkpoint de progresso. Mesmo no Wilddraw, em que o anfitrião simula o combate (`host`), o anfitrião só manda o resultado da rodada; o servidor confere e grava o saldo, o ranking e o checkpoint. Valor desses itens vindo de cliente nunca é aceito (etapa 48).

### Mensagens canônicas

| `t` | Sentido | Conteúdo |
| --- | --- | --- |
| `ola` / `boasvindas` | abertura | acima |
| `vagas` | servidor para todos | lista de vagas com nome, avatar, conectado e bot, mais os espectadores |
| `entrada` | jogador para a autoridade | estado do controle (o último coalescido, com sequência, como o canal direto da etapa 29) |
| `acao` | jogador para o servidor | jogada de turno (carta, peça), com número da rodada |
| `estado` | autoridade para todos | parte pública do estado, nunca a mão nem a frota de ninguém |
| `privado` | autoridade para uma vaga | só o que é daquela vaga (a mão, por exemplo) |
| `sinal` | jogador e anfitrião | negociação WebRTC do canal direto |
| `fase` | anfitrião | `espera`, `jogando`, `pausa`, `fim` |
| `sair` / `fechar` | jogador / anfitrião | saída e encerramento |
| `ping` / `pong` | todos | manutenção e medida de latência (etapa 30) |
| `erro` | servidor | `codigo` estável (`versao`, `versao-jogo`, `cheia`, `limite`, `vez`, `invalida`) e texto em português |

### Adaptadores por gênero

Cada jogo declara o gênero no catálogo e usa o adaptador correspondente, que monta as mensagens acima. Nenhum jogo fala direto com o WebSocket.

| Gênero | Autoridade | Modelo de rede | Telas (etapa 34) |
| --- | --- | --- | --- |
| Cartas, tabuleiro e turno | `servidor` | mão privada por vaga em `privado`; `acao` validada pela vez | privada ou híbrida |
| Arena local | `host` | multitap primeiro; online com interpolação do estado | compartilhada |
| Corrida e FPS | `host` | `entrada` por tick, predição do próprio jogador e reconciliação (etapa 44) | compartilhada ou split |
| Cooperativo | `host` | bots preenchem quando escolhidos; reviver por proximidade | compartilhada |
| Ritmo | `local` | relógio de cada um; placar sincronizado por `estado` | compartilhada |
| Emulador (SNES) | `host` com líder | as mensagens `snes-*` passam a ir no envelope v1 como `entrada` e `estado`, sem mudar o conteúdo | compartilhada |

O emulador entra como mais um adaptador. Assim o NordGames tem uma família de sala só, e o SNES deixa de ser uma exceção com regras próprias.

### Privacidade

- Mensagem `estado` nunca leva informação privada: mão, frota, inventário, saldo de outra pessoa, credencial, bilhete ou qualquer identificador de sessão. Na autoridade `servidor`, o servidor monta o `estado` público a partir do estado completo. Na autoridade `host`, o adaptador do jogo separa o público e o privado antes de enviar.
- **Teste de privacidade antes de ligar cada adaptador:** um cliente de fora da vaga recebe uma partida inteira e o teste confere que nenhuma dessas chaves aparece em `estado` nem em `vagas`. Adaptador sem esse teste não é ligado.
- O piloto de rede (etapa 49) repete isso com o pacote de um terceiro: nenhuma carta secreta pode aparecer nele.

## 3. Do contrato às próximas etapas

| Etapa | O que o contrato precisa dela |
| --- | --- |
| 39 Salas que não somem | estado da sala fora da memória; `boasvindas` devolve a mesma vaga depois de reinício |
| 40 Entrar por link | o link leva o código; convidado com apelido e avatar entra como `jogador` ou `espectador` |
| 41 Lista de salas | lista com jogo, versão, ocupação, latência e autoridade |
| 42 Ciclo de vida | `transferir` do anfitrião; sala vazia fecha em 5 min (já é assim no v0) |
| 43 Turnos e informação privada | autoridade `servidor` para os jogos de cartas |
| 44 Tempo real | `entrada` por tick com sequência; reconciliação no adaptador de corrida e FPS |
| 46 Presença e bots | vaga reservada por 60 s com bot no lugar (`vagas` mostra `bot: true`) |
| 47 Espectador | papel `espectador` para todos os jogos |
| 48 Segurança e economia | os limites da tabela 1 continuam; saldo do Wilddraw só no servidor |

## 4. Decisões

- **Versão no envelope, não na URL:** o mesmo socket atende v0 e v1 durante a migração, sem um endpoint novo por versão.
- **Autoridade por sala, escolhida pelo gênero:** cartas precisam do servidor para não vazar a mão; corrida e FPS precisam do host para ter resposta rápida.
- **Espectador para todos:** hoje só o SNES tem espectador; com o contrato, qualquer jogo ganha espectador sem código próprio.
- **SNES como adaptador:** o protocolo de quadros do emulador continua o mesmo por dentro, só muda o envelope.
- **Proposta, sem implementação:** este v1 é a proposta aprovada tecnicamente como documento. Nenhum adaptador está ligado; cada um entra com os testes de versão, papel e privacidade desta página.
