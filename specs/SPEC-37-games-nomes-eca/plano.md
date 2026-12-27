# SPEC-37 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)). Nenhum título será trocado neste PR.

## Visão geral

| Etapa | Itens da spec | Repositórios | Dono | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Inventário e busca de nomes/arte | 1 | infra | Bento | 5–8 h | aprovação do plano |
| E02 Troca visual e compatibilidade | 2 | frontend, infra | Bento | 10–16 h | E01 e P1 |
| E03 Planejamento de acesso etário e moderação | 3 | infra, backend, frontend | Helena (regras) e Bento (telas) | 5–8 h de diagnóstico | validação de escopo |
| E04 Preparar e testar as proteções | 3 | infra, backend, frontend | Helena (regras) e Bento (telas) | reestimar após E03 | E03 |
| E05 Liberação de público e emuladores | 4 | infra | Nicolas (decisão de liberação) | após E04 | E04 e P2 |

**Ordem e paralelismo:** item 5 do MVP = E01 e E02. Não esperar plataforma para revisar nomes e arte. E03 a E05 não são pré-requisito da troca interna, mas são portões para ampliar elegibilidade. Não publicar mudança de regras junto do renomeio. Respeitar lotes de até 500 linhas de código e ordem de integração por repositório; etapas de arranjo e diagnóstico não alteram estado vivo.

## E01 — Inventário e busca de nomes/arte

Usar os 19 itens da spec. Separar nome pretendido, nome publicado, ID estável e escopo de arte. Incluir arte original/reutilizada e evidência de origem para cada candidato, inclusive 1945, cujo nome ficaria igual. Não remover rótulo atual só porque foi substituído num documento. Valores históricos e IDs não são apagados; o objetivo é parar de exibir rótulo ou arte antiga nas telas públicas depois da revisão.

**Execução:**

