# Diário de obras

| | |
|---|---|
| Slug | `diario-obra` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Organizacional > Diário de obras (`/organizacional/diario-obras`) |

## O que faz

Registro diário da obra: cada dia tem resumo e fotos com legenda, em ordem escolhida pela equipe. Ao fechar o dia sai o PDF no padrão do Relatório fotográfico, guardado com o histórico de quem abriu, fechou e reabriu (e por quê). Em Período, um PDF único ou um vídeo de evolução de vários dias. A lista mostra os últimos 60 dias, destaca dias anteriores ainda abertos e tem busca no resumo e nas legendas; às 17h de dia útil, quem cuida da obra recebe um lembrete se o dia não foi registrado.

## Regras de negócio vigentes

- **RN-01** um dia por obra e data (`UNIQUE(id_obra, dt_dia)`); "Registrar hoje" abre o existente se já houver. Não se registra dia futuro (hoje no fuso de São Paulo). _(v1)_
- **RN-02** até 40 fotos por dia, JPEG/PNG, com legenda de até 300 caracteres; a tela mostra o contador e envia só as que cabem. _(v1; contador e corte na tela na v2)_
- **RN-03** fechar exige ao menos uma foto; o PDF é gerado no aparelho, guardado no armazenamento e registrado no histórico; dia fechado não aceita mudanças; se outra pessoa fechou antes, responde 409. A tela espera as legendas e o resumo gravarem e avisa (sem bloquear) se há foto sem legenda ou resumo vazio. _(v2, alterada: antes não guardava histórico e não esperava as gravações nem conferia)_
- **RN-04** reabrir é só para ADMIN do módulo, com confirmação e motivo obrigatório (até 500 caracteres); o PDF anterior **fica guardado** no histórico. Apagar um dia só enquanto aberto, por quem o criou ou por ADMIN, e apaga também os PDFs do histórico. _(v2, alterada: antes reabria sem confirmação nem motivo e apagava o PDF)_
- **RN-05** período de no máximo 366 dias; o usuário pode marcar dias específicos; o vídeo pode usar uma foto por dia (a capa), opção marcada acima de 300 fotos. _(v1; opção do vídeo na v2)_
- **RN-06** acesso próprio `DIARIO_OBRA` (Ver/Editar/Admin); quem tinha "Telas em construção" recebeu ESCRITA na migração. _(v1)_
- **RN-07** histórico do dia: abertura, fechamentos e reaberturas com usuário, data e hora, motivo e o PDF de cada fechamento (PDF v1, v2…); dias de antes da v2 mostram a abertura e o fechamento a partir dos dados do próprio dia. _(v2)_
- **RN-08** quem tem ESCRITA registra um dia novo até 7 dias para trás; o ADMIN do diário registra qualquer data passada; um dia que já existe abre sem limite. _(v2)_
- **RN-09** a ordem das fotos é escolhida na tela (setas) e vale para o PDF e o vídeo; só com o dia aberto. _(v2)_
- **RN-10** lembrete às 17h de segunda a sexta (fuso de São Paulo) para quem tem ESCRITA no diário e participa de uma fase ativa de obra ativa que registrou algum dia nos últimos 30 dias e não registrou hoje; uma vez por pessoa, obra e dia; respeita "Prazo do dia" nas preferências; `NORD_DIARIO_LEMBRETE_CRON` muda o horário (`-` desliga). _(v2)_
- **RN-11** a busca procura no resumo e nas legendas, em todas as datas, sem diferenciar acento e maiúscula (2 a 100 caracteres). _(v2)_
- **RN-12** a lista abre com os últimos 60 dias e carrega os anteriores sob pedido; dias anteriores a hoje e abertos aparecem em destaque, com filtro "Só abertos". _(v2)_

## Onde está no código

- **SQL:** `diario_obra` e `diario_obra_foto` (`DDL/92.diario_obra_ddl.sql`, v1); `diario_obra_evento` (`DDL/114.diario_obra_evento_ddl.sql`, v2).
- **Backend:** `DiarioObraReadController` / `DiarioObraWriteController` (`/api/v1/nord-tool/diarios-obra`, inclusive `GET /{id}/pdf/{idEvento}` e `PUT /{id}/fotos/ordem`), `DiarioObraService` / `DiarioObraServiceImpl` (com o agendamento `lembrarDiaSemRegistro`), `DiarioObraRepository`, `query/diario-obra.properties`; lembrete em `NotificacaoService.diarioSemRegistro`; destinatários por `AcessoService.ativosComAcesso`.
- **Frontend:** `pages/DiarioObra.tsx`, `services/DiarioObraService.ts`, `utils/diarioObra.ts` (+ `diarioObra.test.ts`).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-03 | Fotos do dia com legenda, PDF ao fechar o dia e PDF/vídeo de evolução do período | `feature-diario-obra` | sql#98, back#160, front#277 |
| [v2](v2.md) | 2026-12-16 | Confirmações, histórico do dia com PDFs anteriores, ordem e limite de fotos, lista paginada, busca e lembrete das 17h | `feature-diario-obra-v2` | [scripts-sql#114](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/114), [backend#199](https://github.com/nord-center-org/nord-tool-backend/pull/199), [frontend#375](https://github.com/nord-center-org/nord-tool-frontend/pull/375), [infra#234](https://github.com/nord-center-org/nord-center-infra-agent/pull/234) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- [Notificações](../notificacoes/README.md): o lembrete usa a caixa do app, o Web Push e a preferência "Prazo do dia".
- [Acessos](../acessos/README.md): módulo `DIARIO_OBRA` e o nível efetivo de cada pessoa.
- [Relatório fotográfico](../relatorio-fotografico/README.md): padrão visual do PDF.
