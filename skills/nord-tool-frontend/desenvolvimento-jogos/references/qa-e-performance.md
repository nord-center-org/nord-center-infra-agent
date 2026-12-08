# Playtest, qualidade, desempenho e acessibilidade

## Matriz mínima; aumente conforme risco

| Nível | Exercite | Saída auditável |
|---|---|---|
| Regra sem render | Vitória/falha, disputa por itens, limites, sequência de ticks, cooldowns, pausa, migração de save | Testes com seed/entradas fixas, invariantes e casos extremos |
| Integração | Bindings, cenas, round-trip de save, render/áudio, pausa e retorno, inclusão/saída de jogador | Teste com caminho explícito; capture log sem dados pessoais |
| Web distribuível | Chromium desktop e Android real quando alvo; Safari/iOS físico quando alvo; rota, iframe se usado, retrato/paisagem, contexto de áudio | Teste automatizado de fluxo com Playwright + passadas reais; emulação não equivale a GPU, armazenamento ou touch real |
| Desktop | OS e classe de GPU prometidos; janela, fullscreen, Alt+Tab, controle real, escala DPI, desconectar/reconectar | Instalação limpa, rodada, save e reinício; confirme suporte só para plataformas testadas |
| Mobile nativo | Modelos, versões de OS e GPU, corte da tela, rotação, Bluetooth, modo offline, interrupção, energia e calor | Testar build de distribuição e histórico de upgrade com save realista; usar aparelhos, não só emulador |
| Playtest | Uma pessoa sem instrução, dupla com iniciação assimétrica, pessoa usando alternativas de acessibilidade quando pertinente | Obstáculos repetidos, tempo até primeira ação útil, taxa/contagem de conclusão, motivos de recomeço |

### Regressões que passam despercebidas

- Abra o jogo, termine uma rodada, pause/recomece três vezes; não deve sobrar ou duplicar listener, timer, música, joystick ou elemento WebGL. Saia e volte pela entrada real, não por reload de dev.
- Perder e recuperar foco enquanto há direção pressionada; cancelar um ponteiro; soltar botão fora da área; rotacionar e reconectar gamepad. A direção deve neutralizar e tocar novamente só por decisão do usuário.
- Em coop, troque dispositivos de jogador; explore canto/paredes, comandos simultâneos, derrota de um parceiro, retorno à sala, restart e handshake de nova sessão. Se houver bots, teste limites de decisão e descongelamento, sem honrar “estava visível no vídeo” como prova.
- Abra rede lenta/offline, falhe uma textura ou áudio; verifique mensagem recuperável e retry previsível. Abra save de versão anterior, save corrupto e sem persistência. Não use dados privados de teste no pacote.
- Visual: compare captura selecionada e overlays legíveis, inclusive brilho externo; testes de screenshot devem usar seed, viewport, densidade de pixel e condições fixas. Não rejeite variação esperada de GPU nem atualize baseline sem olhar.

## Meça o gargalo certo

Especifique alvo (por exemplo HTML5 Android intermediário), build/versão, viewport, GPU, rede e estado do cache. Meça rota fria e quente, cena típica e pior cena, e uma sessão ampla o suficiente para detectar aquecimento ou vazamento. Registre janela, repetições e quantis. Apresente baseline/resultado lado a lado.

| Métrica | Como usar |
|---|---|
| Do clique ao primeiro controle | Registre bytes antes de “jogável”, tempo frio/quente e custo de compilação/decode nos alvos. Meça a mediana e o pior caso observado; p95 só se a amostra permitir. Carregue fases e extras depois quando a experiência permitir. |
| Frame time, não só FPS médio | 60 Hz tem cerca de 16,7 ms por frame e 30 Hz cerca de 33,3 ms. Escolha alvo pelo jogo/aparelho; compare p95, travadas e duração, CPU/GPU e cenas. Em alvo 60 Hz, muitos frames acima de 16,7 ms pedem investigação, não um selo arbitrário. |
| Memória e temperatura | Compare sessão nova e várias trocas de cena; monitore textura decodificada, áudio e objetos/listeners vivos. Em mobile repita após minutos de uso sem confundir profiler com ambiente normal. |
| Jogabilidade | Tempo primeira ação útil, sucesso sem moderador, abandono, latência percebida e desvios reais (input/feedback/clareza). Combine contagem e observação; não invente metas sem baseline. |

Se GPU domina, examine resolução interna/DPR, sombras, pós-processamento, overdraw, materiais e custo de instâncias/visibilidade; se CPU domina, examine scripts/physics, churn de alocação, pathfinding, atualização de entidades e draw calls. Aplique perfil antes de decidir. Em 3D, distinga compressão de transporte e memória da textura decodificada; teste descompressão, fallback e geometria importada em aparelho real. Compare melhoria na mesma cena, não com cenário “facilitado”.

## Acessibilidade de jogo

- Menus com foco aparente, ordem coerente e caminho completo sem mouse quando há teclado; na Web, prefira controles HTML semânticos para menu/opções. Não use apenas a imagem do Canvas para expor instrução crítica: forneça texto/contexto acessível sem prometer que todo gameplay é compatível com leitor de tela.
- Ofereça remapeamento quando a interação exigir combinações complexas, alternativas a segurar/bater repetidamente, controle de tremor, movimento e flashes, ajuste de volume por categoria quando relevante e legendas para informação sonora. Não dependa apenas de cor, estereofonia ou vibração.
- Teste brilho/contraste, fontes, redução de movimento, corte de viewport e leitura de ícone sem cor. Registre o que passou e o que não foi avaliado. [Xbox Accessibility Guidelines](https://learn.microsoft.com/gaming/accessibility/guidelines) ajudam a formular testes de jogo; [WCAG 2.2](https://www.w3.org/TR/WCAG22/) orienta a interface web aplicável; não use o checklist como selo.

Fontes complementares: [Playwright Emulation](https://playwright.dev/docs/emulation), [Chrome Performance](https://developer.chrome.com/docs/devtools/performance/).
