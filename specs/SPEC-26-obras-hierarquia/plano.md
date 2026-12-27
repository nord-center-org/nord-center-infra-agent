# SPEC-26 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

Parte do caminho já existe: a obra e as fases já são cadastro no backend (`/administracao/obras` e `/fases`, com os apartamentos vinculados à fase), e as torres e o modelo de ciclos da Escadinha já são por obra. O que falta é: torre, pavimento e unidade como cadastro (hoje vivem no código do apartamento, como `N1-01-0101`, e as torres só na Escadinha), tirar as fases escritas no frontend (`FASES_LEGADAS` em `contextoObra.ts` e o mapa de `apartamentoNome.ts`), pôr a conta da SPEC-21 em tudo e deixar o modelo de ciclos por construtora. A spec entra junto com a SPEC-21, na mesma janela de expandir e contrair. O backend e o SQL ficam com a Helena; as telas, com o Bento ([divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), item 9).

| Etapa | Itens da spec | Repositórios | Responsável | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Tabelas de torre, pavimento e unidade com a conta | 1 | sql | Helena | 10–14 h | SPEC-21 E01 e E02, P1, P2 |
| E02 Migrar os apartamentos e as torres atuais | 2, critério 3 | sql | Helena | 10–14 h | E01, P4 |
| E03 Backend da hierarquia | 1, critério 2 | backend | Helena | 14–18 h | E02, SPEC-21 E04 |
| E04 Entrega sem fases no código | 3, critério 1 | frontend | Bento | 8–12 h | E03 |
| E05 Modelo de ciclos por construtora | 4 | sql, backend | Helena | 8–12 h | E03, P3 |
| E06 Telas da hierarquia e dos modelos | 1, 4 | frontend | Bento | 12–16 h | E03, E05 |

**Total:** 62 a 86 horas.

**Ordem e paralelismo.**

```text
SPEC-21 E02 ──► E01 ──► E02 ──► E03 ──► E04
                                  ├──► E05 ──► E06
                                  └──────────► E06
```

- **E01 e E02** entram na janela de expansão da SPEC-21 (depois da E02 dela), como a SPEC-21 já prevê: as tabelas novas nascem com a conta.
- **E04** só começa quando o backend devolve a hierarquia, para a Entrega não ficar sem fases.
- Na ficha, todas as etapas ficam `bloqueada` pela SPEC-03 e pela SPEC-11 (campo "Bloqueada por") e pelas etapas da coluna "Depende de".
- Cada etapa sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03). Ordem de merge de cada entrega: SQL → backend → frontend → infra.

## E01 — Tabelas de torre, pavimento e unidade com a conta

**O que fazer:** a hierarquia fica empreendimento (a obra de hoje, P1), fase, torre, pavimento e unidade. A obra e a fase já existem; entram as tabelas de torre, pavimento e unidade, todas com a conta da SPEC-21 desde o início. A unidade aponta para o apartamento de hoje, e o código visível (como `N1-01-0101`) passa a ser montado a partir da hierarquia (P2). As torres da Escadinha passam a apontar para a torre da hierarquia.

**Execução:**

1. 🤖 DDL das tabelas novas, com a conta e as chaves, no `nord-tool-scripts-sql`, com entrada no `filelist.txt`.
2. 👤 **Nicolas (dono):** antes do merge do SQL, confirmar que o backup diário da SPEC-11 rodou no dia, porque o merge aplica o `filelist.txt` no Railway na hora. Conferir: run verde do workflow `Backup` no dia. **Confirmado:** pendente
3. 🤖 Teste de estrutura no CI do SQL (tabelas, chaves e conta presentes).

**Aceite:** as tabelas existem com a conta e nenhuma tabela atual muda.

## E02 — Migrar os apartamentos e as torres atuais

**O que fazer:** preencher torre, pavimento e unidade a partir do código de cada apartamento (fase, torre e unidade) e das torres da Escadinha, na conta interna NordTool. Os apartamentos cujo código não segue o padrão ficam num relatório e sem torre até o ajuste (P4); nada é apagado.

**Execução:**

