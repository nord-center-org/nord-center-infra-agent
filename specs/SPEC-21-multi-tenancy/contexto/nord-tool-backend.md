# SPEC-21 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- Queries em 61 arquivos `src/main/resources/query/*.properties` (cerca de 1.700 linhas), sem filtro de cliente.
- `AdminBootstrapRunner` cria o primeiro usuário por variável de ambiente; não há cadastro de empresa nem convite.
- Arquivos no banco por `ArmazenamentoPostgresServiceImpl` (interface `ArmazenamentoService`); cache global em `CacheConfig` e `CacheServiceImpl`.
- E-mail por `EmailServiceImpl` (`spring-boot-starter-mail`, `SimpleMailMessage`).
- `security/JwtServiceImpl.java` emite o token sem conta; guardas em `src/test/java/.../guard/`.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `ContaAtualProvider`, `JwtServiceImpl`, endpoint de troca de conta |
| E03 | `IsolamentoContaGuardTest` |
| E04 | `query/*.properties` dos módulos de empresa e os repositórios correspondentes |
| E06 | configuração da conta por transação, teste com Testcontainers |
| E07 | `ArmazenamentoPostgresServiceImpl`, `CacheServiceImpl`, configuração de log |
| E08 a E11 | papéis, acesso de suporte, cadastro, convites, módulos, limites, exportação e restauração |
