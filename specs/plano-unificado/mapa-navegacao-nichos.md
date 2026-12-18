# Navegação dos cinco nichos — mapa de reaproveitamento

Apoio de produto para desenhar os nichos. Não é o plano da SPEC-34, não aprova regras e não adiciona rotas. Usa a estrutura atual para evitar duplicar telas, permissões e favoritos.

## O que já existe

Conferido no código de `develop` do frontend, commit `fb2c3f0`: `src/react-app/App.tsx` registra rotas; `src/react-app/utils/navegacao.ts` fornece os mesmos itens para menu e cards do início. As rotas abaixo existem nesse código. A disponibilidade por perfil e o comportamento em navegador não foram testados neste levantamento.

| Nicho | Entradas atuais para reaproveitar | Porta de entrada sugerida e o que fica de fora |
|---|---|---|
| Obras | Entrega `/entrega`, Cronograma `/organizacional/cronograma`, Diário `/organizacional/diario-obras`, FVs `/organizacional/fvs` e Escadinha `/organizacional/escadinha`. | Entrada pela obra atual, com Planejamento, Campo, Qualidade, Entrega e Equipe. Não mostrar uma troca de empresa ou hierarquia configurável antes das SPEC-21/26. |
| Pessoal | Bloco de notas `/mapeamentos/bloco-notas`, Caixinha `/gestao/caixinha`, Gestão financeira `/gestao/financeiro`, Acadêmico `/gestao/academico` e Casamento `/gestao/casamento`. | Começar por tarefas pessoais existentes. “Eventos” é evolução do Casamento, não uma segunda ficha ou cópia agora. Não incluir saúde na estreia. |
| Fitness | Treinos `/gestao/treinos`, hoje dentro de Pessoal. | “Meus treinos” abre a tela atual quando liberada. A área de alunos e personal trainer fica para a SPEC-35. |
| Músicos | Estúdio `/gestao/repertorio`, hoje em Estúdio e divulgação. | “Meu repertório” abre o Estúdio existente. Banda, palco e VS ficam para a SPEC-36; não arrastar Marketing junto só porque hoje divide o grupo. |
| Games | Biblioteca `/gestao/games` e controles `/gestao/games/controle`. | Abrir a biblioteca existente e manter a engrenagem no próprio Nord Games. Não prometer emulador para todos nem habilitar recursos pendentes da SPEC-37. |

## Comportamento proposto para a Central de nichos

- No computador, cartões e atalhos no mesmo fluxo; no celular, lista em uma coluna, com o mesmo nome e ação. Nada importante depende de passar o mouse.
- A Central de nichos não substitui a Central da Equipe (`/central-equipe`). Ferramentas compartilhadas e Ajuda continuam encontráveis sem trocar de nicho.
- Um cartão usa apenas uma ação principal: **Abrir** para uma tela atual e liberada; **Indisponível nesta conta** sem ação quando não houver acesso; **Experimentar** só depois de existir uma demonstração isolada e aprovada. Não mostrar botão que só leva a um erro ou a um checkout.
- No primeiro corte, o cartão aponta para a rota atual. Novas rotas canônicas do plano unificado só nascem quando a spec correspondente estiver liberada. Menu, início e pesquisa passam a ler o mesmo catálogo; favoritos preservam o destino atual.
- Os endereços antigos de Entrega já apontam para suas vistas: `/entregas` para Agenda, `/apartamentos` e `/database` para Tabela, `/dashboard` para o painel. Não transformar esses aliases em módulos.

## Checklist para o dia da implementação

| Cenário | O que deve acontecer |
|---|---|
| Conta fictícia de Obras com acesso parcial | A Central mostra apenas ações liberadas. Menu, card inicial e link salvo chegam à mesma tela, sem duplicata. |
| Perfil pessoal sem acesso a Obras | Pessoal continua encontrável; URLs de obra não exibem dados ou tela de outra conta. Não usar esconder o menu como substituto do controle de acesso. |
| Perfil com mais de um nicho | Ir a Treinos, Estúdio ou Games e voltar à Central preserva um caminho coerente no desktop e no celular; cada favorito abre o destino que já existia. |
| Visitante durante transição | Sem demonstração efetiva, não exibir “Experimentar”. Depois da liberação, verificar expiração, dados fictícios separados e ausência de cobrança automática, conforme o plano aprovado. |
| Mudança de entrada de Entrega | Abrir todos os aliases acima, alternar as três vistas, recarregar e verificar que o histórico continua funcional. |

## Primeiro acesso a Obras — proposta de tela

A tela deve responder em ordem: **qual obra estou vendo, o que posso abrir e qual é o próximo passo?** No desktop, o nome da obra e o seletor ficam no cabeçalho; no celular, vêm antes dos atalhos. A primeira dobra mostra no máximo três ações: **Abrir Entrega**, **Ver Cronograma** e **Abrir Diário**. Só aparecem as ações liberadas; os demais módulos ficam no agrupamento existente.

