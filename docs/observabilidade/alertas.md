# Alertas básicos (SPEC-06 E05)

Regras de alerta do MVP de observabilidade. Ficam todas no Sentry, no plano gratuito Developer ([ADR-018](../../decisions.md#adr-018-sentry-no-plano-gratuito-para-a-captura-de-erros-spec-06)), sem servidor novo e sem custo. O destino é o e-mail da conta do Nicolas (resposta da P3 da SPEC-06). O plano Developer tem 1 usuário, e o Nicolas Correia entra quando houver um canal de equipe ou um segundo usuário sem custo.

Limites e telas conferidos na documentação do Sentry em 2026-12-18:
- [criar alertas](https://docs.sentry.io/product/monitors-and-alerts/alerts/create-alerts/);
- [monitor de disponibilidade](https://docs.sentry.io/product/monitors-and-alerts/monitors/uptime-monitoring/);
- [preço](https://sentry.io/pricing/).

O Sentry não exporta as regras como arquivo, então este documento é a fonte versionada. Mudou uma regra na ferramenta, muda aqui no mesmo dia.

## Regras

| Regra | Quando dispara | Projeto | Por quê |
|---|---|---|---|
| **Erro novo** | A primeira ocorrência de um erro que o Sentry ainda não agrupou | backend e frontend | Todo erro inédito merece um olhar, mesmo que aconteça uma vez. |
| **Erro em alta** | O mesmo erro mais de 10 vezes em 15 minutos | backend e frontend | Um erro conhecido que dispara costuma ser uma queda ou um deploy ruim. |
| **Backend fora do ar** | O readiness do backend falha 3 vezes seguidas, com uma checagem por minuto | backend | Cobre queda da aplicação e do banco, que o readiness inclui (SPEC-06 E01). |

Notas:
- **Janela do erro em alta:** o plano pedia "N vezes em 10 minutos", mas o filtro de frequência do Sentry só oferece contagem de eventos em 5 minutos, 15 minutos, 1 hora e janelas maiores. Ficou 15 minutos, com N = 10. Se gerar ruído, sobe N antes de mudar a janela.
- **Backend fora do ar:**
  - O plano gratuito inclui 1 monitor de disponibilidade, usado aqui.
  - O Sentry abre o problema depois de 3 falhas seguidas. Com a checagem a cada minuto, o aviso chega em cerca de 3 minutos, perto dos "mais de 2 minutos" do plano.
  - Cada checagem tem 10 segundos de limite.
- **Ambiente:** as regras filtram o ambiente de produção (`production`, o nome que o Railway dá por padrão). Para o teste do passo 3, o ambiente de `develop` entra temporariamente e sai no fim.
- **Cota:** o plano tem 5.000 erros por mês. Uma rajada de erros conta na cota, mas o alerta de erro em alta avisa antes de ela acabar.

## Passo a passo (passo 👤 2 do Nicolas)

Antes, a conta e os projetos "backend" e "frontend" já existem (SPEC-06 E03, passo 👤 2).

### 1. Monitor de disponibilidade do backend

1. Em **Monitors**, crie um monitor de disponibilidade (*Uptime*) no projeto **backend**.
2. URL: o endereço público do backend seguido de `/actuator/health/readiness`. Método `GET`.
3. Intervalo: **1 minuto**.
4. Ambiente: o de produção.
5. Salve. O Sentry abre um problema depois de 3 falhas seguidas.

### 2. Regras de alerta

Em **Monitors > Alerts**, clique em **Create Alert**. Faça uma regra para cada linha abaixo; o formulário tem cinco passos.

| Passo do formulário | Erro novo | Erro em alta | Backend fora do ar |
|---|---|---|---|
| 1. Select a Source | *Alert on all issues in selected projects*: backend e frontend | *Alert on all issues in selected projects*: backend e frontend | *Alert on specific monitors*: o monitor do item 1 |
| 2. Filter by Environment | produção | produção | produção |
| 3. When | *A new issue is created* | *An event or issue activity is captured* | *A new issue is created* (o problema que o monitor abre) |
| 3. If | (nenhum filtro) | *Number of events* maior que **10** *in 15 minutes* | (nenhum filtro) |
| 3. Then | *Notify on preferred channel*: o Nicolas, por e-mail | igual | igual |
| 4. Set Throttling | *Get notified on every trigger* | **30 minutos** | *Get notified on every trigger* |
| 5. Name and Save | `Erro novo` | `Erro em alta` | `Backend fora do ar` |

Na conta, confira em **Settings > Notifications** que os alertas chegam por e-mail.

### 3. Privacidade

Em **Organization Settings > Security & Privacy**:
- ligue a opção de não guardar endereço IP;
- crie a regra de *Advanced Data Scrubbing* `[Remove] [Anything] from [$user.geo.**]`. O Sentry tira a localização do IP mesmo com a opção ligada.

## Teste (passo 3 da E05)

1. Inclua o ambiente de `develop` nas regras "Erro novo" e "Erro em alta".
2. Provoque um erro 500 em `develop` (o jeito fica registrado no PR do passo 3, sem mexer em dados reais) e anote o horário e o `idCorrelacao` da resposta.
3. Confira que o e-mail chegou, com a rota e a versão, e registre o horário no PR da E05.
4. Tire o ambiente de `develop` das regras.
