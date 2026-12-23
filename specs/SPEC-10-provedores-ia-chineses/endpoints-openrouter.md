# SPEC-10 E01 — Endpoints do OpenRouter para DeepSeek e Qwen

Conferido em 2026-12-23, na API pública do OpenRouter, sem chave e sem enviar nenhum pedido de modelo.

## Resultado

**Hoje não existe DeepSeek nem Qwen gratuito no OpenRouter.** Por isso a E01 não propõe nenhum modelo para a lista fechada da E02: a P2 pedia um DeepSeek e um Qwen gratuitos, e a D3 não deixa usar os pagos sem autorização. A decisão que falta ficou na P6 de [decisoes.md](decisoes.md).

Nenhum modelo foi ligado na Lugia e nenhum dado real foi enviado.

## O que foi conferido

| Consulta | O que mostrou |
|---|---|
| `GET /api/v1/models?max_price=0` | 17 modelos com preço zero de entrada. Nenhum tem id `deepseek/…` ou `qwen/…`. |
| `GET /api/v1/models?q=deepseek&sort=pricing-low-to-high` | 26 modelos; o mais barato é `deepseek/deepseek-v4.1-flash-1214`, pago (US$ 0,02 por milhão de tokens de entrada no endpoint mais barato). |
| `GET /api/v1/models?q=qwen&sort=pricing-low-to-high` | 48 modelos; o mais barato é `qwen/qwen4-35b-a3b`, pago (US$ 0,02 por milhão de tokens de entrada). |
| Páginas antigas de modelos `:free` (por exemplo `deepseek/deepseek-r1:free`, `deepseek/deepseek-v4-flash-0731:free`) | Ainda aparecem em buscas, mas não estão mais na lista da API. |

Entre os gratuitos há dois modelos de outros fornecedores treinados a partir de pesos da DeepSeek (`prime-intellect/intellect-4:free` e `particle-ai/particle-1:free`). Eles não são DeepSeek nem Qwen, então ficam fora do escopo desta etapa.

## Como comprovar o local de inferência

A API não dá o local de cada endpoint:

- `GET /api/v1/models/{autor}/{slug}/endpoints` lista os endpoints com `provider_name`, `tag`, preço e quantização, sem campo de região. A documentação não define o que a `tag` significa.
- `GET /api/v1/providers` dá, por provedor, `headquarters` e `datacenters` (códigos de país). Muitos provedores deixam `datacenters` vazio ou nulo.

Critério para a E02, se um modelo vier a entrar: o endpoint só conta como comprovado fora da China quando o provedor declara `datacenters` sem `CN` **e** a documentação do provedor confirma a região daquele endpoint. A `tag` com `/us` ou `/eu` (por exemplo `doubleword/fp8/us`, `doubleword/fp8/eu`, `particle-ai/us`, `fireworks/us/spot`) é só indício, porque o OpenRouter não documenta esse campo. Sede fora da China não basta: vários provedores com sede em Singapura ou nos EUA não declaram onde rodam.

Exemplos da lista de provedores na mesma data, para a decisão da P6:

| Provedor | Sede | Datacenters declarados |
|---|---|---|
| Doubleword | GB | US, AU, JP, IN, DE, IL, GB, FR, FI, ES, IS, CA, IE, NL, SE, BE, IT, PL, SG, KR |
| Particle AI | US | US, TH |
| Pearl Research | IL | US, DE, CZ, ES, SE, AU, IL |
| Hyperbolic | US | US |
| SiliconFlow | SG | US |
| StepFun | CN | US |
| Novita | CN | não declara |
| DeepSeek | CN | não declara |
| Fireworks, DeepInfra, Together | US | não declaram |

## Fontes

- Documentação dos endpoints de um modelo: https://openrouter.ai/docs/api/api-reference/endpoints/list-all-endpoints-for-a-model
- Documentação da lista de provedores: https://openrouter.ai/docs/api/api-reference/providers/list-all-providers.md
- Documentação da lista de modelos e seus filtros: https://openrouter.ai/docs/api/api-reference/models/list-all-models-and-their-properties.md
- Residência de dados no OpenRouter (`provider.only`, `allow_fallbacks`, região da UE só para planos Business e Enterprise): https://openrouter.ai/blog/insights/ai-data-residency/
