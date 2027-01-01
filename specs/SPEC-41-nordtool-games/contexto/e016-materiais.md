# E016 — Biblioteca de materiais procedurais (retomada)

Reserva E016 já registrada em nome de Bento. Candidato original `377cdebb02ec12354878ace90176486070464a8b`: sete grafos autorais de Material Maker, 21 canais, exportação com hash reproduzido e fallback CPU, prova histórica 1743/1743 e duas sementes/7 materiais em desktop e mobile simulado. A base CPU `materiais.ts` (cdf9f4e) coincide com Develop/pin #556. Não equivale a aceite físico ou a uniformidade de todas as cenas.

## Procedência e orçamento deste lote

- Grafos .ptex **textuais, gerados pelo código autoral** `gerar-grafos.py`, sem imagens, projetos de exemplo, texturas importadas nem sons de terceiros. Código externo de shader do Material Maker fixado em `bc8ed144edba4229d50913ad485664b7bc40b6af`; [LICENSE.md do commit oficial](https://github.com/RodZill4/material-maker/blob/bc8ed144edba4229d50913ad485664b7bc40b6af/LICENSE.md) verificado: blob `253332f02700092287ed8a0d15bc5c6e4edc163c` idêntico ao LICENSE-MaterialMaker.txt do candidato. MIT. Manter licença original junto da fonte e incluir a mesma licença em public/licencas/material-maker.txt para distribuição.
- Aproximadamente 131 KB de arquivos textuais no conjunto candidato (medir bytes exatos do checkout e do bundle); nenhum ativo binário externo nem custo/conta/CDN. Não satisfaz toda a auditoria E005 dos arquivos históricos; só este conjunto novo. Limite novo por etapa 2 MB permanece, 8 MB total por jogo permanece. Não promover se CI/peso/licença falhar.
- Dividir de acordo com limite de 500 linhas, sem exceção: parte 1 scripts/reprodutibilidade, runtime, teste, licença distribuída, grafo água; partes seguintes pares couro/tecido, madeira/metal, pedra/vidro. Verificar os blobs exatos e validações por parte. Não concluir E016 antes de todas as fontes e prova de superfície no jogo; E098 depende dela, não inventar aceite.

Aguardando promoção após E097 e revisão/CI/CD. Sem alterar pin integral.


## Validação atual 31/12 21h50 BRT — parte 1

Head FE `f949f6b92e06c59ba471c51c2ba502177b0fce2c`: 491 linhas acrescidas em 11 arquivos, 118264 bytes totais incluindo lista de testes já existente; licença fonte/distribuição idêntica blob `253332f0`. Regeneração isolada: os sete grafos reproduziram exatamente os hashes originais; água 5645ec13, couro 0fed1aee, tecido b7e09ed, madeira 9b684ef, metal 432ea24, pedra 0472f2c, vidro b43be5f. Merge-file de lista de testes sobre Develop atual `3d424a5` e pin #556: os três conflitos preexistentes mantidos byte a byte, só a linha materialNordRender.test.ts fora dos conflitos; integração integral ainda bloqueada. Focais 12/12, suíte UTC 1855/1855. Bancada WebGL Chromium SwiftShader isolada desktop 1280x720 e mobile simulado 390x844: sete materiais × duas sementes em cada perfil, 28/28 caminho GPU Material Maker, nível 128, duas imagens diferentes por tipo, contagem de texturas 1→4→1 após descarte, zero pageerror. Falha de inicialização do Chromium do sistema e segunda janela no mesmo processo single-process contornadas com executável isolado e novo processo; não falhas de shader. Não é prova de FPS físico nem de acabamento numa cena final. Partes seguintes ainda necessárias.


## Publicação parcial — 31/12 22h15 BRT

FE [#584](https://github.com/nord-center-org/nord-tool-frontend/pull/584) head f949f6b, Pipeline 53064993345, documentação/limite e Codex exato verdes. Squash b2ecb1bbe42661236d2971a5ef51caf10cffe298; push 53065474447 todos seis jobs verdes, inclusive CD Railway. TSC, lint 0 erros e build QA aprovados além dos testes acima. Parte 1 de 4 publicada: demais fontes e uso no jogo ainda pendentes; não concluir E016.
