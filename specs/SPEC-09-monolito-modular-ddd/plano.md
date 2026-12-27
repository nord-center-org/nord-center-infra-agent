# SPEC-09 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A refatoração do backend e do front para um monólito modular, um contexto de negócio por vez e sem mudar nenhuma rota nem contrato. Desde a spec (26/11/2026), o NordTool foi separado em nichos (Obras, Pessoal, Fitness, Músicos e Games, mais o módulo Eventos), e o backend passou de 517 para 995 classes. Por isso o mapa de contextos segue os nichos (P1). O backend fica com a Helena; o front, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP"). Cada um revisa as etapas do outro.

Duas coisas mudaram a favor: o `develop` do backend já está no Spring Boot 4.2.1 com Java 21, o que o Spring Modulith exige, e o ADR-015 já aceita testes de entidades e objetos de valor em `domain/**/*Test.java`. A ficha da SPEC-03 ainda mostra etapas em andamento, então a SPEC-09 continua `bloqueada` por ela até a SPEC-03 fechar.

As E01 e E02 são pequenas e vêm primeiro de propósito: com a arquitetura alvo escrita e a verificação no build, os módulos novos das SPEC-21, 22 e 23 já nascem no formato modular, como a spec pede, sem esperar a migração do resto. As SPEC-27 a 31 de Obras dependem das E07 e E08.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 ADR, arquitetura alvo e mapa de contextos | 1, 2, L-33 | infra | Helena | 10–14 h | P1 |
| E02 Fronteiras verificadas no build | 3, L-29 | backend | Helena | 16–24 h | E01, P3 |
| E03 Eventos de domínio com registro de publicação | L-28 | sql, backend | Helena | 16–20 h | E02, P4 |
| E04 Contexto piloto: Fitness | 4, 7 | backend | Helena | 60–80 h | E02, P2, P5 |
| E05 Contextos pessoais: Pessoal, Eventos e Músicos | 4 | backend | Helena | 70–90 h | E04 |
| E06 Conta e acesso, e o núcleo compartilhado | 4 | backend | Helena | 50–64 h | E04 |
| E07 Obras: cadastro, vistoria e entrega | 4 | backend | Helena | 70–90 h | E06 |
| E08 Obras: planejamento e registro de campo | 4 | backend | Helena | 60–76 h | E07 |
| E09 Assistente e Games | 4 | backend | Helena | 40–56 h | E06 |
| E10 Componentes base e tokens do tema | 5 | frontend | Bento | 30–44 h | SPEC-05, E01 |
| E11 Front por contexto, a começar pelo Fitness | 5 | frontend | Bento | 50–76 h | E10, E04 |
| E12 Verificação sem exceções no CI | L-33 | backend, infra | Helena | 8–12 h | E05 a E09 |

**Total:** 480 a 646 horas, dentro do prazo da spec (480 a 640 horas).

**Ordem e paralelismo.**

```text
E01 ──► E02 ──► E03
          └──► E04 ──► E05 ──────────────────┐
                 ├──► E06 ──► E07 ──► E08 ───┼──► E12
                 │      └──► E09 ────────────┘
                 └──► E11 (depois da E10, que depende da SPEC-05)
```

- **E01 e E02** são a base e não mexem em nenhuma regra de negócio.
- **E04** é o piloto: ensina o caminho que as outras repetem.
- **E05, E06 e E09** podem andar em paralelo depois do piloto, porque cada uma move pacotes diferentes. A **E07** vem depois da E06, porque Obras usa conta, papéis e o núcleo compartilhado.
- **E10 e E11** são do front e seguem a ordem da spec: só depois da SPEC-05, para a mudança de pastas ter testes protegendo.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-03 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03), um pacote por vez, com as guardas e a cobertura verdes. Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — ADR, arquitetura alvo e mapa de contextos

**O que fazer:** um ADR novo do monólito modular; a steering `arquitetura-alvo.md` com a estrutura `br.com.nord_tool_backend.<contexto>.api`, `.aplicacao`, `.dominio` e `.infraestrutura`; o `coding-standards.md` e o `testing.md` do backend reescritos para essa estrutura, com o caso de uso da `aplicacao` no lugar do `ServiceImpl` e os testes de domínio em `<contexto>/dominio/**/*Test.java` (o ADR-015 já aceita esses testes, só muda a pasta); e o mapa de contextos registrado na infra (P1).

**Execução:**

1. 🤖 ADR, steering, padrões e mapa no `nord-center-infra-agent`, com o `verificar-politica-testes.sh` do backend acompanhando a pasta nova num PR irmão.

