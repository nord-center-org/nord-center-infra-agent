# SPEC-24 — Inventário inicial da documentação do MVP

Levantamento para o plano da SPEC-24. Não aprova a spec, não reserva etapas e não altera o aplicativo. Bento levanta o comportamento já existente; Helena define a estrutura SDD, os templates, a policy e o contexto MCP. O formato final segue o plano aprovado.

## Fontes e limite da evidência

- Infra: `develop` em `c4c1c15`. O [catálogo](../../features/README.md) já tem fichas para parte do MVP; a lista de órfãs contém aliases, duplicatas e itens já registrados. Não criar outra ficha só porque há dois endereços.
- Frontend: `develop` em `fb2c3f0`. Rotas abaixo conferidas em `src/react-app/App.tsx`. Ter uma rota não prova disponibilidade no menu, autorização do perfil ou funcionamento no ambiente publicado.
- Backend: referência local de `develop` em `9bf53c4`. Presença de controladores verificada no código; contrato e execução ainda não foram testados nesta rodada.
- SQL: referência local de `develop` em `bbe8566`; presença de migração não prova aplicação em uma instância.
- Não foram usados clientes reais, gravações, senhas, tokens ou dados de produção.

## Lotes na ordem do MVP

| Lote | Telas confirmadas na árvore consultada | O que documentar a partir do código |
|---|---|---|
| 1. Vistoria e entrega | `/entrega`; `/entregas` redireciona para agenda, `/apartamentos` e `/database` para tabela, `/dashboard` para a entrada do mesmo módulo | Aproveitar [Entrega](../../features/entrega/README.md). Registrar agenda, tabela e situação da unidade em uma única ficha; mapear histórico de vistoria e termo de reprova. Validar termo com anexo sintético e estados de vazio/erro. |
| 2. Planejamento | `/organizacional/cronograma`, `/organizacional/projetos`, `/organizacional/escadinha`, `/organizacional/medicoes` | Aproveitar [Cronograma](../../features/cronograma-semanal/README.md), [Projetos](../../features/controle-projetos/README.md) e [Escadinha](../../features/escadinha/README.md). Medições é candidata a ficha legada: conferir catálogo e histórico antes de criar. Separar visualização atual da hierarquia configurável futura (SPEC-26). |
| 3. Registro de campo | `/organizacional/diario-obras`, `/organizacional/fvs`, `/organizacional/rte`, `/mapeamentos/pendencias`, `/mapeamentos/relatorio-fotografico` | Aproveitar [Diário](../../features/diario-obra/README.md), [FVs](../../features/controle-fvs/README.md), [Pendências](../../features/pendencias-canteiro/README.md) e [Relatório fotográfico](../../features/relatorio-fotografico/README.md). RTE: o endereço carrega `ConcretagemInProgress`; não afirmar ficha, persistência ou fluxo completo até rastrear os registros atuais. Aceite, offline e sincronização pertencem às specs posteriores. |
| 4. Cadastros que sustentam o MVP | Cadastro de obra/equipe/unidade: rastrear dentro dos fluxos existentes. `/organizacional/controle-chaves` e `/treinamentos` são rotas existentes, com inclusão final no lote a confirmar. | Mapear só cadastros usados pelos fluxos dos lotes 1–3; distinguir configuração de obra, dados de apoio e conta. Não tratar `/cadastro` público como tela de cadastro de obra. Aproveitar [Controle de Chaves](../../features/controle-chaves/README.md) e [Treinamentos](../../features/controle-treinamentos/README.md) se entrarem no recorte. |

### Evidência mínima por funcionalidade

