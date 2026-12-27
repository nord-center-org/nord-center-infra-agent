# SPEC-20 — Plano de implementação

**Situação do plano:** proposta, aguardando aprovação (campo `Plano` da [ficha](README.md)).

## Visão geral

| Etapa | Itens da spec | Repositórios | Dono | Estimativa | Depende de |
|---|---|---|---|---|---|
| E01 Inventário de dados e rascunho dos textos (MVP) | 1, 2, 7 (início) | infra | Helena | 10–14 h | — |
| E02 Aceite registrado (MVP) | 3 | sql, backend | Helena | 8–10 h | E01 (versões dos textos) |
| E03 Telas públicas e aceite (MVP) | 1, 2, 3 | frontend | Bento | 10–14 h | E01, E02 |
| E04 Exportar meus dados (MVP) | 4 | backend | Helena | 12–16 h | E01 (inventário) |
| E05 Solicitar exclusão (MVP) | 4 | sql, backend | Helena | 12–16 h | E01, P4 |
| E06 Telas de direitos do titular (MVP) | 4 | frontend | Bento | 6–8 h | E04, E05 |
| E07 Suboperadores e provedores de IA | 6 | infra, backend | Helena | 6–8 h | E01, SPEC-10 |
| E08 Retenção e expurgo automático | 5 | sql, backend | Helena | 10–14 h | E05, SPEC-06 |
| E09 Registro de tratamento e plano de incidente | 7, 8 | infra | Helena | 4–6 h | E01, SPEC-06 |

**MVP (item 13 da [divisão do trabalho](../plano-unificado/divisao-do-trabalho.md)):** E01 a E06 — textos, aceite, telas, exportação e exclusão. A spec põe retenção automática e registro de tratamento depois do MVP (E07 a E09).

**Ordem e paralelismo:**

- **Primeiro:** a E01. O inventário diz o que a política descreve e o que a exportação e a exclusão alcançam.
- **Em paralelo, depois da E01:** a E02 e a E04.
- **Telas:** a E03 depende da E02 e a E06 depende da E04 e da E05.
- **Cada etapa de backend** sai em partes de até 500 linhas pela branch mãe (SPEC-01 E03).
- **Conta de empresa:** exportação e exclusão de uma conta B2B inteira ficam na SPEC-21 E11 (P5). Esta spec cobre os direitos da pessoa (titular).

## E01 — Inventário de dados e rascunho dos textos (MVP)

1. **Inventário** em `specs/SPEC-20-privacidade-lgpd/inventario-dados.md`, gerado a partir do código e revisado. Hoje 66 dos 107 DDL têm `id_usuario`. Para cada grupo de dados:
   - **identificação:** tabelas;
   - **uso:** finalidade e base legal proposta;
   - **acesso:** quem acessa e com quem é compartilhado (hospedagem, e-mail, provedores de IA);
   - **ciclo de vida:** retenção proposta e se entra na exportação e na exclusão.
   - Sem dado real: só nomes de tabela e coluna.
2. **Rascunhos dos textos** em `specs/SPEC-20-privacidade-lgpd/textos/`, cada um com versão e data:
   - política de privacidade;
   - política de cookies e armazenamento local;
   - termos de uso;
   - termos de assinatura e DPA para clientes B2B (P6).
3. **Política de cookies:** descreve o que existe hoje:
   - token da sessão em `sessionStorage`, por aba;
   - avisos já vistos em `sessionStorage`;
   - cerca de 90 usos de `localStorage` para tema, filtros, preferências e progresso dos games;
   - nenhum cookie próprio (o cookie de sessão vem com a SPEC-12);
   - nada de analytics, então sem banner (P7).
4. **Suboperadores** na política: os provedores de IA que o backend chama hoje (Anthropic, OpenAI, Google, Groq e OpenRouter), a hospedagem (Railway) e o e-mail.

**Execução:**

1. 🤖 Inventário e rascunhos, num PR da infra.
2. 👤 **Nicolas (ou quem ele indicar, P1):** revisar e aprovar os textos, com o encarregado e o contato definidos (P2). Conferir: comentário "textos aprovados, versão 1" no PR dos textos. **Confirmado:** pendente

