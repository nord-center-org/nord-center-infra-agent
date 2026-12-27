# Modelos abertos nos agentes de código (SPEC-10 E04)

Como usar modelos de pesos abertos, como o Qwen, nos subagentes da SPEC-02 pelo OpenCode, sem custo e sem mandar código para fora do computador. Vale para quem desenvolve; a Lugia segue a SPEC-10 E02 e E03.

## Quais papéis podem usar

Decisão da P5 da SPEC-10: Revisor e Testador, sim; Segurança e Executor, não, até haver medida de acerto. Os papéis que a P5 não cita ficam no modelo padrão até a mesma medida.

| Papel (`agents/`) | Modelo aberto | Por quê |
|---|---|---|
| `revisor` | sim | só lê e aponta; um erro dele vira um achado a mais ou a menos, e uma pessoa ainda revisa |
| `testador` | sim | escreve só em caminhos de teste (`config/papeis.json`), e o CI confere o resultado |
| `seguranca` | não | um achado perdido aqui não aparece em outro lugar |
| `executor-backend`, `executor-frontend`, `executor-sql` | não | escrevem o código que vai para o PR |
| `orquestrador`, `planejador`, `consertador`, `diagnostico` | não, por enquanto | a P5 não decidiu; ficam no padrão até a medida de acerto |

## Caminho 1: Ollama local (recomendado)

Sem custo e sem enviar código para fora, porque o modelo roda no próprio computador.

1. Instale o Ollama (https://ollama.com) e baixe um modelo de código da família Qwen da biblioteca dele, por exemplo `ollama pull qwen3.5`. O plano citava `qwen2.5-coder`; use o mais novo que couber na memória da máquina e confira o nome com `ollama list`.
2. O OpenCode pede contexto de 64 mil tokens ou mais; ajuste o contexto do modelo no Ollama se o padrão for menor.
3. No seu `opencode.json` global (fora do repositório, como manda a SPEC-02 E03 para a configuração local), registre o provedor:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "ollama": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Ollama",
      "options": { "baseURL": "http://localhost:11434/v1" },
      "models": { "qwen3.5": { "name": "qwen3.5" } }
    }
  }
}
```

4. Os subagentes gerados pela SPEC-02 E01 (`.opencode/agent/revisor.md` e `testador.md`) trazem o próprio `model`, e o OpenCode carrega a pasta `.opencode` do projeto depois da configuração global, então um `agent.revisor.model` no `opencode.json` não vale para eles. Crie uma cópia com outro nome na sua pasta global de agentes, por exemplo `~/.config/opencode/agents/revisor-local.md` e `testador-local.md`, com o mesmo conteúdo do arquivo gerado e só a linha `model: ollama/qwen3.5` trocada. Chame `revisor-local` ou `testador-local` quando quiser o modelo aberto; os nomes originais continuam no padrão.

O Ollama também oferece modelos "cloud"; esses rodam fora do computador e não contam como este caminho.

## Caminho 2: OpenRouter gratuito (hoje sem modelo)

A SPEC-10 E01 conferiu em 2026-12-23 que o OpenRouter não tem DeepSeek nem Qwen gratuito ([endpoints-openrouter.md](../../specs/SPEC-10-provedores-ia-chineses/endpoints-openrouter.md)). Os pagos não entram sem autorização do Nicolas (SPEC-10 D3). Se voltar a existir um gratuito, ele só entra com a lista fechada de endpoints e `allow_fallbacks: false` (SPEC-10 D1), no mesmo `opencode.json`:

```json
{
  "provider": {
    "openrouter": {
      "models": {
        "<id-gratuito-conferido>": { "options": { "provider": { "only": ["<endpoint-comprovado>"], "allow_fallbacks": false } } }
      }
    }
  }
}
```

A chave do OpenRouter fica no ambiente da sua máquina, nunca no repositório.

## O que nunca vai para fora

Vale para qualquer caminho que não seja o Ollama local:

- segredos: tokens, chaves, senhas, `.env`, credenciais do Railway e do GitHub;
- dados de clientes e de usuários: bancos, backups, exportações, planilhas e logs com dados pessoais;
- o detalhe de segurança que a SPEC-04 guarda no repositório restrito.

Na dúvida, use o Ollama local ou o modelo padrão do papel.
