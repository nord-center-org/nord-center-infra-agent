# Bloco de notas

| | |
|---|---|
| Slug | `bloco-notas` |
| Status | ativa |
| Versão atual | [v9](v9.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Mapeamentos > Bloco de notas (`/mapeamentos/bloco-notas`) |

## O que faz

A central dos arquivos de cada pessoa:
- **cadernos** para escrever à mão e anotar PDFs (com documento estilo Word, páginas que giram e outros formatos como página);
- **planilhas** no estilo do Google Sheets em português (funções, datas e números no jeito brasileiro), com Excel de ida e volta;
- **documentos** no estilo do Word.

Tudo fica numa lista só, com filtro e busca.

## Regras de negócio vigentes

- **RN-01** Qualquer pessoa logada usa o bloco de notas (não há permissão em Acessos); cada caderno é só de quem o criou e ninguém mais o vê, nem o administrador. _(v1)_
- **RN-02** Até 200 cadernos por pessoa e 500 páginas por caderno; o caderno tem sempre ao menos uma página. _(v1)_
- **RN-03** Cada página tem um papel (branco, pautado, quadriculado, pontilhado) que pode ser trocado, ou é uma página de PDF (a imagem da página do PDF, que não muda). _(v1)_
- **RN-04** O desenho é salvo sozinho cerca de 1 s depois da última alteração; se a página mudou em outro aparelho, o salvamento é recusado e a pessoa escolhe ver a versão mais nova. _(v1)_
- **RN-05** Importar PDF: até 200 páginas por PDF e 60 MB; cada página vira uma imagem de até 5 MB. Exportar: cada página do caderno vira uma página do PDF, no mesmo tamanho. _(v1)_
- **RN-06** Imagens coladas: JPEG/PNG reduzidos no aparelho (até 1280 px) e enviados ao servidor. _(v1)_
- **RN-07** Cada página pode ser girada de 90 em 90 graus; o que está desenhado gira junto, e em 90°/270° a largura e a altura trocam. _(v2)_
- **RN-08** Caixa de texto: negrito, itálico, sublinhado, tamanho e cor por trecho; alinhamento e largura da caixa. _(v2)_
- **RN-09** Cada caderno tem um documento de texto (até 2 MB), salvo sozinho com controle de versão como as páginas; só aceita formatação de texto, tabelas e imagens (nada de scripts). No PDF exportado ele vem antes das páginas. _(v2)_
- **RN-10** PDFs de até 15 MB guardam o original: a página é desenhada na resolução da tela e exportada vetorial. Maiores entram só como imagem, com aviso. Também viram páginas: imagens (1 página), .docx, planilhas e .txt (folhas A4); PowerPoint, .doc e HEIC são recusados. _(v2)_
- **RN-11** Tocar de novo na ferramenta ativa (ou Esc) solta o lápis: o toque só rola e dá zoom. _(v2)_
- **RN-12** A central reúne cadernos, planilhas e documentos da pessoa (até 500 planilhas e documentos), com filtro por tipo e busca pelo nome. _(v3)_
- **RN-13** Planilha: várias páginas, fórmulas (também em português, como =SOMA e =SE com ";") e números com vírgula; até 5 MB; salva sozinha com versão; baixa em Excel. _(v3)_
- **RN-14** Documento avulso: o mesmo editor do documento do caderno, até 2 MB, sem scripts; baixa em PDF. _(v3)_
- **RN-15** Na central, "Abrir arquivo" abre Excel/CSV como planilha, Word como documento e PDF, imagem e texto como caderno. _(v3)_
- **RN-16** "Perguntar à Lugia" (quem tem acesso ao módulo Lugia) responde com base nas caixas de texto, nos documentos e nas planilhas da própria pessoa, nunca nos de outra; aceita foto e PDF. _(v4)_
- **RN-17** As ações sugeridas (abrir, criar caderno, anotar, criar documento, criar planilha, renomear) só acontecem quando a pessoa toca em "Fazer"; não há ação de excluir. _(v4)_
- **RN-18** Na planilha, as funções têm o nome do Google Sheets em português, na célula e na ajuda. Dá para digitar com `;` e vírgula decimal; a célula guarda a fórmula com vírgula entre os argumentos. Critérios (CONT.SE, SOMASE…) não diferenciam maiúsculas nem acentos. Data digitada é dd/mm/aaaa. _(v5)_
- **RN-19** No caderno, o zoom vai de 10% a 1600% em qualquer folha e fica no ponto do cursor (ou entre os dedos), mesmo com a folha mais estreita que a tela. A rodinha do mouse sempre dá zoom (Shift + rodinha vai para os lados) e arrastar com a rodinha apertada move a folha. No tablet, como no Xodo: pinça dá zoom, dois dedos arrastam, um dedo arrasta com a Mão, com "Só caneta" ou fora da folha (um dedo desenha com as ferramentas de desenho; o segundo dedo descarta o traço começado). O modo Texto tem zoom próprio (botões, Ctrl + rodinha e pinça). O PDF entra pela barra de ferramentas. _(v6, alterada na correção de 2026-11-16)_
- **RN-20** Enquanto a pessoa digita (caixa de texto, documento ou campo), Ctrl+Z, Ctrl+Y, Delete e Esc agem no texto, nunca no desenho. _(v6)_
- **RN-21** "Editar página" abre a página (papel ou PDF, com o desenho) no editor de imagens; ao salvar, a imagem editada entra no lugar dela (o desenho vai dentro da imagem e a original sai). _(v7)_
- **RN-22** A barra de ferramentas do desenho fica em cima, numa das laterais ou flutuante (arrastável, sem sair da área do caderno); a escolha é do aparelho. _(v7)_
- **RN-23** No painel de páginas dá para marcar páginas e baixar só elas em PDF, JPEG ou PNG; várias imagens vêm num .zip. O PDF das páginas marcadas não leva o texto do caderno. _(v7)_
- **RN-24** Planilha nova tem 100 linhas e ganha mais 100 quando a seleção chega perto do fim. O botão de moeda formata em R$ (R$ 1.234,50). A largura da coluna gravada é a da prévia em qualquer zoom. Ctrl + roda dá zoom de 10% a 400%. No toque, a planilha anda junto com o dedo (inércia só no gesto rápido) e a pinça dá zoom. "Ajuda das fórmulas" mostra sintaxe, descrição e exemplo de cada função. _(v8)_
- **RN-25** Na tela inicial, "Recentes" mostra até 6 itens abertos por último neste aparelho (só os que existem), completando com os alterados por último; some durante a busca. _(v9)_
- **RN-26** No caderno, a rodinha rola, Shift + rodinha vai para os lados e Ctrl + rodinha dá zoom no cursor; sem ferramenta, o cursor é a mãozinha e arrastar move a folha. _(v9, altera a RN-19)_
- **RN-27** As cores das ferramentas aceitam qualquer cor: paleta, hexadecimal, RGB, conta-gotas (onde o navegador tem) e as 10 recentes do aparelho. _(v9)_

## Onde está no código

- **v7:** `imagemDaPagina`/`desenharImagemDaPagina` em `components/bloco/pdfBloco.ts`, `editarPagina`/`salvarPaginaEditada`, `barraFerramentas`/`classesDaBarra` e `baixarMarcadas` em `EditorCaderno.tsx`, `nomeArquivoPaginas` em `utils/blocoNotas.ts`.

- **SQL:** `DDL/66.bloco_notas_ddl.sql` (`bloco_caderno`, `bloco_pagina`, `bloco_imagem`) e `DDL/68.bloco_notas_v2_ddl.sql` (rotação, documento, `bloco_pdf`) e `DDL/71.bloco_arquivo_ddl.sql` (planilhas e documentos avulsos).
- **Backend:** `BlocoNotasReadController` e `BlocoNotasWriteController` (`/api/v1/nord-tool/blocos-notas`), `BlocoNotasServiceImpl`, `BlocoNotasRepositoryImpl`, `query/bloco-notas.properties`; v3: `BlocoArquivoReadController`/`WriteController` (`/blocos-notas/arquivos`), `BlocoArquivoServiceImpl`, `query/bloco-arquivo.properties`; v4: `BlocoAssistenteServiceImpl`, `BlocoAssistenteRepositoryImpl`, `query/bloco-assistente.properties` e o contexto em `LugiaServiceImpl`.
- **Frontend:** `pages/BlocoNotas.tsx`, `components/bloco/` (`EditorCaderno`, `PaginaVista`, `desenho.ts`, `pdfBloco.ts`, `imagensBloco.ts`, `EditorCaixaTexto`, `DocumentoCaderno`, `documento.ts`, `pdfOriginal.ts`, `arquivosBloco.ts`, `EditorDocumentoAvulso`, `planilha/EditorPlanilha`, `planilha/idiomaPlanilha.ts`), `utils/planilha.ts`, `utils/centralBloco.ts`, v4: `components/bloco/assistente/ChatCadernos.tsx`, `utils/chatCadernos.ts`, v5: `utils/funcoesPlanilha.ts`, `utils/funcoesExtras.ts`, `planilha/idiomaPlanilhaMais.ts`, `services/BlocoNotasService.ts`, `utils/blocoNotas.ts`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-11-09 | Cadernos à mão no estilo dos apps de anotação, com PDF importado e exportado | `feature-bloco-notas` | [sql#69](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/69), [backend#114](https://github.com/nord-center-org/nord-tool-backend/pull/114), [frontend#159](https://github.com/nord-center-org/nord-tool-frontend/pull/159), [infra#30](https://github.com/nord-center-org/nord-center-infra-agent/pull/30) |
| [v2](v2.md) | 2026-11-10 | Texto formatado, documento estilo Word lado a lado, girar página, PDF nítido, outros formatos e soltar o lápis | `feature-bloco-notas-v2` | [sql#71](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/71), [backend#116](https://github.com/nord-center-org/nord-tool-backend/pull/116), [frontend#161](https://github.com/nord-center-org/nord-tool-frontend/pull/161), [infra#32](https://github.com/nord-center-org/nord-center-infra-agent/pull/32) |
| [v3](v3.md) | 2026-11-10 | Central do bloco: planilhas estilo Google Sheets e documentos estilo Word ao lado dos cadernos | `feature-bloco-notas-v3` | [sql#74](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/74), [backend#119](https://github.com/nord-center-org/nord-tool-backend/pull/119), [frontend#164](https://github.com/nord-center-org/nord-tool-frontend/pull/164), [infra#35](https://github.com/nord-center-org/nord-center-infra-agent/pull/35) |
| [v4](v4.md) | 2026-11-10 | Chat dos cadernos: a Lugia pesquisa no Bloco de notas, lê fotos e cria ou anota com confirmação | `feature-bloco-notas-v4` | [backend#121](https://github.com/nord-center-org/nord-tool-backend/pull/121), [frontend#169](https://github.com/nord-center-org/nord-tool-frontend/pull/169), [infra#40](https://github.com/nord-center-org/nord-center-infra-agent/pull/40) |
| [v5](v5.md) | 2026-11-11 | Planilha em português: funções do Sheets em português, PROCX, UNIRTEXTO, MÁXIMOSES, datas e números no jeito brasileiro | `feature-bloco-notas-v5` | [frontend#171](https://github.com/nord-center-org/nord-tool-frontend/pull/171), [infra#42](https://github.com/nord-center-org/nord-center-infra-agent/pull/42) |
| [v6](v6.md) | 2026-11-13 | Caderno: zoom com a rodinha no cursor até 1600%, arrastar com a rodinha, PDF na barra e atalhos que respeitam o texto | `feature-bloco-notas-v6` | [frontend#183](https://github.com/nord-center-org/nord-tool-frontend/pull/183), [infra#54](https://github.com/nord-center-org/nord-center-infra-agent/pull/54) |
| [v7](v7.md) | 2026-11-16 | Editar a página no editor de imagens (PDF também), barra de ferramentas em cima/laterais/flutuante e baixar páginas marcadas em PDF, JPEG ou PNG | `feature-bloco-notas-v7` | [frontend#204](https://github.com/nord-center-org/nord-tool-frontend/pull/204), [infra#75](https://github.com/nord-center-org/nord-center-infra-agent/pull/75) |
| [v8](v8.md) | 2026-12-03 | Planilhas: R$, zoom, toque 1:1 e ajuda das fórmulas | `feature-bloco-notas-v8` | frontend#268 |
| [v9](v9.md) | 2026-12-03 | Recentes, rodinha rola (Ctrl dá zoom), mãozinha e seletor de cores completo | `feature-bloco-notas-v9` | frontend#269 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-11-16 | `fix-bloco-notas-planilha-linhas` | Planilha: nova com só 100 linhas; inserir com várias linhas selecionadas sugeria sempre 1; menu com "LinhaAltura"; o "Adicionar" do fim passava despercebido; dois cliques na borda só ajustavam a coluna (e coluna vazia não mudava). Agora: 1000 linhas e 26 colunas (nova, página nova, importada e do chat), quantidade sugerida pela seleção (`quantidadeSelecionada`), textos certos e no plural, botão azul de 100 linhas, linha ajusta a altura ao conteúdo (`alturaIdeal`) e coluna vazia volta ao padrão. | [frontend#205](https://github.com/nord-center-org/nord-tool-frontend/pull/205), [infra#76](https://github.com/nord-center-org/nord-center-infra-agent/pull/76) |
| 2026-11-16 | `fix-bloco-notas-zoom-texto` | Zoom do caderno: no modo Texto os botões de zoom não faziam nada (a folha só encolhia para caber); com a folha mais estreita que a tela, o zoom não segurava o ponto do mouse (a folha ficava no meio); no tablet a pinça não funcionava (o navegador tratava o toque); o botão "Rodinha" sobrava. Agora: zoom do texto (botões, Ctrl + rodinha, pinça) no ponto do mouse; a folha anda para o lado o que a rolagem não dá (`deslocamentoLateral`); gestos de toque próprios (`useGestosToque`: pinça, dois dedos, um dedo com embalo; o segundo dedo descarta o traço começado); rodinha sempre dá zoom. | [frontend#203](https://github.com/nord-center-org/nord-tool-frontend/pull/203), [infra#74](https://github.com/nord-center-org/nord-center-infra-agent/pull/74) |
| 2026-11-12 | `fix-bloco-notas-planilha-mover` | Planilha: não dava para mover linhas e colunas (o editor não tem isso pronto), Shift + rodinha do mouse não rolava para os lados (o Chrome manda deltaY com Shift e o editor só rola na horizontal com deltaX) e dois cliques na borda do cabeçalho não ajustavam a largura ao texto. Entraram: botões "Mover" e Alt+Shift+setas (as células vão inteiras, a largura/altura acompanha e as fórmulas da página passam a apontar para as mesmas células; não move por cima de células mescladas), o reenvio do giro com Shift como horizontal e o ajuste da largura pelo texto mais largo (todas as colunas selecionadas, se a borda for de uma delas). Código em `utils/moverPlanilha.ts`, `utils/larguraColuna.ts` (testados) e `components/bloco/planilha/EditorPlanilha.tsx`. | [frontend#180](https://github.com/nord-center-org/nord-tool-frontend/pull/180), [infra#51](https://github.com/nord-center-org/nord-center-infra-agent/pull/51) |

## Dependências e impactos

Usa o armazenamento de arquivos (páginas de PDF e imagens), `pdfjs-dist`, `pdf-lib` e `xlsx`, que já estavam no frontend, `mammoth` (nova na v2, para ler .docx) `@fortune-sheet/react` e `@fortune-sheet/core` (nova na v3, planilha; v5 usa também `@fortune-sheet/formula-parser`, que já vinha com ele), a Lugia (v4, chat dos cadernos) e o redimensionamento de fotos do relatório fotográfico (`utils/imagem.ts`).
