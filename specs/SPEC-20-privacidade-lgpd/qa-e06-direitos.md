# SPEC-20 E06 — validação de Meus dados em Develop

## O que já foi conferido

| Evidência | Resultado |
|---|---|
| [Frontend #408](https://github.com/nord-center-org/nord-tool-frontend/pull/408) e [CD pós-merge](https://github.com/nord-center-org/nord-tool-frontend/actions/runs/50435081083) | Telas integradas em `develop`; o job CD (Railway) concluiu com sucesso. |
| [Backend #236](https://github.com/nord-center-org/nord-tool-backend/pull/236) e [CD pós-merge](https://github.com/nord-center-org/nord-tool-backend/actions/runs/50434868933) | Prazo e hora convertidos para Brasília na exibição. O job CD (Railway) concluiu com sucesso. |
| [Validação do frontend](https://github.com/nord-center-org/nord-tool-frontend/pull/408#issuecomment-7858704496) | 1.482 testes e navegador com API simulada: ZIP válido e falhas, confirmação por nome, pedido, reconsulta, cancelamento, último admin e prazo vencido. Layout conferido a 390 px, não em aparelho físico. |

CD verde prova publicação, não que o fluxo de exclusão foi exercitado com a API real.

## Aceite ponta a ponta ainda pendente

Usar ambiente apontado a uma base isolada e um perfil descartável com dados fictícios, sem vínculo com obras ou com conta de produção. Não usar o último administrador. Se esse perfil ou ambiente não estiver disponível, não realizar mutações. Não ativar a retenção ou o expurgo para executar este roteiro.

1. Abrir **Configurações → Meus dados** (`/conta/dados`). Conferir que o formulário de correção continua disponível. Baixar o ZIP, abri-lo localmente e confirmar que contém apenas os dados fictícios esperados do perfil. Não anexar o ZIP à evidência.
2. Pedir exclusão com nome e senha do perfil descartável. Conferir que o horário exibido corresponde ao prazo informado pela API em Brasília, inclusive se a hospedagem estiver em UTC. Reabrir a tela em nova sessão de teste e confirmar que o pedido permanece aberto.
3. Cancelar dentro do prazo, reabrir a tela e confirmar que não há pedido pendente. Se não for possível confirmar o cancelamento, parar e sinalizar o estado no canal de QA; não iniciar outro pedido para tentar recuperar.
4. Registrar ambiente, revisão implantada e resultado de cada passo, sem senha, dados do perfil, ZIP ou tokens. Distinguir navegador responsivo de Android físico.

Este registro não muda a ficha, não conclui a E06 e não altera a frente de expurgo da E08.
