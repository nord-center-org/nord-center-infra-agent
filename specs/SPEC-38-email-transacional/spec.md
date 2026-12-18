# SPEC-38 — Spec

> Proposta do plano unificado do NordTool (dezembro de 2026). A situação atual ainda não foi conferida no código: confira antes de escrever o plano de implementação (policies/specs.md, seção 3).

**No MVP:** item 14 (avisos de cobrança).

**Origem:** Pergunta de Nicolas depois da rodada 6.

**O que é:** Sair do envio por SMTP com senha de app do Gmail para um provedor de e-mail transacional no plano gratuito, com remetente no domínio do NordTool (SPF, DKIM e DMARC), modelos com a marca para cada aviso (cadastro, redefinição, convite, cobrança, atraso, renovação, cancelamento, aparelho novo, nota fiscal), envio pela fila e descadastro nas mensagens de divulgação.

**Situação atual:** a conferir no código ao planejar.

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
