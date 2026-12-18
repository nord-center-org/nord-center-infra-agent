# Fitness: entrada de Treinos

Proposta de interface para reaproveitar Treinos no lançamento dos nichos, sem depender do mapa geral ou da [SPEC-35](../SPEC-35-fitness-personal/README.md). Não altera o aplicativo. Personal trainer, alunos convidados, vitrine, assinatura e permissões empresariais ficam fora deste recorte.

## Primeira dobra

**Meus treinos** · Abra suas fichas e acompanhe suas sessões.

| Ação | Destino atual | Tratamento na entrada |
|---|---|---|
| **Abrir Treinos** (principal) | `/gestao/treinos` | Abre **Treino**, com fichas, calendário e histórico. Se houver treino para o dia, a tela atual mostra **Treino de hoje**; a entrada não inicia a sessão nem pede dados adicionais. |
| **Dieta** | `/gestao/treinos?aba=dieta` | Mantém o atalho pessoal quando o módulo Treinos estiver liberado; não exibe valores na Central. |
| **Medidas corporais** | `/gestao/treinos?aba=medidas` | Mantém o destino atual quando o módulo Treinos estiver liberado; não antecipa números, metas ou histórico. |

Em desktop, uma ação principal com dois atalhos secundários; no celular, as mesmas ações em uma coluna, com texto visível e alvos de toque separados. Dieta e Medidas continuam abas de Treinos, não novos módulos. O atalho de Pessoal, os favoritos e a busca por “Treinos” ou “academia” podem continuar chegando à rota existente; não criar tela duplicada nem nova URL.

## Estados para o primeiro uso

| Situação | Estado esperado |
|---|---|
| Primeira visita sem fichas | A Central mostra **Abrir Treinos**, sem pressupor o conteúdo. Dentro de Treinos, **Montar a primeira** já leva ao editor. Não mostrar “sem treino hoje” como se a pessoa já tivesse fichas. |
| Fichas existentes, mas nada marcado para hoje | Manter acesso às fichas, calendário e histórico. Não exibir erro nem iniciar ficha automaticamente. |
| Carregamento ou falha de rede | Em **Treino**, **Dieta** e **Medidas corporais**, separar carregamento, falha e consulta bem-sucedida sem dados; mostrar **Tentar de novo** na falha de cada aba. Hoje o contador de Treino pode mostrar zero durante a carga ou a falha. Dieta limpa pratos e perfil, e Medidas limpa o histórico na falha; ambas oferecem **Fechar**, mas ainda não **Tentar de novo**. A implementação não deve tratar isso como ausência confirmada de registros ou primeira configuração. |
| Módulo indisponível | Sem ação de abertura nem prévia de dados. Um favorito direto deve continuar sujeito à autorização da aplicação, não à visibilidade do card. |
| Modal aberto no celular | Fechar primeiro a camada ativa, sem trocar de aba. Hoje o Voltar é consumido sem ação no Modo Treino; a implementação deve acionar a mesma confirmação do botão de sair: **Sair sem registrar este treino?**. Cancelar mantém a sessão em andamento, sem perder o progresso atual. |

## Aceite antes de entregar a tela

1. Em desktop e celular, abrir o principal e os links de Dieta/Medidas; recarregar cada um e confirmar a aba. Verificar teclado, foco visível, toque e textos sem depender de ícones.
2. Com perfis fictícios, testar primeira ficha, treino do dia, e dia livre. Em **Treino**, **Dieta** e **Medidas corporais**, simular falha de carregamento seguida de **Tentar de novo**; conferir que erro não aparece como zero, lista vazia ou primeira configuração. Concluir uma sessão de teste e conferir o histórico. A entrada sozinha não começa ou registra nenhum treino.
3. Usar duas contas de teste sem vínculos e uma sem acesso. Testar o link direto, voltar de uma aba e fechar o editor no Android. No Modo Treino, pressionar Voltar, conferir **Sair sem registrar este treino?**, cancelar e continuar no mesmo exercício sem perder o progresso. Repetir e confirmar para verificar que fecha sem registrar a sessão. Nenhuma informação pessoal aparece na Central ou para outra conta. Não usar registros reais de treino, dieta ou medidas no teste.

**Conferido no frontend `develop` (`fb2c3f0`):** rota em `App.tsx`, item Treinos em `utils/navegacao.ts` e abas, estados e fluxos em `pages/Treinos.tsx`; estados de falha e Voltar conferidos também em `Dieta.tsx`, `Medidas.tsx`, `ModoTreino.tsx` e `VoltarSobreposicao.tsx`. Aceites de navegador e Android são propostas, não testes executados.
