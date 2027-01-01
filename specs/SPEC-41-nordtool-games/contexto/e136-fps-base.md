# E136 — Pixel Shot: base, diagnóstico e direção de arte

Reserva [#625](https://github.com/nord-center-org/nord-center-infra-agent/pull/625) integrada em `700745947760dc67251ad7615b718645b765258f`. Frontend Develop congelado em `e5d07cf2f2a9bf8dec84c3cc900ed97dcdb79261`. Unidade de diagnóstico, sem mudanças executáveis, saves, assets de jogo, Copa ou pin.

## Contrato preservado (P2)
ID `fps`, 1–8 vagas, quatro modos: mata-mata (10 abates ou 180s), captura de bandeira (3 capturas), rei da colina (60 pontos) e contra bots. Solo vira contra bots independentemente do pedido; em colina podem ser times; bots extras da arena não são vagas. Templo, Fábrica e Gelo. FPS para uma pessoa / vaga privada e vista de conjunto para multitap local; tiro assistido, recarga automática, quatro armas fictícias, slide e bunny hop. Colisão na grade 24×24, altura e cobertura, respawn 3s, pedestais voltam em 10s, placar e slot nativo. Não substituir por arena lateral ou inventar modos, economia ou classificação online sem P2 e validação do servidor.

## Provas
- 10/10 focais existentes (modos, limites, movimento, respawn, pedestais, bots). 36/36 ensaios determinísticos: 3 mapas × 4 modos × 1/4/8 bots médios, seeds 94/97/101; 36 encerrados até 10800 ticks, 1719 eventos de abate, 10 bots extras no pico, posições finitas dentro da arena e placar de exatamente n vagas, replay 3600 ticks idêntico. [Matriz](provas-e136-base/matriz.txt).
- Motor real Chromium GPU software: oito vagas QA, seed1945, três mapas × desktop 1280×800 multi e retrato 390×844 DPR2 (180 ticks); mais três execuções mobile FPS no início da partida, sem tick. 9/9 instâncias, 27/27 redimensionamentos preservaram estado serializado, 8 vagas no placar e zero pageerror no caminho normal; desmontagem sem canvas. Capturas representativas de base, não aceite visual definitivo nem física. [Capturas](provas-e136-base/).
```text
templo desktop 8 slots; 3 resizes state equal; teardown; zero pageerror 89291 1ac98555cd63de7560197d56f8b1597fc24eb68934cf88151268a93ea883ed3e
templo mobile 8 slots; 3 resizes state equal; teardown; zero pageerror 445815 239bc377001d56f738594d641aa65b31f83849eb1b2241f19c864c163f14cbe8
fabrica desktop 8 slots; 3 resizes state equal; teardown; zero pageerror 86934 14783e2758c0f65df29246c0cb67e1992c3cdcafa741992adbb7ab8521a02855
fabrica mobile 8 slots; 3 resizes state equal; teardown; zero pageerror 380101 0331ead35e3971b2683a02fe13a4541edf4176b364044f34d2adfe27d6e36f59
gelo desktop 8 slots; 3 resizes state equal; teardown; zero pageerror 83742 fa590ba9b13bd8c329dea5c7146d27ff2999102e2a3110ff77710b2b4c6dcccd
gelo mobile 8 slots; 3 resizes state equal; teardown; zero pageerror 412351 122c2095d54ed8e8d4b28e217d4e6fa0fb6619bc51fcec2590f25a96c7efa924
sem WebGL: Error: THREE.WebGLRenderer: Error creating WebGL context.
templo mobile-fps 8 slots; 3 resizes state equal; teardown; zero pageerror 25868 5e033dc6804317bcbc225e1ae288e79c28327347f7acbf8ae86765e5de1241c5
fabrica mobile-fps 8 slots; 3 resizes state equal; teardown; zero pageerror 27093 3e50bdf359a0f6282bbb98c9b570c26272c20ad86a2862cbf1c9c60e9de4de83
gelo mobile-fps 8 slots; 3 resizes state equal; teardown; zero pageerror 23606 b8f1326f29cef75f604ab8356efae8929aa0de281536702eecf89f7ed91ce054
sem WebGL: Error: THREE.WebGLRenderer: Error creating WebGL context.
```

## Lacunas e direção (E137–E142)
1. Reproduzido sem WebGL: `new THREE.WebGLRenderer` lança erro; motor não inicializa. Integrar NordRender/perfil adaptativo e fallback legível, testar paridade de estado e perda/recuperação, não alterar regras. 
2. Reproduzido: mesma seed 1945 gera alturas e pedestais idênticos nos três mapas; textura/tema só mudam cor e névoa. Capturas mostram blocos chapados, sem distinção arquitetônica. Direção: arena sci-fi original com identidade de templo, fábrica e gelo; superfícies próprias (Material Maker, ruído procedural, desgaste/oclusão), materiais e geometrias sem mudar grade/colisões, luz por perfil, contraste de equipe, elementos e sinalização únicos. LOD e instancing; preservar orçamento E003, gate E005, sem mídia externa.
3. Reproduzido: câmera geral recorta a borda da arena no desktop e retrato, atores sobrepostos e pequenos; FPS retrato grande área de céu, arma de caixa básica e sem identificação no mundo. Refinar enquadramento E140 e modelos E139, mostrar nome real sanitizado e identidade de bots, resolver oclusão. Não confundir motor isolado com tela completa Moldura.
4. Código: chama três perfis de tema mas usa renderer direto; `desenhar` tem aleatoriedade visual e efeitos transitórios, sem medição de frame física. `aplicar` valida arrays, sem prova de servidor/autoria; rede, entradas, subtelas e proteção de ranking são E142. Nenhuma câmera do aparelho usada nos fontes do jogo. Máscara de dano permanece visível após eliminação até decair (captura retrato tick180); revisar HUD/experiência em E137/E140.
5. Não há mudança na Copa, código base idêntico à Develop. Sem prova de rede, controles físicos ou FPS dos três aparelhos. Não considerar aceite E143 antes das demais entregas e captura aprovada pelo Nicolas.
