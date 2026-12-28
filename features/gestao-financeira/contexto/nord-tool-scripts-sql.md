# Gestão financeira — banco (nord-tool-scripts-sql)

| | |
|---|---|
| Feature | [`gestao-financeira`](../README.md) |
| Atualizado na versão | [v2](../v2.md) |
| Raiz | `DDL/` |

## Tabelas

Lançamento, categoria, pessoa, recorrência, mês, fatura e investimentos (prefixo `financeiro_`). Na v2 entram `financeiro_importacao` (`DDL/125.financeiro_importacao_ddl.sql`, com a coluna `id_importacao` no lançamento) e `financeiro_regra_categoria` (`DDL/126.financeiro_regra_categoria_ddl.sql`).

## Cuidados

Toda tabela nova tem `id_usuario_dono`. Uma movimentação importada não se repete porque o `cd_requisicao` de cada uma é estável e único.
