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
| E02 | `controller/{read,write}/FinanceiroImportacao*Controller.java` (`/financeiro/importacoes`), `FinanceiroImportacaoServiceImpl`, `FinanceiroImportacaoRepository*`, queries em `financeiro.properties`, porta `service/financeiro/importacao/LeitorExtrato` |
| E03 | `service/financeiro/importacao/LeitorOfx.java`, `LeitorCsv.java`, `LeitorXlsx.java` e `LeituraTabela.java` (colunas achadas pelo cabeçalho, em português e inglês; sem perfis por banco ainda, P2) |
| E04 | `pom.xml` (pdfbox 3.0.8), `service/financeiro/importacao/LeitorPdf.java` (texto no servidor, sem IA) e `LeituraTextoExtrato.java` (perfil genérico: data, descrição, valor e saldo opcional; sinal por "-", D ou C) |
| E05 | `service/financeiro/importacao/CategorizadorExtrato.java` (regras da pessoa, depois palavras comuns para as categorias que ela tem), `FinanceiroRegraCategoriaRepository*`, `GET`/`POST /financeiro/importacoes/categorias` |
| E07 | `service/financeiro/recorrencia/DetectorRecorrencia.java`, `FinanceiroRecorrenteService*`, `GET /financeiro/recorrencias/sugeridas` |
| E08 | nada: o painel e o fechamento que já existem bastaram; o aviso usa a lista de importações da E02 |
| E09 | `service/financeiro/analise/AnaliseFinanceira.java` (médias, mediana, tendência, fora da curva e sugerido com corte só acima do fixo), `FinanceiroAnaliseService*`, `GET /financeiro/analise/{competencia}?pcReserva=` |
| E10 | `service/financeiro/perfil/QuestionarioPerfil.java` (10 perguntas, 8 pontuam; limites por prazo e reserva; aviso fixo da P8), `FinanceiroPerfilInvestidor{Service,Repository}*`, `GET`/`POST /financeiro/perfil-investidor`, `GET .../questionario` |
| E11 | `service/investimento/prospeccao/` (`TesouroDiretoProvider`, `BancoCentralSgsProvider` com séries 432, 4389 e 13522, `SimuladorProspeccao` com custódia e IR regressivo), `FinanceiroProspeccaoService*` (cache de 6 h, filtro pelo perfil), `GET /financeiro/prospeccao` |
| E12 | `BrapiCotacaoProvider.media52Semanas` (histórico de 1 ano ou máxima e mínima), cache de 6 h no `CotacaoServiceImpl`, `service/investimento/MelhorAporte.java` (nota 50/30/20 da P9), `FinanceiroAporteService*`, `GET /financeiro/investimentos/aporte?alvos=&pesos=` |
| E13 | `service/financeiro/importacao/ConciliadorExtrato.java` (mesmo tipo e valor, 5 dias antes a 3 depois; repetida da mesma conta, já lançada à mão, parecida para revisar; um para um), conta no upload (`conta`, entra na chave do lançamento), `POST /financeiro/importacoes/lancamentos/{id}/revisado`, `achados` na resposta da importação |
| E14 | `service/financeiro/importacao/ParTransferencia.java` (saída e entrada no mesmo valor em contas diferentes, até 3 dias, palavra de transferência ou o nome da pessoa nos dois lados), categoria "Transferência entre contas", resumo, análise e recorrentes sem transferência, `POST /financeiro/importacoes/lancamentos/{id}/nao-e-transferencia`, desfazer importação deixa o outro lado para revisar |
| E15 | `CategorizadorExtrato.categoriaParaCriar` (20 tipos de gasto e entrada com o nome das planilhas mais comuns e a projeção), o primeiro tipo reconhecido decide ("mercado livre" é Compras), categoria desativada pela pessoa não volta, `qtCategoriasNovas` e achado `CATEGORIA_NOVA` na importação |
| E15 (ajuste D8) | `ConciliadorExtrato.combina` (descrição, nome da categoria ou categoria provável), `ParTransferencia.Par.forte`, `POST /financeiro/importacoes/lancamentos/{id}/transferencia/{idPar}` ("É transferência"), achado `TRANSFERENCIA_POSSIVEL` |
