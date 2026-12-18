---
name: nord-tool-scripts-sql-migracao-sql
description: Write and ship a schema or data migration in nord-tool-scripts-sql, from the DDL to the Railway pipeline.
---

# SQL: escrever e entregar uma migração

Complementa a skill `feature`, com o passo a passo da entrega.

1. **Onde:** tabela existente muda no DDL de origem dela (o `CREATE TABLE` e a operação incremental para bases existentes). Tabela nova ganha um DDL numerado na sequência. Dados vão no `DML/` correspondente.
2. **Repetível:** o script roda de novo sem erro e sem duplicar nada: `IF NOT EXISTS`, `ON CONFLICT` ou uma conferência do estado antes do `ALTER`. Teste mentalmente nos dois estados, banco novo e banco existente.
3. **Nomes:** `snake_case` sem preposição, schema `nord_tool`, chave `PK_<tabela>`. Sem `CHECK`: a regra de negócio fica no backend.
4. **Destrutiva?** `DROP`, troca de tipo ou `DELETE`: confira se há backup recente (`docs/RESTAURACAO.md`), escreva o passo de volta no PR e rode a skill `revisao-seguranca`.
5. **`filelist.txt`:** só os caminhos desta rodada, na ordem das dependências.
6. **Verificar:** `scripts/verificar.sh` (filelist, SQLFluff, Gitleaks e limite). Se houver um Postgres descartável, rode o `executa-sql.sh` nele duas vezes seguidas, a segunda para provar que o script é repetível.
7. **Entrega:** o PR do SQL é mesclado antes do backend que depende dele. No merge em `develop`, o pipeline aplica no Railway; confira o resumo do run.
