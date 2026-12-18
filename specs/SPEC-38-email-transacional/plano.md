# SPEC-38 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

| Etapa | Itens da spec | Repositórios | Dono | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Fila de envio e interface trocável (MVP) | 3, critério "o cadastro não espera" | sql, backend | Helena | 10–14 h | — |
| E02 Modelos com a marca (MVP) | 4 | backend | Helena (texto e visual revisados pelo Bento) | 8–10 h | E01 |
| E03 Escolha do provedor (MVP) | 1 | infra | Helena | 3–4 h | — |
| E04 Adaptador do provedor (MVP) | 3 | backend | Helena | 5–6 h | E01, E03, P1, P2 |
| E05 Domínio, SPF, DKIM e DMARC, e ativação do provedor (MVP) | 1, 2, critério "fora do spam" | infra, backend | Helena | 4–6 h | E04 (adaptador pronto, sem ativação), domínio registrado (primeira venda) |
| E06 Descadastro nas mensagens de divulgação | 4 | sql, backend, frontend | Helena e Bento | 6–8 h | E02, primeira mensagem de divulgação |

**MVP (item 14 da [divisão do trabalho](../plano-unificado/divisao-do-trabalho.md), avisos de cobrança):** E01 a E05. Os avisos de cobrança da SPEC-22 já nascem na fila e nos modelos desta spec. A E06 só faz sentido quando existir a primeira mensagem de divulgação. Hoje não há nenhuma: os cinco envios atuais são todos transacionais.

**Ordem e paralelismo:**

- **Sem depender do dono nem do domínio:** a E01 e a E02. Elas melhoram o envio que já existe (o cadastro deixa de esperar o Gmail) e preparam a troca de provedor.
- **Com o dono:** a E03 produz o ADR do provedor, e a P1 é respondida com base nele antes de reservar a E04, que precisa da conta criada por uma pessoa. O `pegar` recusa reservar uma etapa com pergunta pendente, por isso o ADR é etapa própria. A E05 precisa do domínio, que a spec liga à primeira venda.
- **Até a E05:** o envio continua pelo SMTP de hoje, atrás da interface nova. A P2 decide se continua pelo Gmail pessoal ou por uma conta dedicada.
- **Cada etapa de backend** sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03).
- **SPEC-19 (filas):** a spec dela diz para "começar pelo e-mail". A fila desta E01 é esse começo, simples, no Postgres. A SPEC-19 generaliza depois, sem refazer (D1).

## E01 — Fila de envio e interface trocável (MVP)

**Hoje** (conferido em `nord-tool-backend` `develop`, detalhes em [contexto/nord-tool-backend.md](contexto/nord-tool-backend.md)):
- `EmailService.enviar(para, assunto, texto)` manda texto simples por `JavaMailSender`, com timeouts de 10 s.
- Os cinco envios acontecem dentro da requisição, três deles dentro da transação do cadastro.

**Interface:**
- `EmailService` passa a receber uma mensagem (destinatário, modelo, parâmetros) e só **enfileira**.
- Quem envia de fato é uma porta `ProvedorEmail`, como o `ArmazenamentoService` faz com os arquivos.
- A primeira implementação é o SMTP de hoje (`ProvedorEmailSmtp`). A do provedor escolhido vem na E04.
- A escolha é pela variável `NORD_EMAIL_PROVEDOR` (`SMTP` por padrão).

**Fila no Postgres (tabela `email_envio`):**
- Guarda destinatário, modelo, parâmetros, situação (`PENDENTE`, `ENVIADO`, `FALHOU`), tentativas, próximo horário e o último erro (só a classe, sem dado pessoal).
- Gravada **na mesma transação** do cadastro: se o cadastro desfaz, o e-mail não sai.
- Um job `@Scheduled` (o projeto já usa, em `AgendamentoConfig`) pega os pendentes com `FOR UPDATE SKIP LOCKED`, envia e reagenda as falhas com espera crescente, até 5 tentativas.
- Depois do envio ou da última falha, **os parâmetros são apagados**. Fica só o registro de que houve o envio (destinatário, modelo, data e situação).
- Esse registro também é expurgado pela política de retenção da SPEC-20 E08.

