# SPEC-39 — Contexto: nord-tool-backend

Conferido em `origin/develop` em 2026-12-27.

## Hoje

- Controllers `controller/read/Financeiro{,Mes,Investimento}ReadController.java` e `controller/write/Financeiro{,Mes,Investimento}WriteController.java`, base `/api/v1/nord-tool/financeiro`: lançamentos, resumo, pessoas, categorias, mês (saldo inicial, fechar, reabrir), configuração, leituras de fatura, recorrências e geração, investimentos (ativos, operações, proventos, sincronizar).
- Serviços `FinanceiroService`, `FinanceiroProjecaoService`, `FinanceiroInvestimentoService`; cotação em `service/investimento/` (`CotacaoProvider`, `BrapiCotacaoProvider`, `PosicaoCalculator`).
- `application.yaml`: `nord-tool.cotacao` (`NORD_COTACAO_URL`, `NORD_COTACAO_TOKEN`, TTL 60 s, timeout 5 s).
- `security/EscopoDono.java`: dono nulo para a equipe, dono = usuário para o Básico (flag `nord.dados.por.dono.basico.habilitado`).
- Dependências úteis já presentes: `poi-ooxml`, `anthropic-java` (Lugia), `caffeine`. Sem leitor de PDF.

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `security/EscopoDono.java`, repositórios do financeiro (filtro por dono) |
<<<<<<< HEAD
| E02 | `controller/*/FinanceiroImportacao*Controller.java`, `service/financeiro/importacao/` (porta `LeitorExtrato`) |
| E03 | `service/financeiro/importacao/LeitorOfx.java`, `LeitorCsv.java`, `LeitorXlsx.java` e `LeituraTabela.java` (colunas achadas pelo cabeçalho, em português e inglês; sem perfis por banco ainda, P2) |
=======
| E02 | `controller/{read,write}/FinanceiroImportacao*Controller.java` (`/financeiro/importacoes`), `FinanceiroImportacaoServiceImpl`, `FinanceiroImportacaoRepository*`, queries em `financeiro.properties`, porta `service/financeiro/importacao/LeitorExtrato` |
| E03 | `service/financeiro/importacao/LeitorOfx.java`, `LeitorCsv.java`, `LeitorXlsx.java`, perfis em `resources/financeiro/bancos/` |
>>>>>>> origin/develop
| E04 | `pom.xml` (pdfbox), `LeitorPdf.java` |
| E05 | `service/financeiro/CategorizadorExtrato.java`, regras padrão em `resources/financeiro/` |
| E07 | `service/financeiro/DetectorRecorrencia.java` |
| E08 | `FinanceiroProjecaoService` (resumo e aviso), job em `AgendamentoConfig` |
| E09 | `service/financeiro/AnaliseFinanceira.java` |
| E10 | `FinanceiroPerfilInvestidor*` |
| E11 | `service/investimento/TesouroDiretoProvider.java`, `BancoCentralSgsProvider.java`, simulador |
| E12 | `BrapiCotacaoProvider` (52 semanas), indicador de aporte |
