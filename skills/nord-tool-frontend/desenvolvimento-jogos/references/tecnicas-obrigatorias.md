# Técnicas obrigatórias — criação, evolução e otimização de jogos

Incremento solicitado por Nicolas (26/12/2026); síntese dos seis vídeos/posts transcritos por Rodolfo. Aplica-se a qualquer tarefa de jogos (criação, gameplay, visual, animação, cenário, multiplayer, controles ou performance), inclusive correções: não exige efeitos irrelevantes, mas exige declarar a aplicabilidade antes do código.

## 1. Gate de entrada (ordem obrigatória)

1. Leia este documento e a referência única [Ferramentas obrigatórias](ferramentas-obrigatorias.md), introduzida no [PR #381](https://github.com/nord-center-org/nord-center-infra-agent/pull/381). Consulte também a curadoria [Pesquisa e ferramentas](pesquisa-e-ferramentas.md) (#379). Se #381 ainda não estiver integrado, use seu diff para planejar e não marque o gate como concluído; este incremento depende de #379 e #381.
2. Registre no `vN.md` (ou registro da correção/manutenção) o jogo/ID, estado atual, técnica e ferramenta por área, objetivo, dispositivo-alvo, justificativa de cada item não aplicável e teste de aceite. Ferramenta/técnica aplicável não usada exige decisão explícita de Nicolas, com motivo e medição; “não aplicável” não é atalho para dispensar necessidade existente.
3. Planejador divide em etapas numeradas e verificáveis. Defina direção de arte, horário, paleta e qualidade; capture baseline com seed, câmera e configuração fixadas. Não peça apenas “deixar realista”: nomeie a técnica, aplique uma de cada vez, tire print, compare e corrija. Acerte luz com geometria provisória antes de detalhar modelos.
4. Revisor independente confere o diff, regras, gameplay e evidências; responsável de segurança confere dependências, licenças e ausência de segredos (inclusive .env e api.ts), sem divulgar credenciais. Papéis podem ser exercidos pela equipe atual (Helena plataforma, Bento telas/docs, Lívia arte, Rodolfo coordenação); não é obrigação instalar um novo orquestrador. Revisão cruzada não é autoaprovação.
5. Entregue prints antes/depois, FPS/frame time em PC e celular (aparelhos reais), peso/download e teste da mecânica/partida completa conforme escopo. Registre draw calls, triângulos, memória e carga quando pertinentes. Técnica sem prova não conta; se dispositivo não acessível, registre pendência e não declare aceite físico. Use os gates de [QA](qa-e-performance.md) e as policies da casa.

## 2. Checklist visual: união das duas listas de “12 palavras”

A sequência abaixo reúne 18 técnicas; os números são ordem de inspeção/aplicação, não pacote obrigatório de todos os efeitos simultaneamente. Resolva iluminação e composição em cena simples antes da etapa 8. Cada recurso deve ter controle por perfil Baixa/Média/Alta/Ultra (ou fallback equivalente); apresentação não altera simulação, hitbox, input nem resultado. Em jogos 2D, cartas e ritmo, adapte ao estilo e à legibilidade; não force fotorrealismo.

| Ordem | Técnica | Como aplicar e verificar |
|---:|---|---|
| 1 | Procedural noise | Ruído em camadas, manchas grandes e grão fino; verificar ausência de cor chapada/tiling indesejado. |
| 2 | Normal maps | Relevo e rachaduras de pedra/asfalto respondem à luz sem alterar colisões; gerar procedimentalmente se RN-01 exigir. |
| 3 | Roughness map | Valores de exemplo: asfalto seco 0,85; molhado 0,2; poça próxima de 0. Calibrar por material e iluminação, não usar como constantes universais. |
| 4 | Ambient occlusion / SSAO | Contato e cantos recebem oclusão; verificar caixas de roda, cantos e custo do pós. |
| 5 | Soft/contact shadows | Objetos assentados no chão; cena de exemplo com sol quente a ~14° sobre o horizonte, sombras longas suaves. Ajustar à direção da cena. |
| 6 | HDRI sky | Ambiente e reflexos coerentes; usar céu shader/procedural quando arquivos não forem permitidos. HDRI externo só com licença e política aprovadas. |
| 7 | Golden hour / luz cinematográfica | Horário e temperatura de cor deliberados; compare composição e legibilidade; não aplicar golden hour em todo gênero. |
| 8 | High poly mesh | Depois da luz, trocar placeholders por geometria própria detalhada (rodas, vidros, faróis separados no exemplo de carro); medir e simplificar com LOD. |
| 9 | Clear coat | Verniz físico sobre pintura; comparar resposta especular sem exagerar. |
| 10 | Planar reflection | Reflexo de pista/água com câmera refletida e desfoque por roughness, resolução adaptativa e fallback barato. |
| 11 | Subsurface scattering + Fresnel | Translucidez/borda em neve, pele, folhas e vidro; validar material compatível e legibilidade. |
| 12 | Volumetric light/fog | Névoa de altura, mais densa perto do chão, cor do sol e raios; reduzir amostras ou usar aproximação no perfil baixo. |
| 13 | Particles | Neve, spray, poeira, faíscas e eventos do jogo; limite adaptativo de emissores/partículas. |
| 14 | Instancing | Agrupar centenas de plantas/objetos semelhantes; medir draw calls e manter visibilidade correta. |
| 15 | Depth of field + chromatic aberration | Foco e lente discretos, desligáveis; nunca esconder HUD, pistas ou sinais de perigo. |
| 16 | Motion blur por velocidade | Pista/fundo borram, carro/objeto de foco permanece legível; opção desligada para acessibilidade. |
| 17 | Emissive bloom | Somente emissivos intensos (chama, farol, neon); calibrar limiar e evitar flashes/poluição. |
| 18 | Color grade + ACES filmic tone mapping | Finalizar exposição, transição suave de altas luzes e clima da cena; garantir cores consistentes e contraste. |

## 3. Ferramentas e preparação do computador

A tabela, os commits/versões, as licenças e o script de preparação têm **uma única fonte**: #381. Não duplicar registros nem instalar todas as ferramentas dentro do frontend. #379 mantém curadoria; #381 define obrigação por área (prevalece sobre adoção opcional somente nessa área). Jolt e Recast embutidos/compatíveis no Godot devem ser aproveitados antes de adicionar cópia externa. Hazel continua referência didática de arquitetura, não motor de produção. O item 01 do vídeo (ray tracing/iluminação de estúdio em tempo real, nome cortado; hipótese “Wicked”) fica como pendência de identificação: não registrar como ferramenta confirmada, nem baixar por suposição.

- Baixar/clonar ferramenta necessária é permitido em `GameDev/` ignorada pelo Git na raiz da infra fora do OneDrive, no alias local `D:\GameDev` ou na pasta escolhida pela variável `NORD_GAMEDEV`. Nunca versionar clones, executáveis, caches ou materiais externos; não mover/reescrever arquivos existentes sem conferir o estado.
- Reutilize [lockfile](../scripts/ferramentas-jogos.lock.json) e [script de preparação](../scripts/preparar-ferramentas-jogos.ps1) de #381. Antes de executar, confirme pasta, origem oficial, SHA/versão, licença, submódulos e alterações locais. Não execute sobre cópias com trabalho não salvo; a revisão do #381 remove checkout forçado e bloqueia alterações locais/origem inesperada. Preserve/reaproveite instalação existente e use checkout separado se necessário.
- Se faltar ferramenta verificada, fixe commit/release e licença no lockfile canônico, teste isoladamente, mantenha atribuição e registre a integração no lockfile do app; nada de CDN flutuante, downloads desconhecidos ou exemplos/ativos copiados. Revise scripts e dependências antes de executá-los. Nenhum custo novo sem decisão de Nicolas.
- RN-01 revisada pela P3 da SPEC-41: materiais/shaders e áudio próprios gerados por código são prioridade. GLB, texturas, áudio e outros arquivos próprios excepcionais exigem origem/licença, registro com hash, 8 MB/jogo e 2 MB novos/etapa, cache e fallback; cumprir a política de ativos da infra e manter o gate de recusa por padrão até validação específica.

## 4. Otimização obrigatória: o mundo atrás da câmera

Antes/depois de cada técnica visual, medir FPS e frame time; meta inicial 60 FPS no alvo capaz, com perfil jogável no aparelho fraco segundo baseline. Se custo exceder orçamento do celular, ajustar qualidade individualmente, conservar conteúdo e retestar. Não sacrificar a simulação.

- **Frustum culling:** desenhar apenas objetos no volume visível da câmera; conferir que reaparecem ao entrar no campo.
- **Occlusion culling:** evitar renderização de objetos ocultos por paredes/obstáculos; use quando houver proveito medido, sem apagar o que deveria estar visível.
- **LOD:** simplificar malha distante ou usar billboard/plano 2D quando adequado; verificar transições, silhueta, peso e estabilidade de FPS.
- Combinar instancing, cache, liberação de recursos e perfis adaptativos; preservar informações/colisões relevantes mesmo fora da vista.

## 5. Escala percebida e repertório de cenas

Câmera pequena (ex.: nível da grama) amplia escala percebida: uma cerca pode virar labirinto. Um landmark visível após três curvas ajuda a orientar sem depender de minimapa. Teste a navegação por percurso e não só por foto. Dez starters como repertório original, adaptar à identidade do jogo, sem copiar expressão visual/ativos dos vídeos:

| Starter | Prova que deve ser jogável |
|---|---|
| hedge-camera | Caminhar em escala minúscula e reconhecer a saída do labirinto de cercas. |
| dome-approach | Aproximar-se de cúpula/palácio de vidro e perceber escala por referência. |
| lake-wake | Percorrer lago e ver esteira coerente do objeto em movimento. |
| river-route | Seguir rio até o mar, com continuidade da rota. |
| canopy-city | Navegar cidade nas árvores e reconhecer landmarks. |
| season-shift | Transição de estações sem corte de câmera. |
| shoal-depth | Mergulhar com cardumes e perceber profundidade. |
| farm-roads | Estradas entre campos chegam a vila navegável. |
| paper-forest | Floresta estilizada dobra/desdobra em resposta aos eventos. |
| shaft-depth | Descer por feixe de luz até caverna, com transição de profundidade. |

O pack “1.000 game skills / 40 mecânicas × 25 tarefas” ainda não foi fornecido. Se Nicolas fornecer fonte autorizada, conferir licença e importar como referência sem duplicar conteúdo. Até lá, aplicar o princípio: cada mecânica vira tarefas sequenciais com aceite verificável, não um prompt solto; não alegar acesso ao pack.

## 6. Papéis inspirados no ECC

O vídeo menciona ECC (sigla e instalação não identificadas). Aplicar **planejamento → execução → revisão cruzada independente → segurança → entrega** conforme gate da seção 1. Não instalar ECC nem atribuir fornecedor/expansão da sigla sem confirmação e autorização específica. Sem necessidade de instalação para aplicar os papéis.

## 7. Proveniência e fluxo de integração

Resumo recebido, não verificação independente dos vídeos do Instagram vistos em 26/12/2026:
- @okelvinvieira: ferramentas open-source (item 01 ainda não identificado).
- @holcdenis: rally na neve, técnicas visuais.
- @ohneis652: carro/pista molhada, técnicas visuais.
- @canalspawayz: culling e LOD.
- @julian.goldie_: starters de cena e tarefas por mecânica.
- @eduaguiar.ai: papéis ECC.

PRs pequenos; revisão cruzada; ordem SQL → backend → frontend → infra, pular repositórios não envolvidos. Infra somente neste incremento documental. Pré-requisitos #379 → #381 → incremento; revalidar o diff, referências e orçamento de contexto quando os predecessores integrarem. Nenhuma publicação/merge direto nem alegação de qualidade por vídeo isolado.