1. Conferir o ponto de entrada, a visibilidade no menu e o fluxo feliz com dados fictícios locais; anotar estados vazio/carregando/erro que existam. Não confundir comportamento previsto com observado.
2. Vincular a ficha existente e preservar suas versões. Se realmente não houver registro, propor v1 retroativo, com decisões históricas marcadas como não registradas.
3. Rastrear cada operação da tela ao serviço correspondente e aos artefatos dos repositórios envolvidos; apontar as fontes em vez de duplicar a implementação.
4. Para uma API de produto, preparar collection Postman v2.1 executável pelo Newman, conforme [P1](decisoes.md), sem valores de credenciais, com exemplos fictícios. Se a tela não usa API, declarar que a collection não se aplica. Não publicar detalhes de autenticação, autorização interna ou controles de segurança.
5. Uma pessoa revisa as fichas retroativas conforme a SPEC-24; Helena e Bento fazem revisão cruzada sem assumir a etapa do outro. Não marcar concluído no painel antes de integrar a entrega e passar nas validações.

## Limites para as telas dos nichos

- A Central e as páginas dos cinco nichos (Obras, Pessoal, Fitness, Músicos e Games) cabem na frente de Bento, mas a SPEC-34 está bloqueada pela SPEC-21. Cadastro de empresa, convites, troca de conta e hierarquia real também não podem prometer isolamento antes das bases das SPEC-21/26.
- Não criar agora rota paralela, nova autenticação, demonstração com dados reais, cobrança ou cadastro de empresa ficticiamente funcional.
- A divergência entre pré-autorização dos merges e a autonomia nível 0 é decisão de governança separada; este levantamento não altera `config/autonomia.json`.

## Lote 1 — Roteiro auditável de Vistoria e Entrega

A ficha [Entrega v1](../../features/entrega/v1.md) já descreve a unificação. Não recriar a ficha nem reescrever essa versão. Este roteiro é insumo para completar o contexto depois de aprovada e reservada a etapa da SPEC-24.

| Fluxo | Conferido por leitura do frontend | Prova a executar com dados fictícios |
|---|---|---|
| Entrada e navegação | `Entrega.tsx` usa três vistas; URL ausente ou diferente de `agenda`/`tabela` cai no painel. O seletor usa a query sem depender de uma segunda tela de login. | Abrir os quatro atalhos antigos, alternar as vistas, recarregar e testar em desktop e celular. Verificar que a vista corresponde à URL. |
| Painel e DAT | `PainelEntrega.tsx` carrega os apartamentos e o resumo DAT; os estados de nenhum cadastro e de nenhum resultado por filtro são distintos. Há recarga do painel e do DAT depois de uma mudança no termo. | Criar duas obras fictícias, uma com unidades aprovadas e reprovadas e outra sem unidades. Na primeira, testar card, período e fase e conferir números contra a lista; na segunda, conferir vazio real. |
| Agenda | `Deliveries.tsx` oferece Semana Vigente, Próxima Semana e Tudo, com “Ver todas as semanas” no vazio da seleção. | Inserir dois agendamentos em semanas diferentes; confirmar que cada um só aparece na semana esperada e ambos aparecem em Tudo. |
| Tabela e termo | `Apartamentos.tsx` exporta a planilha a partir da lista filtrada; permite abrir termo e fotos. O botão de baixar termos concluídos desabilita quando não há termo concluído selecionado. | Misturar unidades com e sem termo concluído; filtrar, exportar e comparar linhas. Usar duas fotos sintéticas para conferir abrir, ordenar e baixar o termo; não testar com documentos de morador. |

**Estado da validação:** fontes conferidas em `develop` nesta rodada. Nenhum caso da coluna “Prova” foi executado aqui; os resultados históricos em Entrega v1 não substituem nova execução. Sem alteração de rota, dados, permissão ou status no painel de specs.

### Aceite de interface do lote 1 — teclado, celular e perda de conexão

Este complemento é um roteiro de QA para **Vistoria e Entrega**, não uma execução nem uma reserva da E06. Use apenas uma obra e unidades fictícias autorizadas, um perfil fictício com acesso ao módulo e imagens sintéticas. Anote ambiente, versão, navegador, tamanho de tela e resultado por caso; não anexe dados de moradores nem tokens.

