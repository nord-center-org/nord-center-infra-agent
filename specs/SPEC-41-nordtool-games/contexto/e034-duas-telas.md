# E034 — telas compartilhadas, privadas e híbridas

Base da prova: frontend Develop `73c8d93023fd3e17d6553ad85a02884641c6c6c0` (31/12/2026), com [#481](https://github.com/nord-center-org/nord-tool-frontend/pull/481) e [#494](https://github.com/nord-center-org/nord-tool-frontend/pull/494) já mesclados. Nenhuma alteração de código adicional necessária para esse aceite.

## Prova local

Chromium headless, WebGL SwiftShader, duas páginas (host 1100×750 e convidado 390×844 com toque simulado). O host instanciou `MolduraPartida`, `fabricaDoMotor` e `ClienteSala`; convidado abriu `GamesControle` e `TelaEspelho`. Relay WebSocket e ingresso de QA interceptados, sem conta real: não é prova de transporte de produção, TV ou telefone físico. Em cada jogo o controle hospedado recebeu a seta direita do convidado e o número do quadro avançou; sem `pageerror`, erro WebGL ou rolagem horizontal.

| Jogo | Privacidade e desenho | Quadros antes → depois | Híbrido | SHA-256 PNG convidado |
|---|---|---|---|---|
| Four Colors (`cartas`) | Três testes: mão alheia mascarada, mão própria visível, campo 390×844 | 51 → 66 | Configurações → só controle → jogo novamente | `88b209a96d5ebcae0dce3b67f6066f234aa84ccc7ae4061591148edfa6f5fff0` |
| Arkanoid | `vaga=1`, quadro sem `jogadores`; dois canvas 382×836; tela individual | 36 → 54 | Tela própria, sem exigir split | `44c7460ef790c0c054f382b8f9561f3c97988a6c7394a2b7098dbd757a214a96` |
| Kart | Protocolo `natal-v2`, campo 390×844 | 18 → 27 | Configurações → só controle → jogo novamente | `36d4844bd356c78ad5456ce342d86d54fdf91efe34deb6591ef9e74e871eb569` |

O modo compartilhado é a tela anfitriã; o privado é o quadro destinado à vaga, e o híbrido permite alternar controle com a própria visão. A divisão opcional na tela maior já está no código Kart (`kartNatalMotor.ts`, `telaDividida3d.ts`); `retangulosTelaDividida.test.ts` cobre divisões, dimensões inválidas e bordas. A prova física de TV com 2–4 pessoas pertence às etapas físicas posteriores, não é declarada realizada aqui.

## Repetição

1. No checkout do SHA indicado, usar Vite local e dois contextos Chromium; criar host com dois lugares (um local, um remoto), motor real e `onQuadros` encaminhando ao `ClienteSala`.
2. Interceptar o ingresso do convidado QA com a vaga 1 e relay WebSocket local; encaminhar apenas `para` destinado a essa vaga e entradas de volta ao host. Abrir a rota de `GamesControle` com código da sala de QA.
3. Para cada ID, aguardar o canvas e o primeiro quadro em fase `jogando`; verificar as propriedades de privacidade/protocolo indicadas. Enviar ArrowRight, confirmar entrada recebida no motor host e avanço de quadro. Conferir largura sem overflow e erros.
4. Para Four Colors e Kart, abrir Configurações, tocar Ver só o controle, confirmar canvas oculto; tocar Ver o jogo aqui e confirmar volta do canvas. Separar testes de dispositivo físico e falhas reais de rede.

Aceite solicitado: Four Colors, Arkanoid e Kart com duas telas. Evidência técnica local acima, sem alegar deploy ou validação de hardware novos. Reversão: nenhuma mudança de software; registro histórico pode ser revertido sem tocar nos jogos ou saves.
