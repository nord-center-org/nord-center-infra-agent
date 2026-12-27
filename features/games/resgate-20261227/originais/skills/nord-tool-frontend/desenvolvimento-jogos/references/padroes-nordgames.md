# Padrões de desenvolvimento NordGames

Preferências confirmadas por Nicolas na evolução do Wilddraw, aplicáveis como padrão quando não houver requisito específico do jogo.

## Plataforma e interface
- Abrir jogo a partir da biblioteca do NordTool, em tela cheia; sala automática no bastidor do NordTool, não repetir tela/botão de criação no hub.
- Layout ocupa viewport real em PC, retrato, paisagem e tablet. Topo/dock fixos e compactos; rolar somente a região de conteúdo. Testar safe areas e texto em linha sem corte.
- Até 8 jogadores quando o modo suporta; não forçar 4 jogadores, bots opcionais e naturais, tela privada por celular, espelho coletivo separado.
- Joystick analógico translúcido sobre o cenário, configuração de opacidade, fixo ou dinâmico e gamepad/teclado quando adequado.
- Em controles compartilhados, oferecer bases fixa, dinâmica e infinita, layout de toque configurável, sensibilidade, zona morta e opacidade. Detectar gamepad pelo primeiro movimento/botão efetivo, não pela mera conexão; preservar intensidade analógica, comandos mapeados e vaga. No modo automático, toque ou desconexão deve restaurar o controle virtual sem reiniciar a partida. Testar alternância com API simulada e, se disponível, controle físico.
- Configurações específicas de um jogo (biotipo, câmera, áudio próprio) ficam no hub/pausa desse jogo; preferências comuns de entrada continuam compartilhadas, sem duplicar ou perder valores antigos.
- Navegação e transições animadas, sem quadros antigos piscando. Carregamento com personagem natural, suporte de calcanhar/ponta, antecipação/inércia, sem prometer FPS físico por teste software.
- Todo menu pertence à identidade do próprio jogo; fontes, ícones e cenário coerentes. Não redesenhar capa/partes aprovadas incidentalmente.

## Simulação, arte e teste
- Separar simulação determinística, entradas, renderização, dados e rede. Validar posições/colisões de uma geração antes de exibi-la; base contínua sem elementos flutuantes, trajetos jogáveis e arte que não seja só troca de cor.
- Geração de biomas com identidade sólida, sementes reproduzíveis, silhuetas/estruturas/mobs exclusivos; refazer lote por lote, mantendo qualidade, com testes multi-semente e captura de cada família.
- Modelos cartoon 3D com variedade anatômica e materiais próprios, sem aparência de sólidos geométricos colados. Cada criatura/arma/poder tem movimento específico e resposta proporcional. Testar pé no chão, articulação, contato e legibilidade em partida real.
- Itens equipáveis precisam de ícones próprios legíveis em tamanho pequeno, coerentes com o modelo e material real (não apenas silhueta recolorida). Verificar slots vazios, modelo equipado de frente/costas e estados locomotores/ataque no visor e em partida. Registrar atlas otimizado, separar geometria do rig e preservar equipamento/receitas/recibos anteriores ao ampliar catálogo.
- Competição/eventos: regras iguais, equipamento neutralizado; classificação e prêmio só de resultados validados pelo servidor, nunca pontuação local como oficial. Testes de reconexão e integridade sem dados reais.
- Áudio original e licenciado conforme referência de áudio; volumes separados, vibração ajustável, limite de repetição. Não inventar ativo.
- Preferir progresso verificável x/y; testes locais ≠ publicação ≠ aparelho físico. Verificar regressões e build antes de integrar/publish. Não sacrificar qualidade ao aumentar a quantidade.

## Trabalho iterativo
- Questionário uma pergunta por vez com alternativa livre; registrar cada resposta e seu aceite no plano da feature e executar em lotes independentes. Mostrar o resultado no localhost durante a revisão. Não marcar concluído quando só existir modelo, mock, contrato ou plano.
- O Wilddraw tem diretrizes próprias completas em features/games/rodada2-implantacao.md. Exemplo: campanha infinita com uma única gravação automática por conta; isso não substitui os 5 slots dos demais jogos.

## Texturas procedurais para biomas
- Defina o motivo fisico exclusivo de cada familia (fraturas de gelo, veios minerais, musgo, madeira, sedimentos etc.), nao apenas nova cor. Use textura/material em coordenadas estaveis do mundo, deslocamento deterministico pelo seed e acabamento multi-escala com irregularidade organica. Preserve geometria, colisao, rotas e sementes aprovadas.
- Atlas reutilizavel por familia, mipmaps e amostragem com cache; nao gerar texturas a cada quadro. Fallback Canvas deve manter identidade visual, interpolar cores/raster continuo sem blocos artificiais e pintar base estatica reaproveitada. No Wilddraw, consulte texturasFamiliasWilddraw.ts e campoWilddraw2d.ts.
- Gate: motivos distintos inclusive em escala de cinza, contraste e periodicidade sem costura, repetibilidade por seed e variacao entre seeds; capturar cada familia no WebGL e no fallback, inspecionar visualmente e rodar partida real. Medir performance sem confundir headless com dispositivo fisico; nao aceitar variacao de qualidade em lotes grandes.