1. 🤖 Entregar matriz no infra: ID do catálogo, superfícies de exibição, salva/sala/URL afetadas, nome candidato, ativos e evidência. Registrar no [buscador do INPI](https://busca.inpi.gov.br/pePI/) consultas por expressão e por variantes, sem confundir termos parecidos ou resultados de outra atividade com autorização. Usar o [guia oficial](https://www.gov.br/inpi/pt-br/servicos/marcas/guia-basico) para orientar pesquisa por marca e atividade. Registrar data, termos, classes/especificações pertinentes, links/processos e status. Sem acesso ao resultado, anotar “não verificado”, nunca “livre”. Priorizar Arka-Nord e Apex Run, sem pular os demais.

**Aceite:** 19 linhas com destino, evidência de consulta ou status não verificado e situação da arte. Itens inconclusivos não passam ao lote de troca. A busca é triagem, não autorização de uso.

> **Execução da E01 (2026-12-18):** matriz em [inventario-nomes.md](inventario-nomes.md), com os 19 títulos: ID, superfícies, busca exata no INPI nas classes 9, 41 e 28 (e por radical em ARKA e APEX), situação da arte e destino. Resultado: 15 liberáveis. 4 ficam inconclusivos e fora do lote: Apex Run (APEX LEGENDS em vigor na classe 41), Blockline e Trench (registros em vigor na classe 9) e Arka-Nord (busca limpa, mas o prefixo lembra o jogo de origem). Achados para a E02: as entradas antigas de `novidades.ts` repetem os nomes de origem, os recentes guardam o nome e as capas não têm registro de procedência.

## E02 — Troca visual e compatibilidade

Separar rótulo visível do ID. Revisar vitrine, recentes, busca, ficha de jogo, sala, ajuda e títulos internos; não reaproveitar logos ou personagens de terceiros. Manter a capa de 1945 onde for a capa original já aceita, salvo evidência de procedência que exija nova decisão; não mexer na mecânica.

**Execução:**

1. 🤖 Após P1, trocar no frontend apenas nomes e artes do lote liberado em `utils/games/catalogo.ts`, `capasJogos.ts`, ativos em `public/games-player/capas/` e superfícies com textos próprios. Preservar a chave original em saves, histórico e links; se recentes antigos mostram nome armazenado, resolver o nome atual pelo ID na apresentação sem migrar a chave, sem renomear jogos importados do usuário.
2. 🤖 Incluir testes de catálogo e ativos, compatibilidade de save e sala em fixtures e conferência visual em desktop/celular. Registrar evidência por lote no infra. No mesmo PR do frontend, acrescentar uma entrada em `src/react-app/utils/novidades.ts`, conforme a [policy de novidades](../../policies/novidades.md), explicando onde encontrar os jogos com os nomes novos, sem voltar a exibir ou guardar nomes antigos no catálogo ou na busca.
3. 👤 **Nicolas:** mesclar o lote para `develop` só depois de P1 registrada, revisão e CI verde. O merge do frontend aciona o Railway Develop e publica o lote nesse ambiente; não é só integração de código e não promove produção. Conferir: resposta de P1, CI e CD do commit integrado. **Confirmado:** pendente

**Aceite:** o nome atual aparece em todos os destinos do lote; save pré-existente reabre, favorito de jogo aponta para a mesma ficha e sala antiga usa a mesma identidade. Nas capas novas, nenhum ativo de origem pendente. A entrada em Novidades aponta para a biblioteca e ajuda a localizar os títulos atuais sem reintroduzir nomes antigos. Conferir abertura e retorno à tela cheia sem alterar controles ou saída.

> **Execução da E02 (2026-12-18):** passos 1 e 2 🤖 em nord-tool-frontend#407.
> - **Nomes:** os 15 liberáveis trocados no catálogo, na ficha, nos títulos, nos `aria-label`s e nos textos dos jogos. IDs, saves e salas não mudam.
> - **Recentes:** mostram o nome atual pelo ID, sem migrar a chave.
> - **Four Colors:** verso, face e menu ficaram com arte própria: círculo reto e sigla 4C, sem o oval inclinado e sem a marca do jogo de origem. O aviso virou "ÚLTIMA!".
> - **Novidades:** as entradas antigas foram reescritas com os nomes atuais, e há uma entrada nova.
> - **Testes:** um teste impede que os nomes antigos do lote voltem ao catálogo, à busca e às novidades. Houve conferência visual local no desktop e no celular.
>
> **Pendente:**
> - **Passo 3 👤:** o Nicolas mescla o #407, o que publica no Railway Develop. Fica registrado e contornado.
> - **Revisão de arte jogo a jogo:** os personagens, veículos e tabuleiro de Stray Bullet, New Business, Dinamite Rush e Bombardeio. Os jogos são desenhados por código, mas a conferência individual que a matriz pede ainda falta.
> - **Fora do lote:** os 4 inconclusivos (Apex Run, Blockline, Trench e Arka-Nord) continuam com o nome atual até decisão humana.

> **Reconciliação de 27/12/2026 — E02:** #407 atualizado com Develop, head `dc602bff73b81b5f539d867df10059dd2fc08ddb`. As alterações concorrentes em `Games.tsx` e `novidades.ts` foram conciliadas sem mudar IDs de jogos nem apagar registros: 209 novidades no Develop, 199 no PR, 210 IDs únicos na união. Os demais 43 arquivos do lote foram preservados. Comparação pós-conciliação: 45 caminhos originais, nenhuma remoção; verificação estática de IDs, sem marcadores de conflito. Não equivale a novo playtest físico ou aprovação de arte. CI do head novo/revisão cruzada pendentes. A branch irmã `feature-spec-37-e02-nomes` na infra registra esta evidência para o gate de documentação. P1 preservada; os quatro candidatos inconclusivos e revisão de artes permanecem pendentes. Passo 3 humano não confirmado; ordem de merge frontend #407 → infra (PR desta branch), sem produção.

## E03 — Planejamento de acesso etário e moderação

Não presumir que um aviso na tela aplica acesso. Inventariar os fluxos de conta, jogo, sala, voz, denúncias e emulação; não publicar detalhes restritos de segurança ou dados de pessoas. Separar políticas de produto, interface e verificação no servidor. Não acrescentar cadastro, pagamento ou integração de terceiros à etapa de nomes.

**Execução:**

1. 🤖 Documentar capacidades verificadas e lacunas em frontend/backend, estados da tela e critérios de teste com perfis sintéticos. Identificar se existem voz, compra aleatória paga, uso de dados para verificar idade e hospedagem de jogos comerciais, sem declarar conformidade a partir de ausência de evidência. Definir telas de indisponibilidade, denúncia e recurso junto da plataforma, sem liberar público.

**Aceite:** mapa com o que existe, o que não foi verificado, dono de cada fluxo e forma de provar que a regra vale também por link direto e por sala; nenhuma informação pessoal real nos testes.

**Nota da execução (2026-12-18):** o mapa está em [acesso-etario.md](acesso-etario.md). Os Games não têm loja, compra aleatória paga, chat nem voz nas salas; a voz existe só na Sala de Voz do DrumCam, sem regra de idade nem denúncia; a conta não guarda idade nem responsável; o catálogo compartilhado de emulação depende só da declaração de autorização de quem publica. As cinco lacunas e a matriz de perfis fictícios orientam a E04.

## E04 — Preparar e testar as proteções

A preparação e os testes não dependem da P2. O ambiente de teste usa perfis fictícios e não amplia a elegibilidade pública.

**Execução:**

1. 🤖 Com o desenho da E03, preparar e testar por etapas as proteções de menor/responsável, voz, moderação e emulação restrita. Verificar as restrições no servidor e nas telas, a ausência de hospedagem de jogos comerciais e de compra aleatória paga, conforme a spec. Entregar evidências para a E05 sem ativação pública.

**Nota da execução (2026-12-19):** a E04 entra por partes, cada uma com teste no servidor.
1. Emulação restrita: subacesso `GAMES_EMULACAO`, exigido no servidor para biblioteca, capa e salas SNES. Quem não tem a liberação vê "Emulação não liberada", e quem já estava com a sessão aberta não perde o acesso (backend #237).
2. Denúncia, banimento temporário e recurso: tabelas no SQL #129 e regras no backend da parte 2. Os registros entram no inventário da SPEC-20 (grupo 21).
3. Voz para menores só com contatos.
4. Idade e responsável, com o aceite da SPEC-20.

As telas são do Bento. Nada muda o público atual.

**Aceite:** evidências anexadas, com resultados e lacunas, inclusive por link direto e por sala. Permanece o público atual.

## E05 — Liberação de público e emuladores

A frente de nomes não autoriza lançamento para público novo. A etapa só pode ser reservada após as evidências da E04 e a resposta da P2.

**Execução:**

1. 👤 **Nicolas:** confirmar o escopo de liberação da P2 depois da revisão jurídica/do produto e dos testes da E04, antes de qualquer ativação pública. Conferir: liberação registrada no PR de lançamento com escopo e data. **Confirmado:** pendente

**Aceite:** o público atual permanece até a confirmação humana; qualquer liberação segue apenas o escopo registrado. Se o desenho mudar, atualizar o plano antes de implementar.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-37-e01-inventario` |
| E02 | `feature-spec-37-e02-nomes-e-capas` |
| E03 | `docs-spec-37-e03-acesso-moderacao` |
| E04 | `feature-spec-37-e04-protecao-games` |
| E05 | `docs-spec-37-e05-liberacao-games` |

## Riscos

- Nome reaparece em recentes, exportação, sala ou tela de jogo: testar lista de superfícies, não só o card.
- Renomear o ID quebra continuidade: testar com saves e URLs anteriores.
- Confundir triagem ou mudança visual com liberação pública: lotes e aprovações separados.

## Perguntas ao responsável

- P1 — Quais candidatos e artes entram no lote, dadas as evidências da E01? (E02)
- P2 — Qual escopo de público pode ser liberado depois da revisão? (E05)
