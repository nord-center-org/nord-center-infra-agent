# RN-01 — Ativos originais e orçamento de peso dos Games

SPEC-41 E003, decisão P3 aprovada por Nicolas em 31/12/2026. Esta revisão estreita substitui a proibição absoluta de arquivos de imagem e som, mas não libera a entrada indiscriminada de mídia, nem o uso de material protegido. O procedimento de clean-room permanece vigente.

## Regra

1. Prefira arte, materiais, malhas, efeitos e áudio gerados por código ou ferramentas da skill. Não troque identidade, regra de jogo ou qualidade por mera economia de bytes.
2. Um arquivo distribuído (imagem, textura, modelo, animação, som ou música) só é elegível quando a equipe cria material original, consegue demonstrar sua origem e tem direito de distribuir e modificar. Bibliotecas e motores com licença verificada seguem seus próprios controles; arquivos de demonstração, conteúdo de jogos de terceiros, gravações, melodias reconhecíveis, marcas e assets extraídos não são autorizados por esta exceção. Uma referência visual ou sonora não autoriza reproduzi-la.
3. Cada exceção precisa de um registro versionado por jogo/asset, antes de ser distribuída, com:
   - ID estável do jogo, caminho relativo exato, tipo, bytes e SHA-256;
   - autoria/origem, licença ou autorização de distribuição, ferramenta e versão, fonte própria e processo/comando reproduzível quando disponível;
   - motivo concreto pelo qual o arquivo melhora o resultado; alternativa procedural e fallback no aparelho sem suporte;
   - etapa/PR, cache versionado pelo hash, forma de carregamento sob demanda e teste de falta/falha do arquivo;
   - prova do orçamento e da qualidade em vista real, com aparelho/autorização e limitações da medição.
4. Sem caminho registrado, hash correto, licença ou prova de orçamento, o arquivo continua proibido. A revisão deve auditar também mudanças em caminhos públicos e assets compartilhados, não só as pastas dos motores. O inventário da E005 organiza os registros, sem presumir que arquivos antigos ou candidatos locais estão aprovados.

## Limites de peso

- Até **8 MB (8.000.000 bytes) de arquivos de mídia distribuídos por jogo**, somando todos os ativos elegíveis usados pelo jogo, inclusive assets públicos, carregamento opcional e os compartilhados (cada consumidor assume seu peso integral uma vez). Não excluir áudio, fontes, texturas embutidas em GLB ou arquivos compactados do cálculo. Conta-se o tamanho do artefato distribuído, não o tamanho do fonte, nem a economia estimada por gzip/transporte.
- Até **2 MB (2.000.000 bytes) novos por etapa**, contando a soma integral dos arquivos novos ou cujo hash mudou em relação ao Develop de base; dividir um arquivo ou removê-lo de outro caminho não cria crédito. Pode reusar bytes idênticos já registrados sem contá-los novamente no delta, mas devem caber no teto do jogo. Mudanças que excedam o teto não são aprovadas pela RN-01: ajustar/otimizar, ou pedir decisão específica ao responsável com medidas e plano de fallback.
- O gate JS/CSS existente de carga fria/quente continua separado. O teto de mídia não autoriza baixar tudo na abertura. Lazy-load por capítulo/nível, cache por versão, descarte/LOD/malha otimizada e fallback sem perda de jogabilidade são obrigatórios quando aplicáveis. Medir bytes transferidos, tempo de abertura e comportamento no aparelho fraco; orçamento não substitui FPS nem teste físico.

## Gate e transição

O frontend hoje tem teste que proíbe mídias nas pastas dos jogos, com exceção explícita por SHA-256 do atlas autoral do Wilddraw. Ele permanece ativo; a política não aprova novos arquivos retroativamente. Antes de uma promoção que inclua novos arquivos, adicionar validação automatizada de manifesto/bytes/hash, cobertura de caminhos públicos e comparação contra a base; conservar a recusa por padrão. Não apagar/afrouxar o teste só para passar um lote. Testar que arquivo sem registro, hash divergente e orçamento excedido falham. Não confundir orçamento já medido no JS/CSS com orçamento completo de arquivos de mídia.

A E003 registra a decisão e atualiza as referências da skill. A E005 inventaria a origem/licença dos ativos. Alterações no frontend devem ser entregues em PR revisado próprio antes de permitir arquivos novos. Exceções anteriores seguem apenas o escopo e a prova específicos já registrados; candidatos ainda não publicados devem ser reavaliados.