| Estado | Texto ou ação principal | O que não deve acontecer |
|---|---|---|
| Carregando as obras | “Carregando suas obras…”; manter o espaço do seletor reservado, sem ação ativa. | Não piscar um nome antigo nem mostrar uma lista vazia antes da resposta. |
| Obra atual disponível | Nome da obra em destaque. Ações da obra atual. Se houver mais de uma obra disponível, mostrar **Trocar obra**. | Não duplicar “Trocar obra” no menu e não chamar essa ação de “Trocar empresa”. |
| Sem seleção válida, mas há obras disponíveis | Reutilizar a escolha inicial existente; se não houver obra válida ao final do carregamento, mostrar **Escolher obra**. | Não abrir um atalho com a referência que deixou de ser válida. |
| Consulta bem-sucedida, mas sem obras disponíveis | “Nenhuma obra vinculada a esta conta.” Mostrar **Abrir Ajuda**. | Não mostrar botão de cadastro fictício nem prometer acesso individual. |
| Falha ao carregar | “Não deu para carregar suas obras.” Mostrar **Tentar novamente**. | Não transformar uma falha de rede em “nenhuma obra cadastrada”. |
| Módulo sem acesso | Ocultar o atalho; link direto usa o estado de acesso já previsto no produto. | Não levar silenciosamente para outra obra nem confundir falta de acesso com tela vazia. |

**Conferência de código:** `useObra.tsx` já oferece obra atual, lista, carregamento, troca e recarga. A consulta vazia e a falha ficam indistinguíveis para quem consome o contexto: a falha também esvazia a lista. Segundo a revisão no PR #248, a barra lateral já tem seletor; reaproveitar ou reposicionar o mesmo controle, sem manter dois. Tanto a barra lateral quanto a entrada de Obras devem usar a mesma distinção entre carregamento, consulta vazia e falha. Antes de implementar a entrada, a interface precisa receber um estado explícito de falha. Este mapa não altera esse hook nem cria uma nova regra de acesso.

**Aceite proposto em desktop e celular:** simular consulta lenta, retorno vazio e falha seguida de tentativa bem-sucedida; abrir com uma obra, alternar entre duas obras fictícias e testar usuário com Entrega sem acesso ao Diário. Confirmar que cada caso exibe somente a mensagem e a ação da situação real. Os testes ainda não foram executados.

## Primeiro acesso a Pessoal — proposta de tela

Pessoal é o espaço das tarefas da pessoa. No desktop e no celular, a primeira dobra prioriza **Bloco de notas**, **Gestão financeira** e **Acadêmico**, respeitando o que estiver disponível. **Caixinha** continua como atalho próprio no grupo financeiro enquanto for uma tela separada; não trocar seu destino pelo da Gestão financeira. **Casamento** mantém o nome e a rota atuais até a evolução para Eventos. Treinos e Games podem ter atalhos cruzados durante a migração, mas o destino é a tela já existente do nicho, não uma segunda cópia.

| Situação | O que a pessoa vê | O que preservar |
|---|---|---|
| Primeira visita, sem registros pessoais | Atalhos liberados com ação direta, como **Abrir Bloco de notas**. | Não exigir escolher uma obra nem criar empresa para entender a página. Não inventar saldo, contadores ou amostras. |
| Pessoa com dados pessoais e vínculo com obra | Pessoal continua identificado como **Meu espaço**; Obras é outro destino da Central. | Não usar a troca de obra como substituto de troca de conta nem incluir dados de obra nos cartões pessoais. Confirmar o contrato real com as SPEC-21/25 antes de implementar. |
| Atalho legado ou favorito | Abrir o módulo original. Na migração, busca reconhece os termos antigos (como “Casamento”), sem repetir o cartão com dois nomes. | Manter caminho e parâmetros úteis; não trocar nome, rota e comportamento no mesmo passo sem compatibilidade. |
| Módulo pessoal não liberado | Não oferecer ação de abertura. Se a pessoa chegar por favorito, dar retorno claro sobre indisponibilidade e caminho para voltar. | Não redirecionar para Obras, cobrança ou página vazia. |
| Voltar de Treinos ou Games por um atalho cruzado | O destino é a tela existente; voltar retorna ao contexto que abriu o atalho. | No Android, um painel aberto deve fechar antes de mudar de página; favoritos podem abrir diretamente sem passar pela Central. |

**Aceite proposto:** comparar desktop e celular, com um perfil fictício só pessoal e outro também vinculado a uma obra; abrir cada atalho permitido; conferir Financeiro e Caixinha separadamente; recarregar favorito de Casamento e verificar que entra no mesmo módulo. Nenhum teste em navegador ou celular foi executado nesta rodada.

Sem alteração no aplicativo, no painel de specs, na cobrança ou nos dados. Base de produto: [plano unificado](README.md), [SPEC-34](../SPEC-34-central-nichos-pessoais/spec.md) e [inventário do MVP](../SPEC-24-documentacao-sdd/inventario-mvp.md).
