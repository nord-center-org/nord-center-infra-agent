# Provedores da Lugia só por configuração (SPEC-10 E02)

Duas variáveis do serviço do backend no Railway ligam modelos novos na Lugia sem código. As duas ficam vazias por padrão.

## Antes de ligar

Um provedor novo recebe o que a pessoa escreve na Lugia. Ele entra em [`suboperadores.md`](../../../specs/SPEC-20-privacidade-lgpd/suboperadores.md) da SPEC-20, com sede e situação de treino, **no mesmo PR que o liga**. Provedor pago não entra sem autorização expressa do Nicolas (SPEC-10 D3), e API hospedada na China não entra sem decisão dele (D1).

Desde a SPEC-10 E03, um provedor que não recebe dado pessoal fica fora das conversas com anexo e do chat dos cadernos (ADR-020).

## `LUGIA_PROVEDORES_COMPATIVEIS`

Uma lista JSON. Cada item vira um provedor com a API de Chat Completions da OpenAI, com a mesma repetição em 429 e 5xx dos provedores fixos.

```json
[
  {
    "id": "exemplo",
    "nome": "Exemplo IA",
    "baseUrl": "https://api.exemplo.com/v1",
    "chave": "LUGIA_CHAVE_EXEMPLO",
    "modelos": ["modelo-a", "modelo-b"],
    "leAnexos": false,
    "gratuito": true,
    "sede": "EUA",
    "dadosPessoais": "nao"
  }
]
```

| Campo | Regra |
|---|---|
| `id` | letras minúsculas, números e hífen; não repete outro item nem um provedor fixo (`claude`, `openai`, `gemini`, `groq`, `openrouter`, `mistral`, `nvidia`, `ollama`, `automatico`, `agente`) |
| `nome` | obrigatório; é o que aparece no seletor e nas mensagens |
| `baseUrl` | HTTPS, sem usuário na URL; o backend chama `baseUrl` + `/chat/completions` |
| `chave` | o **nome** da variável que guarda a chave, começando com `LUGIA_CHAVE_`. A chave fica numa variável à parte e nunca dentro da lista |
| `modelos` | ao menos um id; os ids mudam com frequência, por isso não há padrão no código |
| `leAnexos` | `true` só se o modelo lê imagem e PDF; sem ele, o anexo vira um aviso no texto |
| `gratuito` | `true` põe o provedor no modo Automático; deixe `false` para qualquer provedor pago |
| `sede` | país da empresa, para a lista de suboperadores e a regra da E03 |
| `dadosPessoais` | `"sim"` ou `"nao"` (padrão `"nao"`). Com `"nao"`, o provedor sai da escolha e do Automático numa conversa com anexo ou do chat dos cadernos (SPEC-10 E03, ADR-020) |

Um item errado impede o backend de subir, com uma mensagem que diz o item e o campo. Sem a variável da chave, o provedor só não aparece.

## `LUGIA_OPENROUTER_ENDPOINTS`

Um objeto JSON de modelo para a lista de endpoints aprovados (os identificadores completos levantados em [`endpoints-openrouter.md`](../../../specs/SPEC-10-provedores-ia-chineses/endpoints-openrouter.md)):

```json
{ "id-do-modelo": ["endpoint-a", "endpoint-b"] }
```

- Um modelo de empresa chinesa (DeepSeek, Qwen, QwQ, Kimi, GLM, MiniMax) em `LUGIA_MODELOS_OPENROUTER` só aparece se tiver lista aqui. Sem lista, ele não aparece no seletor, não entra no Automático e é recusado se alguém pedir pelo id.
- Com lista, cada pedido vai com `provider.only` igual à lista e `allow_fallbacks: false`, para o OpenRouter não sair dela nem numa falha.
- Lista vazia conta como sem lista. Os outros modelos (`openrouter/free` incluído) continuam como antes.

Em 2026-12-24 a lista é vazia: o OpenRouter não tem DeepSeek nem Qwen gratuito, e pela P6 o Nicolas escolheu o Qwen pelo Ollama.

## Qwen pela Secretária local

O caminho escolhido na P6 não usa estas variáveis: o Qwen roda no Ollama da máquina do Nicolas, que já é a Secretária local da Lugia. O passo a passo está em [`lugia-secretaria-local.md`](../docs/lugia-secretaria-local.md), com `LUGIA_MODELOS_OLLAMA` igual ao modelo baixado (ex.: `qwen2.5:7b`). Nada sai da máquina para terceiros, e o Ollama já está na lista de suboperadores.
