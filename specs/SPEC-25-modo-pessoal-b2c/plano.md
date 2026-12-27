# SPEC-25 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

A spec estende a conta da SPEC-21 com o tipo (pessoal ou empresa) e faz as regras de Obras mudarem por modo. Os nichos pessoais (Pessoal, Fitness e Músicos) continuam por usuário, fora da conta, como a SPEC-21 decidiu nas respostas da P1 e da P2: a conta pessoal só existe para quem usa Obras sozinho, como o engenheiro autônomo do plano Obras Campo. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), "Depois do MVP"). Cada um revisa as etapas do outro.

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Tipo da conta: pessoal ou empresa | 1 | sql, backend | Helena | 8–12 h | SPEC-21 E01, P1, P6 |
| E02 Regras por modo | 2 | backend | Helena | 12–16 h | E01, SPEC-21 E08 e E10, P5 |
| E03 Cadastro com a escolha do modo | 4 (backend) | backend | Helena | 8–10 h | E01, SPEC-21 E09 |
| E04 Virar empresa, levando os dados | 3 | sql, backend | Helena | 10–14 h | E02, P3 |
| E05 Voltar para pessoal, com uma pessoa e confirmação | 3 | backend | Helena | 6–8 h | E04, P4 |
| E06 Telas: escolha do modo e troca | 4 | frontend | Bento | 10–14 h | E03 a E05, SPEC-21 E12 e E13 |

**Total:** 54 a 74 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E01 ──► E01 ──► E02 ──► E04 ──► E05
                  └──► E03 ──────────────┴──► E06
