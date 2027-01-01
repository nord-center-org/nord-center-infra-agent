# E016 — Biblioteca de materiais procedurais (retomada)

Reserva E016 já registrada em nome de Bento. Candidato original `377cdebb02ec12354878ace90176486070464a8b`: sete grafos autorais de Material Maker, 21 canais, exportação com hash reproduzido e fallback CPU, prova histórica 1743/1743 e duas sementes/7 materiais em desktop e mobile simulado. A base CPU `materiais.ts` (cdf9f4e) coincide com Develop/pin #556. Não equivale a aceite físico ou a uniformidade de todas as cenas.

## Procedência e orçamento deste lote

- Grafos .ptex **textuais, gerados pelo código autoral** `gerar-grafos.py`, sem imagens, projetos de exemplo, texturas importadas nem sons de terceiros. Código externo de shader do Material Maker fixado em `bc8ed144edba4229d50913ad485664b7bc40b6af`; [LICENSE.md do commit oficial](https://github.com/RodZill4/material-maker/blob/bc8ed144edba4229d50913ad485664b7bc40b6af/LICENSE.md) verificado: blob `253332f02700092287ed8a0d15bc5c6e4edc163c` idêntico ao LICENSE-MaterialMaker.txt do candidato. MIT. Manter licença original junto da fonte e incluir a mesma licença em public/licencas/material-maker.txt para distribuição.
- Aproximadamente 131 KB de arquivos textuais no conjunto candidato (medir bytes exatos do checkout e do bundle); nenhum ativo binário externo nem custo/conta/CDN. Não satisfaz toda a auditoria E005 dos arquivos históricos; só este conjunto novo. Limite novo por etapa 2 MB permanece, 8 MB total por jogo permanece. Não promover se CI/peso/licença falhar.
- Dividir de acordo com limite de 500 linhas, sem exceção: parte 1 scripts/reprodutibilidade, runtime, teste, licença distribuída, grafo água; partes seguintes pares couro/tecido, madeira/metal, pedra/vidro. Verificar os blobs exatos e validações por parte. Não concluir E016 antes de todas as fontes e prova de superfície no jogo; E098 depende dela, não inventar aceite.

Aguardando promoção após E097 e revisão/CI/CD. Sem alterar pin integral.