**Aceite:** critério 1 da spec: ADR e steerings integrados antes do primeiro PR de código; critério 3: o mapa de contextos registrado.

## E02 — Fronteiras verificadas no build

**O que fazer:** o Spring Modulith no backend (P3) e uma guarda `ModulosGuardTest` em `guard/`, que roda `ApplicationModules.verify()`. Os pacotes de hoje ficam num módulo de transição (`legado`), com uma lista fechada das dependências que ainda existem; cada contexto migrado sai da lista, e a lista só diminui. A documentação dos módulos e os diagramas são gerados no build e alimentam a SPEC-14.

**Execução:**

1. 🤖 Dependência, guarda, lista de transição e geração da documentação, com a guarda falhando numa dependência nova entre módulos.

**Aceite:** um acesso novo ao interior de outro módulo falha o build; a documentação dos módulos sai no CI.

## E03 — Eventos de domínio com registro de publicação

**O que fazer:** o registro de publicação de eventos do Spring Modulith no Postgres, que guarda cada evento e reentrega em caso de falha (o papel da outbox da SPEC-15, e a base da SPEC-19). O primeiro evento real vem do piloto (por exemplo, treino registrado). Os módulos passam a conversar por eventos onde hoje um serviço chama o interior de outro (P4).

**Execução:**

1. 🤖 DDL da tabela de publicação de eventos no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Configuração do registro e o primeiro evento, com teste de reentrega depois de uma falha.

**Aceite:** um evento publicado e não processado volta a ser entregue depois de uma falha simulada.

## E04 — Contexto piloto: Fitness

**O que fazer:** mover treinos, treino e saúde e o que é só do Fitness para `fitness.api`, `.aplicacao`, `.dominio` e `.infraestrutura`, sem mudar rota, contrato nem tabela (P2). As regras que hoje estão no `ServiceImpl` e são do domínio (por exemplo, validações de série e de carga) vão para entidades e objetos de valor, com teste próprio. A decisão sobre o MapStruct sai daqui, num ADR novo (P5).

**Execução:**

1. 🤖 Migração em partes de até 500 linhas, cada uma com os testes verdes, a guarda da E02 verde e o Fitness fora da lista de transição.

**Aceite:** critério 2 da spec: o piloto migrado, com fronteiras verificadas no build e sem nenhuma mudança de contrato da API (conferido pelos testes de contrato e pelas guardas de segurança).

## E05 — Contextos pessoais: Pessoal, Eventos e Músicos

**O que fazer:** o mesmo caminho do piloto para Pessoal (financeiro, investimentos, projeção, caixinha, bloco de notas, mapa mental, acadêmico), Eventos (casamento, arte, convidados, fornecedores e marcos) e Músicos (repertório, cifras, Drumcam e gravações do estúdio). Todos seguem por usuário, com a guarda `DadosPorDonoGuardTest` verde.

**Execução:**

1. 🤖 Migração por contexto, em partes de até 500 linhas, com cada contexto saindo da lista de transição.

**Aceite:** os três contextos fora da lista, com a guarda de dados por dono e os testes verdes.

## E06 — Conta e acesso, e o núcleo compartilhado

**O que fazer:** Conta e acesso (usuário, perfil, permissões, sessão, cadastro, avatar, aceite de documentos e LGPD, e a conta da SPEC-21 quando ela chegar) e o núcleo compartilhado (segurança, armazenamento, erros, e-mail, notificações e push, cache e relógio). É a etapa mais sensível: as guardas `ContratoSegurancaGuardTest` e `RotasProtegidasGuardTest` precisam ficar verdes em cada parte.

**Execução:**

1. 🤖 Migração em partes de até 500 linhas, com as guardas de segurança verdes em cada uma.

**Aceite:** os dois contextos fora da lista, sem nenhuma rota pública nova e com as guardas verdes.

## E07 — Obras: cadastro, vistoria e entrega

**O que fazer:** Obras em submódulos: cadastro (obra, fases, empresas, cargos, colaboradores, ferramentas, placas) e vistoria e entrega (apartamentos, vistorias, termos de reprova, controle de chaves, pendências, Central de Entregas, FVs). É a etapa que destrava as SPEC-27, 28 e 31.

**Execução:**

1. 🤖 Migração por submódulo, em partes de até 500 linhas.

**Aceite:** os dois submódulos fora da lista, com os testes e as guardas verdes.

## E08 — Obras: planejamento e registro de campo

