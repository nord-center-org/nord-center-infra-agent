# Levantamentos, medições e memória de cálculo

## Protocolo de leitura

1. Localize folha, revisão, torre, lado, eixo, nível, chamada do detalhe e âmbito do trecho. Para detalhes por tipo (pilares, blocos, fixações), monte um mapa **ID da peça → ID do detalhe → revisão → localização**; marque IDs com nulidade ou associação múltipla.
2. Diferencie cota escrita, medição CAD, geometria IFC e medição sobre PDF. Em caso de conflito, confirme a fonte vinculante e obtenha esclarecimento; não redimensione silenciosamente. Planta e corte podem representar fases diferentes. Espessura da linha não é dimensão.
3. Em CAD, confira unidade e duas distâncias de controle. Em PDF vetorial, valide por cotas conhecidas na mesma vista, incluindo uma segunda referência independente; não aplique uma escala para todos os detalhes da folha. Em raster, confira referências em X e Y; distorção ou resolução insuficiente pode impedir resultados confiáveis. Não propague aproximação de raster para execução.
4. Guarde dimensões originais e convertidas. Para mm→m, divida o comprimento por 1.000 antes de calcular. Se a unidade for mm²→m² divida por 10⁶; mm³→m³ por 10⁹. Peça confirmação de unidade se a ordem de grandeza não fizer sentido, mesmo que CAD apresente números consistentes.
5. Declare horizonte da medição: trecho concluído, contratual, geometria teórica ou consumo. Uma geometria correta não prova execução. Para faturamento, separe etapa, medição anterior, acréscimos/deduções e acumulado, com evidência e critério contratual.

## Conte uma vez

Use um ID composto (obra/frente, pavimento, disciplina, elemento, revisão, trecho) e defina em desenho ou regra qual elemento possui o volume de interseção. Métodos aceitáveis de verificação geométrica incluem: medir comprimentos líquidos entre faces, subtrair interseções a partir dos brutos ou calcular união de sólidos. Não combine métodos sem saber se a mesma dedução já consta da quantidade de origem. Numa interseção tripla, não some/subtraia pares cegamente: use união, partição geométrica ou inclusão-exclusão completa e verificada. Reserve perdas/conversões de suprimento numa coluna própria.

| Registro do memorial | Conteúdo |
|---|---|
| Referência | Arquivo, revisão, folha/vista/eixo e IDs envolvidos. |
| Medida | Dimensão de origem, unidade, conversão, método e precisão. |
| Fórmula | Expressão simbólica e substituição numérica; fórmula de planilha visível se usada. |
| Dedução | Abertura/interface, quem fica com a interseção, quantidade e por quê. |
| Conclusão | Bruto, deduções, líquido, unidade, origem, status e checagem independente. |
| Incerteza | Premissa, impacto e responsável por fechar; não arredonde dados faltantes para zero. |

### Conferência

Refaça uma amostra por método independente. Em itens repetidos, confira extremos, unidade, contagem por pavimento e associação com detalhe. Compare razão entre ordem de grandeza/implantação, sem inferir limites normativos de um valor típico. Agrupe só após verificar duplicações e versões; arredonde na apresentação, não no acúmulo. Reconcilie com o contratado separando itens aceitos, pendentes e divergentes. Veja o [caso sintético](modelos-e-casos.md).

Fontes de interoperabilidade: [AutoCAD PDFIMPORT](https://help.autodesk.com/cloudhelp/2022/ENU/AutoCAD-Core/files/GUID-ADEE1DE4-3CEF-432D-95F2-014F326E8B2A.htm), [buildingSMART IFC](https://standards.buildingsmart.org/), [IfcOpenShell](https://docs.ifcopenshell.org/).
