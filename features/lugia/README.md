# Lugia

| | |
|---|---|
| Slug | `lugia` |
| Status | ativa |
| Versão atual | [v8](v8.md) |
| Repositórios | nord-tool-backend, nord-tool-frontend, nord-tool-scripts-sql |
| Onde no app | Lugia (`/lugia`); chat dos cadernos no bloco de notas; "Sugestões da Lugia" no Início e dica no Cronograma semanal |

## O que faz

Chat com várias IAs no mesmo lugar, com histórico, anexos (imagens e PDF) e resposta em tempo real:
- Claude, ChatGPT e Gemini;
- os gratuitos Groq, OpenRouter, Mistral e NVIDIA;
- a **secretária local**: um modelo rodando no PC do dono do NordTool pelo Ollama, alcançado por um túnel seguro.

O modo Automático troca sozinho entre os gratuitos, começando pela secretária local. O modo agente (ADMIN) trabalha
nos repositórios.

Na v4 ela fica proativa: olha o Cronograma semanal dos próximos 7 dias e, quando um dia está cheio e outro livre,
sugere no Início mover uma demanda. Ao agendar num dia cheio, mostra um dia mais livre no formulário. Funciona por
regras, sem IA paga.

Na v5 uma conversa pode ser com uma pessoa da equipe no lugar da IA: os dois veem a conversa, com "Lida" e contador de
não lidas, e nenhuma IA é chamada.

Na v7 o Rodolfo real entra no chat: em "Falar com: Rodolfo", a mensagem vai para o login ligado à ficha dele na
Central da Equipe, e cada resposta fica registrada como dele.

Na v8 a conversa com pessoa fica em tempo real: a mensagem aparece na hora para quem está com a Lugia aberta, e quem
está fora recebe uma notificação com o nome e o começo da mensagem, que abre a conversa.

## Regras de negócio vigentes

- **RN-01** Conversas são da pessoa logada; precisa do módulo `LUGIA` (LEITURA para o chat, ADMIN para o agente). _(v1)_
- **RN-02** Chaves dos provedores e tokens só no ambiente do servidor; o navegador nunca os vê. _(v1)_
- **RN-03** A secretária local só liga com URL e modelo; fora de localhost, exige HTTPS e proteção (service token do Cloudflare Access ou Bearer). O Ollama escuta só em 127.0.0.1, sem porta aberta no roteador. _(v2)_
- **RN-04** A máquina local recebe no máximo os pedidos simultâneos configurados (padrão 1). Os demais esperam numa fila de até 4 por até 60 s; acima disso, "ocupada". Os limites são até 90 s pela primeira palavra e até 300 s no total. Contexto e resposta são limitados (8192 e 1024 tokens). _(v2)_
- **RN-05** Depois de 3 falhas seguidas (PC desligado, túnel parado), a secretária local responde "fora do ar" na hora por 60 s e então deixa um pedido de teste passar. No Automático, ela vem primeiro e é pulada enquanto estiver fora ou ocupada. _(v2)_
- **RN-06** Carga do dia: fixas do dia da semana (menos os dias pulados) e pontuais cujo período cobre o dia; finalizadas e só-prazo não contam. _(v4)_
- **RN-07** Dia cheio: mais de 5 demandas, nos 7 dias depois de hoje. Destino: de segunda a sábado, com até 3 e pelo menos 2 a menos. Só a própria pontual de um dia, sem passar do prazo. No máximo 3 sugestões. _(v4)_
- **RN-08** No formulário, a dica aparece quando o dia já tem 5 demandas (sem contar a editada), com destino entre 3 dias antes e 7 depois, nunca no passado. _(v4)_
- **RN-09** A Lugia nunca move sozinha. "Agora não" vale por demanda e dia, no aparelho. _(v4)_
- **RN-10** Conversa com pessoa: dono e uma pessoa leem e escrevem; só o dono renomeia e exclui. _(v5)_
- **RN-11** Conversa com pessoa nunca chama IA; o modo Executar é recusado. _(v5)_
- **RN-12** A pessoa é um usuário ativo e aprovado, diferente de quem cria. _(v5)_
- **RN-13** Abrir ou enviar marca a leitura de quem fez; "Lida" quando o outro abriu depois do envio. _(v5)_
- **RN-14** Não lidas: mensagens de outra pessoa mais novas que a última leitura de quem está logado. _(v5)_
- **RN-15** A pessoa precisa do módulo `LUGIA` (LEITURA) para abrir a conversa. _(v5)_
- **RN-16** O Rodolfo do chat é a pessoa ligada à ficha `rodolfo` da Central da Equipe; nenhuma IA responde por ele. _(v7)_
- **RN-17** Só ADMIN da Lugia liga o login de uma ficha; login ativo e aprovado, no máximo uma ficha por login. _(v7)_
- **RN-18** Sem login ligado, a conversa com o Rodolfo não começa. _(v7)_
- **RN-19** A resposta de quem responde pelo Rodolfo guarda o assistente e o autor real. _(v7)_
- **RN-20** Mensagem para uma pessoa aparece na hora para quem está com a Lugia aberta. _(v8)_
- **RN-21** Quem recebe é notificado com o nome de quem escreveu e o começo da mensagem; ninguém notifica a si mesmo. _(v8)_
- **RN-22** O aviso em tempo real não leva o conteúdo; o conteúdo segue as permissões da API. _(v8)_
- **RN-23** Canal caído reconecta sozinho; a conferência periódica continua como reserva. _(v8)_