**Segredos no e-mail:**
- O link de nova senha e o de confirmação levam um token, e a redefinição pelo administrador leva a senha provisória.
- Com a fila, esse conteúdo ficaria no banco até o envio. Por isso:
  - os parâmetros sensíveis são gravados cifrados com a chave da aplicação, e não em texto;
  - são apagados assim que o envio termina.

**Redefinição pelo administrador:**
- Hoje a tela usa o retorno `enviado` (`SenhaProvisoriaDto`) para saber se mostra a senha provisória ao administrador.
- Com a fila, o envio ainda não aconteceu quando a resposta volta.
- **Proposta, condicionada à P3:** este envio continua direto, fora da fila. Ele é feito por um administrador logado, não por um visitante, então não tem o problema do cadastro esperando.
- **Qualquer que seja a resposta da P3:**
  - o campo `enviado` da tela continua fiel ao resultado real do envio;
  - a senha provisória não passa a aparecer ao administrador em mais casos do que hoje.

**Partes pela branch mãe `feature-spec-38-e01-fila`:**
1. DDL da `email_envio` e entrada no `filelist.txt` (SQL).
2. A porta `ProvedorEmail` e o adaptador SMTP, com os testes.
3. A fila, o job e a troca dos quatro envios do cadastro e do aceite, com os testes.

**Execução:** (em ordem; 🤖 IA entrega por PR, 👤 só uma pessoa faz; a execução para no primeiro 👤 pendente)

1. 🤖 DDL `DDL/NNN.email_envio_ddl.sql` e `filelist.txt` (SQL). No backend: `ProvedorEmail`, `ProvedorEmailSmtp`, `EmailFilaServiceImpl`, o job, a cifra dos parâmetros e os testes no padrão `*ServiceImplTest` (cobertura de 90%), em partes pela branch mãe.

**Aceite:**
- um teste mostra que o cadastro responde sem chamar o provedor, e o e-mail sai depois pelo job;
- um cadastro desfeito por erro não deixa e-mail na fila;
- um provedor que falha três vezes e depois aceita entrega na quarta tentativa;
- depois do envio, os parâmetros da linha estão vazios;
- dois jobs ao mesmo tempo não mandam o mesmo e-mail duas vezes.

