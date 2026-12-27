# SPEC-38 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D0 — Provedor no plano gratuito, remetente no domínio do NordTool

- **Decisão:** sair do SMTP com senha de app do Gmail para um provedor de e-mail transacional no plano gratuito, com SPF, DKIM e DMARC no domínio do NordTool.
- **Por quê:** pergunta do Nicolas depois da rodada 6. O Gmail pessoal não é remetente de um produto pago, e sem domínio próprio os avisos de cobrança tendem a cair no spam.
- **Alternativas descartadas:** manter o Gmail (limite de envio, sem marca, cai no spam); provedor pago (regra de nenhum custo adicional).
- **Decidido por:** zzNICK (plano unificado)

## Tomadas durante o planejamento e a implementação

### D1 — A fila desta spec é o começo da SPEC-19, no Postgres

- **Decisão:** a E01 cria a fila `email_envio` no Postgres, com job `@Scheduled` e `FOR UPDATE SKIP LOCKED`. A SPEC-19 generaliza depois.
- **Por quê:** a spec da SPEC-19 manda "começar pelo e-mail". O projeto já usa `@Scheduled` e não tem broker. Um broker (RabbitMQ, SQS) seria serviço novo e custo.
- **Alternativas descartadas:** `@Async` sem tabela, que perde o e-mail se o servidor reiniciar e não sabe da transação; broker externo, que é custo e infraestrutura nova.
- **Decidido por:** agente (Claude Code, Helena), sujeito à aprovação do plano

### D2 — Segredos na fila cifrados e apagados depois do envio

- **Decisão:** os parâmetros sensíveis (token de link, senha provisória) ficam cifrados na fila e são apagados quando o envio termina. Do envio fica só o registro (destinatário, modelo, data, situação).
- **Por quê:** hoje esses valores só existem na memória durante a requisição. A fila os grava no banco, e o banco tem backup (SPEC-11): sem cifra, um backup vazado entregaria links válidos.
- **Alternativas descartadas:** gravar em texto (vazamento pelo backup); não usar fila para esses e-mails (o cadastro continuaria esperando, contra o critério da spec).
- **Decidido por:** agente (Claude Code, Helena), sujeito à aprovação do plano

## Perguntas ao responsável

### P1 — Qual provedor, no plano gratuito?

- **Contexto:** a spec pede um provedor no plano gratuito. Os limites gratuitos mudam com frequência, então o plano não fixa números: o ADR da E03 confere as páginas de preço no dia e mede o volume real dos últimos 90 dias.
- **Recomendação:** decidir pelo ADR da E03, etapa própria que sai antes, entre Brevo, Resend e Mailjet, pelo critério: cota com folga sobre o volume, sem cartão, API HTTP, DKIM no domínio próprio e registro de rejeições. A conta é criada pelo Nicolas (passo 👤 da E04), sem custo.
- **Decidir em:** E04
- **Resposta:** Resend no plano Free, conforme o ADR-019 (limites conferidos em 2026-12-18); Mailjet Free como segunda opção se passar de 100 e-mails por dia. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P2 — Até o domínio existir, o envio continua pelo Gmail pessoal?

- **Contexto:**
  - O critério "nenhum envio pelo Gmail pessoal" só fecha na E05, que depende do domínio (primeira venda).
  - A E01 e a E02 não mudam o remetente: o SMTP de hoje continua atrás da interface nova.
  - Uma conta Gmail dedicada ao NordTool tiraria o pessoal antes, mas é conta nova, então a decisão é do dono.
- **Recomendação:** manter o SMTP atual até a E04 (adaptador), sem criar outra conta Gmail.
  - Na E04, se o provedor escolhido permitir enviar para qualquer destinatário sem domínio próprio, o Nicolas pode ativá-lo ali, e o Gmail pessoal sai antes. O ADR confere isso, porque nem todo plano gratuito permite. A ativação obrigatória é passo da E05, depois do domínio, então nenhuma das duas etapas fica travada.
  - Se não permitir, o Gmail atual fica até a E05, e o dono sabe disso desde já.
- **Decidir em:** antes da aprovação
- **Resposta:** manter o SMTP atual até a E04 (adaptador), sem criar outra conta Gmail. Na E04, se o provedor escolhido enviar sem domínio próprio, o Nicolas pode ativá-lo ali; se não, o Gmail atual fica até a E05. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P3 — A redefinição pelo administrador fica fora da fila?

- **Contexto:** a tela do administrador usa o retorno `enviado` (`SenhaProvisoriaDto`) para saber se mostra a senha provisória na hora. Na fila, o envio acontece depois da resposta.
- **Recomendação:** manter esse envio direto, fora da fila. Ele é feito por um administrador logado, não por um visitante, e a tela já sabe tratar a falha mostrando a senha. Os outros quatro envios vão para a fila.
- **Alternativa:** mandar para a fila e sempre mostrar a senha ao administrador. É mais simples, mas expõe a senha provisória na tela toda vez.
- **Decidir em:** antes da aprovação
- **Resposta:** manter esse envio direto, fora da fila. Ele é feito por um administrador logado, não por um visitante, e a tela já sabe tratar a falha mostrando a senha. Os outros quatro envios vão para a fila. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P4 — Os modelos usam Thymeleaf, uma dependência nova?

- **Contexto:** os modelos HTML precisam de um motor de templates. O backend não tem um. O Thymeleaf é o que o Spring Boot integra e não tem custo.
- **Recomendação:** Thymeleaf só para os modelos de e-mail, sem uso em telas. A alternativa é montar o HTML com texto no Java, que é frágil e difícil de revisar.
- **Decidir em:** E02
- **Resposta:** Thymeleaf só para os modelos de e-mail, sem uso em telas. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)
