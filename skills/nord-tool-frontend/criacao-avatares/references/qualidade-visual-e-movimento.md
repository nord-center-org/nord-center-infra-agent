# Qualidade visual e movimento — Central da Equipe

## 1. Escolha a intervenção antes de regenerar

- Compare o GLB atual com o retrato aprovado e, se existirem, com as vistas originais de frente, 3/4, perfil e costas. Preserve rosto, cabelo, idade aparente, roupa e proporções do *mesmo* personagem. Foto do ambiente é referência de câmera/luz, não fonte para projetar sobre a malha.
- Se só a roupa, o rosto ou o verso estiverem borrados, mantenha a forma e o rig que já funcionam. Refazer a geração só se a silhueta ou a topologia for a causa. Não projete face, listras ou faixas refletivas da frente nas costas. Sem vista traseira fiel, use o material/base da região ou acabamento pintado, não uma segunda face ou detalhes inventados.
- Quando houver arte de origem em alta resolução, recorte-a uma vez e use-a diretamente. Só aplique o ampliador local na fonte pequena; ampliação não recupera identidade. Inspecione o rosto, a borda do colete e o cabelo a 100% para rejeitar halos, fios falsos e letras inventadas.
- Isole a causa da falta de nitidez: fonte → UV/projeção → textura embutida → escala e iluminação no escritório. Faça comparação A/B em ângulo, distância, iluminação e DPR iguais. Nitidez na bancada não basta: compare também no cartão e no enquadramento normal do escritório. Não aumente a escala do personagem para simular nitidez.

## 2. Textura e render

- Comece com um atlas de 2048 px, com espaço de UV reservado para rosto, cabelo, mãos e logotipo/faixas. Projete apenas superfícies voltadas para a câmera e visíveis na referência; preencha bordas das ilhas (8–16 px como ponto de partida em 2K) para evitar linhas claras nos mipmaps. Reaproveite o processamento por regiões da skill.
- Não aumente para 4K por padrão: primeiro confira a ocupação do atlas, contaminação entre ilhas, filtragem e limites de render no desktop e no celular. Preserve mipmaps no uso normal; veja textura em movimento, não só parada.
- Rode [previa.py](../scripts/previa.py) no atual e no candidato. Compare frente, vista da ilustração, 3/4 e perfil; adicione uma captura traseira na bancada. Abra o modelo exportado, não apenas o projeto no Blender. O auditor da skill valida a estrutura, não a fidelidade visual.
- Revise o GLB candidato antes de substituir qualquer ativo aprovado. Alvo de referência deste perfil: 3 MB por personagem. Se passar, compare tamanho/qualidade antes de reduzir textura ou geometria; evite alterar os pesos ou a aparência só para bater a meta.

## 3. Movimento com peso, sem deslizar

- Neste perfil, o escritório usa poses procedurais retargetadas para o esqueleto do GLB. Não conte com clipes embutidos sem verificar que o runtime os consome, nem misture dois controladores comandando o mesmo osso. Mantenha nomes, altura base e origem do rig. Não estique o modelo nem mude o tamanho de um estado para outro.
- Caminhada: sincronize distância percorrida e fase da passada. Prenda os pés em coordenadas do mundo durante os contatos, use os comprimentos reais das pernas e faça a transição calcanhar → planta → ponta. Se escorregar, ajuste o par velocidade/comprimento da passada antes de aumentar quadros. Dê leve rotação oposta de quadril e ombros, cotovelos relaxados e aceleração/desaceleração nas partidas e paradas.
- Sentar e levantar: aproxime-se e vire para a cadeira, incline o tronco antes de baixar o quadril e mantenha os pés no piso. Faça a pose encostar no assento sem atravessá-lo. Ao digitar, as mãos ficam acima da mesa com palmas para baixo, sem penetração. Alterne ociosidade, foco e gestos discretos; defase os ciclos entre personagens.
- Use tempo decorrido para a interpolação, não incremento fixo por quadro. Para clipes novos, 30 fps é um bom ponto de partida para autoria/revisão; o motor interpola entre poses. Inspecione pelo menos 32 amostras por ciclo e a costura do loop. Mais amostras não corrigem má transição, pé fora do chão ou variação de escala. Mantenha resposta imediata aos comandos e respeite a redução de movimento do app.
- Gate visual: compare caminhada e início/fim de movimento, virada, sentar/levantar e mãos na mesa (quando fizerem parte da entrega); frente, 3/4 e perfil; velocidade real e ¼. Confira com dois NPCs simultâneos e com a câmera do escritório. Reprove recorte, salto de escala, pé deslizando, joelho invertido, mão deformada e contato falso. Registre o que viu e o que não testou; aprovação de imagem parada não é aprovação da animação.
