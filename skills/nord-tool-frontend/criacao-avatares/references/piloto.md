# Piloto, critérios de aprovação e exemplo sintético

## Brief: Lume, assistente de almoxarifado fictício

Uso: cabeçalho a 48 CSS px e painel de ajuda a 240 CSS px. Em 48 px, a decisão é usar recorte 2D com a mesma identidade. No painel, usar GLB se um gesto indicar o próximo passo; caso o gesto não ajude quem testa, manter 2D também no painel. Marca de reconhecimento: topo arredondado, sobrancelhas horizontais, gola em V. A prancheta é acessório, não rosto. Proibição da ficha: nada de marcas de obra, trabalhador ou empresa real. Câmera principal 3/4; frente e perfil para revisar. Preferência simulada de estilo: formas simples, material fosco e luz que revela os olhos.

1. Faça miniaturas A/B: A tem contorno arredondado e gola larga; B tem contorno angular e ombros estreitos. Mostre silhuetas sem legenda a pelo menos 3 pessoas do teste piloto ou anote indisponibilidade; peça que relacionem as poses ao mesmo personagem e distingam outro fictício. Se a boca do personagem não for legível no ícone, não prometa que o ícone comunica expressão.
2. Modele A como um único personagem (se aprovado), com arquivo fonte e pose base documentada. Use dois recortes separados: cabeça/ombros para fallback, corpo suficiente para o gesto no painel. Refaça formas de olhos e boca antes de acrescentar o verso da roupa. Confira pálpebra fechada e sorriso sem vazamento de dentes.
3. Clipes de exemplo: idle_loop (4 s, in-place), mostrar_prancheta (1,4 s, dispara uma vez e volta a idle), confirmar (0,9 s, uma vez), com morph piscar e sorriso. Use glTF 2.0, sem extensão obrigatória no primeiro export. Teste se o prop acompanha a mão, não atrasa um quadro e não atravessa a roupa no retorno.
4. Reimporte, teste em visualizador de referência e no painel local. Faça a mesma ação com GLB indisponível e com movimento reduzido: a instrução de almoxarifado continua no texto; imagem fallback ocupa a mesma área. Rode dez ciclos abrir → acionar o gesto → fechar; conte erros, disparos extras e objetos acumulados se o motor expuser contagem.
5. Compare proposta vs. medição. Exemplo de orçamento provisório acordado: GLB ≤ 1,5 MiB, primeiro quadro ≤ 2,5 s no aparelho alvo com rede simulada de 8 Mbps / 80 ms RTT em build de produção e cache frio, frame time p95 ≤ 33 ms em 20 s de gesto+idle. Use 3 cargas frias e reporte mediana e pior caso. Sem dispositivo/perfil verificado, anote o que foi emulado e não extrapole. Não reduza expressão ou deformação para bater meta sem comparar efeitos.

## Gates: avance apenas depois de corrigir ou replanejar

| Gate | Evidência mínima | Reprova se |
|---|---|---|
| G0: escopo | Tela, ação, menor escala, origem/licença e orçamento definidos | A licença é incerta, o destino não existe ou “parecido com X” não tem autorização necessária. |
| G1: identidade | Folha frente/3⁄4/perfil + fundo claro/escuro; piloto acima consegue reconhecer o mesmo personagem em diferentes poses, com meta de 3/3 neste teste exploratório | Rosto muda entre vistas, só a cor distingue ou objetivo do personagem não fica legível. Não transforme pequena amostra em alegação estatística. |
| G2: rig e clipes | Descanso, braço levantado, cotovelo 90°, agachamento, giro de cabeça, punho, piscar + sorriso; quadro do início, meio, fim e junção do loop | Acessório drift, membros torcem, roupa atravessa, volume colapsa, pés escorregam no contato previsto ou loop dá salto. |
| G3: portabilidade | Validador sem erros estruturais; avisos justificados; fonte/reimport/cliente com clipes/morphs e escala corretos | Loader perde clipe/material, mão muda de orientação, animação facial depende de driver que não existe no destino, VRM não lê metadados exigidos. |
| G4: app | Cena real em tela pequena e grande; movimento reduzido e falha de rede; orçamento medido quando o ambiente existe; dez ciclos de entrada/saída sem regressão observada | O 3D ocupa o app ou intercepta toque, não há fallback, p95 ultrapassa orçamento ou recursos ficam retidos entre ciclos. |
| G5: aceite | Novo vs. baseline com mesmas câmera/luz/clipes, fonte, export, fallback, relatório e aprovação da direção | Só tem captura bonita, não é reproduzível ou a versão experimental substituiu a vigente sem aceite. |

Um gate não verificado permanece pendente. Dá para entregar estudo, WIP ou fallback sem dizer “pronto para produção”. Se o mesmo defeito exigir correção improvisada em dois ou mais personagens, volte ao rig ou molde-piloto e compare; não replique contorno ruim, posição de olhos ou retarget defeituoso.

## Ficha de resultado

- Revisão/fonte/export/fallback; ferramenta/versão, dispositivo, navegador, viewport e perfil de rede.
- Clipes/expressões nominais, semântica, root motion ou in-place e retorno esperado.
- Por gate: status, evidência (tela/tempo/frame), observação, causa confirmada ou hipótese, reparo e reteste.
- Performance: bytes frio, primeiro quadro (3 execuções), p95, draw calls/triângulos quando observáveis.
- Licença e limites; opinião/aceite; decisões pendentes e se é estudo, piloto aprovado ou apto para integração.
