# Marketing — banco (nord-tool-scripts-sql)

<!-- Retrato atual da feature neste repositório. Regras em policies/features.md, seção 4. -->

| | |
|---|---|
| Feature | [`marketing`](../README.md) |
| Atualizado na versão | [v4](../v4.md) (primeiro registro do contexto; a v4 não muda o banco) |

## Tabelas

| Tabela | Para que serve | Script |
|---|---|---|
| `marketing_conta` | Conta de rede social conectada por uma pessoa, com os tokens cifrados (RN-01, RN-02) | `DDL/78.marketing_ddl.sql` (v1) |
| `marketing_publicacao` | Uma publicação por conta, com status, link e aviso (RN-06) | `DDL/78.marketing_ddl.sql` (v1) |

A fila privada do TikTok (piloto da v2) acrescentou o DDL 93 ([v2](../v2.md)). As colunas estão nos próprios scripts; este registro foi criado na v4 sem reler o repositório de SQL, então confira os DDLs antes de mexer.

## Estúdio IA (v4)

Sem tabela: as gerações ficam na memória do backend por 24 horas (decisão D5 da v4). Se o Estúdio for ligado em produção, a tabela `marketing_geracao_ia` entra numa versão nova.

## Cuidados

- Nenhum token ou segredo em texto claro: os tokens das redes são cifrados pelo backend antes de gravar.
