# SPEC-10 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-19.

## Hoje

- `service/lugia/LugiaIaProvider.java`: a interface de cada provedor (`id`, `nome`, `modelos`, `gratuito`, `leAnexos`).
- `service/lugia/LugiaChatCompletionsProvider.java`: a base comum dos compatíveis com a OpenAI; Groq, OpenRouter, Mistral e NVIDIA herdam dela, cada um numa classe com URL e chave fixas.
- `service/lugia/LugiaSseHttp.java`: `postarComRetentativa` repete em 429/500/502/503/504.
- `service/lugia/LugiaOpenRouterProvider.java`: manda `provider.data_collection` (`LUGIA_OPENROUTER_COLETA_DADOS`, padrão `deny`).
- `service/lugia/LugiaProperties.java`: chaves e listas `LUGIA_MODELOS_*` por provedor.
- `service/impl/LugiaServiceImpl.java`: escolha do provedor, cadeia do Automático e anexos; teste em `LugiaServiceImplTest`.
- Sem métricas por provedor (sem Micrometer).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E02 | `LugiaProperties`, registro novo dos provedores compatíveis, `LugiaOpenRouterProvider` (`provider.only`, `allow_fallbacks`), `LugiaServiceImplTest` |
| E03 | `LugiaServiceImpl`, `LugiaProperties`, `LugiaServiceImplTest` |
| E05 | `LugiaServiceImpl`, registro dos provedores |
