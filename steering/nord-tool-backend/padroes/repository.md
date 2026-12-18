# Repository e query `.properties`

## Regras

- Interface `<Nome>Repository` em `repository/` e implementação `<Nome>RepositoryImpl` em `repository/impl/`, com `@Repository`. O service depende da interface.
- Persistência por `NamedParameterJdbcTemplate` (e `JdbcExecutor` quando já usado no recurso). Sem JPA.
- O SQL não fica no Java: vai em `src/main/resources/query/<recurso>.properties`, carregado por `SqlQueries` (`classpath*:query/*.properties`). Leia cada query uma vez no construtor com `queries.get("CHAVE")` e guarde num campo `final`.
- Chave: `<OPERAÇÃO>.<RECURSO>.<ENTIDADE>.<AÇÃO>`, com `SPS` (select), `SPI` (insert), `SPU` (update) e `SPD` (delete). Ex.: `SPU.CAIXINHA.LANCAMENTO.ALTERAR`.
- Parâmetros sempre nomeados (`:id`, `:idDono`). Colunas em `snake_case` com alias `camelCase` igual ao campo do domínio. Linhas longas continuam com `\` no fim.
- Dado de um dono filtra pelo dono **na própria query** (`id_usuario_dono = :idDono`), com o comentário `##` no topo explicando a regra.
- Contratos que o service usa: `Optional` para busca de um, `List` vazia em vez de `null`, `int` de linhas afetadas para update/delete com versão (0 = versão divergente ou inexistente, e o service lança 409).
- Teste: siga `steering/nord-tool-backend/testing.md`, que diz se repository pode ter teste com banco real e em que formato. Não crie teste fora do que ele permite.

## Exemplo

`resources/query/caixinha.properties` e o uso em `CaixinhaRepositoryImpl`:

```properties
SPU.CAIXINHA.RESPONSAVEL.ALTERAR=\
UPDATE caixinha_responsavel SET nm_responsavel = :nmResponsavel, in_ativo = :inAtivo \
WHERE id_responsavel = :id AND (id_usuario_dono = :idDono OR (:verSemDono AND id_usuario_dono IS NULL))
```

```java
this.qRespAlterar = queries.get("SPU.CAIXINHA.RESPONSAVEL.ALTERAR");
```

```java
/** Devolve quantas linhas foram alteradas (0 = versão diferente ou inexistente). */
int alterarLancamento(CaixinhaLancamento l, int nrVersao);
```

## Não faça

- Concatenar valor de entrada no SQL. Só trechos fixos do próprio repositório (ordem, filtro opcional) podem ser acrescentados.
- `SELECT *`.
- Regra de negócio ou lançamento de `NordException` de negócio no repository.
- Mudar o schema aqui: a tabela nasce no `nord-tool-scripts-sql`, no mesmo conjunto de PRs.
