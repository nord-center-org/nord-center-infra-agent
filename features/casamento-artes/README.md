# Casamento — Artes

| | |
|---|---|
| Slug | `casamento-artes` |
| Status | ativa |
| Versão atual | [v1](v1.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Gestão Individual > Casamento > aba Artes (`/gestao/casamento`) |

## O que faz

Guarda e mostra as artes do casamento: convite, save the date, cardápio, papelaria e identidade visual, em PDF ou imagem. Cada arte aparece numa grade com miniatura, filtrada por categoria. Ela abre em tela cheia sem baixar e pode ser renomeada, trocada de categoria, baixada ou excluída.

## Regras de negócio vigentes

- **RN-01** Arquivo PDF, JPEG ou PNG de até 15 MB, conferido pelo conteúdo e não só pela extensão. Os arquivos ficam no armazenamento do NordTool, como os anexos dos fornecedores. _(v1)_
- **RN-02** As categorias são Convite, Save the date, Cardápio, Papelaria, Identidade e Outras; a padrão é Outras. O título tem até 150 caracteres e vem do nome do arquivo quando não é informado. _(v1)_
- **RN-03** O acesso é o do módulo Casamento: LEITURA vê e baixa; ESCRITA envia, renomeia, troca a categoria e exclui. _(v1)_
- **RN-04** Até 300 artes guardadas; acima disso, é preciso excluir alguma para enviar outra. _(v1)_
- **RN-05** Excluir uma arte apaga também o arquivo dela. _(v1)_

## Onde está no código

- **SQL:** `DDL/79.casamento_arte_ddl.sql` (tabela `casamento_arte`, com o arquivo em `arquivo_armazenado`).
- **Backend:**
  - endpoints `GET/POST /casamento/artes`, `PUT/DELETE /casamento/artes/{id}` e `GET /casamento/artes/{id}/arquivo`;
  - `CasamentoArteServiceImpl` (com teste), `CasamentoArteRepository(Impl)`, `CasamentoArteDto`, `CasamentoArteForm`;
  - queries `SPS/SPI/SPU/SPD.CASAMENTO.ARTE.*` em `casamento.properties`.
- **Frontend:**
  - `components/casamento/ArtesTab.tsx` (grade, filtros, visualizador e edição);
  - `utils/casamentoArtes.ts` (com teste);
  - métodos de artes em `CasamentoService`;
  - aba "Artes" em `pages/Casamento.tsx`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-01 | Aba Artes no Casamento: enviar, ver em tela cheia, organizar e excluir as artes | `feature-casamento-artes` | [scripts-sql#84](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/84), [backend#141](https://github.com/nord-center-org/nord-tool-backend/pull/141), [frontend#249](https://github.com/nord-center-org/nord-tool-frontend/pull/249), infra (este PR) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

Depende do armazenamento de arquivos do NordTool (`ArmazenamentoService` e `arquivo_armazenado`) e do validador de anexos (`ArquivoValidador`), os mesmos dos contratos dos fornecedores. O acesso segue o módulo `CASAMENTO`.