1. 🤖 DML da migração e consulta de conferência (contagens por fase, torre e pavimento antes e depois), com o relatório dos códigos fora do padrão.
2. 👤 **Nicolas (dono):** antes do merge, confirmar o backup do dia e olhar o relatório dos códigos fora do padrão. Conferir: run verde do `Backup` no dia e comentário no PR. **Confirmado:** pendente

**Aceite:** critério 3 da spec: os dados atuais aparecem iguais na conta interna depois da migração, conferidos pelas contagens.

## E03 — Backend da hierarquia

**O que fazer:** cadastro de torre, pavimento e unidade ao lado do de obra e fase em `/administracao`, filtrado pela conta (SPEC-21 E04). A Escadinha e a Entrega passam a ler a hierarquia. As rotas de hoje continuam respondendo.

**Execução:**

1. 🤖 Endpoints, serviços e testes, entrando na guarda de isolamento da SPEC-21: duas contas com hierarquias diferentes, lado a lado, sem se enxergar.

**Aceite:** critério 2 da spec: duas contas com hierarquias diferentes funcionam lado a lado.

## E04 — Entrega sem fases no código

**O que fazer:** sair `FASES_LEGADAS` (`contextoObra.ts`), o mapa de siglas de `apartamentoNome.ts` e os filtros salvos por nome ("Nord 1") em `Apartamentos.tsx` e `Deliveries.tsx`. Os filtros passam a usar o id da fase vindo do backend, aceitando o valor salvo antigo uma vez para não perder a escolha de quem já usa.

**Execução:**

1. 🤖 Ajustes no frontend e um teste que falha se aparecer nome de fase escrito no código da Entrega.

**Aceite:** critério 1 da spec: nenhuma fase escrita no código da Entrega; um filtro salvo antes continua abrindo a mesma fase.

## E05 — Modelo de ciclos por construtora

**O que fazer:** hoje o modelo de ciclos da Escadinha é gravado por obra. A conta ganha uma biblioteca de modelos, com o padrão atual como modelo pronto (semente); cada obra escolhe um modelo da conta e pode ajustar a sua cópia (P3).

**Execução:**

1. 🤖 SQL e backend da biblioteca de modelos por conta, a semente com o padrão atual e testes.

**Aceite:** uma conta nova já tem o modelo padrão; uma obra que ajusta a cópia não muda o modelo da conta nem o de outra obra.

## E06 — Telas da hierarquia e dos modelos

**O que fazer:** cadastro do empreendimento até a unidade, com o caminho de criar várias unidades de uma vez (por pavimento), e a escolha e a edição do modelo de ciclos. A Escadinha segue o [fluxo atual](../plano-unificado/obras-fluxo-escadinha.md), agora lendo a hierarquia.

**Execução:**

1. 🤖 Telas e testes em desktop e celular.

**Aceite:** com uma conta fictícia, cadastrar um empreendimento com duas torres e abrir a Escadinha e a Entrega com a hierarquia nova.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-26-e01-tabelas-hierarquia` |
| E02 | `feature-spec-26-e02-migracao` |
| E03 | `feature-spec-26-e03-backend-hierarquia` |
| E04 | `feature-spec-26-e04-entrega-sem-fases` |
| E05 | `feature-spec-26-e05-modelos-ciclos` |
| E06 | `feature-spec-26-e06-telas-hierarquia` |

## Riscos

- **Código do apartamento como chave:** o código (`N1-01-0101`) aparece em documentos, termos e filtros. A migração lê o código, e o código continua o mesmo para os apartamentos atuais (P2).
- **Migração em dados reais da obra:** por isso o backup do dia e as contagens antes e depois em cada merge de SQL.
- **Filtros salvos no aparelho:** quem salvou "Nord 1" no navegador não pode perder a escolha; a E04 converte uma vez.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — O empreendimento é a obra que já existe no cadastro? (decidir antes da aprovação)
- P2 — O código do apartamento continua o mesmo? (decidir antes da aprovação)
- P3 — Modelo de ciclos: biblioteca por conta com cópia por obra? (decidir na E05)
- P4 — O que fazer com os apartamentos de código fora do padrão? (decidir na E02)