**Aceite:** os textos têm versão e data, citam todos os grupos de dados do inventário e foram aprovados por uma pessoa.

**Nota da execução (2026-12-18):** o passo 1 entrou com o [inventário](inventario-dados.md) (20 grupos, 147 tabelas conferidas, armazenamento no navegador e suboperadores) e os quatro rascunhos em [textos/](textos/), todos na versão 1, marcados como provisórios e sem revisão de advogado (P1). O país de cada suboperador, fora o Sentry, fica para a E07. A P7 foi respondida pela recomendação. A etapa segue em andamento até o passo 👤 2 (o Nicolas revisa e aprova os textos).

## E02 — Aceite registrado (MVP)

- **SQL:** tabela nova `aceite_documento` com usuário, documento (`privacidade`, `termos_uso`, `termos_assinatura`), versão e data e hora. Sem IP nem navegador (P3).
- **Versões:** a versão vigente de cada documento fica numa tabela de configuração. Publicar uma versão nova não exige deploy.
- **Backend:**
  - endpoint público que devolve a versão vigente;
  - o cadastro grava o aceite junto com o usuário, na mesma transação;
  - endpoint autenticado para aceitar uma versão nova;
  - a sessão informa quais documentos estão pendentes;
  - o cadastro e o aceite enviam a versão que a pessoa leu. Se não for a vigente, o servidor recusa com um código próprio (`VERSAO_DESATUALIZADA`) e devolve a versão nova, sem gravar nem o aceite nem o cadastro.
- **Testes** no padrão dos `*ServiceImplTest` (cobertura de 90%).

**Execução:**

1. 🤖 DDL e entrada no `filelist.txt` (SQL), serviço, endpoints e testes (backend), em partes pela branch mãe.

**Aceite:**
- um cadastro de teste grava o aceite com a versão vigente;
- depois de publicar uma versão nova, o mesmo usuário aparece com o aceite pendente;
- um cadastro enviado com a versão anterior é recusado com `VERSAO_DESATUALIZADA` e não deixa usuário nem aceite parcial no banco.

