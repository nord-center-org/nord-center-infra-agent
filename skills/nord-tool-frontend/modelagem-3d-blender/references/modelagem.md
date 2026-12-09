# Produção de objetos e cenas

## 1. Brief e inspeção inicial

- **Objeto:** propósito, dimensões externas e interfaces, materiais de referência, vista hero e vistas que denunciam erros (perfil, costas, topo, contato com chão).
- **Cena:** ponto focal, unidade, posição de entrada, caminho do usuário/câmera, linguagem de luz e distância máxima para leitura. Use primitivas e volumes até fechar composição.
- **Estilo:** realista, estilizado, diagrama ou miniatura. Para cada um, diga o que precisa ser verdadeiro e o que pode ser simplificado. Não aplique desgaste igual em toda superfície: localize onde há contato, umidade, borda ou uso.
- **Contrato:** unidade física e dimensão de controle em uma régua; coordenadas/pivô; referências e licenças; destino; perfil de hardware; orçamento de textura, primitivas e bytes; quem aprova.

Organize .blend por responsabilidade: referência / edição / exportação / câmera e luz. Nomeie malhas pelo papel (bancada_estrutura, bancada_tampo), materiais pelo significado e coleção exportável pelo pacote. Se houver instâncias, preserve no arquivo mestre e confira como o exportador as materializa antes de prometer ganho no runtime. Versione o original e anote links de biblioteca que não devem ser incorporados a uma distribuição.

## 2. Geometria por tipo

| Situação | Abordagem inicial | Sinal de decisão errada |
|---|---|---|
| Prop hard surface | Blockout em dimensões reais, primitivas/booleans, bevel calibrado pelo material, normal e teste com luz rasante. | Pinching, shading irregular e ângulos planos que parecem amassados. |
| Superfície orgânica não articulada | Volume primário → formas secundárias → escultura ou subdivisão → malha final e bake se necessário. | A silhueta perde a leitura sem microdetalhe ou o modelo só funciona em uma câmera. |
| Kit modular | Defina unidade de encaixe, pivô e snap primeiro; monte três módulos e teste juntas internas/externas. | Folgas ficam invisíveis em perspectiva e aparecem em ortográfica, ou o pivô impede repetição. |
| Maquete/ambiente | Volumes, circulações e hierarquia de leitura antes da decoração; use repetição e variações deliberadas. | Muito peso em objetos fora da leitura; a composição é incompreensível sem câmera fixa. |

- O detalhe que muda silhueta merece geometria; desgaste miúdo, relevo de material e parafusos muito distantes são candidatos a mapa ou decal. Confirme em zoom de uso, não só em zoom de edição.
- Quads facilitam edição e subdivisão, mas não garantem qualidade. N-gons em planos estáticos podem ser úteis; controle a triangulação final em superfícies não planas, normais e em onde o bake depende da divisão. O destino real, não a contagem no modo de edição, define o aceite.
- Ordem de modificadores depende do efeito: espelhamento e repetição antes do acabamento onde útil; operações booleanas antes do bevel se o recorte precisa ter borda; triangulação compatível com bake/export; normais personalizadas se resolverem um artefato verificável. Compare antes/depois, não aplique a receita cegamente.
- Se a escala não uniforme altera bevel, espessura ou exportação, corrija em cópia preservando posição e hierarquia. Observe normais invertidas, escala negativa, duplicatas, interseções sem intenção e folgas.
- Em uma cena, escolha foco legível com três níveis de detalhe visual, silhuetas separadas, câmera que dá contexto e contraste focal. Em visualização interativa, o fundo deve preservar leitura dos controles e um fallback estático deve continuar útil.

## 3. UV, materiais e bake

1. Abra costuras fora das faces dominantes, confira checker, distorção, escala relativa da textura e margem para mipmaps. Sobreponha UV somente quando a repetição for intencional; lightmap/bake único pode exigir outro UV sem sobreposição.
2. Comece por um material simples com valores plausíveis, depois escolha detalhe. Verifique materiais sob luz neutra e spots rasantes. Plástico, madeira e tinta são dielétricos; metal exposto e metal pintado não pedem o mesmo metallic na camada visível.
3. Para glTF, teste em Principled BSDF com recursos suportados. Texturas base color/emission usam normalmente sRGB; normal, roughness, metallic e oclusão são dados sem conversão de cor. Se empacotar ORM convencional, R = oclusão, G = roughness, B = metallic; o exportador deve ligar e declarar os canais corretamente, não só ter um arquivo no disco.
4. Faça bake high → low com transformações comparáveis, UV da malha final e distância/cage ajustadas. Teste costuras, bordas e projeção em peças adjacentes. Compare normal map neutro e com bake; gerenciador de cor e normal map incorretos podem parecer defeito geométrico.
5. Reserve orçamento de material por família. Texturas maiores e múltiplos materiais não melhoram um objeto que ocupa poucos pixels; mantenha resolução suficiente para a vista principal e considere GPU, não só tamanho do arquivo salvo.

Fontes: [Manual Blender: modificador Bevel](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/bevel.html), [Manual Blender: gerenciamento de cor](https://docs.blender.org/manual/en/latest/render/color_management.html), [glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html).
