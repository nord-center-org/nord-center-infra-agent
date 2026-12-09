# Exercício completo: bancada modular em catálogo web

**Hipótese didática, não desenho de fabricação.** Uma bancada deve ser reconhecível como peça de trabalho em um cartão 3D, caber em visual móvel e permitir girar para ver a parte inferior. Tampo de madeira laminada e estrutura de aço pintado; unidade m, medidas externas 1,20 × 0,60 × 0,90, largura × profundidade × altura. Origem no centro geométrico da base, piso em Z=0 no Blender. Nenhum logo, dados ou texturas de clientes.

## Trabalho e critérios

1. Modele caixas para tampo e estrutura, coordenadas centrais, câmera 3/4 com referência humana esquemática fora da coleção exportada. Meça caixa de limite e veja de frente, perfil, topo e por baixo. Defina dois módulos com encaixe no grid; se houver série de catálogo, nomeie variantes por largura, não por cópia aleatória.
2. Nomeie bancada_tampo, bancada_estrutura e bancada_sapatas; mantenha separadas para materiais e variantes. Comece com acabamento de borda contido. Use a mesma luz rasante para observar normals antes/depois. Se um parafuso não se distingue na largura-alvo, simplifique ou omita; mantenha silhueta e contato ao piso.
3. Material madeira: veio legível na direção das peças, roughness com variação pequena e consistente. Pintura: dielétrico sobre o aço; denote aço exposto somente onde a referência pede. Teste PBR em ambiente neutro; se o Blender estiver com exposição diferente, compare a correção do material antes de mexer em mapa.
4. Exporte só a coleção de entrega para GLB sem compressão inicialmente nem cenas/studio auxiliares. Use orçamento inicial didático: ≤ 2 MB, ≤ 15 mil triângulos únicos, e máximo de três famílias de material, confirmando na cena real conforme o peso tolerado. Declaração de autosuficiência: sem URIs externas.
5. Reabra o GLB no destino: validar tamanho, origem, região clicável e rotação sem ficar oculto por câmera/clipping. Confirme que fundo/texto continuam utilizáveis quando WebGL não estiver disponível; mostre fallback estático. Capture visões frontal e 3/4 em largura alvo, por exemplo 390 px e desktop. Se adicionar compressão, compare tempo até visível, aparência e consumo no celular de referência.
6. Entregue fonte, GLB, duas capturas, licença/atribuições, versão Blender/loader, limite adotado, medição e o que não foi verificado. Não conte o exercício como realizado se apenas seguiu a leitura; execute em arquivo de teste antes de declarar aceite.

| Achado | Investigação antes de corrigir | Aceite |
|---|---|---|
| Bancada aparece 100× maior | Unidade da fonte e do destino, transformações do objeto pai, exportação/importação dupla de escala. | Caixa externa e posicionamento conferem no viewer em m. |
| Faces somem ao girar | Compare normais e escala negativa; não habilite double-sided a fim de mascarar normais invertidas em sólido. | Exterior e parte inferior corretos em rotação, sem faces indevidas. |
| Superfície preta/brilho estranho | Verifique mapeamento base color, normal Non-Color, canais ORM, luz ambiente e tone mapping. | Paridade suficiente entre render neutro da fonte e viewer; exceções documentadas. |
| Asset pequeno com travamento | Diferencie bytes de decodificação, upload de texturas, contagem de primitivas e custo de render; isole um ajuste. | Orçamento e experiência no aparelho de referência melhoram sem regressão visual. |
| Versão "impressa" parece boa mas falha | Use outra cópia com sólidos adequados: ver espessura e camadas no fatiador, não inferir pelo GLB. | Dimensão correta e fatiamento coerente; fabricação real não avaliada sem protótipo. |
