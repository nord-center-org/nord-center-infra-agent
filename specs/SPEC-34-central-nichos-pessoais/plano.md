# SPEC-34 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A spec vira dez etapas em três blocos. O primeiro (E01 a E04) organiza os cinco nichos na Central com as telas que já existem, sem rota nova, sem cobrança e sem demonstração. O segundo (E05 a E08) cria a demonstração de 2 horas, isolada no servidor: nos nichos pessoais, um usuário temporário, porque os dados pessoais são por usuário (SPEC-21, P1 e P2); em Obras, uma conta temporária da SPEC-21. O terceiro (E09 e E10) transforma o Casamento no módulo Eventos. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), item 16). Cada um revisa as etapas do outro.

O ponto de partida é o [mapa de navegação dos nichos](../plano-unificado/mapa-navegacao-nichos.md), que já conferiu as rotas atuais e propôs o comportamento da Central e as entradas de Obras e Pessoal.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Catálogo único dos cinco nichos | 1 | frontend | Bento | 8–10 h | P1 |
| E02 Central de nichos, só com o que já existe | 1 | frontend | Bento | 10–14 h | E01, P7 |
| E03 Entradas de Obras e de Pessoal | 1 | frontend | Bento | 10–14 h | E02 |
| E04 Nichos liberados por conta no servidor | 1 | backend, frontend | Helena | 8–12 h | E02, SPEC-21 E10 |
| E05 Demonstração isolada no servidor | 2 | sql, backend | Helena | 20–28 h | dados pessoais por dono no ar, SPEC-21 E06 (só Obras), SPEC-17 (captcha), P2, P3, P4, P8 |
| E06 Expurgo da demonstração em 2 horas | 2, critério 1 | backend | Helena | 8–10 h | E05, SPEC-20 E05 e E08, SPEC-21 E11 (só Obras) |
| E07 Levar a demonstração para a conta, uma vez | 2, critério 2 | sql, backend | Helena | 12–16 h | E05, SPEC-22, SPEC-25, P5 |
| E08 Telas da demonstração | 2 | frontend | Bento | 12–16 h | E05 a E07 |
| E09 Eventos a partir do Casamento: dados e regras | 3 | sql, backend | Helena | 16–20 h | dados pessoais por dono no ar, SPEC-21 E04 e E10, P6 |
| E10 Telas do Eventos | 3 | frontend | Bento | 8–12 h | E09 |

**Total:** 112 a 152 horas.

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E03
          └──► E04 ◄── SPEC-21 E10
dados por dono + SPEC-21 E06 ──► E05 ──► E06
                  └───► E07 ──► E08
