# Direção visual dos avatares da Central

A régua é um **personagem cartoon 3D de corpo inteiro em um escritório de obra isométrico**, com acabamento de miniatura. Não confundir com o avatar 2D do perfil: aquele é um retrato exportável, não um atalho para produzir ou animar o elenco da Central.

## O que reproduzir

- **Rosto e identidade:** silhueta de cabelo, sobrancelhas e olhos legíveis no plano do escritório. Rosto e cabelo com volumes definidos, e não só volume genérico coberto por uma foto; olhos, óculos e acessórios importantes devem continuar coerentes de lado. Colete não identifica uma pessoa.
- **Corpo e detalhe:** cabeça e mãos estilizadas sem perder articulação; tecido, faixas refletivas e calçados devem ser distinguíveis. Evite textura que pinte braço no tronco, manchas remanescentes do fundo e tiras de geometria saindo dos punhos.
- **Escala e cena:** todos vivem no mesmo mundo e usam a mobília de verdade: pés no piso, quadril no assento, mãos no tampo ou junto ao teclado. A altura se mantém ao trocar pose ou mudar da cena para a ficha. Use vista isométrica com profundidade clara, luz quente de janela e sombras de contato. Madeira, metal, tecido e colete têm materiais com respostas diferentes à luz.
- **Atuação:** postura legível em observação, sentado no PC, trabalhando em equipe e andando. Faça transições e contato com o chão; animação é deformação do personagem, não uma imagem deslizando, nem escala oscilando para simular movimento. Sem efeito de movimento excessivo quando reduzido nas preferências de acessibilidade.

## Porta de aprovação: um personagem antes do elenco

1. No mesmo viewport e câmera usados na Central, capture frente, 3/4, perfil, sentado digitando e uma passada. Compare rosto e silhueta também em close e não use só render com ângulo favorável.
2. Use uma cadeira e mesa da cena para a prova de escala. Observe a transição em vídeo: nenhuma mão atravessa mesa ou corpo; sem rasgos visíveis, pé flutuante ou mudança de tamanho. Ajuste modelagem e pesos antes de esconder com câmera.
3. Verifique GLB, textura, materiais, skin e poses no navegador. Validador sem erro **não** equivale a aprovado visualmente. Teste em tela menor e câmera padrão da Central: o personagem deve ser distinguível sem depender do nome ou roupa.
4. Não replique para o elenco até o piloto atender à referência visual e comportamental. Se falhar no rosto ou no volume, volte à modelagem e à textura. Se falhar só em uma pose, localize rig, pesos ou interação com o cenário. Não promover candidato de bancada por ter melhorado uma métrica isolada.

Ao entregar, diga se é **referência**, **modelo**, **personagem animado em prévia** ou **resultado integrado**. Nunca mostre uma renderização estática como se fosse o personagem rodando no NordTool. A referência visual pode ficar em espaço privado; não inclua fotos pessoais ou imagens de terceiros no repositório por padrão.
