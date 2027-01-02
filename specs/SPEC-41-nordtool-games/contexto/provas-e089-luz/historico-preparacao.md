# E089 - Caos: luz e clima, preparação visual

Reserva infra #504, base do candidato E088 62f441a3b0eb0db753a599ad05e1e41577a92c50. Stack local também reaproveita exatamente os arquivos do candidato E014 969654a (commit f0b39cb), correções de descarte dos passes/targets e restauração do framebuffer para fallback. Candidato preservado em test-spec-41-e089-caos-luz-prep, head f9f37a55eaaa3a8ffe3bf5bc177786509f78e12a. Não promove E014/E088/E089 nem publica no Develop.

## Direção e limites

- Centro ensolarado, Porto nublado e úmido, Cidade à noite com paleta fria e iluminação pontual autoral. Janelas e postes instanciados, faixas de rua, reflexos luminosos estilizados no asfalto; não são espelhos da cena, ray tracing nem chuva física. As fachadas, carros, árvores e silhuetas continuam primitivas da base e serão modeladas em E090.
- Janelas determinísticas por fachada, sem RNG da partida, sem colisão nova; postes decorativos não sólidos. Descarte de instâncias, materiais, texturas e sombra; janelas substituídas na troca da cidade, sem acumular.
- NordRender com orçamento/escala dinâmica, sombras e pós por perfil, medição de 3 s sem contar primeira retomada da aba; baixa retira pós/sombra/reflexos, não ruas, veículos, marcações ou conteúdo do jogo. Brilho alto moderado após inspeção. Nenhum ativo externo, custo ou alteração de regras.

## Evidência

- Focal 18/18 incluindo E014 pós/fallback, duas provas das janelas/luz e Caos; revisão independente encontrou descarte e retomada da aba, saneados e re-aprovados. Não contar a E014 como entregue.
- Chromium/WebGL software, mesma semente 93, Fuga 1 humano simulado + 1 bot, ticks 135 e 270: seis casos (3 cidades × alta 960×540/baixa 390×844), capturas distintas, placar 176 s e 45 pts das duas vagas, sem pageerror. 45 chamadas de frame: alta 9.175/7.646/6.037 ms e baixa 2.878/2.816/2.472 ms (inclui Playwright, resoluções diferentes; não são FPS físico nem comparação de desempenho). Three sinaliza fallback PCF no perfil alto, sem travamento.
- Capturas noturnas conferidas visualmente: base sem iluminação de fachadas; depois janelas e postes iluminados, asfalto escuro, faixa e reflexo moderado ao alto, sem glow excessivo. A baixa mantém leitura e HUD sem pós/reflexo. Hashes SHA-256 seed 93, tick 135: base desktop 6103CB97AFE1FBB58A714362D5C98799D34873B4A147F08A7A9CAD1B95DCA57D; alta CBE2895DFF0F9796C4A0D9DD35FD0BD982FBB708F570F49013124E3AA2028051; baixa AA05FC98D868617C1A136D3EEA101092933BC05CF181F24098C20B273279E0CA.
- Gate integral final 1.750/1.750; lint 0 erros (10 avisos preexistentes), build/orçamento games verdes, Gitleaks 0. Aceite E089 depende E088, fila frontend, três aparelhos escolhidos, captura e FPS reais na mesma semente; não concluir por captura de software. E090/E091 ainda faltam modelos, acabamento e tratamento da câmera junto a edifícios.
