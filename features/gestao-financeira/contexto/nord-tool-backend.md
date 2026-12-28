# Gestão financeira — backend (nord-tool-backend)

| | |
|---|---|
| Feature | [`gestao-financeira`](../README.md) |
| Atualizado na versão | [v2](../v2.md) |
| Raiz | `src/main/java/br/com/nord_tool_backend/` (pacotes por camada) |

## Endpoints

Base `/api/v1/nord-tool/financeiro`: lançamentos, resumo, pessoas, categorias, mês (saldo inicial, fechar, reabrir), configuração, leituras de fatura, recorrências e investimentos. Na v2 entram `/importacoes` (anexar extrato em multipart, listar, `/{id}/desfazer`, `/categorias` para sugestões e regras) e `/recorrencias/sugeridas`.

## Classes

- **Controllers:** `Financeiro{,Mes,Investimento,Importacao,Recorrente}{Read,Write}Controller` (o de recorrentes só lê).
- **Services:** `FinanceiroServiceImpl`, `FinanceiroProjecaoServiceImpl`, `FinanceiroInvestimentoServiceImpl`, `FinanceiroImportacaoServiceImpl`, `FinanceiroRecorrenteServiceImpl`.
- **Leitura de extrato:** `service/financeiro/importacao/` (`LeitorExtrato` com `LeitorOfx`, `LeitorXlsx`, `LeitorCsv`, `LeituraTabela`, `CategorizadorExtrato`).
- **Recorrência:** `service/financeiro/recorrencia/DetectorRecorrencia`.
- **Repositories:** `FinanceiroRepositoryImpl`, `FinanceiroImportacaoRepositoryImpl`, `FinanceiroRegraCategoriaRepositoryImpl`, com as consultas em `query/financeiro.properties`, `financeiro_investimento.properties` e `financeiro_projecao.properties`; as do extrato filtram por `:dono`.

## Cuidados

- O dono segue `JdbcComDono`/`EscopoDono`, como o resto do módulo (RN-07).
- O log da importação mostra só contagens, nunca descrição ou valor de movimentação.
- Mês fechado não recebe lançamento importado, e desfazer recusa quando algum lançamento da importação está num mês fechado.
