# Suboperadores do NordTool

> **Versão 2 — 2026-12-24** (SPEC-10 E03: coluna "Dados pessoais" nos provedores de IA). **Versão 1 — 2026-12-18** (SPEC-20 E07). Cada mudança na lista ganha uma versão nova, com data, e vai para a política de privacidade. Quando a SPEC-10 entrar, os provedores novos entram aqui antes de ir para produção.

Suboperador é o serviço de fora que recebe dados pessoais para o NordTool funcionar. A tabela diz o que cada um recebe, onde fica a empresa e a situação do uso para treino.

**Legenda da última coluna:**
- **ligada no código:** o NordTool pede em cada chamada que o provedor não guarde nem treine com o pedido;
- **padrão do provedor:** pelos termos da API, o provedor não treina com o que recebe, e não há o que ligar;
- **painel (👤):** a opção existe, mas só no painel da conta; quem administra a conta liga (passo 2 da E07);
- **indisponível:** o provedor não oferece a opção no plano que o NordTool usa.

## Provedores de IA (Lugia)

Recebem o que a pessoa escreve e anexa na conversa com a Lugia, e só do modelo que ela escolheu (ou da cadeia do modo Automático). Nenhum recebe nome, e-mail ou senha da conta.

| Provedor | Sede | Treino com os dados | Dados pessoais | O que o NordTool faz |
|---|---|---|---|---|
| Anthropic (Claude) | EUA | padrão do provedor | sim | nada a ligar: a API comercial não treina com o que recebe |
| OpenAI (ChatGPT) | EUA | padrão do provedor + ligada no código | sim | `store: false` em cada pedido: a resposta não fica guardada na OpenAI |
| OpenRouter | EUA | ligada no código + painel (👤) | sim, menos os modelos de empresa chinesa e o `openrouter/free` | `provider.data_collection: "deny"` em cada pedido: só vai a provedores que não guardam nem treinam. No painel, conferir a política de dados da conta e o registro de entradas desligado |
| Groq | EUA | padrão do provedor + painel (👤) | sim | nada por pedido; no painel, conferir os controles de retenção de dados |
| Mistral | França (UE) | painel (👤) | sim | nada por pedido; no plano gratuito, desligar no painel o uso dos dados para treino |
| Google (Gemini) | EUA | **indisponível** | sim | no plano gratuito, o Google pode usar o conteúdo para melhorar os produtos; só o plano pago desliga isso, e a regra é não ter custo adicional |
| NVIDIA | EUA | **indisponível** | sim | API de avaliação, sem opção conhecida; conferir os termos da conta |
| Ollama (servidor próprio) | máquina dos donos | não se aplica | sim | o modelo roda numa máquina do próprio NordTool; nada sai para terceiros |

**Dados pessoais (SPEC-10 E03, ADR-020):** "sim" recebe qualquer conversa. Quem está marcado "não" sai da escolha e do modo Automático numa conversa com anexo (agora ou antes) ou do chat dos cadernos, e a conversa fica marcada assim até o fim. Um provedor ligado só por configuração (`LUGIA_PROVEDORES_COMPATIVEIS`) entra aqui no mesmo PR que o liga, e é "não" até a configuração dizer `"dadosPessoais": "sim"`.

**Gemini e NVIDIA:** a política de privacidade avisa que, nesses modelos, o provedor pode usar o conteúdo. Quem quiser evitar isso escolhe outro modelo.

## Infraestrutura e serviços

| Suboperador | Para quê | Dados | Sede |
|---|---|---|---|
| Railway | hospedagem do site, do backend e do banco | todos os grupos do [inventário](inventario-dados.md) | EUA (a região do serviço é conferida no painel) |
| Gmail (hoje) / Resend (SPEC-38) | confirmação de e-mail, recuperação de senha e avisos | nome, e-mail e o texto do aviso | EUA |
| Sentry (ADR-018) | captura de erros técnicos | nenhum dado pessoal: rota, versão e código de correlação | EUA, com os dados na região da UE (Alemanha) |
| GitHub | integração da Central de entregas | conta do GitHub de quem é da equipe | EUA |
| Google (YouTube), Meta (Instagram), TikTok | publicação nas redes que a pessoa conecta | conteúdo publicado e identificação da conta | EUA (Google e Meta); TikTok: conferir no contrato da conta |
| Serviços de push do navegador | entrega das notificações ativadas | endereço de push e o texto do aviso | depende do navegador (Google, Apple, Mozilla: EUA) |
| brapi | cotações | nenhum dado pessoal (só o código do ativo) | Brasil |
| Cloudflare | entra com a SPEC-17 | — | EUA |

## Transferência internacional

Quase todos ficam fora do Brasil. A base é o art. 33 da LGPD, regulado pela Resolução CD/ANPD nº 19/2024 (cláusulas-padrão contratuais). Conferir se o contrato de cada provedor cobre essas cláusulas é revisão jurídica, que segue pendente junto com a dos textos (P1 da [decisões](decisoes.md)).

## Como manter

- **Provedor novo na Lugia:** entra nesta lista, com a coluna de treino preenchida, no mesmo PR que liga o provedor.
- **Opção por pedido:** fica no corpo do pedido do provedor (`LugiaOpenAiProvider.corpo`, `LugiaChatCompletionsProvider.completarCorpo`), com teste em `LugiaServiceImplTest`.
- **OpenRouter:** se algum modelo gratuito deixar de responder por causa do `deny`, `LUGIA_OPENROUTER_COLETA_DADOS=allow` volta ao comportamento antigo. Isso muda o que a lista diz, então a lista muda junto.
