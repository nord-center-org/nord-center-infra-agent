# Backend: criar um endpoint

Siga a ordem; cada passo usa o anterior. Se o total passar de 500 linhas, use a skill `parte-incremental`, com uma parte por bloco.

1. **SQL:** tabela ou coluna nova vai antes no `nord-tool-scripts-sql` (skill `migracao-sql`), na mesma branch da entrega.
2. **Query e repository:** a SQL em `src/main/resources/query/<módulo>.properties`, com parâmetros nomeados (e `:dono` nos dados por dono, como as vizinhas); o acesso no `*Repository` com `NamedParameterJdbcTemplate`.
3. **Service com teste:** a interface `*Service`, a implementação `*ServiceImpl` com as regras e a validação, e o `*ServiceImplTest` (JUnit 5 e Mockito) cobrindo sucesso, erros e permissão.
4. **Controller:** `controller/read` (GET) ou `controller/write`, com `form/` na entrada e `dto/` na saída, sem regra de negócio e com as anotações do Swagger como as vizinhas.
5. **Segurança:** a rota fica autenticada por padrão em `SecurityConfig`. Rota pública só com motivo no PR e na allowlist de `RotasProtegidasGuardTest`. Rode a skill `revisao-seguranca`.
6. **Doc:** a versão da feature em `features/<slug>/` e o `contexto/nord-tool-backend.md` dela, na infra, com o mesmo nome de branch.

Antes do push: `scripts/verificar.sh`.
