# E169 — Usurper: base e direção

Reserva [#656](https://github.com/nord-center-org/nord-center-infra-agent/pull/656) integrada `eae6bc855bc3d0dc559dce6adc79a57cbadc0cf4`. Base executada FE `1d68360f81b2a4b622398fcc73bca2ce7d76901c`, cinco blobs iguais Develop `9cb3ca7` e pin `53982de`: CenaUsurper a556afe5278e569a52d1b8db8f78913df8b518d4, tela e0ec9ab1abff0fe1a03fc16c2ec182cc6b085566, motor c75f586b65911051c5505fb48a83c1aafb829e5e, regras 2f4944fce41ae2c6927f05b3bb65d5baf4e19f1a, teste 815f816807fb9363c205f61b8089d1e496c2a7a1. ID estável `coroa`, sem mudança executável.

## Congelar regras e direção
- 1–8 vagas: solo força 20 moedas em 60s; Coroa 90s (tocar transfere posse, proteção 60 ticks, portador mais lento, maior tempo de posse vence, empate sem vencedor); Pega-Pega bomba a cada 20s elimina o portador, transfere para sobrevivente sorteado, último vence. Pulo/duplo, investida, descida da plataforma e pisão com atordoamento. Castelo/Floresta/Nuvens, arena 24×14 e plataformas fixas, câmera de lado.
- P2: a ficha de blefe social com cartas, influência, contestação, ocultação de mão, 3–6, papéis, progressão de títulos/brasões e outros modos diverge do jogo entregue; fica como proposta, sem substituir Coroa/Pega-Pega. Quantidade de tempo, bot e preferência do usuário mantidos.
- Direção: torre vertical e céu por arena, coroa dourada com contraste, bomba e pavio legíveis, moedas e transferências ligadas a eventos, sinais de proteção/atordoamento; arte própria e silhuetas distintas. E171–174 refinam luz, material, movimento/efeitos/som sem modificar hitbox ou regras; E175–176 verificam posse com 8 e rede/físico.

## Lacunas reproduzidas
1. HUD de todos como P1…P8, nomes das vagas não usados. Fonte do placar pequena no retrato (área 382×223 com viewport 390×844). Preservar enquadramento integral/câmera de lado; E170 corrigir rótulos e legibilidade sem ocultar perigo, E173 polir câmera/animação.
2. Perda de GPU ativa fallback 2D e estado intacto, mas após restaurar ficou permanentemente em 2D (mobile/desktop). Inicialmente sem GPU fallback funciona; E170 recuperar mesma partida e adequar caps NordRender ao redimensionar. Slot motor novo válido no GPU/fallback.
3. Evento moeda emite x=-99 depois de marcar remoção (fixture jogador 1,5); motor usa jogador em vez da coordenada real do item para faísca. Corrigir evento/posição sem alterar escore e RNG. 
4. `placar().tempo` usa duração nominal de 90s também no Pega-Pega, mas partida 8 vagas naturalmente leva 140s. Fixture no tick 5401 ainda ativa, 4 vivos, próxima bomba tick6000. Corrigir indicação de próxima bomba, não cortar a partida. Pontuação por tempo sem bomba já é regra executável; não redefinir sem P2.
5. Não confundir prova de posse local com rede: replay 5400 ticks e soma de posse em 8 vagas verificada; rede/multitap/privacidade e físico na E175–176.

## Evidências
5/5 testes focais, 18/18 partidas naturais (3 arenas × 2 modos solicitados × 1/4/8, seed1945; 425 transferências,30 explosões,120 moedas,5175 pulos; 6/6 solo venceu). 8 vagas replay determinístico e soma de posse igual aos ticks com portador. [Matriz e fixtures](provas-e169-base/matriz.txt), [harness](provas-e169-base/ensaio-matriz.txt).
Chromium: seis pares arena/perfil (3 arenas × retrato/desktop) de 180 ticks, 18 resizes sem mudança de estado, slot novo idêntico em seis GPU e um fallback, perda GPU e restauração permanente 2D reproduzidas em dois perfis, sem GPU estado igual ao GPU, teardown sem pageerror. [Capturas](provas-e169-base/arenas-e-fallback.jpg), [log](provas-e169-base/browser.txt), [harness](provas-e169-base/ensaio-browser.txt). Não comprova FPS, aparelhos físicos, publicação ou correção da próxima unidade.