```

- **E01** pode começar logo depois da SPEC-21 E01, porque o tipo é uma coluna da conta nova e o padrão é `EMPRESA` para a conta interna NordTool.
- **E02** precisa dos papéis (SPEC-21 E08) e do serviço único de limites (SPEC-21 E10), porque é nesse serviço que as regras por modo entram.
- **E03 a E05** podem sair em paralelo à E02 nas partes que não dependem dela, mas integram depois.
- Na ficha, todas as etapas ficam `bloqueada` até as etapas da SPEC-21 da coluna "Depende de".
- Cada etapa de backend sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Tipo da conta: pessoal ou empresa

**O que fazer:** a `conta` da SPEC-21 ganha o tipo, `PESSOAL` ou `EMPRESA`. Uma conta pessoal tem uma pessoa só, que é a dona e a administradora. A conta interna NordTool é `EMPRESA`. Quem hoje se cadastra sozinho (perfil Básico) continua sem conta até usar Obras (P1 e P6); os módulos pessoais dele não mudam.

**Execução:**

1. 🤖 DDL do tipo na `conta`, com `EMPRESA` para as contas existentes, no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 O tipo na conta ativa do token e no `ContaAtualProvider`, com testes no backend.

**Aceite:** toda conta tem um tipo; a conta interna é `EMPRESA`; uma conta `PESSOAL` com mais de uma pessoa é recusada pelo servidor.

## E02 — Regras por modo

**O que fazer:** o serviço único de limites da SPEC-21 E10 responde pelo modo. Na conta pessoal: não há convite nem papéis, e a mesma pessoa registra e aprova. Hoje há aprovação ou liberação por outra pessoa ou por cargo na liberação de chaves (cargos que podem liberar), nas FVs aprovadas e no "Liberado para" dos projetos; no modo pessoal, cada uma vira uma confirmação da própria pessoa, registrada com ela como autora (P5). Na empresa, tudo continua como hoje, com os papéis da SPEC-21 E08.

**Execução:**

1. 🤖 Regras por modo no serviço de limites, ajustes nos fluxos de chaves, FVs e projetos, e testes nos dois modos, incluindo a guarda de isolamento da SPEC-21.

**Aceite:** critério 1 da spec: uma conta pessoal usa Obras Campo sem convite nem papéis, e cada aprovação fica com a própria pessoa; na empresa, as aprovações seguem os papéis.

## E03 — Cadastro com a escolha do modo

**O que fazer:** o cadastro (`CadastroServiceImpl`, que hoje cria a pessoa no perfil Básico) passa a perguntar o modo quando a pessoa escolhe Obras: **Sozinho** cria uma conta `PESSOAL`; **Com a minha empresa** segue o cadastro da empresa da SPEC-21 E09. Para os nichos pessoais, o cadastro continua como hoje, sem conta.

**Execução:**

1. 🤖 Backend do cadastro com o modo e testes, mantendo as respostas que não revelam se um e-mail existe.

**Aceite:** quem se cadastra sozinho para Obras entra numa conta pessoal; quem se cadastra só para Fitness não ganha conta.

## E04 — Virar empresa, levando os dados

**O que fazer:** a conta pessoal vira empresa a qualquer momento: o tipo muda, a dona vira administradora, os convites e os papéis passam a valer e nenhum dado se move, porque tudo já está na mesma conta. O plano muda pela SPEC-22 (P3). Os módulos pessoais da pessoa não entram na conta e continuam dela.

**Execução:**

1. 🤖 SQL e backend da troca, registrada na auditoria, com testes: dados preservados, convites liberados e guarda de isolamento verde nos dois modos.

**Aceite:** critério 2 da spec: a troca mantém todos os dados e libera convites; critério 3: a guarda continua verde.

## E05 — Voltar para pessoal, com uma pessoa e confirmação

**O que fazer:** o caminho de volta só existe quando a conta tem uma pessoa ativa, e pede confirmação. Convites pendentes são cancelados e o histórico de papéis fica (P4).

**Execução:**

1. 🤖 Backend da volta, com testes: recusada com duas pessoas ativas, aceita com uma e com confirmação.

**Aceite:** uma conta de empresa com duas pessoas ativas não volta para pessoal; com uma, volta depois da confirmação e mantém os dados.

## E06 — Telas: escolha do modo e troca

**O que fazer:** a escolha do modo no cadastro de Obras, o botão **Virar empresa** na conta pessoal, a volta para pessoal quando ela é possível e o que muda nas aprovações do modo pessoal (o botão de confirmar da própria pessoa).

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** os três critérios da spec conferidos pela tela, com uma conta pessoal fictícia que vira empresa, convida uma pessoa e não consegue voltar enquanto ela está ativa.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-25-e01-tipo-conta` |
| E02 | `feature-spec-25-e02-regras-modo` |
| E03 | `feature-spec-25-e03-cadastro-modo` |
| E04 | `feature-spec-25-e04-virar-empresa` |
| E05 | `feature-spec-25-e05-voltar-pessoal` |
| E06 | `feature-spec-25-e06-telas-modo` |

## Riscos

- **Aprovação sem segunda pessoa:** no modo pessoal, quem registra aprova. Isso é o pedido da spec, mas em registros de qualidade (FVs) a aprovação deixa de ser uma conferência independente; a tela deixa claro que foi a própria pessoa (P5).
- **Duas noções de "conta":** a pessoa pode ter os nichos pessoais (sem conta) e uma conta pessoal de Obras. O texto das telas precisa separar "Meu espaço" (pessoal) de "Minha obra" (conta), como o mapa de navegação dos nichos já pede.
- **Mudança de plano na troca:** virar empresa muda o preço; sem a SPEC-22 pronta, a E04 não liga.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — A conta pessoal nasce no cadastro de qualquer pessoa ou só para quem usa Obras? (decidir antes da aprovação)
- P2 — Uma pessoa pode ter a conta pessoal e também participar de empresas? (decidir antes da aprovação)
- P3 — O que acontece com o plano e o preço ao virar empresa? (decidir na E04)
- P4 — O que acontece com convites e papéis ao voltar para pessoal? (decidir na E05)
- P5 — No modo pessoal, a aprovação é automática ou com um clique da própria pessoa? (decidir na E02)
- P6 — As pessoas do perfil Básico de hoje são o modo pessoal? (decidir na E01)