| Caso | O que observar |
|---|---|
| Teclado nas três vistas | Percorrer painel, agenda e tabela sem mouse. Verificar foco visível, ordem coerente e ativação das ações por teclado. O elemento anunciado como ativo deve corresponder à vista exibida, inclusive ao abrir um atalho legado. |
| Termo e retorno do foco | Abrir o termo pela ação da unidade. Ao fechar ou cancelar sem salvar, verificar se o foco volta à ação que abriu o termo (ou, se ela sumiu após a atualização, à lista). Se houver modal, o teclado não deve alcançar os controles que ficaram atrás dele. |
| Janela estreita | A 390 px, conferir acesso aos filtros, ao controle de limpar e à ação do termo sem rolagem horizontal da página; se a tabela precisar rolar, a rolagem deve ficar dentro dela. Voltar do termo não deve limpar o filtro da lista. |
| Rede indisponível e recuperação | Simular falha na consulta, sem tocar nos dados. Verificar que a mensagem não confunde falha com lista vazia. Restabelecer a conexão, repetir a consulta e conferir se a lista e os totais representam o mesmo recorte. |
| Operação indisponível | Selecionar registros fictícios sem termo concluído. Conferir que o download de termos não inicia e que fica claro o que faltou selecionar; não basta mudar só a cor do botão. |

**Critério de registro:** marque `passou`, `falhou` ou `não executado`; nos dois últimos, indique o primeiro ponto observado ou o impedimento. Separe Chromium com viewport móvel de teste no APK físico. O aceite da E06 continua condicionado à E04 e à validação com base isolada, sem alterar o [PR #290](https://github.com/nord-center-org/nord-center-infra-agent/pull/290).

## Lotes 2 a 4 — Roteiros preparados para a documentação retroativa

Os comportamentos abaixo foram conferidos nos componentes do frontend. Os casos da última coluna são propostas de teste, não resultados. Usar obras e registros fictícios, sem copiar documentos de clientes.

| Área e fonte atual | Comportamento a registrar | Caso de validação |
|---|---|---|
| Planejamento — `Cronograma_semanal.tsx` | Visão e filtros lembrados por aparelho; busca, categoria, pessoas, colunas e ordenação fazem parte das preferências. | Alterar visão, filtrar por uma pessoa, recarregar e depois limpar. Conferir se tela e exportação mantêm o recorte escolhido conforme o modo. |
| Planejamento — `Projetos.tsx` e `Treinamentos.tsx` | Projetos usa nomes ativos do TRC para liberar folhas, com orientação para importar em Treinamentos; busca e filtro de reentregas. | Começar sem TRC, importar planilha fictícia e conferir a pessoa disponível em Projetos; registrar uma entrega e uma reentrega. |
| Planejamento — `Medicoes.tsx` | Busca e filtro por status; vazio de cadastro e vazio de filtro são mensagens distintas. | Cadastrar duas medições em situações diferentes, filtrar e limpar; usar o resultado para decidir se Medições precisa de ficha legada própria. |
| Registro de campo — `DiarioObra.tsx` | Busca em resumo e legendas, filtro de dias abertos e ação de fechar indisponível sem foto. | Fazer um dia fictício sem foto, anexar uma imagem sintética, fechar e conferir os filtros de texto e de dias abertos. Não confundir fechamento atual com aceite do morador. |
| Registro de campo — `Fvs.tsx` e `Escadinha.tsx` | FVs seleciona torre, pavimento e ciclo; mostra contagens de pendências/reprovações e aviso de edição não salva. Escadinha tem consulta própria de FVs. | Alterar uma célula fictícia, validar o indicador após salvar e recarregar ambas as telas. Não afirmar que a atualização cruzada já foi comprovada. |
| Cadastros de apoio — `Treinamentos.tsx` | Há modelos de importação; sem modelos a orientação muda entre quem pode editar e quem só consulta. | Rodar com dois perfis fictícios e uma planilha de exemplo; conferir orientação, prévia de mapeamento e tratamento de cabeçalho incompleto. |

**Fora desta entrega:** RTE continua em levantamento; não foi validado fluxo completo. A configuração multiempresa, a nova hierarquia e as demonstrações públicas não entram como comportamento atual: dependem das specs próprias.