SPEC-21 E04 e E10 ──► E09 ──► E10
```

- **E01 a E03** só reorganizam telas que já existem. Se a P1 for aprovada, andam antes da SPEC-21; senão, esperam a spec inteira, como diz a ficha hoje.
- **E04** troca a fonte da Central (o catálogo local da E01) pelo que o servidor diz que a conta pode abrir. O front continua escondendo o que não pode, mas quem decide é o servidor.
- **E05 a E08** esperam o isolamento que cada nicho usa: nos pessoais, o filtro por dono (`id_usuario_dono` e `EscopoDono`) ligado para todos; em Obras, o filtro e o RLS por conta da SPEC-21. A demonstração não pode enxergar dado de outra pessoa nem de outra conta.
- **E09 e E10** podem andar em paralelo com a demonstração, depois do filtro por conta.
- **Na ficha,** as E01 a E03 ficam `planejada`, porque só esperam a P1; as E04 a E10 ficam `bloqueada` pelas etapas da SPEC-21 (e das outras specs) da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Catálogo único dos cinco nichos

**O que fazer:** um catálogo `nichos.ts` com Obras, Pessoal, Fitness, Músicos e Games, cada um com nome, ícone, descrição curta e as telas atuais de `utils/navegacao.ts` que pertencem a ele. Menu, cards do início e busca passam a ler o mesmo catálogo, para não duplicar telas. Os grupos de Obras (Planejamento da obra, Campo, Qualidade e materiais, Entrega e Equipe) continuam como estão, agrupados sob Obras. Treinos, com a parte de saúde (dieta e medidas), sai de Pessoal e vai para Fitness, e assim Pessoal estreia sem saúde; Estúdio vai para Músicos sem levar Marketing; Games vira nicho próprio. Ferramentas e Ajuda ficam fora dos nichos, encontráveis de qualquer um. Nenhuma rota muda e os favoritos abrem o mesmo destino.

**Execução:**

1. 🤖 `src/react-app/utils/nichos.ts` com testes, e `navegacao.ts`, `Home.tsx` e a busca do menu lendo o catálogo. Teste que toda tela que hoje aparece no menu continua aparecendo uma vez só.

**Aceite:** o menu e o início mostram as mesmas telas de antes, agora sob os cinco nichos; a busca acha os nomes antigos (como "gestão individual" e "Casamento"); um favorito salvo antes abre a mesma tela.

## E02 — Central de nichos, só com o que já existe

**O que fazer:** a página da Central com um cartão por nicho, no computador em grade e no celular em uma coluna. Cada cartão tem uma ação só: **Abrir** quando há ao menos uma tela liberada, ou **Indisponível nesta conta**, sem botão, quando não há. **Experimentar** não aparece até a E08. A Central não substitui a Central da Equipe (`/central-equipe`). Os estados seguem o checklist do mapa de navegação.

**Execução:**

1. 🤖 Página da Central, no endereço da P7, com testes de acesso parcial, sem acesso e com mais de um nicho, em desktop e celular.

**Aceite:** o checklist "Para o dia da implementação" do mapa de navegação passa com contas fictícias: acesso parcial a Obras, só pessoal e mais de um nicho.

## E03 — Entradas de Obras e de Pessoal

**O que fazer:** a primeira tela de Obras e a de Pessoal, como propostas no mapa de navegação. Em Obras, o `useObra.tsx` ganha um estado explícito de falha, para a tela e a barra lateral distinguirem "carregando", "nenhuma obra" e "não deu para carregar"; o seletor de obra é o mesmo da barra lateral, sem duplicar. Em Pessoal, os atalhos de Bloco de notas, Gestão financeira e Acadêmico, com Caixinha e Casamento no próprio lugar.

**Execução:**

1. 🤖 Estado de falha no `useObra.tsx`, com testes dos consumidores atuais.
2. 🤖 Entradas de Obras e de Pessoal, com os casos do mapa (consulta lenta, vazia, falha e nova tentativa; perfil só pessoal e perfil com obra).

**Aceite:** os casos das tabelas "Primeiro acesso a Obras" e "Primeiro acesso a Pessoal" do mapa, conferidos em desktop e celular.

## E04 — Nichos liberados por conta no servidor

**O que fazer:** `GET /nichos` devolve os nichos e as telas que a pessoa pode abrir: os pessoais pelo que ela assinou (SPEC-21, P2) e Obras pelos módulos e flags da conta ativa (SPEC-21 E10), sempre junto das permissões atuais (`Modulo`, `perfil_permissao` e `usuario_permissao`). A Central passa a ler essa resposta. O mapa de `Modulo` para nicho fica num lugar só no backend, com teste que falha se um módulo novo não tiver nicho.

**Execução:**

1. 🤖 Endpoint, mapa de módulos por nicho e testes no backend, entrando na guarda de isolamento da SPEC-21.
2. 🤖 A Central e o menu lendo o endpoint, com o catálogo local da E01 só como reserva enquanto carrega.

**Aceite:** com o front adulterado, uma tela de nicho não liberado continua recusada pelo servidor; a Central mostra o mesmo que o servidor devolve.

## E05 — Demonstração isolada no servidor

**O que fazer:** nos nichos pessoais (Pessoal, Fitness e Músicos), a demonstração é um usuário temporário com um perfil próprio (`DEMONSTRACAO`), dono só dos próprios dados, como qualquer pessoa no modo pessoal (SPEC-21, P1 e P2). Em Obras, é uma conta temporária da SPEC-21 do tipo `DEMONSTRACAO`, com esse usuário dentro. Os dois nascem sem cadastro, só com os dados fictícios do nicho escolhido (P4). O token vale 2 horas, não renova além disso e só abre as telas do nicho. Ela não gera cobrança, não manda e-mail, não usa a Lugia nem provedores de IA e não grava dado pessoal. O limite por aparelho (P3) e o captcha da SPEC-17 seguram o abuso. Tudo o que ela grava tem como dono o usuário temporário (e, em Obras, a conta temporária), então o filtro por dono e, em Obras, o filtro e o RLS da SPEC-21 já isolam as demonstrações umas das outras e do resto.

**Execução:**

1. 🤖 DDL do perfil e do tipo de conta `DEMONSTRACAO`, da tabela de demonstrações (nicho, início, fim e identificador do aparelho em hash) e dos dados fictícios por nicho no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 `POST /demonstracao/{nicho}` (público, com captcha e limite), token de 2 horas restrito ao nicho e testes no backend.

**Aceite:** duas demonstrações ao mesmo tempo não se enxergam; a demonstração não abre outra tela nem outro nicho; nenhuma linha fora do dono (ou da conta) da demonstração é criada.

## E06 — Expurgo da demonstração em 2 horas

**O que fazer:** um job apaga o usuário temporário e tudo o que ele gravou quando passa do prazo, reaproveitando a exclusão do titular da SPEC-20 E05 e, em Obras, a exclusão de conta da SPEC-21 E11, com o resumo de execução do job de retenção da SPEC-20 E08. Diferente do expurgo da SPEC-20, este já nasce ligado, porque só toca usuários e contas `DEMONSTRACAO`.

**Execução:**

1. 🤖 Job, consulta que só enxerga demonstrações vencidas e testes, incluindo um que falha se o job tocar outro usuário ou outra conta.

**Aceite:** critério 1 da spec: depois de 2 horas não sobra dado da demonstração, e ela não gerou dado de produção nem direito de uso.

## E07 — Levar a demonstração para a conta, uma vez

**O que fazer:** quem assina o nicho dentro das 2 horas leva o que montou. O usuário temporário vira o usuário de verdade no cadastro (e, em Obras, a conta temporária vira a conta de verdade, pela SPEC-25), em vez de copiar os dados, e só uma vez por demonstração. Depois da conversão, os dados fictícios de exemplo saem e fica só o que a pessoa criou. Os casos de quem já tem conta estão na P5.

**Execução:**

1. 🤖 SQL e backend da conversão, ligada ao fim da assinatura da SPEC-22, com testes: conversão dentro do prazo, fora do prazo, segunda tentativa e demonstração já apagada.

**Aceite:** critério 2 da spec: quem assina dentro das 2 horas leva o que montou, uma vez só; fora do prazo, a assinatura funciona e começa vazia.

## E08 — Telas da demonstração

**O que fazer:** o botão **Experimentar** nos cartões da Central, o aviso do tempo que falta, a tela de fim da demonstração e o caminho para assinar e levar o que montou. Num aparelho que já passou do limite (P3), o cartão mostra **Abrir** só para quem tem conta.

**Execução:**

1. 🤖 Telas e testes em desktop e celular, incluindo o fim do tempo no meio de uma tela e a volta à Central.

**Aceite:** a linha "Visitante durante transição" do checklist do mapa de navegação, com expiração, dados fictícios separados e nenhuma cobrança automática.

## E09 — Eventos a partir do Casamento: dados e regras

**O que fazer:** o Casamento vira o módulo Eventos, com o tipo do evento (por exemplo casamento, aniversário, formatura e evento de empresa) e as mesmas partes de hoje (configuração, convidados, fornecedores, marcos, artes, anexos e painel). Hoje os dados do Casamento são da equipe para quem não é do perfil Básico (`EscopoDono`), que já vê só os próprios (`id_usuario_dono`, lote 110). No Eventos, o evento de uma pessoa é dela (por dono, como os outros módulos pessoais) e o de uma empresa é da conta (SPEC-21). O que existe hoje vira um evento do tipo casamento, no dono ou na conta que a P6 indicar. O módulo é vendido à parte para pessoa e empresa (R$ 9,90 no plano unificado), ligado pela flag de módulo da SPEC-21 E10; a cobrança em si é da SPEC-22. O `Modulo.CASAMENTO` continua valendo como sinônimo até a E10 trocar as telas.

**Execução:**

1. 🤖 DDL e DML do tipo de evento e da migração dos dados atuais no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar o backup do dia (SPEC-11). Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Backend do Eventos, com as rotas atuais do Casamento ainda respondendo, e testes.

**Aceite:** todo convidado, fornecedor, marco, arte e anexo de hoje aparece no evento do tipo casamento; uma conta sem o módulo Eventos é recusada pelo servidor.

## E10 — Telas do Eventos

**O que fazer:** a tela do Casamento passa a se chamar Eventos, com a escolha do tipo do evento. O endereço `/gestao/casamento` continua abrindo o mesmo evento, e a busca acha "Casamento".

**Execução:**

1. 🤖 Telas, endereço antigo como alias e testes.

**Aceite:** um favorito do Casamento abre o evento do tipo casamento, sem duplicar o cartão em Pessoal.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-34-e01-catalogo-nichos` |
| E02 | `feature-spec-34-e02-central-nichos` |
| E03 | `feature-spec-34-e03-entradas` |
| E04 | `feature-spec-34-e04-nichos-servidor` |
| E05 | `feature-spec-34-e05-demonstracao` |
| E06 | `feature-spec-34-e06-expurgo-demo` |
| E07 | `feature-spec-34-e07-levar-demo` |
| E08 | `feature-spec-34-e08-telas-demo` |
| E09 | `feature-spec-34-e09-eventos` |
| E10 | `feature-spec-34-e10-telas-eventos` |

