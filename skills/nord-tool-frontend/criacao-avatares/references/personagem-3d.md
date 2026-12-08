# Do bloqueio ao movimento

## Forma e topologia

1. Bloqueie cabeça, tórax, pelve, mãos e pés por massas. Reveja perfil e 3/4 a cada alteração de proporção. Se a roupa está comprimindo a silhueta, resolva a forma primeiro.
2. Modele detalhes úteis à distância de uso. Priorize fluxo de arestas em pálpebras, contorno labial, ombro/axila, cotovelo, quadril e joelho. Áreas rígidas ou pouco visíveis toleram densidade menor. Mantenha retopologia de trabalho antes da triangulação de export; não refaça ordem de vértices depois de consolidar morphs sem migrá-los e testá-los.
3. Separe partes rígidas (acessório, botão, óculos) de deformáveis (corpo, roupa, cabelo articulado). Avalie boca por dentro se houver abertura; cheque pálpebras e linha dos dentes em todos os ângulos. Ocultar malha corporal sob roupa exige verificar outros visuais ou equipamentos que reutilizem o mesmo corpo.
4. Use materiais que o destino suporte. Trate UV, texturas PBR e bake como decisões gerais de modelagem; para o personagem, confira tom de pele em pelo menos dois fundos e duas iluminações, reflexo dos olhos, opacidade do cabelo e rosto sem textura de maquiagem.

## Rig, pesos e expressões

- Defina unidade, eixo, escala, pivot e pose de referência. Use A-pose ou T-pose conforme exportador, plataforma e libraria de movimentos; registre a escolha. Não aplique transforms aleatoriamente depois do bind. Separe ossos de controle e de deformação; exporte a deformação e bake controles/constraints quando o destino não os reproduz. Em um personagem novo, [Rigify](https://docs.blender.org/manual/en/latest/addons/rigify/index.html) ajuda a montar controles; não adote um rig novo quando a base existente atende.
- Comece pesos automáticos quando útil, nunca como aceite. Inspecione vértices sem peso, pesos de extremidades em ossos errados, escala de osso, espelhamento e normalização. Limite influências conforme importador/plataforma, sem aplicar teto presumido. A cada ajuste, repita o teste com roupa e acessórios ativos.
- Teste braço acima da cabeça, cotovelo/joelho próximos a 90° quando a anatomia pedir, agachamento, giro de punho/cabeça e cruzamento de braços conforme repertório. Não aceite pele atravessando roupa, joelho invertido, axila em ponta ou volume que “derrete”. Para uma das poses difíceis, compare quadro lado a lado com referência.
- Morphs/shape keys: mantenha pose base neutra; descreva nomes/semântica e quais podem combinar. Teste piscar bilateral e isolado, sorriso, boca aberta (e visemas apenas quando há áudio), assimetria e neutro. Valide combinações, especialmente piscar + sorriso e vogal + movimento de cabeça. Se anatomia incluir dentes, língua ou olhos independentes, evite colisões e duplicação do mesmo movimento entre osso e morph.
- No glTF, confira se foram exportados os canais e nomes necessários. Comportamento resolvido por constraints/drivers na origem pode precisar virar keyframes ou lógica de runtime; confira no arquivo, não pelo nome da Action.

## Movimento e retarget

Faça uma ação por intenção (descanso, ocorrência, gesto, locomoção etc.); descreva nome estável, duração, loop ou disparo único, root motion ou in-place e destino ao terminar. Defina poses-chave, ritmo e recuperação. Plante os pés em clipes com contato: olhe a trajetória do tornozelo, da pelve e o drift entre quadros, não só o primeiro/último frame. Em loop, revise a junção e continuidade de velocidade, não apenas igualdade geométrica.

No retarget, alinhe mapas de ossos, eixos e rest pose; confira diferenças de proporção, altura da pelve, contato dos pés e torção de mãos. Faça bake do clipe corrigido para a fonte de entrega. Comece por um clipe difícil, não pelo mais fácil. Escale deslocamentos conforme intenção: não aplique deslocamento duas vezes no root e no controlador. Registre origem e licença de cada clipe.

Use máquina de estados pequena no app: por exemplo Idle → Gesto → Idle. Defina interrupção, duração do crossfade, limite de repetição e o que acontece ao mudar de tela ou reduzir movimento. Rode sequência com clipe de corpo e expressão simultâneos para detectar tracks brigando. Elementos decorativos não devem bloquear clique, foco ou leitura.

Fontes: [Blender: glTF e animação](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html), [Blender: Rigify](https://docs.blender.org/manual/en/latest/addons/rigify/index.html), [Blender: shape keys](https://docs.blender.org/manual/en/latest/animation/shape_keys/introduction.html), [VRM humanoid e expressions](https://vrm.dev/en/vrm1/).
