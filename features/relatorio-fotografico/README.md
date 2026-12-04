# Relatório fotográfico

| | |
|---|---|
| Slug | `relatorio-fotografico` |
| Status | ativa |
| Versão atual | [v5](v5.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Mapeamentos > Relatório fotográfico (`/mapeamentos/relatorio-fotografico`) |

## O que faz

Relatórios com fotos organizadas por item (observação + fotos), criados livres ou a partir de modelos, com edição de foto (cortar, girar, marcar) e PDF no layout escolhido. Cada relatório é de quem criou; dá para compartilhar com pessoas e equipes, e o administrador do módulo vê todos.

## Regras de negócio vigentes

- **RN-01** Permissão `RELATORIO_FOTOGRAFICO`: Ver lista, abre e baixa; Editar cria e preenche os próprios; Admin mantém os modelos e vê, altera e compartilha os relatórios de todos. _(v1, v2)_
- **RN-02** Um modelo traz itens, layout da página, fonte, cabeçalho, marca d'água e ícone; modelo desativado não serve para relatório novo. _(v1)_
- **RN-03** Até 200 fotos por relatório; cada imagem até 5 MB, reduzida no aparelho (até 1280 px) antes de enviar. _(v1)_
- **RN-04** Relatório concluído não é editado; reabrir volta para preenchimento. _(v1)_
- **RN-05** O relatório é de quem criou, não da obra/fase: cada pessoa vê os seus e os compartilhados com ela. _(v2)_
- **RN-06** Quem criou (ou o administrador) compartilha com pessoas, com a própria equipe da hierarquia ou com uma equipe do cronograma (marca todos os membros); até 200 pessoas ativas. Quem recebe vê e baixa o PDF, mas não altera. _(v2)_
- **RN-07** O modelo de um relatório em preenchimento pode ser trocado (ou tirado) por quem pode editá-lo. Nada do que foi preenchido é apagado. Opcionalmente, entram no fim os itens do modelo que faltam (sem repetir pelo nome) e o layout dele. Modelo desativado só vale se já era o do relatório. _(v3)_
- **RN-08** No PDF, as fotos saem sem contorno (moldura) em volta; o tamanho e a posição delas não mudam. _(v4)_

## Onde está no código

- **SQL:** `DDL/*relatorio_fotografico*` (relatórios, itens, fotos e modelos), `DDL/65.relatorio_compartilhamento_ddl.sql`.
- **Backend:** `RelatorioFotograficoReadController` e `RelatorioFotograficoWriteController` (`/api/v1/nord-tool/relatorios-fotograficos`), `RelatorioFotograficoServiceImpl`, `RelatorioFotograficoRepositoryImpl`, `RelatorioLayouts`, `query/relatorio-fotografico.properties`.
- **Frontend:** `pages/RelatorioFotografico.tsx`, `components/relatorio/` (`EditorRelatorio`, `NovoRelatorioModal`, `TrocarModeloModal`, `ModelosModal`, `EditorFoto`, `CapturaFoto`, `SeletorLayout`), `components/cronograma/CompartilharItem.tsx`, `services/RelatorioFotograficoService.ts`, `utils/relatorioFotografico.ts`, `utils/pdfRelatorioFotografico.ts`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | — (retroativo) | Relatórios por obra/fase, modelos, edição de fotos e PDF | — | não registrados |
| [v2](v2.md) | 2026-11-05 | Relatórios por usuário, administrador vê todos e compartilhamento com pessoas e equipes | `feature-relatorio-fotografico-v2` | [sql#68](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/68), [backend#111](https://github.com/nord-center-org/nord-tool-backend/pull/111), [frontend#158](https://github.com/nord-center-org/nord-tool-frontend/pull/158), [infra#29](https://github.com/nord-center-org/nord-center-infra-agent/pull/29) |
| [v3](v3.md) | 2026-11-11 | Trocar o modelo do relatório depois de criado | `feature-relatorio-fotografico-v3` | [backend#123](https://github.com/nord-center-org/nord-tool-backend/pull/123), [frontend#172](https://github.com/nord-center-org/nord-tool-frontend/pull/172), [infra#43](https://github.com/nord-center-org/nord-center-infra-agent/pull/43) |
| [v4](v4.md) | 2026-11-11 | Fotos do PDF sem o contorno cinza | `feature-relatorio-fotografico-v4` | [frontend#175](https://github.com/nord-center-org/nord-tool-frontend/pull/175), [infra#46](https://github.com/nord-center-org/nord-center-infra-agent/pull/46) |
| [v5](v5.md) | 2026-12-03 | Nome do item uma vez por seção no PDF; legenda só da foto | `feature-relatorio-fotografico-v5` | [frontend#257](https://github.com/nord-center-org/nord-tool-frontend/pull/257), infra (este PR) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

| 2026-12-04 | `fix-relatorio-fotografico-ajuda-mover-foto` | VIS-07: ajuda visível junto às fotos e associada ao botão de mover enquanto não houver outro item salvo. Nenhuma mudança na API. | [frontend#293](https://github.com/nord-center-org/nord-tool-frontend/pull/293) |

## Dependências e impactos

Usa as pessoas (hierarquia) e as equipes do [cronograma semanal](../cronograma-semanal/README.md) para compartilhar e o armazenamento de arquivos para as fotos e imagens dos modelos.
