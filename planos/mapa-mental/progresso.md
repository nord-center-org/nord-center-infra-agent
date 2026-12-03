# Plano de funcionalidades (FUNC-01 a FUNC-23): progresso da execução

Execução contínua pelo agente, a partir de 2026-12-03, na ordem de prioridade do plano (etapa 1 primeiro).
Cada entrega tem branch própria (`feature-<slug>[-vN]`), PR para `develop`, testes, novidade e docs em `features/`,
e é mesclada assim que o CI fica verde (autorização do dono para esta execução). Ao retomar depois de uma parada,
continue do primeiro item que não está ✅.

Legenda: ✅ entregue e mesclado · 🔄 em andamento · ⏳ na fila · ⏸️ depende de decisão ou de algo de fora

## Fila

| # | Spec | Parte | Situação | PRs |
|---|---|---|---|---|
| 1 | FUNC-06 | Relatório fotográfico: título do item uma vez por seção; status Concluído | ✅ | front#257, infra#139 |
| 2 | FUNC-01 | Layout responsivo (largura toda no desktop), fonte única de navegação (cards = menu), busca no menu | ✅ (fundo por obra ⏸️ v2) | front#258, infra#140 |
| 3 | FUNC-04 | Entrega numa tela só (lista + dashboard), filtro por obra, indicadores na mesma base, mensagem de vazio | ✅ | back#146, front#259, infra#141 |
| 4 | FUNC-10 | Escadinha 2D: tela cheia, marcar no 2D, 2D e 3D ligados, cabeçalho fixo | ✅ (3D por IA ⏸️) | front#260, infra#142 |
| 5 | FUNC-05 | Mapeamento de pendências (A: apartamentos/Escadinha; B: pendências de canteiro), Lote de Cerâmica sem dados fictícios | ✅ (Contagens já filtram pela obra; sem mudança) | sql#86-88, back#147-149, front#261-263, infra#143-145 |
| 6 | FUNC-12 | Controle de treinamentos: modelos de importação, importação, checklist e painel | ✅ | sql#89, back#150-151, front#264, infra#146 |
| 7 | FUNC-14 | Controle de projetos: entregas de folhas com reentrega | ✅ | sql#90, back#152, front#265, infra#147 |
| 8 | FUNC-13 | Controle de FVs por ciclo (manual; integração externa fica para depois) | ✅ (integração com o Snag ⏸️) | sql#91, back#153, front#266, infra#148 |
| 9 | FUNC-23 | Controle de acessos: matriz por aba e presets por cargo | ✅ (nível Registrar, escopo por obra, acesso temporário, convite com cargo e arquivar cargos ⏸️) | sql#92, back#154, front#267, infra#149 |
| 10 | FUNC-08 | Planilhas: moeda R$, redimensionar exato e autoajuste, ajuda das fórmulas, 100 linhas, rolagem e zoom | ✅ (imagem no editor estilo Canva, ferramenta unificada e trecho vivo no caderno ⏸️) | front#268, infra#150 |
| 11 | FUNC-08 | Bloco de notas: Recentes, rolagem/zoom padrão, seletor de cores completo | ✅ (modo Texto estilo Word, PDF vetorial, editor estilo Canva nas páginas e Lado a lado independente ⏸️) | front#269, infra#151 |
| 12 | FUNC-22 | Configurações por categoria com busca; doação por Pix | ✅ | sql#93, back#155, front#270, infra#152 (v1 retroativo + v2) |
| 13 | FUNC-20 | Marketing: erro ao abrir a tela | ✅ | back#156, front#271, infra#153 (⏸️ gerador de material: fora do MVP) |
| 14 | FUNC-16 | Estúdio: girar/espelhar câmera, zoom com arrasto, sem aba Câmeras, download da Galeria | ✅ | front#272 (APK 14.0), infra#154 (⏸️ galeria na nuvem, playback completo, excluir músicas, editor de áudio multipista, editor de vídeo ampliado, exportação no servidor) |
| 15 | FUNC-15 | Treinos: treino, dieta e medidas | ✅ | sql#94, back#157, front#273, infra#155 (⏸️ banco de alimentos completo, código de barras, fotos de evolução) |
| 16 | FUNC-17 | Desenvolvimento acadêmico | ✅ | sql#95, backend#158, frontend#274, infra#156 |
| 17 | FUNC-11 | Mapas mentais e módulo Ferramentas | ✅ | sql#96, sql#97, backend#159, frontend#275, infra#157 |
| 18 | FUNC-09 | Diário de obra com PDF do dia | ✅ | sql#98, back#160, front#277, infra#158 |
| 19 | FUNC-07 | Editor livre de design (Placas) | ✅ | back#161, front#282, infra#159 |
| 20 | FUNC-21 | PWA instalável no iPhone | ✅ | front#284, infra#160 |
| 21 | FUNC-19 | Caixinha: planilha modelo da empresa preenchida na exportação | ✅ (modelo guardado no aparelho; na conta ⏸️; categoria quando o lançamento tiver) | front#286, infra#161 |
| 22 | FUNC-07 | Design livre também em Ferramentas | ⏳ (abre sozinho quando front#275 e #282 entrarem) | placas v4 |
| — | FUNC-02, 03, 18, partes de 08/10/16/20 | Dependem de decisões pendentes (pontos a confirmar), de serviços pagos ou da arquitetura (SPEC-21/22) | ⏸️ | |

## Registro
- 2026-12-03: FUNC-17 entregue (cursos, matérias por semestre, material do Bloco com etiqueta, provas no Cronograma). Fica para depois: editor de imagem/livre dentro da matéria. Próximo: FUNC-11.
- 2026-12-03: FUNC-11 entregue (editor de mapas com teclado, layouts, PNG/PDF; Fluxo de atividades da equipe com etapas no Cronograma; grupo Ferramentas com Mapas mentais e Editor de imagem). Fica para depois: editor livre de design (FUNC-07) e áudio/vídeo independentes (FUNC-16) no grupo. Próximo: FUNC-09.
- 2026-12-03: FUNC-09 entregue (Diário de obras: fotos do dia com legenda, PDF ao fechar, PDF e vídeo de evolução do período gerados no aparelho, compartilhar pelo WhatsApp). Próximo: FUNC-07.
- 2026-12-03: FUNC-07 entregue (editor livre de design em Placas e no Caderno: elementos soltos, camadas, grupos, cores hex/RGB, {obra}, PNG/PDF, salvar como modelo). Card em Ferramentas entra quando o grupo (front#275) estiver no develop. Próximo: FUNC-21.
- 2026-12-03: FUNC-21 entregue (app-android v12: "Instalar no iPhone" com o passo a passo da Tela de Início, tela cheia e sempre atualizado pelo ícone; Android já recebia telas e APK novo sozinho). App nativo iOS e Play Store ficam de fora (contas pagas). Próximo: card do editor de design em Ferramentas, fila, teste final e merge.
- 2026-12-03: FUNC-19 entregue (Caixinha v2: Excel da empresa preenchido direto no XML, mantendo formatação e fórmulas, baixado junto com o PDF único; modelo no aparelho). Design livre em Ferramentas preparado (placas v4), abre sozinho quando o grupo Ferramentas e a Placas v3 entrarem.
