# Controle de FVs

| | |
|---|---|
| Slug | `controle-fvs` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Organizacional > FVs (`/organizacional/fvs`) |

## O que faz

Controla as Fichas de Verificação (FVs) de cada ciclo da Escadinha. Cada ciclo tem a sua lista de FVs. Quando o ciclo começa num pavimento, essas FVs viram pendências "Pendente criar", até alguém colar o link do Snag.

A visão por ciclo mostra, torre a torre ou na obra toda, o que está pendente ou reprovado. Cada FV guarda o histórico de quem a criou, colou o link e mudou o status. Uma FV reprovada pode abrir reinspeção. A lista mostra há quantos dias cada FV está pendente, permite atualizar várias de uma vez e exporta para Excel.

## Regras de negócio vigentes

- **RN-01** Cada ciclo tem a sua lista de FVs, na ordem. Mudar a lista vale para os próximos inícios; as FVs já criadas não mudam. _(v1; v2: lista em linhas com ordem e "Copiar de outro ciclo")_
- **RN-02** O início de um ciclo num pavimento é registrado uma vez só, e só se o ciclo já tem FVs configuradas. As FVs da configuração daquele momento viram "Pendente criar" automáticas. _(v1)_
- **RN-03** Na primeira configuração de um ciclo que já começou em algum pavimento, quem configura escolhe entre "só os próximos inícios" e "também os que já começaram". A primeira opção grava esses inícios sem pendências (`in_sem_pendencias`), e eles nunca as geram depois. Essa escolha exige escrita no módulo. _(v2)_
- **RN-04** Sem link do Snag só valem Pendente criar e Cancelada. Os outros status são recusados com "Cole o link do Snag antes de mudar o status". Com link, uma FV pendente vira Aberta. _(v2, alterada: antes o status pedido sem link virava Pendente criar em silêncio)_
- **RN-05** O link precisa começar com http:// ou https://. Não pode haver nome repetido no mesmo pavimento e ciclo, sem diferença de maiúsculas. _(v1)_
- **RN-06** Passar uma FV para Cancelada exige motivo, que fica no histórico. _(v2)_
- **RN-07** FV automática é cancelada, não excluída. Só o ADMIN do módulo exclui uma FV automática. FV manual pode ser excluída com escrita. _(v2, alterada: antes qualquer FV era excluída com escrita)_
- **RN-08** Criação, link colado ou trocado, mudança de status e reinspeção aberta viram uma linha de histórico, com usuário e hora. _(v2)_
- **RN-09** Uma FV reprovada pode abrir reinspeção, `<nome> (reinspeção N)`. Ela nasce pendente, no mesmo pavimento e ciclo, ligada à FV original. Só uma reinspeção em aberto por vez, e nenhuma depois de uma aprovada. _(v2)_
- **RN-10** Na visão por ciclo, canceladas não contam. Uma reprovada conta até uma reinspeção dela ser aprovada. Cores da célula: pendente ou reprovada = vermelho; todas aprovadas = verde; o resto = azul. O texto diz primeiro as reprovadas e depois as pendentes. _(v1; v2, alterada: antes reprovada contava como "ok")_
- **RN-11** O status em lote segue a RN-04 para cada FV. As que não passam ficam de fora com o motivo, sem impedir as outras. _(v2)_
- **RN-12** A partir de 3 dias pendente de criar, a idade da FV fica em vermelho. "Só pendentes" ordena das mais antigas para as mais novas. _(v2)_
- **RN-13** Cada botão de torre mostra as pendentes de criar e as reprovadas em aberto dela. O botão "Obra toda" soma a obra. _(v2)_

## Onde está no código

- **SQL:**
  - `DDL/85.controle_fvs_ddl.sql`: `fv_config_ciclo`, `fv_ciclo_inicio` (com `in_sem_pendencias`) e `fv_registro` (com `id_fv_origem`).
  - `DDL/115.controle_fvs_historico_ddl.sql`: `fv_registro_evento`.
- **Backend:** `FvReadController`, `FvWriteController`, `FvService`/`FvServiceImpl`, `FvRepositoryImpl` e `query/fv.properties`. Módulo `FVS`, em `/api/v1/nord-tool/fvs`:
  - lista de FVs dos ciclos: `GET /config`, `PUT /config/{ciclo}`;
  - inícios de ciclo: `GET /inicios`, `POST /inicios` (com `gerarPendencias`);
  - FVs: `GET /registros`, `POST /registros`, `PUT /registros/{id}`, `DELETE /registros/{id}`;
  - novos na v2: `GET /registros/{id}/historico`, `POST /registros/{id}/reinspecao`, `PUT /registros/status`.
- **Frontend:**
  - `pages/Fvs.tsx` (rota `/organizacional/fvs`), `services/FvService.ts` e `utils/fvs.ts`. Este último concentra as regras puras e a exportação `.xlsx`.
  - A Escadinha (`pages/Escadinha.tsx`) chama `registrarInicios` depois de cada marcação.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-03 | Controle das Fichas de Verificação (FVs) por ciclo da Escadinha: cada ciclo tem a sua lista de FVs, que viram pendências "Pendente criar" quando o ciclo começa num pavimento; o link do Snag é registrado e a FV acompanha o status. | `feature-controle-fvs` | nord-tool-scripts-sql#91, nord-tool-backend#153, nord-tool-frontend#266 |
| [v2](v2.md) | 2026-12-16 | Pack P3: reprovadas contam na visão por ciclo, status sem link é recusado, pergunta antes de criar FVs de ciclos já começados, cancelar com motivo, histórico, reinspeção, dias pendente, "Obra toda", status em lote e exportação para Excel. | `feature-controle-fvs-v2` | nord-tool-scripts-sql#112, nord-tool-backend#197, nord-tool-frontend#373, nord-center-infra-agent#232 |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- Depende da [Escadinha](../escadinha/README.md): ciclos, pavimentos e a marcação da grade, que define quando um ciclo começa.
- A Escadinha chama `POST /fvs/inicios` depois de cada marcação. O contrato continua compatível: `gerarPendencias` é opcional.
