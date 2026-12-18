# SPEC-38 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** item 14 (avisos de cobrança).

**Origem:** Pergunta de Nicolas depois da rodada 6.

**O que é:** Sair do envio por SMTP com senha de app do Gmail para um provedor de e-mail transacional no plano gratuito, com remetente no domínio do NordTool (SPF, DKIM e DMARC), modelos com a marca para cada aviso (cadastro, redefinição, convite, cobrança, atraso, renovação, cancelamento, aparelho novo, nota fiscal), envio pela fila e descadastro nas mensagens de divulgação.

**Situação atual:** conferida no código em 2026-12-18 (detalhes em [contexto/](contexto/)).

| Ponto do plano | Conferido | Observação |
|---|---|---|
| Envio por SMTP com senha de app do Gmail | Confirmado | `application.yaml` tem `smtp.gmail.com` como padrão e senha de app em `NORD_MAIL_PASSWORD`. |
| Modelos para cada aviso | Diferente | São cinco envios em texto simples, sem modelo nem marca. Convite, cobrança, atraso, renovação, cancelamento, aparelho novo e nota fiscal ainda não existem: nascem nas SPEC-12, 21 e 22. |
| Envio pela fila | Não encontrado | Não há fila. Os cinco envios acontecem dentro da requisição, três deles na transação do cadastro, com timeouts de 10 s. |
| Interface trocável como o armazenamento | Diferente | `EmailService` já é interface, mas presa ao SMTP. O padrão a seguir é `ArmazenamentoService`. |
| Descadastro nas mensagens de divulgação | Não encontrado | Não há mensagem de divulgação por e-mail. |
| Domínio do NordTool | Não encontrado | Ainda não registrado. A spec liga o registro à primeira venda. |
| Segredo no e-mail | Achado novo | O link de senha e o de confirmação levam token, e a redefinição pelo administrador leva a senha provisória. Com fila, isso iria para o banco (D2, P3). |

**O que fazer:**

1. Escolher o provedor no plano gratuito (ADR).
2. Configurar o domínio quando ele for registrado (primeira venda).
3. Interface de envio no backend, trocável como o armazenamento.
4. Modelos de e-mail e descadastro.

**Critérios de aceite:**

- Nenhum envio pelo Gmail pessoal.
- Os e-mails de cobrança chegam fora do spam num teste com as principais caixas.
- O cadastro não espera o envio do e-mail.

**Depende de:** nada.
