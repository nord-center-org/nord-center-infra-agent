# SAC

| | |
|---|---|
| Slug | `sac` |
| Status | ativa |
| Versão atual | [v6](v6.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | Visão Geral > SAC (`/sac`) |

## O que faz

Canal para quem usa o NordTool pedir mudanças no sistema aos administradores. Um botão pequeno no canto de todas as telas abre uma janelinha com o avatar do dono para abrir o chamado ali mesmo. A pessoa diz se é um erro, uma melhoria ou uma dúvida, escreve o pedido, tira prints de qualquer tela com a ferramenta de captura, marca os prints com seta, círculo, quadrado ou rabisco e envia. Quem administra o SAC é avisado do chamado novo, vê a esteira com os erros e quem espera há mais tempo no topo, conversa com quem abriu e muda o status (recusar exige o motivo). Quem abriu é avisado de cada resposta, responde na conversa e, se um resolvido não resolveu, reabre o chamado. Busca e filtros ajudam a achar chamados, e os selecionados podem ser exportados num PDF com a conversa e os prints.

## Regras de negócio vigentes

- **RN-01** Qualquer pessoa logada abre chamados (título até 120 caracteres, descrição até 4.000, até 6 imagens PNG/JPEG de até 5 MB) e vê só os dela. _(v1)_
- **RN-02** Quem tem ADMIN no módulo SAC (os administradores, pelo curinga, ou quem receber em Acessos) vê os chamados de todos, escreve na conversa e muda o status: aberto, em andamento, resolvido ou recusado. Recusar exige o motivo, que entra na conversa. _(v1, alterada na v6)_
- **RN-03** Só chamado sem resposta pode ser excluído: quem abriu exclui o dela enquanto está aberto; o ADMIN do SAC exclui spam ou duplicado. Chamado respondido fica como registro ("use Recusar"). A exclusão pede confirmação numa janela do app com o número e o título. _(v1, alterada na v6)_
- **RN-04** Os prints de um chamado só são vistos por quem abriu e pelos administradores. _(v1)_
- **RN-05** O rascunho (texto, tipo e prints) fica guardado enquanto a pessoa vai a outra tela tirar o print. _(v1, alterada na v6)_
- **RN-06** Quando um administrador responde, escreve na conversa ou muda o status do chamado de outra pessoa, o chamado fica com novidade até quem abriu ver "Meus chamados": o avatar de quem respondeu aparece no Início avisando, o item SAC do menu ganha um selo vermelho e, nas outras telas, um aviso flutuante (uma vez por novidade). Responder o próprio chamado não gera novidade. _(v2, alterada na v6)_
- **RN-07** Para o ADMIN do SAC, o selo do menu mostra quantos chamados estão abertos (azul) quando ele não tem novidade. _(v2)_
- **RN-08** Em "Meus chamados", "Todos os chamados" e "Concluídos" dá para marcar chamados e exportar um PDF com, para cada um, título, tipo, status, quem abriu, data, tela, o que precisa mudar, a conversa (ou a resposta, nos antigos) e os prints ao lado. _(v2, alterada na v4, na v5 e na v6)_
- **RN-09** Em todas as telas, menos no próprio SAC e durante a captura de print, há um botão pequeno no canto inferior direito que abre uma janelinha com o avatar do dono do NordTool para abrir um chamado ali mesmo; a tela em que a pessoa está vai junto. _(v3)_
- **RN-10** Pela janelinha do botão do SAC, o chamado pode levar até 6 prints, desta tela ou de outra; o texto fica guardado enquanto se tira o print. _(v4)_
- **RN-11** Chamados resolvidos ou recusados saem da esteira ("Meus chamados" e "Todos os chamados") e ficam na aba "Concluídos": os da pessoa ou, para o ADMIN do SAC, os de todos. Mudar o status de volta para aberto ou em andamento, ou o "Não resolveu" de quem abriu, devolve o chamado à esteira. O aviso de um chamado concluído abre essa aba, e ver as novidades nela também conta. _(v5, alterada na v6)_
- **RN-12** Cada chamado tem uma conversa: cada mensagem mostra quem escreveu e quando. Quem abriu escreve enquanto o chamado está aberto ou em andamento; o ADMIN do SAC, em qualquer status. Só o ADMIN muda o status. A resposta única dos chamados antigos aparece como a primeira mensagem. _(v6)_
- **RN-13** Salvar sem mudança (mesmo status e mesma resposta) não grava nada nem avisa de novo; a mesma mensagem enviada duas vezes seguidas entra uma vez só. _(v6)_
- **RN-14** "Não resolveu": até 7 dias depois de resolvido, quem abriu reabre o chamado dizendo o que faltou; o motivo entra na conversa e o chamado volta para Aberto. _(v6)_
- **RN-15** Quem tem ADMIN no SAC recebe notificação (caixa e celular, pela preferência "SAC") de chamado novo, de chamado reaberto e de mensagem de quem abriu; quem fez a ação não é avisado. Mensagem de um administrador avisa quem abriu. _(v6)_
- **RN-16** A esteira (aberto e em andamento) vem sempre inteira; os concluídos vêm de 300 em 300, do mais novo para o mais velho, com "Carregar concluídos anteriores". _(v6)_
- **RN-17** Todo chamado tem um tipo: Erro, Melhoria (o padrão, e o dos chamados antigos) ou Dúvida. Em "Todos os chamados", os erros vêm primeiro e, depois, do que espera há mais tempo para o mais novo, com "N dias esperando" ao lado do número. "Meus chamados" segue do mais novo para o mais velho. _(v6)_
- **RN-18** Em "Todos os chamados" e "Concluídos" há busca (título, descrição ou número) e filtros de status e tipo e, para o ADMIN do SAC, de pessoa. Em "Concluídos", a busca vale para os já carregados. _(v6)_

## Onde está no código

- **SQL:** `DDL/61.sac_chamado_ddl.sql` (`sac_chamado` com `cd_tipo`, `sac_chamado_imagem`, imagens em `arquivo_armazenado`), `DDL/62.sac_chamado_novidade_ddl.sql` (`in_novidade`) e `DDL/116.sac_chamado_mensagem_ddl.sql` (`sac_chamado_mensagem`, a conversa, com a carga das respostas antigas). `tx_resposta` continua na `sac_chamado` com a última resposta dos administradores.
- **Backend:** `SacReadController` e `SacWriteController` (`/api/v1/nord-tool/sac`), `SacServiceImpl`, `SacRepositoryImpl`, `query/sac.properties`, módulo `SAC` em `Modulo`; avisos em `NotificacaoServiceImpl` (`sacRespondido`, `sacAberto`, `sacReaberto`, `sacMensagem`) e quem administra o SAC em `AcessoServiceImpl.ativosComAcesso`.
- **Frontend:** `pages/Sac.tsx`, `services/SacService.ts`, `utils/sac.ts`, `components/sac/` (`BotaoSac`, `rascunhoSac`, `pdfChamados`, `imagensSac`, `NovidadesSacProvider`, `AvisoSacInicio`, `SeloSac`, `AvatarDoAdm`), `hooks/useNovidadesSac.ts`; captura em `components/lugia/CapturaLugiaProvider.tsx` (com destino); marcação com `components/relatorio/EditorFoto.tsx`.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-11-04 | Chamados com prints marcados, resposta e status pelos administradores | `feature-sac` | [sql#64](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/64), [backend#107](https://github.com/nord-center-org/nord-tool-backend/pull/107), [frontend#154](https://github.com/nord-center-org/nord-tool-frontend/pull/154), [infra#25](https://github.com/nord-center-org/nord-center-infra-agent/pull/25) |
| [v2](v2.md) | 2026-11-04 | Aviso de novidade com o avatar do ADM no Início, selo no menu e exportação dos chamados com prints | `feature-sac-v2` | [sql#65](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/65), [backend#108](https://github.com/nord-center-org/nord-tool-backend/pull/108), [frontend#155](https://github.com/nord-center-org/nord-tool-frontend/pull/155), [infra#26](https://github.com/nord-center-org/nord-center-infra-agent/pull/26) |
| [v3](v3.md) | 2026-11-13 | Botão pequeno no canto de todas as telas com janelinha e avatar para abrir o chamado | `feature-sac-v3` | [frontend#182](https://github.com/nord-center-org/nord-tool-frontend/pull/182), [infra#53](https://github.com/nord-center-org/nord-center-infra-agent/pull/53) |
| [v4](v4.md) | 2026-11-13 | Exportação em PDF (texto e prints ao lado) e vários prints na janelinha | `feature-sac-v4` | [frontend#191](https://github.com/nord-center-org/nord-tool-frontend/pull/191), [infra#62](https://github.com/nord-center-org/nord-center-infra-agent/pull/62) |
| [v5](v5.md) | 2026-11-16 | Aba "Concluídos": resolvidos e recusados saem da esteira | `feature-sac-v5` | [frontend#202](https://github.com/nord-center-org/nord-tool-frontend/pull/202), [infra#73](https://github.com/nord-center-org/nord-center-infra-agent/pull/73) |
| [v6](v6.md) | 2026-12-16 | Conversa no chamado, recusa com motivo, "Não resolveu", tipo, busca e esteira sem corte com aviso de chamado novo | `feature-sac-v6` | [sql#113](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/113), [backend#198](https://github.com/nord-center-org/nord-tool-backend/pull/198), [frontend#374](https://github.com/nord-center-org/nord-tool-frontend/pull/374), [infra#233](https://github.com/nord-center-org/nord-center-infra-agent/pull/233) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-11-16 | `fix-sac-print-menu-lateral` | "Tirar print de uma tela" desenhava só a área de conteúdo: o menu lateral saía em branco. Agora desenha o app inteiro; áreas roladas (menu e conteúdo) saem como estão na tela (a rolagem vira deslocamento dos filhos durante o desenho, sem a transição das telas); sem barras de rolagem e campo vazio sai vazio (o texto de exemplo saía escuro). Código: `CapturaLugiaProvider.tsx` (`congelarRolagens`), `utils/captura.ts` (`transformacaoDeslocada`), `data-print-raiz` no `Layout.tsx`. | [frontend#200](https://github.com/nord-center-org/nord-tool-frontend/pull/200) |

## Dependências e impactos

Reaproveita a ferramenta de captura da Lugia (agora o print volta para a tela que pediu) e o editor de fotos do [relatório fotográfico](../README.md). Permissão nova `SAC` na tela de Acessos. Os avisos (resposta e mensagem para quem abriu; chamado novo, reaberto e mensagem de quem abriu para quem administra o SAC) vão pela feature [notificacoes](../notificacoes/README.md), na preferência "SAC".