**Nota da execução (2026-12-18):** entrou em [nord-tool-scripts-sql#124](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/124) (`documento_versao` e `aceite_documento`, carga da versão 1) e [nord-tool-backend#222](https://github.com/nord-center-org/nord-tool-backend/pull/222). Os endpoints são `GET /publico/documentos` (sem login), `POST /conta/aceites` e `documentosPendentes` em `/auth/me`. O cadastro aceita `versaoPrivacidade` e `versaoTermosUso`. A versão é conferida antes de qualquer gravação: com a versão antiga, a resposta é 409 `VERSAO_DESATUALIZADA` e não fica usuário nem aceite. A mensagem diz qual texto mudou e para qual versão, e a tela lê a nova em `/publico/documentos`. O cadastro sem versões, como a tela de hoje, continua funcionando e deixa os dois textos pendentes até a E03. Os Termos da Assinatura não são exigidos no cadastro. Os três critérios de aceite foram conferidos de ponta a ponta, com a jar contra um PostgreSQL local.

## E03 — Telas públicas e aceite (MVP, Bento)

- Páginas públicas `/privacidade`, `/cookies` e `/termos`, com versão e data, a partir dos textos aprovados.
- Caixa de aceite obrigatória no `/cadastro`, com links para os textos.
- Aviso de nova versão para quem já usa: aceitar para continuar.
- Links no rodapé do login e em Configurações.
- **Versão desatualizada no cadastro:** se o servidor recusar com `VERSAO_DESATUALIZADA`, a tela mantém os campos, avisa que o texto mudou, abre a versão nova e pede o aceite de novo.
- **Ida e volta:** abrir Termos ou Privacidade a partir do cadastro e voltar não apaga o formulário, no navegador e no celular.
- Novidade na tela inicial (`policies/novidades.md`).
- **App Android:** a necessidade de APK novo é decidida pela `policies/app-android.md` e pelos arquivos que o PR realmente muda (`android/`, endereço publicado, ícone), não por suposição. O teste no Android entra no aceite.

**Execução:**

1. 🤖 Rotas, páginas, aceite no cadastro e aviso de versão, com testes, num PR do frontend.

**Aceite:**
- as telas abrem sem login;
- o cadastro não envia sem o aceite;
- um usuário com versão pendente vê o aviso;
- com o cadastro preenchido, publicar uma versão nova e enviar: a tela pede o novo aceite sem perder os campos;
- no app Android: abrir as rotas públicas, voltar ao cadastro e aceitar sem perder os campos.

## E04 — Exportar meus dados (MVP)

- **Endpoint:** devolve um ZIP com um JSON por módulo e os arquivos do usuário (fotos e anexos que ele enviou), seguindo o inventário da E01.
- **Escopo:** só os dados em que ele é o titular. Dados de outras pessoas que ele cadastrou, como convidados do casamento, entram como dados do módulo dele, sem nada além do que ele mesmo digitou.
- **Execução síncrona, em streaming:** o ZIP é escrito direto na resposta, módulo a módulo, sem montar o arquivo inteiro na memória nem no disco. Por isso o tamanho dos dados não impede a exportação.
- **Por módulo:** a tela também oferece baixar um módulo por vez (mesmo endpoint, com o módulo como parâmetro). É o caminho quando o download completo cai no meio, por conexão lenta ou celular.
- Nenhuma resposta pede para "tentar mais tarde" por causa do tamanho, porque o tamanho não muda com o tempo. A fila da SPEC-19 entra quando existir, só para tirar a geração da requisição.
- **Uso:** uma exportação por usuário a cada 24 horas.
- **Erros distintos:** a falha da exportação e o limite de 24 horas voltam com códigos diferentes, para a tela mostrar cada um do seu jeito. O limite de 24 horas vale para o ZIP completo; baixar por módulo não conta para ele.

**Execução:**

1. 🤖 Serviço de exportação por módulo, endpoint e testes, em partes pela branch mãe (um grupo de módulos por parte).

**Aceite:**
- um usuário de teste com dados em três módulos baixa o ZIP, e o conteúdo bate com o que ele vê nas telas;
- nenhum dado de outro usuário aparece;
- um usuário com arquivos acima do antigo limite de memória baixa o ZIP completo e também cada módulo separado;
- um download interrompido no meio do ZIP não aparece como concluído: a tela mostra a falha, e a tentativa não conta para o limite de 24 horas.

**Nota da execução (2026-12-18):** entrou em quatro PRs do backend, cada um abaixo de 500 linhas e funcionando sozinho: [#223](https://github.com/nord-center-org/nord-tool-backend/pull/223) (a base e o módulo Conta), [#224](https://github.com/nord-center-org/nord-tool-backend/pull/224) (módulos pessoais), [#225](https://github.com/nord-center-org/nord-tool-backend/pull/225) (arquivos enviados e Música) e [#226](https://github.com/nord-center-org/nord-tool-backend/pull/226) (acessos, notificações, compartilhamentos, obras, marketing e equipe). A parte SQL é o [nord-tool-scripts-sql#125](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/125) (`exportacao_dados`).
- **Endpoints:** `GET /conta/dados/exportacao` devolve o ZIP com todos os módulos, e `?modulo=` devolve um só. `GET /conta/dados/exportacao/modulos` lista os módulos.
- **Conteúdo:** 16 módulos, cada item vira um JSON e os arquivos ficam em `<módulo>/arquivos/`.
- **Como é gerado:** o ZIP é escrito na própria requisição, com cursor de 500 linhas e um arquivo por vez na memória.
- **Limite:** a segunda completa em 24 horas volta 429 `EXPORTACAO_LIMITE`, com a data de liberação, e o módulo avulso não conta. A conclusão é gravada só depois do último byte.

Conferido de ponta a ponta:
- dois usuários com dados nos mesmos módulos: nenhum dado do outro aparece;
- tokens marcados numa conta de marketing não aparecem no ZIP, nem hash;
- com a JVM em 128 MB de heap, 75 MB de arquivos saem no ZIP completo e no do módulo, sem erro de memória.

O corte no meio do download está coberto em teste de unidade (não grava a conclusão). A parte do critério em que a tela mostra a falha é da E06.

## E05 — Solicitar exclusão (MVP)

- **Pedido:** fica registrado (tabela `solicitacao_exclusao`), com prazo de arrependimento (P4). Nesse prazo a pessoa pode cancelar.
- **Depois do prazo, um job:**
  - apaga os dados pessoais dos módulos pessoais;
  - anonimiza o usuário onde o registro precisa ficar, como a autoria de uma vistoria da empresa;
  - apaga os arquivos dele.
- **O que fica:** o que a lei obriga a manter, como os registros de acesso por 6 meses (Marco Civil), conforme o inventário.
- **Escopo:** a exclusão é só do perfil pessoal. Nada nesta etapa apaga, transfere ou altera a empresa (P5).
- **Último administrador:** a pessoa que é a última administradora ativa não pode se excluir sem antes transferir a administração. A regra já existe em Acessos (`ULTIMO_ADMIN`, `AcessoServiceImpl`), mas hoje é **global**: conta todos os usuários do sistema, não por empresa. Enquanto a SPEC-21 não separar as contas, a E05 usa a regra global. Quando a SPEC-21 E02 trouxer `id_conta_cliente`, a checagem passa a ser por empresa, e a E05 depende dessa versão.
- **Prazo:** o servidor devolve a data-limite do cancelamento, e a tela mostra essa data, sem calcular por conta própria.

**Execução:**

1. 🤖 DDL, serviço, job e testes, em partes pela branch mãe.

**Aceite:**
- um usuário de teste pede a exclusão e cancela;
- pede de novo e, depois do prazo (simulado no teste), some dos módulos pessoais e aparece anonimizado nos registros da empresa;
- casos de QA:
  - pessoa em duas empresas;
  - administradora única em uma delas, que recebe `ULTIMO_ADMIN` com o próximo passo de transferência;
  - pessoa sem empresa.

**Nota da execução (2026-12-18):** entrou em dois PRs do backend. O [#227](https://github.com/nord-center-org/nord-tool-backend/pull/227) faz o pedido e o cancelamento, e o [#228](https://github.com/nord-center-org/nord-tool-backend/pull/228) faz a execução diária. A parte SQL é o [nord-tool-scripts-sql#126](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/126) (`solicitacao_exclusao`, com no máximo um pedido aberto por pessoa).
- **Endpoints:**
  - `GET /conta/exclusao` mostra a situação, com as datas já formatadas pelo servidor.
  - `POST /conta/exclusao` (`{"senha"}`) pede a exclusão. Erros possíveis:
    - senha errada → 400;
    - já pedida → 409 `EXCLUSAO_JA_PEDIDA`;
    - última pessoa administradora → 422 `ULTIMO_ADMIN`, com o próximo passo (transferir em Acessos).
  - `DELETE /conta/exclusao` cancela o pedido.

  Os três mandam e-mail de aviso.
- **Job:** roda todo dia às 03:17, em São Paulo, numa transação por pessoa:
  1. marca o pedido, o que trava contra um cancelamento simultâneo;
  2. apaga os dados e os arquivos dos módulos pessoais;
  3. anonimiza `usuario` e o cadastro legado;
  4. invalida as sessões.

  Os registros da empresa continuam apontando para o usuário anonimizado. A `atividade` fica e sai pela retenção que já existe.

Conferido de ponta a ponta no Postgres local:
- pedir, repetir (409), cancelar, cancelar de novo (404) e pedir outra vez;
- com o pedido vencido, o job apagou 6 arquivos e as partes de gravação e anonimizou a pessoa;
- o outro usuário ficou intacto;
- o login com o e-mail antigo e com o novo dá 401.

Os casos de QA com duas empresas dependem da SPEC-21. Até lá vale a regra global de último administrador, como previsto acima.

## E06 — Telas de direitos do titular (MVP, Bento)

- **"Minha conta":**
  - "Baixar meus dados";
  - "Corrigir dados", que já existe em `features/meus-dados`;
  - "Excluir meu perfil pessoal", com confirmação pelo nome, prazo de arrependimento e cancelamento. O texto deixa claro que a empresa não é afetada; operar a empresa inteira fica na SPEC-21 E11.
- **Estados:**
  - solicitação registrada, com a data-limite que o servidor devolveu;
  - cancelamento depois de recarregar a página;
  - prazo expirado;
  - última administradora, com o próximo passo de transferência.
- **Download:** a falha e o limite temporário aparecem como mensagens diferentes.
- **Novidade na tela inicial.**

**Execução:**

1. 🤖 Telas e testes num PR do frontend.

**Aceite:** um usuário de teste exporta os próprios dados e solicita a exclusão pela tela (critério da spec).

## E07 — Suboperadores e provedores de IA (depois do MVP)

- Lista versionada dos suboperadores: provedores de IA, Railway, e-mail e Cloudflare (SPEC-17), com o que cada um recebe.
- Ligar as opções de não treinar com os dados e de retenção mínima quando o provedor oferecer, integrado à política de dados da SPEC-10.

**Execução:**

1. 🤖 Lista e configuração por código, onde a API permite.
2. 👤 **Dono (admin das contas dos provedores):** ligar as opções que só existem no painel de cada provedor, como a política de dados do OpenRouter. Conferir: print ou link de cada configuração no PR. **Confirmado:** pendente

**Aceite:** cada provedor da lista tem a opção de não treinar ligada ou registrada como indisponível.

**Nota da execução (2026-12-18):** o passo 1 entrou com a [lista de suboperadores](suboperadores.md), na versão 1, e com o backend ([#234](https://github.com/nord-center-org/nord-tool-backend/pull/234)) ligando por pedido o que a API permite: `store: false` na OpenAI e `provider.data_collection: "deny"` no OpenRouter (revertido com `LUGIA_OPENROUTER_COLETA_DADOS=allow`). Anthropic e Groq não treinam por padrão. Gemini e NVIDIA ficaram registrados como indisponíveis no plano gratuito, e a política avisa quem usa esses modelos. A dependência da SPEC-10, que ainda não tem plano, foi contornada: a lista cobre os provedores de hoje, e a SPEC-10 acrescenta os dela. A etapa segue em andamento até o passo 👤 2: no painel, a política de dados e o registro de entradas do OpenRouter, a retenção do Groq e o opt-out de treino da Mistral.

## E08 — Retenção e expurgo automático (depois do MVP)

- **Job agendado:** apaga ou anonimiza logs, sessões, conversas da Lugia, tokens e arquivos de usuários excluídos, com os prazos do inventário.
- **Resumo da execução:** cada execução registra um resumo, que entra nos alertas da SPEC-06.

**Execução:**

1. 🤖 Job, prazos em configuração e testes.

**Aceite:** em `develop`, o job apaga o que passou do prazo e deixa o resto.

**Nota da execução (2026-12-19):** o passo 1 entrou com o [SQL #128](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/128) e o [backend #235](https://github.com/nord-center-org/nord-tool-backend/pull/235). O resumo é gravado antes de ser anunciado; se a gravação falhar, a rodada vira `PARCIAL` com `registrado=false`. O job diário apaga, grupo a grupo, códigos vencidos, aparelhos desconectados, a fila de e-mails concluídos, conversas da Lugia paradas há 12 meses, auditoria de acessos e histórico de compartilhamento com mais de 2 anos e os próprios resumos. Cada execução grava um resumo sem dado pessoal em `retencao_execucao` e no log (`retencao_resumo`), que é o que os alertas da SPEC-06 E05 vão ler. Avisos (30 dias) e alterações (90 dias) já saíam pelo job das notificações. No banco local, o job apagou só as linhas vencidas e manteve as recentes.

O job sai **em simulação**: só conta e registra. Apagar é irreversível, e os prazos valem quando os textos da E01 forem aprovados. Fica um passo 👤 fora da lista de execução: depois de aprovar os textos e olhar o resumo da simulação, o Nicolas liga `NORD_RETENCAO_HABILITADA=true` no Railway (primeiro em Develop). O aceite **não** fecha só com o modo `EXPURGO`, porque uma rodada `PARCIAL` também usa esse modo (revisão do Bento). Ele fecha quando, em Develop, houver as três coisas:
1. uma rodada `EXPURGO` com `situacao=OK` e `registrado=true` na linha `retencao_resumo`;
2. o resumo dessa rodada gravado em `retencao_execucao`;
3. a conferência de que os registros vencidos saíram e os recentes ficaram.

Até os textos serem aprovados e o Nicolas conferir, o job fica em simulação. Também ficaram fora do expurgo: o histórico de vistoria e as versões de documento, que são registros da empresa (SPEC-21 E11), e o atendimento anonimizado em 2 anos, que precisa decidir o que sai do texto livre.

## E09 — Registro de tratamento e plano de incidente (depois do MVP)

- **Registro de tratamento:** o inventário da E01 vira o registro oficial, versionado na infra.
- **Plano de incidente:** quem decide, como avaliar e como comunicar à ANPD e aos titulares, ligado aos alertas da SPEC-06.

**Execução:**

1. 🤖 Registro e plano, num PR da infra.
2. 👤 **Nicolas:** aprovar o plano de incidente e quem decide. Conferir: comentário no PR. **Confirmado:** pendente

**Situação (2026-12-19):** o registro está em [`docs/lgpd/registro-de-tratamento.md`](../../docs/lgpd/registro-de-tratamento.md) e cobre os 20 grupos do [inventário](inventario-dados.md). O plano de incidente está em [`docs/lgpd/plano-de-incidente.md`](../../docs/lgpd/plano-de-incidente.md): Nicolas Gustavo decide e Nicolas Correia é o substituto. O passo 2 é do Nicolas e fica registrado sem travar as próximas etapas. Até a aprovação, o plano vale como rascunho. Os registros de incidente reais nunca entram neste repositório, que é público.

**Aceite:** o registro cobre todos os grupos do inventário e o plano tem um responsável nomeado.

## Branches sugeridas

| Etapa | Branch |
|---|---|
| E01 | `docs-spec-20-e01-textos` |
| E02 | `feature-spec-20-e02-aceite` |
| E03 | `feature-spec-20-e03-telas` |
| E04 | `feature-spec-20-e04-exportacao` |
| E05 | `feature-spec-20-e05-exclusao` |
| E06 | `feature-spec-20-e06-telas-titular` |
| E07 | `chore-spec-20-e07-suboperadores` |
| E08 | `feature-spec-20-e08-retencao` |
| E09 | `docs-spec-20-e09-registro` |

## Riscos

- **Texto sem revisão jurídica:** a spec pede jurídico, e a regra é não ter custo adicional (P1). Publicar sem revisão é risco legal; o plano não publica antes do passo 👤 da E01.
- **Exclusão que apaga demais:** um registro da empresa, como uma vistoria, perde o autor. Por isso há anonimização em vez de apagar e testes por módulo.
- **Exportação que vaza dado de outra pessoa:** testes com dois usuários em cada módulo.
- **Conflito com a SPEC-21:** a SPEC-21 mexe nas mesmas tabelas. Esta spec trata o titular; a conta B2B fica na SPEC-21 E11 (P5).

## Perguntas ao responsável

As decisões e dúvidas que não cabem a quem planejou estão em [decisoes.md](decisoes.md), seção "Perguntas ao responsável", cada uma com recomendação e prazo de resposta. Resumo:

- P1 — Quem revisa os textos, já que o jurídico pago seria custo adicional? (decidir na E01)
- P2 — Quem é o encarregado (DPO) e qual o contato público? (decidir na E01)
- P3 — O aceite guarda IP e navegador? (decidir na E02)
- P4 — Exclusão: qual prazo de arrependimento e o que fica guardado? (decidir na E05)
- P5 — Exportação e exclusão de uma conta B2B inteira ficam na SPEC-21 E11? (decidir antes da aprovação)
- P6 — Termos de assinatura e DPA: escrever agora e publicar com a SPEC-22? (decidir na E01)
- P7 — Sem banner de cookies enquanto não houver analytics? (decidir na E03)
