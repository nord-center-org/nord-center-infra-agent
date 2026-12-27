# Arquitetura, simulação e controles

## Escolher motor por perfil

| Perfil | Comece olhando | Aceite o tradeoff |
|---|---|---|
| Minigame simples no portal | Canvas 2D/TypeScript ou a stack existente | Menos peso e integração fácil, mas não reimplemente física, edição e pipelines se a complexidade já exige motor. |
| 2D browser-first com cenas, sprites, input e física | Phaser | Web nativa, menos atrito de hospedagem. Não espere um pipeline 3D ou export desktop/mobile nativo igual ao de um motor dedicado. |
| Muitos sprites, motor próprio de regras existente | PixiJS | Renderização; sistemas de gameplay, física e fluxo do jogo continuam sob sua responsabilidade. |
| 3D interativo web, integração com app | Three.js ou Babylon.js | Three exige montar regras, física, editor e ciclo conforme necessidade; Babylon inclui mais infraestrutura, com APIs e peso próprios. Teste glTF, GPU e cold start. |
| Jogo autônomo 2D/3D ou cross-platform com editor | Godot | Bom para produção orientada a cenas; para web, prove export, renderizador, áudio, suporte do dispositivo e requisitos de hosting no destino. Confirme limitações da versão: os fluxos de .NET/C# e threads não equivalem às outras plataformas. |

Quando indeciso, use o mesmo microteste no(s) finalista(s): carregar cena pequena, iniciar por toque, jogar 30 s no alvo mais fraco, perder foco e retornar, recarregar um save e subir preview no mesmo host da entrega. Compare tamanho inicial, frame time, complexidade de manutenção e distribuição, não só uma captura de tela.

## Separar camadas

- **Domínio:** estado mínimo/comandos/resultados. Descreva enum ou máquina de estados para boot, menu, jogando, pausa, fim, erro. Use relógio de simulação separado do tempo de interface, áudio e rede.
- **Entrada:** mapeie dispositivos para ações semânticas (Mover, Confirmar, Pausar), separando ação mantida e pulso de primeiro pressionamento. Render/áudio consomem eventos, não decidem quem vence. Eventos de um tick não podem disparar o áudio repetidamente durante render ou replay.
- **Simulação:** para regras sensíveis, use passo fixo, entradas por tick e interpolação visual quando necessário. Limite recuperação após aba suspensa; pause explicitamente ou retome por snapshot, não execute minutos de ticks atrasados. FPS não é frequência da regra. Seeds, versão e sequência de comandos permitem replay dentro do envelope testado; ponto flutuante e motores de física podem impedir determinismo entre plataformas.
- **Colisão:** defina máscara de quem detecta/solidifica, teste paredes/cantos/diagonais e sobreposição inicial. Movimento rápido precisa de detecção apropriada (por exemplo sweep/CCD disponível no motor) se testes mostrarem atravessamento. Resolver spawn, movimentação, colisão e eliminação por ordem documentada. Teste empate, invulnerabilidade ou cooldown sem timers de parede.
- **Save:** formato com versão, validação de valores, migração e recuperação de corrupção; mantenha opção de jogar sem persistência se o navegador negar armazenamento e informe a limitação. Não use localStorage como única garantia de progresso crítico: teste quota/recusa, modo privado e mudanças de origem. Não salve cada frame.
- **Conteúdo:** arquivos com identificadores estáveis, tabelas editáveis e validação de campos/referências; não embuta strings de UI em mapas. Use asset manifest e formatos que mantenham edição (fontes originais separadas de exports).

## Input e multiplayer

- **Teclado:** não capture toda tecla no site; só para a superfície de jogo ativa e sem quebrar Tab, formulários e atalhos do browser. Limpe estado em blur/page visibility, sem registrar ações duplicadas após retorno. Teste ghosting em combinações físicas se houver coop no mesmo teclado.
- **Touch:** use pointer por ID, captura quando apropriada, libere em up/cancel/lost capture, cuide de safe area iOS e do menu do navegador. Aplique touch-action apenas na superfície que exige controle, preserve zoom/rolagem no restante. Normalize diagonal se não for uma vantagem intencional; trate zona morta, curva e limite de magnitude. Teste polegar em joystick e botão simultâneos, dedo saindo do controle e orientação mudando.
- **Gamepad:** colete estado durante o frame de input; trate conexão, desconexão e remapeamento, dead zone e índices sem supor que o controle 0 seja sempre jogador 1. Convide cada participante a escolher dispositivo/pressionar uma tecla, troque ícones sem depender da variante do hardware e teste controle real.
- **Coop local:** uma associação entrada → jogador, política de reconexão, câmera (compartilhada ou dividida), obstáculos para separar jogadores, regras de entrada no meio e saída. Modo solo é um caminho diferente; não pressuponha que duplas e solos tenham a mesma dificuldade.
- **Online, se pedido:** delimite sessão, latência, reconexão, host/servidor e custo antes de investir. Para competição mantenha autoridade no servidor e valide entradas; faça cliente apresentar previsão/interpolação quando justificar. Teste em ambiente controlado atraso, perda, reorder, reconexão e cliente com build divergente. Não exponha segredos, dados privados, chat ou telemetria de jogadores sem finalidade/controles definidos. Replays determinísticos, rollback e lockstep são escolhas condicionais, não receitas universais.

Referências: [Godot export web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html), [Phaser Input](https://docs.phaser.io/phaser/concepts/input), [MDN Gamepad](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API), [Pointer Events W3C](https://www.w3.org/TR/pointerevents3/), [Godot interpolation](https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html).

## Interface de combate mobile (padrão Nord Games)

- A partida ocupa toda a área útil da viewport dinâmica, nos dois sentidos de orientação; não reduzir o jogo a um retângulo 16:9 dentro de uma página com título, margens e rolagem. Ajustar a câmera e a área de interação à proporção real sem esticar personagens. Preservar a visão do jogador e os limites do mundo.
- Joystick analógico (fixo ou dinâmico, conforme preferência) e botões de ação são camadas por cima do cenário, sem bandeja opaca. Expor controle de opacidade ajustável, com persistência da preferência no aparelho, valor padrão legível, contraste e área de toque preservados. Respeitar safe areas e permitir toque simultâneo.
- HUD enxuto por cima do jogo: tempo/objetivo, onda atual, inimigos restantes, vida e recompensas da partida. Evitar duplicar título e informações; indicadores não devem bloquear movimento, nem sobrepor a engrenagem.
- Escolha de poderes centrada sobre a arena com cartas lado a lado mesmo em retrato, ícones grandes e artes originais reconhecíveis por habilidade. Não esconder escolhas atrás do joystick; manter textos legíveis, seleção por toque, teclado e gamepad, e animações com custo de renderização baixo. Pausar a simulação quando o design exige escolha sem prazo.
- Progressão procedural deve preservar capítulos desbloqueados, seed, identidade e bioma; gerar conteúdo novo só quando avançar, sem substituir o cenário a cada onda. Validar migrações de saves e repetição de capítulo anterior sem regredir o progresso. Sorteios de combate no motor determinístico, separado de animação/apresentação e compatível com versões de replay.
- Aceite obrigatório: testar partida e modal de escolha em 390×844 e 844×390 (ou viewports equivalentes), ajuste de opacidade e input multitoque, pausa/retomada, ausência de rolagem e recortes, e confirmar em aparelho físico antes de afirmar compatibilidade APK.