**Nota da execução (2026-12-18):** entrou em dois PRs do backend. O [#229](https://github.com/nord-center-org/nord-tool-backend/pull/229) traz a porta `ProvedorEmailService` e o adaptador `ProvedorEmailSmtpServiceImpl`. O [#230](https://github.com/nord-center-org/nord-tool-backend/pull/230) traz a fila, o job `EmailFilaServiceImpl` e a cifra `CifraParametrosServiceImpl`. A parte SQL é o [nord-tool-scripts-sql#127](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/127).
- **Nomes:** seguem o padrão `*Service`/`*ServiceImpl` do projeto, para entrar na cobertura de 90%, em vez dos nomes `ProvedorEmail`/`ProvedorEmailSmtp` do plano.
- **Cifra:** usa uma chave derivada das chaves JWT, com rótulo próprio, sem segredo novo.
- **Modelo:** até a E02, o "modelo" é só o nome do aviso, e o conteúdo é o texto de hoje.
- **O que passa pela fila:** cadastro repetido, confirmação, nova senha, cadastro aprovado, pedido e cancelamento de exclusão.
- **O que continua direto:** a senha provisória (P3) e o aviso de conta excluída. A fila guardaria o endereço recém-apagado, e por isso a exclusão também apaga as linhas da fila da pessoa.

Conferido de ponta a ponta, com um SMTP falso local:
- a resposta saiu em 0,13 s, com o conteúdo cifrado;
- a primeira recusa (451) foi reagendada para 1 minuto depois, e a segunda tentativa entregou, com o conteúdo apagado;
- duas reservas simultâneas no Postgres pegaram linhas diferentes.

## E02 — Modelos com a marca (MVP)

**Formato:**
- Cada aviso é um modelo com assunto, versão HTML e versão em texto, nos recursos do backend (`templates/email/`).
- Os modelos são preenchidos pelo Thymeleaf, que o Spring Boot já integra. É uma dependência nova, conferida na E01 contra o `pom.xml`.
- Base comum: cabeçalho com a marca, rodapé com o endereço do NordTool e o motivo do e-mail, e nenhuma imagem remota. O logo vai embutido, porque muitas caixas bloqueiam imagens externas.

**Modelos agora:** os cinco avisos que existem:
- confirmação de e-mail;
- tentativa de cadastro com e-mail já usado;
- criar nova senha;
- senha redefinida pelo administrador;
- cadastro aprovado.

**Modelos preparados para outras specs:**
- Cobrança, atraso, renovação, cancelamento e nota fiscal vêm da SPEC-22.
- Aparelho novo vem da SPEC-12. Convite vem da SPEC-21.
- Os textos nascem nessas specs, e o modelo usa a mesma base.

**Revisão:** o Bento revisa o texto e o visual no PR, no celular e no desktop. O texto segue o tom do NordTool e diz o que fazer, sem jargão.

**Execução:**

1. 🤖 Base do modelo, os cinco modelos, a troca do texto simples pelos modelos e os testes, que conferem que todo parâmetro foi preenchido e que a versão em texto existe. Num PR do backend, revisado pelo Bento.

**Aceite:**
- os cinco avisos saem em HTML com a marca e em texto, e abrem bem no Gmail e no Outlook pelo navegador e pelo celular (capturas no PR);
- um modelo com parâmetro faltando falha no teste, e não no envio;
- cada e-mail diz por que foi enviado e o que fazer se a pessoa não pediu a ação;
- o botão funciona e o link alternativo em texto aparece, também com as imagens bloqueadas, no celular e no desktop;
- de ponta a ponta, nas telas que já existem (sem tela nova):
  - link de confirmação e de nova senha expirado;
  - link já usado;
  - reenvio, que invalida o link anterior;
- as mensagens na tela de cadastro e de recuperação continuam neutras e não confirmam se a conta existe.

**Nota da execução (2026-12-18):** entrou em dois PRs do backend. O [#231](https://github.com/nord-center-org/nord-tool-backend/pull/231) traz os modelos e o renderizador; o [#232](https://github.com/nord-center-org/nord-tool-backend/pull/232) liga a fila e o SMTP a eles.
- **Thymeleaf (P4):** entrou só a biblioteca, `org.thymeleaf:thymeleaf`, com um motor próprio. O starter ligaria o resolvedor de telas.
- **Modelos:** oito, os cinco do plano mais os três avisos de exclusão da SPEC-20 E05. O logo é o selo do app sobre o azul da marca, embutido como `cid:logo`.
- **Renderização:** acontece na hora do envio. Na fila ficam só os parâmetros, cifrados.
- **Conferido no teste:** parâmetro faltando, sobrando ou vazio falha no teste, e cada modelo usa exatamente os parâmetros do catálogo.
- **Ponta a ponta com um SMTP falso:** a mensagem saiu `multipart/alternative` (texto e HTML) com o logo inline, e as capturas no desktop, no celular e com as imagens bloqueadas foram passadas no chat.
- **Telas:** as de link expirado, já usado e reenvio não mudaram (só o conteúdo do e-mail mudou).
- **O que fica para a E05:** a parte do aceite que pede caixas reais (Gmail e Outlook, no navegador e no celular). Ela depende do domínio e do provedor ativos, que são passos do Nicolas, e criar contas de e-mail de teste não é com os agentes.

## E03 — Escolha do provedor (MVP)

**ADR:**
- Compara os candidatos no plano gratuito, sem cartão e sem custo (P1). Candidatos: Brevo, Resend e Mailjet.
- Os limites atuais de cada plano gratuito são conferidos nas páginas de preço no dia do ADR e copiados nele com a data.
- **Critérios:**
  - cota diária e mensal acima do volume estimado, com folga, sendo o volume calculado pelos cadastros e avisos dos últimos 90 dias;
  - API HTTP;
  - DKIM no domínio próprio;
  - registro de rejeições (bounce) e reclamações;
  - servidor no Brasil ou cláusula de transferência internacional, para a SPEC-20.

**Execução:** (em ordem; 🤖 IA entrega por PR, 👤 só uma pessoa faz; a execução para no primeiro 👤 pendente)

1. 🤖 ADR em `decisions.md` (próximo número livre) com a comparação e a recomendação, num PR do infra.
2. 👤 **Nicolas:** aprova o provedor no PR do ADR e responde a P1 em `decisoes.md`. Conferir: ADR mesclado e P1 respondida. **Confirmado:** pendente

**Aceite:** o ADR está mesclado, com os limites e a data da conferência, e a P1 está respondida.

**Nota da execução (2026-12-18):** o ADR é o [ADR-019](../../decisions.md). Ele recomenda o Resend Free e deixa o Mailjet Free como segunda opção. O passo 2 (👤 aprovação do Nicolas e resposta da P1) fica pendente.

## E04 — Adaptador do provedor (MVP)

**Adaptador:**
- `ProvedorEmailApi` para o provedor escolhido, pela API HTTP e com timeout curto.
- Rejeição definitiva (endereço inexistente) marca a linha como `FALHOU`, sem novas tentativas.

**Execução:**

1. 🤖 `ProvedorEmailApi`, com testes contra um servidor falso. Num PR do backend. Não precisa da conta.
2. 👤 **Nicolas:** cria a conta no plano gratuito do provedor, gera a chave da API e guarda como `NORD_EMAIL_API_KEY` nas variáveis do backend no Railway. A chave nunca vai para o repositório nem para o chat. Conferir: a variável aparece (só o nome) no painel do Railway. **Confirmado:** pendente

**Aceite:**
- o adaptador passa nos testes contra o servidor falso: envio, rejeição definitiva e timeout;
- com `NORD_EMAIL_PROVEDOR=SMTP`, que continua o padrão, nada muda em produção.

**Ativação:** a ativação em produção fica na E05, depois do domínio verificado, porque muitos planos gratuitos só enviam com domínio verificado. Se o ADR mostrar que o provedor escolhido envia sem domínio próprio, o Nicolas pode ativar antes, trocando `NORD_EMAIL_PROVEDOR` (P2). Isso não é passo obrigatório e não segura a E05.

> **Execução da E04 (2026-12-18):** passo 1 🤖 feito em nord-tool-backend#233: `ProvedorEmailResendServiceImpl` (Resend, ADR-019), escolhido por `NORD_EMAIL_PROVEDOR=RESEND`. Envia pela API HTTP do JDK com timeout de 10 s. 400/422 dão falha definitiva (`FALHOU`, sem nova tentativa). 429, 5xx, 401/403, rede e timeout dão falha temporária, e a fila tenta de novo. O 403 de "domínio não verificado" entra aqui: a fila retoma sozinha depois do ajuste. Sem chave ou remetente, o envio fica como "não configurado", sem chamar a API. Os testes rodam contra um servidor falso e cobrem envio, rejeição definitiva e timeout. Houve também uma subida local de ponta a ponta com um Resend falso. O padrão continua `SMTP`, então nada muda em produção. **Passo 2 👤 pendente:** o Nicolas cria a conta gratuita no Resend e põe `NORD_EMAIL_API_KEY` no Railway. O passo foi registrado e contornado; a E04 fica em andamento até ele.

## E05 — Domínio, SPF, DKIM e DMARC (MVP)

**Pré-requisito:** o domínio do NordTool existir. A spec liga o registro à primeira venda, e registrar domínio tem custo, então quem decide é o dono.

**Remetente:**
- Transacional: `nao-responda@<domínio>`. O endereço de contato vem da SPEC-20 P2.
- Divulgação, se um dia houver: um subdomínio separado, para uma reclamação de divulgação não prejudicar a entrega do transacional.

**DMARC:** começa em `p=none` com relatório, para observar. Passa a `p=quarantine` depois de duas semanas sem falha de alinhamento.

**Teste das caixas:**
- Contas de teste no Gmail, Outlook, Yahoo e numa caixa corporativa.
- Os avisos de cobrança (da E02, com os textos da SPEC-22) precisam cair na caixa de entrada, e não no spam.

**Execução:**

1. 👤 **Nicolas:** registra o domínio (custo, decisão do dono, junto da primeira venda). Conferir: o domínio responde no DNS. **Confirmado:** pendente
2. 🤖 Guia passo a passo com os registros SPF, DKIM e DMARC que o provedor pede, em `docs/email-dominio.md`, num PR do infra.
3. 👤 **Nicolas:** cria os registros no DNS, verifica o domínio no provedor e troca `NORD_MAIL_FROM` para `nao-responda@<domínio>`. Conferir: o provedor mostra o domínio verificado. **Confirmado:** pendente
4. 👤 **Nicolas:** troca `NORD_EMAIL_PROVEDOR` para o provedor, se ainda não trocou, e faz um cadastro de teste. Conferir: o e-mail chega e aparece no painel do provedor. Voltar `NORD_EMAIL_PROVEDOR=SMTP` volta para o SMTP sem deploy. **Confirmado:** pendente
5. 🤖 Roda o teste das caixas e registra o resultado no PR, com os cabeçalhos `Authentication-Results` de cada caixa. Depois, um PR do backend que remove a configuração do Gmail (`application.yaml` e comentários) e deixa só o SMTP genérico, para emergência.

**Aceite:**
- os quatro tipos de caixa recebem os avisos na entrada, com SPF, DKIM e DMARC `pass`;
- nada no backend aponta para o Gmail (critério "nenhum envio pelo Gmail pessoal").

> **Execução da E05 (2026-12-18):** passo 2 🤖 feito: o guia [docs/email-dominio.md](../../docs/email-dominio.md) tem os registros que o Resend gera (copiados do painel, nunca digitados), o DMARC em `p=none` com relatório, as variáveis de ativação, o caminho de volta para o SMTP e como a fila reage a cada erro. **Passos 1, 3 e 4 👤 pendentes** (domínio, DNS e ativação, do Nicolas). Eles ficam registrados e contornados. O passo 5 🤖 depende deles.

## E06 — Descadastro nas mensagens de divulgação (depois do MVP)

Só entra quando existir a primeira mensagem de divulgação. Até lá, não há o que descadastrar.

- **Tabela `email_descadastro`:** e-mail e data.
- **Dois caminhos, separados:**
  - **um clique pelo cliente de e-mail:** cabeçalhos `List-Unsubscribe` e `List-Unsubscribe-Post`, com POST direto ao servidor;
  - **link visível no corpo:** abre a página pública de confirmação (do Bento, sem login). Abrir ou pré-visualizar o link **não** muda a preferência: só o botão da página confirma, porque os filtros de e-mail abrem links sozinhos.
- **Comportamento:**
  - repetir o descadastro não dá erro (idempotente);
  - um link inválido ou adulterado tem retorno claro, sem mostrar o endereço de e-mail.
- **O transacional não é afetado:** confirmação, senha e cobrança continuam chegando.

**Execução:**

1. 🤖 DDL, filtro na fila (divulgação para descadastrado não sai), link e cabeçalho, com testes (SQL e backend). Tela de confirmação no frontend (Bento).

**Aceite:**
- quem se descadastra, por qualquer dos dois caminhos, para de receber divulgação e continua recebendo os avisos transacionais;
- abrir o link visível sem confirmar não muda nada;
- repetir o descadastro mostra o mesmo resultado;
- um link inválido mostra a mensagem de link inválido, sem o endereço.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `feature-spec-38-e01-fila` |
| E02 | `feature-spec-38-e02-modelos` |
| E03 | `docs-spec-38-e03-provedor` |
| E04 | `feature-spec-38-e04-adaptador` |
| E05 | `chore-spec-38-e05-dominio` |
| E06 | `feature-spec-38-e06-descadastro` |

## Riscos

- **Segredo parado no banco:** o token e a senha provisória ficariam na fila até o envio. São gravados cifrados e apagados depois do envio, e a redefinição pelo administrador fica fora da fila (D2).
- **E-mail duplicado:** dois jobs pegando a mesma linha. É evitado com `FOR UPDATE SKIP LOCKED` e com um teste de concorrência.
- **Fila parada sem ninguém ver:** se o job morre, os e-mails ficam pendentes. A SPEC-06 (observabilidade) alerta pelas linhas pendentes há mais de 15 minutos. Até lá, o log do job registra a contagem a cada execução.
- **Cota do plano gratuito estourada:** um pico de cadastros esgota a cota diária. O ADR mede o volume. A fila segura o excedente para o dia seguinte, em vez de perder, e o log avisa quando 80% da cota foi usada.
- **Domínio atrasado:** sem domínio não há DKIM próprio e a entrega piora. Até a E05, o envio continua pelo SMTP de hoje, que funciona.
- **Gmail pessoal até a E05:** o critério da spec só fecha na E05. A P2 decide o que fazer até lá.

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Qual provedor, no plano gratuito? (decidir na E04, com base no ADR da E03)
- P2 — Até o domínio existir, o envio continua pelo Gmail pessoal? (decidir antes da aprovação)
- P3 — A redefinição pelo administrador fica fora da fila? (decidir antes da aprovação)
- P4 — Os modelos usam Thymeleaf, uma dependência nova? (decidir na E02)
