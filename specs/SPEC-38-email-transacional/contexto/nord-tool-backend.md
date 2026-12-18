# SPEC-38 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- `service/EmailService.java`: `enviar(para, assunto, texto)` e `configurado()`. Só texto simples.
- `service/impl/EmailServiceImpl.java`:
  - usa `JavaMailSender` (`spring-boot-starter-mail` no `pom.xml`);
  - sem `NORD_MAIL_USERNAME`, só registra no log;
  - uma falha de envio vira `false`, sem derrubar a requisição.
- `application.yaml`: SMTP padrão `smtp.gmail.com`, com senha de app (`NORD_MAIL_USERNAME`, `NORD_MAIL_PASSWORD`), remetente `NORD_MAIL_FROM` e timeouts de 10 s.
- **Envios atuais, todos dentro da requisição:**
  - `CadastroServiceImpl`, dentro de `@Transactional`:
    - tentativa de cadastro com e-mail já usado (linha 98);
    - confirmação de e-mail (148);
    - criar nova senha (174).
  - `AcessoServiceImpl`:
    - senha redefinida pelo administrador (194), que usa o retorno em `SenhaProvisoriaDto.enviado`;
    - cadastro aprovado (250).
- **Não existe:** fila, motor de templates (nem Thymeleaf, nem FreeMarker, nem Mustache), descadastro, nem mensagem de divulgação por e-mail.
- **Agendamento:** `config/AgendamentoConfig.java` já tem `@EnableScheduling`, e há vários jobs `@Scheduled`.
- **Padrão de porta trocável:** `storage/ArmazenamentoService.java`, com `ArmazenamentoPostgresServiceImpl`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `service/EmailService.java`, `service/email/ProvedorEmail.java`, `ProvedorEmailSmtp.java`, `EmailFilaServiceImpl.java`, o job, `CadastroServiceImpl.java`, `AcessoServiceImpl.java` (cadastro aprovado), `query/email.properties` e testes |
| E02 | `pom.xml` (Thymeleaf, P4), `src/main/resources/templates/email/*`, `EmailServiceImpl` e testes |
| E04 | `service/email/ProvedorEmailApi.java`, `application.yaml` (`NORD_EMAIL_PROVEDOR`, `NORD_EMAIL_API_KEY`) e testes |
| E05 | `application.yaml`: remove o padrão do Gmail |
| E06 | filtro de descadastro na fila, link assinado e cabeçalho `List-Unsubscribe` |