**O que fazer:** planejamento (cronograma semanal, equipe, medições, Escadinha, cubicagem, lote de cerâmica, projetos) e registro de campo (mapeamentos, relatório fotográfico, diário de obra). Destrava as SPEC-29 e 30.

**Execução:**

1. 🤖 Migração por submódulo, em partes de até 500 linhas.

**Aceite:** os dois submódulos fora da lista, com os testes e as guardas verdes.

## E09 — Assistente e Games

**O que fazer:** Assistente (Lugia, Davi Job, integrações, GitHub, Marketing) e Games (biblioteca, carreira, salas e moderação).

**Execução:**

1. 🤖 Migração por contexto, em partes de até 500 linhas.

**Aceite:** os dois contextos fora da lista, com os testes verdes.

## E10 — Componentes base e tokens do tema

**O que fazer:** a camada `ui/` com os componentes base (botão, campo, cartão, modal, tabela com `ColumnFilter` e cabeçalho), a partir do que já existe em `components/ui/` (`Botao`, `CabecalhoPagina`, `Segmentado`, `PreviaPdf`). As cores e os tamanhos do `PADRAO_VISUAL.md` viram tokens no tema do Tailwind, no lugar das classes repetidas.

**Execução:**

1. 🤖 Componentes, tokens e testes, sem mudança visual nas telas que já os usam.

**Aceite:** os componentes base documentados e usados nas telas novas.

## E11 — Front por contexto, a começar pelo Fitness

**O que fazer:** pastas `src/react-app/modulos/<contexto>/` com páginas, componentes, serviços e utils próprios, começando pelo Fitness, como no backend, e seguindo a mesma ordem. Uma regra de lint impede que um módulo importe o interior de outro.

**Execução:**

1. 🤖 Migração por contexto, com a regra de lint e os testes do front verdes.

**Aceite:** critério 4 da spec: o piloto em `modulos/` usa só componentes de `ui/`.

## E12 — Verificação sem exceções no CI

**O que fazer:** com todos os contextos migrados, a lista de transição da E02 fica vazia e sai; o `verify` do Spring Modulith e a regra de lint do front viram verificações permanentes no CI (fitness functions), para a arquitetura não voltar atrás.

**Execução:**

1. 🤖 Remoção da lista e o check obrigatório no CI do backend e do front.
2. 👤 **Nicolas (dono):** incluir os checks novos entre os obrigatórios dos rulesets de `develop` (SPEC-01 E02). Conferir: os checks aparecem como obrigatórios no ruleset. **Confirmado:** pendente

**Aceite:** o build falha em qualquer acesso ao interior de outro módulo, sem exceção.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-09-e01-arquitetura-alvo` |
| E02 | `chore-spec-09-e02-modulith` |
| E03 | `feature-spec-09-e03-eventos` |
| E04 | `refactor-spec-09-e04-fitness` |
| E05 | `refactor-spec-09-e05-pessoais` |
| E06 | `refactor-spec-09-e06-conta-nucleo` |
| E07 | `refactor-spec-09-e07-obras-entrega` |
| E08 | `refactor-spec-09-e08-obras-campo` |
| E09 | `refactor-spec-09-e09-assistente-games` |
| E10 | `feature-spec-09-e10-ui-base` |
| E11 | `refactor-spec-09-e11-front-modulos` |
| E12 | `ci-spec-09-e12-fronteiras` |

## Riscos

- **Mudança de contrato escondida:** mover classes pode mudar o nome de um campo serializado ou de uma rota. Os testes de serviço, as guardas de rota e a comparação do OpenAPI antes e depois (SPEC-14) seguram isso em cada parte.
- **Conflito com o trabalho em andamento:** mover pacotes quebra PRs abertos que mexem nos mesmos arquivos. Cada parte avisa os PRs abertos do mesmo contexto, e a migração de um contexto espera as entregas dele que já estão em revisão.
- **Tamanho:** 480 horas ou mais. O piloto mede o ritmo real; se passar muito da estimativa, o plano é revisto antes das E05 a E09.
- **Duas estruturas ao mesmo tempo:** enquanto a lista de transição existe, há código no formato velho e no novo. A steering da E01 diz que todo código novo nasce no formato novo.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — O mapa de contextos segue os nichos? (decidir antes da aprovação)
- P2 — Qual é o contexto piloto? (decidir antes da aprovação)
- P3 — Spring Modulith ou ArchUnit para verificar as fronteiras? (decidir na E02)
- P4 — "EDD" quer dizer Event-Driven Design? (decidir na E03)
- P5 — O MapStruct entra com a reorganização? (decidir na E04)
