# App Android — backend (nord-tool-backend)

| | |
|---|---|
| Feature | [`app-android`](../README.md) |
| Atualizado na versão | [v16](../v16.md) (sem mudança no backend desde a v2) |
| Raiz | `src/main/java/br/com/nord_tool_backend/` (pacotes por camada) |

## Endpoints

As rotas `/auth/aparelho*` registram o aparelho do app e abrem sessões novas para ele (RN-07, RN-08). O detalhe de como a sessão é gerada e validada fica fora desta documentação aberta (policies/features.md, "Segurança fora da documentação aberta").

## Classes

- **Controller:** `AuthWriteController` (rotas `/auth/aparelho*`).
- **Service:** `AuthServiceImpl`.
- **Repository:** `AppAparelhoRepositoryImpl`, com as consultas em `query/app-aparelho.properties`.

## Cuidados

A versão do app (RN-29) e o APK não passam pelo backend.
