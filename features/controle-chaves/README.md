# Controle de Chaves

| | |
|---|---|
| Slug | `controle-chaves` |
| Status | ativa |
| Versão atual | [v3](v3.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Organizacional > Controle de Chaves (`/organizacional/controle-chaves`) |

## O que faz

Registra quem retirou e quem devolveu cada chave de apartamento e cada ferramenta da obra.
O Painel mostra, por obra, quantas chaves estão em campo, no quadro, entregues e atrasadas,
quem está com quantas e há quanto tempo cada uma está fora; ele se atualiza sozinho. A retirada
pode ser de uma ou várias chaves, com previsão de devolução e motivo, e gera um comprovante. O
recebimento é feito pela lista, digitando o código do comprovante ou lendo a etiqueta QR, uma
ou várias de uma vez. O Histórico é paginado, filtra por período e status, exporta Excel e PDF
e mostra a linha do tempo de cada chave. Quem liberou recebe aviso quando a chave atrasa.

## Regras de negócio vigentes

- **RN-01** A obra é uma fase cadastrada, escolhida em Configurações; vale para painel, histórico e buscas. Sigla antiga salva ainda é aceita; obra que não existe mais mostra todas, com aviso. _(v3, alterada: antes lista fixa N1/N2/EN pelo prefixo do nome)_
- **RN-02** Ferramenta sem fase aparece em qualquer obra. _(v3, alterada: antes sumiam com obra escolhida)_
- **RN-03** Em campo = retiradas abertas; no quadro = apartamentos não entregues sem retirada aberta + ferramentas sem retirada aberta; entregues = vistoria `APROVADO` ou `APROVADO DAT`. Tudo calculado no backend, dentro das fases de quem vê. _(v3)_
- **RN-04** Um item só pode ter uma retirada aberta (serviço e índice único). _(v3)_
- **RN-05** Código `RET-AAAA-NNNNNN` pelo id da retirada; lote `LOT-AAAA-NNNNNN`. _(v3, alterada: antes vinha do relógio)_
- **RN-06** Quem libera ou recebe é o usuário logado. Se houver cargos liberadores configurados, só esses cargos (e ADMIN do módulo) liberam. Receber exige ESCRITA. _(v1; cargos na v3)_
- **RN-07** Previsão de devolução opcional (recusada se mais de 24 h no passado); motivo opcional até 150 caracteres. _(v3)_
- **RN-08** Quem devolveu é, por padrão, quem retirou. _(v3)_
- **RN-09** Cancelar exige ADMIN, motivo e retirada aberta; a cancelada sai das contas e fica riscada no histórico. _(v3)_
- **RN-10** Atrasada = passou da previsão, ou sem previsão e mais de 24 h em campo; mais de 8 h fica em destaque. Aviso a quem liberou, uma vez por retirada, verificado a cada 15 min. _(v3)_
- **RN-11** A confirmação identifica o item pelo tipo da retirada (apartamento ou ferramenta). _(v2)_
- **RN-12** Status em português e iguais em toda a tela: Em campo, Devolvida, Cancelada. _(v3)_

## Onde está no código

- **SQL:** tabela `requisicoes_chaves`, `DDL/10.requisicoes_de_chaves_ddl.sql`; cargos liberadores em `configuracao_sistema` (chave `CONTROLE_CHAVES_CARGOS_LIBERADORES`).
- **Backend:** `/api/v1/nord-tool/controleChaves/*` em `ControleChavesReadController` e `ControleChavesWriteController`; `ControleChavesService`/`ControleChavesServiceImpl`; `query/controle-chaves.properties`; aviso por `NotificacaoService.chaveAtrasada`. Módulo de acesso `CONTROLE_CHAVES`.
- **Frontend:** `src/react-app/pages/Controle_de_chaves.tsx`, `components/controleChaves/`, `services/ControleChavesService.ts`, `utils/controleChaves.ts`, `utils/itemControleChaves.ts`, `utils/exportarControleChaves.ts`, `utils/preferenciasControleChaves.ts`; configuração em `pages/Settings.tsx`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | — | Registro retroativo do módulo já existente. | — | — |
| [v2](v2.md) | 2026-12-04 | Corrige o rótulo de ferramentas na confirmação e na edição. | — | [frontend #298](https://github.com/nord-center-org/nord-tool-frontend/pull/298) |
| [v3](v3.md) | 2026-12-16 | Pack P1: contas no backend, retirada duplicada bloqueada, previsão, motivo, lote, cancelamento, recebimento por código/QR, aviso de atraso, histórico paginado com exportação, cargos liberadores. | `feature-controle-chaves-v3` | [scripts-sql #115](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/115), [backend #200](https://github.com/nord-center-org/nord-tool-backend/pull/200), [frontend #377](https://github.com/nord-center-org/nord-tool-frontend/pull/377), [infra #236](https://github.com/nord-center-org/nord-center-infra-agent/pull/236) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- Usa as fases do cadastro de obras e o status de vistoria dos apartamentos.
- Usa as notificações do NordTool (caixa e push web) para o aviso de atraso.
- Configurações guarda a obra escolhida e os cargos liberadores.