## Riscos

- **Demonstração aberta ao público:** é a primeira rota que cria dados sem login. O captcha da SPEC-17, o limite por aparelho, o prazo curto e o isolamento por dono (e por conta em Obras) reduzem o abuso; sem esse isolamento ligado, a E05 não começa.
- **Esconder no menu não é controle de acesso:** até a E04, a Central só reflete as permissões atuais; o servidor continua decidindo cada rota.
- **Dados do Casamento da equipe:** a migração para o Eventos mexe em dados compartilhados; por isso o backup do dia antes do SQL e a P6.
- **Conflito com a SPEC-23:** o plano gratuito de 15 minutos e a demonstração de 2 horas se sobrepõem (P2).
- **Games para visitante:** a demonstração de Games esbarra no acesso etário da SPEC-37 E03 (P8).

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — As E01 a E03 podem andar antes da SPEC-21? (decidir antes da aprovação)
- P2 — A demonstração de 2 horas substitui o plano gratuito de 15 minutos da SPEC-23? (decidir antes da aprovação)
- P3 — Como limitar a demonstração por aparelho sem guardar dado pessoal? (decidir na E05)
- P4 — A demonstração começa vazia ou com um exemplo pronto? (decidir na E05)
- P5 — Quem já tem conta pode levar uma demonstração? (decidir na E07)
- P6 — Para que conta vão os dados atuais do Casamento? (decidir na E09)
- P7 — Endereço da Central de nichos (decidir na E02)
- P8 — Games entra na demonstração? (decidir na E05)
