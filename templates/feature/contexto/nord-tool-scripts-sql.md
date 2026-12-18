# <Nome da feature> — banco (nord-tool-scripts-sql)

<!-- Contexto da feature neste repositório: o retrato ATUAL, reescrito a cada versão que muda o banco. Só o que o agente precisa para mexer aqui. Regras em policies/features.md, seção 4. Nada de dados reais, senhas ou valores de ambiente. -->

| | |
|---|---|
| Feature | [`<slug>`](../README.md) |
| Atualizado na versão | [vN](../vN.md) |

## Tabelas

| Tabela | Para que serve | Chave | Relações |
|---|---|---|---|
| `<tabela>` | <o que cada linha representa> | `id_<tabela>` | `<coluna>` → `<outra_tabela>` |

### `<tabela>`

No schema `nord_tool`, criado pelo `executa-sql.sh`.

| Coluna | Tipo | Nulo | Regra |
|---|---|---|---|
| `id_<tabela>` | `BIGINT` | não | `PK_<tabela>` |
| `<coluna>` | `<tipo>` | <sim/não> | <restrição, padrão ou o que significa> |

## Índices e restrições

- `<nome_do_indice>` em `<tabela>(<colunas>)`: <consulta que ele atende>.
- `<nome_da_constraint>`: <a regra que ela garante>.

## Scripts e ordem no `filelist.txt`

| Ordem | Arquivo | O que faz | Versão |
|---|---|---|---|
| 1 | `DDL/<NN>.<nome>_ddl.sql` | <cria ou altera> | v1 |
| 2 | `DML/<NN>.<nome>_dml.sql` | <carga ou correção> | v2 |

## Cuidados

<Dados que não podem ser perdidos, colunas em expansão e contração, scripts que não podem rodar duas vezes, dependência de outra feature.>
