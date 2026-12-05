# Documento unificado

| | |
|---|---|
| Slug | `documento-unificado` |
| Status | planejada (só especificação; ainda não implementada) |
| Versão atual | [v1](v1.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Bloco de notas > Novo > Documento (`/bloco/documento/:id`) e Ferramentas > Documentos |

## O que faz

Hoje, uma mesma história pode ficar espalhada em quatro lugares: um caderno, um mapa mental, um fluxo e um design. O **Documento** junta tudo num arquivo só: uma lista ordenada de blocos (Texto, Página de caderno, Mapa mental, Fluxo, Design e Planilha), cada um editado ali mesmo, com o editor que já existe para o tipo. O documento tem um sumário lateral e exporta tudo num PDF. A ação **"Juntar num documento"** copia itens existentes para um documento novo, sem mexer nos originais.

## Regras de negócio vigentes

Ainda não implementadas. As regras planejadas estão em [v1](v1.md):

- **RN-01** O documento tem dono, título e cor; a capa é o primeiro bloco de Design, se houver. _(v1)_
- **RN-02** O conteúdo de cada bloco usa o mesmo JSON da ferramenta original. _(v1)_
- **RN-03** O bloco de Fluxo é uma referência ao fluxo da equipe e mantém a sincronização com o Cronograma. _(v1)_
- **RN-04** Os demais blocos pertencem ao documento. _(v1)_
- **RN-05** A trava de versão vale por bloco. _(v1)_
- **RN-06** Os arquivos dos blocos ficam ligados ao documento. _(v1)_
- **RN-07** O documento usa a permissão `BLOCO_NOTAS`; os blocos de Mapa e Fluxo exigem também a permissão do módulo deles. _(v1)_
- **RN-08** Limites: 60 blocos e 5 MB por bloco. _(v1)_
- **RN-09** "Juntar" copia, e os originais ficam intactos. _(v1)_

## Onde está no código

Planejado (ver [v1](v1.md)):

- **SQL:**
  - `documento`, `documento_bloco` e `documento_arquivo`;
  - o tipo `DOCUMENTO` entra em `arquivo_compartilhamento`.
- **Backend:**
  - `DocumentoController` e `DocumentoServiceImpl`;
  - `/documentos/...`, incluindo `/documentos/juntar`.
- **Frontend:**
  - rota `/bloco/documento/:id`;
  - modo "embutido" dos editores do Bloco, dos Mapas, do Fluxo e do Design.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-05 | Especificação: documento com blocos de texto, página, mapa, fluxo, design e planilha; "Juntar num documento" | `feature-documento-unificado` | [infra#176](https://github.com/nord-center-org/nord-center-infra-agent/pull/176) (spec) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- `compartilhamento` v1 ([infra#175](https://github.com/nord-center-org/nord-center-infra-agent/pull/175)): é pré-requisito (a tabela de compartilhamento e o Design livre na conta).
- [Bloco de notas](../bloco-notas/README.md): ganha o tipo Documento, e o editor ganha o modo embutido.
- [Placas](../placas/README.md): o editor do Design livre ganha o modo embutido.
- [Cronograma semanal](../cronograma-semanal/README.md): os blocos de Fluxo continuam sincronizando as etapas com prazo.
