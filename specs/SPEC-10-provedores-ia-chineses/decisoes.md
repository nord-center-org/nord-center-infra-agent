# SPEC-10 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D0 — Fora do MVP

- **Decisão:** a spec fica fora do MVP, junto com a Lugia. Quando a Lugia entrar na venda, os provedores e o custo de IA viram cota por plano.
- **Por quê:** a Lugia não está na primeira venda.
- **Alternativas descartadas:** —
- **Decidido por:** zzNICK.

## Tomadas durante o planejamento e a implementação

### D1 — Pesos abertos fora da China, por padrão

- **Decisão:** DeepSeek e Qwen entram por provedores fora da China (OpenRouter com `data_collection: deny`, Groq ou Ollama local). As APIs hospedadas na China (DeepSeek, Moonshot, Zhipu, Alibaba China) não entram sem decisão do Nicolas.
- **Por quê:** a Lugia recebe dados pessoais, e mandar isso para a China é transferência internacional (LGPD, art. 33). Os pesos abertos dão o mesmo modelo sem essa transferência. No OpenRouter, a garantia vem de uma lista fechada de endpoints com local de inferência comprovado (E01), enviada em `provider.only` com `allow_fallbacks: false` em cada pedido (E02). Lista de ignorados e sede do fornecedor não bastam: o OpenRouter pode acrescentar endpoints ou trocar numa falha, e a sede não prova onde a inferência roda. Sem a lista, nenhum dado real vai para esses modelos.
- **Alternativas descartadas:** API oficial de cada provedor desde o início.
- **Decidido por:** agente (Claude Code).

### D2 — Configuração em lista, sem classe por provedor

- **Decisão:** provedores compatíveis com a OpenAI entram por `LUGIA_PROVEDORES_COMPATIVEIS`. Os provedores atuais continuam como estão.
- **Por quê:** critério 2 (segundo provedor sem código). Migrar os atuais não traz ganho agora e arrisca o que funciona.
- **Alternativas descartadas:** reescrever Groq, OpenRouter, Mistral e NVIDIA para a lista na mesma etapa.
- **Decidido por:** agente (Claude Code).

### D3 — Sem custo adicional

- **Decisão:** só planos gratuitos. Um provedor pago, mesmo barato, só entra com autorização expressa do Nicolas.
- **Por quê:** regra do Nicolas: "não pode ter nenhum custo adicional".
- **Alternativas descartadas:** API paga da DeepSeek pelo preço baixo.
- **Decidido por:** agente (Claude Code), seguindo a regra do Nicolas.

## Perguntas ao responsável

### P1 — Onde os modelos chineses rodam

- **Contexto:** os pesos abertos de DeepSeek e Qwen rodam no OpenRouter, no Groq ou no Ollama local. Kimi e GLM, pela API oficial, ficam na China.
- **Recomendação:** só fora da China, por endpoint com local de inferência comprovado e lista fechada (D1). As APIs na China ficam para depois, com o provedor antes na lista de suboperadores e com a regra da E03.
- **Decidir em:** E01
- **Resposta:** só fora da China, por endpoint com local de inferência comprovado e lista fechada (D1). As APIs na China ficam para depois, com o provedor antes na lista de suboperadores e com a regra da E03. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-19, zzNICK)

### P2 — Quais modelos primeiro

- **Contexto:** o OpenRouter tem versões gratuitas de DeepSeek e Qwen, e o Groq já serve Qwen.
- **Recomendação:** um DeepSeek e um Qwen gratuitos no OpenRouter, com os ids conferidos na data da E01.
- **Decidir em:** E01
- **Resposta:** um DeepSeek e um Qwen gratuitos no OpenRouter, com os ids conferidos na data da E01. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-19, zzNICK)

### P3 — O que conta como contexto sensível

- **Contexto:** a regra da E03 esconde o provedor "sem dados pessoais" quando a conversa tem dados pessoais.
- **Recomendação:** qualquer anexo e qualquer caderno de Financeiro, Casamento ou Fitness, na mensagem atual ou em qualquer mensagem do histórico. Na dúvida, o módulo conta como sensível.
- **Decidir em:** E03
- **Resposta:** qualquer anexo e qualquer caderno de Financeiro, Casamento ou Fitness, na mensagem atual ou em qualquer mensagem do histórico. Na dúvida, o módulo conta como sensível. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-19, zzNICK)

### P4 — Provedor pago com custo baixo

- **Contexto:** a API da DeepSeek é barata, mas é paga e fica na China.
- **Recomendação:** não ligar (D1 e D3). Reabrir só se o Nicolas autorizar o custo e a transferência.
- **Decidir em:** E02
- **Resposta:** não ligar (D1 e D3). Reabrir só se o Nicolas autorizar o custo e a transferência. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-19, zzNICK)

### P5 — Quais papéis de agente podem usar

- **Contexto:** a SPEC-02 define Revisor, Testador, Segurança e outros papéis.
- **Recomendação:** Revisor e Testador, sim, pelo Ollama local ou pelo OpenRouter gratuito. Segurança e Executor, não, até haver medida de acerto.
- **Decidir em:** E04
- **Resposta:** Revisor e Testador, sim, pelo Ollama local ou pelo OpenRouter gratuito. Segurança e Executor, não, até haver medida de acerto. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-19, zzNICK)

### P6 — Sem DeepSeek e Qwen gratuitos no OpenRouter

- **Contexto:** a E01 (2026-12-23) mostrou que o OpenRouter não tem mais versão gratuita de DeepSeek nem de Qwen, então a resposta da P2 não tem como ser seguida. Os pagos mais baratos custam cerca de US$ 0,02 por milhão de tokens de entrada, e a D3 não deixa usá-los sem autorização. Detalhes em [endpoints-openrouter.md](endpoints-openrouter.md).
- **Recomendação:** esperar uma versão gratuita e conferir de novo antes da E02, sem custo. Se quiser andar antes, a outra saída sem custo é o Qwen pelo Ollama local, já previsto na D1.
- **Decidir em:** E02
- **Resposta:** usar o Qwen pelo Ollama local, sem esperar uma versão gratuita no OpenRouter. Resposta do Nicolas no chat (2026-12-24, zzNICK). Na Lugia, o Ollama já é a Secretária local (`OLLAMA_URL` e `LUGIA_MODELOS_OLLAMA`), na máquina do Nicolas e fora da China (D1); a E02 segue com o provedor genérico e com a lista fechada do OpenRouter vazia, então DeepSeek e Qwen pelo OpenRouter continuam recusados.
