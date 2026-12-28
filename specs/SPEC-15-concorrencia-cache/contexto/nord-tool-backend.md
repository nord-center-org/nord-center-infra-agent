# SPEC-15 — Contexto: nord-tool-backend

Conferido em `origin/develop` (`fdc69e0`) em 2026-12-27.

## Hoje

- `cdRequisicao` em `CaixinhaLancamentoForm`, `FinanceiroLancamentoForm` e `FinanceiroOperacaoForm`.
- `config/CacheConfig` com Caffeine.
- `service/impl/EmailFilaServiceImpl` e `storage/ArmazenamentoPostgresServiceImpl`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | filtro da chave do pedido |
| E02 | Testcontainers no `pom.xml` e o inventário |
| E03 | `FinanceiroInvestimentoServiceImpl` e `FinanceiroServiceImpl` |
| E04 | `service/lugia/LugiaAgenteClaudeClient` e o inventário |
| E05 | notificações, push e provedores depois do commit |
| E06 | Resilience4j e limites nos perfis |
| E07 e E08 | `CacheConfig` e as chaves novas |