## Onde está no código

- **Backend:**
  - `service/impl/LugiaServiceImpl` e `service/lugia/`, com os provedores, `LugiaSseHttp` e, na v2, `LugiaOllamaProvider`, `LugiaOllamaProperties` e `LugiaProtetor`;
  - configuração em `application.yaml` (`nord-tool.lugia.*`);
  - guia da secretária local: `docs/lugia-secretaria-local.md`;
  - na SPEC-10 E02, `LugiaProvedoresCompativeis` e `LugiaProvedorCompativel` (provedores só por configuração) e a lista fechada no `LugiaOpenRouterProvider`, com o guia `references/lugia-provedores-compativeis.md` (sob demanda no MCP).
- **Frontend:** `pages/Lugia.tsx`, `services/LugiaService.ts`, `utils/lugia.ts` e o chat dos cadernos (`components/bloco/assistente/ChatCadernos.tsx`); na v4, `utils/lugiaProativa.ts`, `components/lugia/SugestoesLugia.tsx` e a dica em `pages/Cronograma_semanal.tsx`; na v5, `utils/lugiaPessoa.ts`.
- **SQL:** `lugia_conversa` e `lugia_mensagem`; na v5, `DDL/104.lugia_conversa_pessoa_ddl.sql` (pessoa, leituras e autor).

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-11-13 | Registro retroativo: chat multi-IA, Automático, agente | — | — |
| [v2](v2.md) | 2026-11-13 | Secretária local: Ollama na máquina do dono, via Cloudflare Tunnel + Access, com protetor do hardware | `feature-lugia-v2` | [backend#125](https://github.com/nord-center-org/nord-tool-backend/pull/125), [frontend#181](https://github.com/nord-center-org/nord-tool-frontend/pull/181), [infra#52](https://github.com/nord-center-org/nord-center-infra-agent/pull/52) |
| [v3](v3.md) | 2026-12-04 | Piloto do orquestrador no chat (desligado por padrão) | `feature-lugia-v3` | [frontend#299](https://github.com/nord-center-org/nord-tool-frontend/pull/299), [backend#166](https://github.com/nord-center-org/nord-tool-backend/pull/166), [infra#171](https://github.com/nord-center-org/nord-center-infra-agent/pull/171) |
| [v4](v4.md) | 2026-12-05 | Proativa: sugestões de dia mais livre no Início e no Cronograma, por regras | `feature-lugia-v4` | [frontend#302](https://github.com/nord-center-org/nord-tool-frontend/pull/302), [infra#174](https://github.com/nord-center-org/nord-center-infra-agent/pull/174) |
| [v5](v5.md) | 2026-12-05 | Conversa com uma pessoa da equipe dentro do chat (fase 1, sem IA) | `feature-lugia-v5` | [scripts-sql#103](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/103), [backend#172](https://github.com/nord-center-org/nord-tool-backend/pull/172), [frontend#307](https://github.com/nord-center-org/nord-tool-frontend/pull/307), [infra#182](https://github.com/nord-center-org/nord-center-infra-agent/pull/182) |
| [v7](v7.md) | 2026-12-05 | O Rodolfo real responde no chat, pelo login ligado à ficha dele (substitui o Rodolfo-IA da v6) | `feature-lugia-v7` | [scripts-sql#105](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/105), [backend#174](https://github.com/nord-center-org/nord-tool-backend/pull/174), [frontend#309](https://github.com/nord-center-org/nord-tool-frontend/pull/309) |
| [v8](v8.md) | 2026-12-05 | Chat com pessoa em tempo real: mensagem na hora e notificação para quem recebe | `feature-lugia-v8` | [backend#176](https://github.com/nord-center-org/nord-tool-backend/pull/176), [frontend#312](https://github.com/nord-center-org/nord-tool-frontend/pull/312) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

- A secretária local depende do PC do dono ligado, com o Ollama e o `cloudflared` rodando. Fora disso, o Automático usa a nuvem.
- Nenhuma dependência nova no código.
- O chat dos cadernos e o chat do cronograma usam (ou poderão usar) a mesma Lugia.
- As sugestões da v4 dependem do Cronograma semanal (endpoints e formato das datas). Mudou o modelo de demanda, revise `utils/lugiaProativa.ts`.

## Piloto da v3

O orquestrador da [v3](v3.md) está no código, mas desligado por padrão: aguarda a configuração do runner e das contas.
