# CAD, BIM e coordenação aberta

## Selecione o formato pela finalidade

| Finalidade | Entrega preferencial | Checagem |
|---|---|---|
| Coordenação 2D | DWG nativo ou DXF acordado, referências e PDF de publicação | Desenho em unidade real, layouts por escala, layers, xrefs, fontes/plot, cotas e dois comprimentos de controle |
| Edição paramétrica/BIM | Arquivo nativo compatível com a equipe | Versão da ferramenta, formatos, vínculos, parâmetros compartilhados e formalização da autoria |
| Intercâmbio BIM | IFC em schema e configuração aceitos pelo receptor | Geometria, unidade, posição, classificação, conjunto de propriedades e GUIDs; reabertura independente |
| Requisitos verificáveis | IDS compatível com versões e classes IFC acordadas | Um arquivo que falha e outro que passa em amostras conhecidas; documentar requisitos que IDS não representa |
| Incidentes de coordenação | BCF ou tabela exportável com captura, identificação, revisão, dono e prazo | Reabrir tópico e viewpoint no destino; validar que IDs apontam aos objetos corretos |
| Comunicação / emissão | PDF paginado e lista mestre; anexos conforme escopo | Apresentação, vistas/cortes, carimbo, revisão, conteúdo e compatibilidade com o documento contratual |

## Preparar modelos federados

1. Combine unidade, datum horizontal/vertical, coordenadas, pivô, ângulo de norte, versão de schema e tolerâncias por finalidade. Use pontos de controle independentes com especial atenção a grandes coordenadas e modelos locais.
2. Identifique disciplina, autor, revisão, data, volume/zona e nomenclatura de elementos. Em projeto maior, registre quais arquivos entram em cada revisão de federação. Exportar IFC sem acertar a configuração pode perder relação, propriedades ou precisão.
3. Controle GUIDs nos fluxos de revisão quando a ferramenta permitir. Se houver renumeração, gere mapa de correspondência; não dê por encerrado um BCF só porque o elemento mudou de identificador.
4. Reabra IFC em outra ferramenta local, verifique unidade e posições usando controles, amostre classes/propriedades e compare dimensões/quantidades de alguns elementos. Use [IfcOpenShell](https://docs.ifcopenshell.org/) para verificação local quando compatível.
5. Verifique geometria e informação em trilhas distintas. Para clash, separe colisão física, folga de montagem/manutenção e testes de sequência. Declare pares de disciplinas, tolerância, exclusões justificadas e zonas. Classifique falsos positivos e agrupe múltiplos sintomas de uma causa antes de atribuir.
6. Em BCF, envie posição e imagem de referência sem informações proibidas, IFC/GUIDs, disciplinas, revisões, descrição e regra de fechamento. Feche o problema com evidência em nova revisão, não só com alteração do status.

## Se não houver BIM ou rede

O mínimo funciona offline: PDFs com revisões e cotas de controle, arquivos congelados, sobreposição por eixos/níveis, lista de interfaces e planilha de pendências. Separe questão técnica de pendência documental. Renderização 3D não substitui verificação de atributos ou projeto executivo.

Use o [servidor oficial de padrões buildingSMART](https://standards.buildingsmart.org/) para IFC, IDS e BCF. Use a [ISO 19650-1](https://www.iso.org/standard/19650-1) como referência de gestão da informação quando relevante e confirme a adoção/edição que o contrato exige. Não aplique esquema “mais novo” se o cliente ou ferramenta não o suportar.
