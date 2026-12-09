# Estúdio 3D local, com geração procedural

Use este fluxo quando a pessoa pedir um editor tipo Criar um Sim: montar uma pessoa, girar e usar um botão de criação automática, sem depender de IA generativa. O editor produz uma **configuração editável**; não simula geração de PNG, vídeo ou textura por prompt.

## Contrato do NordTool

- Mantenha Avatar clássico (2D) e Estúdio 3D em entradas separadas. Não troque o avatar da conta, a Central da Equipe, os personagens de jogos ou suas animações ao mexer no Estúdio. O piloto do Estúdio usa armazenamento local, identificado pela conta, com salvamento explícito e indicação de que não sincroniza.
- Use Three.js, OrbitControls e geometria local. Para anatomia realista, uma malha humana sintética licenciada é o ponto de partida; deformações controladas preservam o mesmo pescoço, mandíbula, pálpebras e conexões da malha à medida que os traços mudam. Não monte nariz, lábios e olhos grandes por cima de uma esfera e chame de realismo.
- A malha anatômica de referência pode vir dos [ativos centrais CC0 do MakeHuman](https://github.com/makehumancommunity/makehuman/blob/master/LICENSE.md). Não copie o código AGPL do MakeHuman e não presuma que um ativo da comunidade tem a mesma licença. Fixe uma revisão, registre o SHA-256 da fonte e exporte apenas cabeça/pescoço ou uma figura vestida; retire juntas auxiliares, malhas duplicadas e anatomia fora do escopo. Não execute instaladores de terceiros para obter a base.
- As categorias devem usar sempre a mesma renderização 3D: miniaturas, peça selecionada, roupa e prévia ao vivo. Use um contexto WebGL reaproveitado para thumbnails, fila por frame e cache limitado; não crie um canvas WebGL por opção. Se faltar WebGL, mantenha rótulos e ações, não misture imagens de pixel art no Estúdio 3D.
- Nenhuma geração procedural pode chamar SDK, CLI, conector, token pessoal, IA externa ou API de imagem. Não reative a integração antiga com Codex para avatares. No máximo leia os ativos que já acompanham o app.

## Construção

1. Faça o corpo e o rosto compartilharem escala. Cabeça com altura natural e pescoço contínuo. Corte, barba, acessórios e roupas são meshes separados. Verifique sobreposição e proporção de olhos e boca de frente, em 3/4 e de perfil; veja se há pálpebras, ponte do nariz, mandíbula e orelhas naturais antes de polir a iluminação.
2. Nos controles do rosto, deforme perto do marco anatômico com queda suave. Leve olhos, cílios, sobrancelhas e armação junto quando alterar distância/largura. A forma e o material devem se mover de modo coerente. Use limites reais e restaure valores fora de faixa ou dados antigos.
3. No modo automático, escolha parâmetros de ranges seguros e combine cabelo, roupa/paleta e acessórios compatíveis; não sorteie um retrato pronto. Permita travar rosto, cabelo ou roupa, ver um rascunho novo, desfazer e salvar somente por clique. Não altere cargo ou configurações sazonais pelo sorteio.
4. Mantenha frente, 3/4 e perfil em botões acessíveis, além da rotação por mouse, toque ou teclado; ofereça foco no rosto e corpo inteiro. Atualize o modelo sem recriar a câmera. Libere geometrias, materiais e contextos afastados; não anime continuamente um personagem em repouso sem motivo.
5. Quando alguém pedir expressões, caminhadas ou um avatar fotográfico, trate como uma frente distinta. Não prometa rig, animação ou semelhança com uma pessoa real só porque há uma prévia paramétrica.

## Gates de teste

- Teste com dados sintéticos: pelo menos frente/perfil/3⁄4, corpo/rosto, valores mínimo e máximo de três controles, uma opção de cada guia e dois avatares gerados. Olhe a imagem final, não só a existência do canvas.
- Trave o rosto e confirme que gerar muda o resto, não os controles faciais. Teste desfazer, persistência local após recarregar e que o avatar clássico está intacto. Verifique em largura móvel e teclado. Itens 3D não podem cair silenciosamente para pixel art.
- Teste o gerador com sementes reprodutíveis; verifique variedade, ranges, round-trip da configuração e a ausência de POST/HTTP para geração. Se o sistema não salva/exporta/sincroniza ou alguma geometria ainda é provisória, diga exatamente o que foi medido.

Para remodelar o corpo de produção e preparar a caminhada, use a [bancada verificável de Blender, MPFB, Rigify e GLB](bancada-producao.md). O fluxo procedural deste documento serve como estudo e não deve substituir a malha-mestra aprovada.
