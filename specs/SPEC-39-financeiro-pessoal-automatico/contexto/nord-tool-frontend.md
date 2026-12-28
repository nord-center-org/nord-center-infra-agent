# SPEC-39 — Contexto: nord-tool-frontend

Conferido em `origin/develop` em 2026-12-27.

## Hoje

- `pages/Financeiro.tsx` com as abas Resumo, Painel, Extrato e Investimentos e o filtro "De quem".
- `components/financeiro/`: `ResumoTab`, `DashboardTab`, `PainelMes`, `ExtratoTab` (lista de lançamentos, sem upload), `FaturaCard`, `GraficoFatura`, `InvestimentosTab`, `InvestimentoModais`, `LancamentoFinanceiroModal`, `CadastrosFinanceiroModal`, `ConfiguracaoFinanceiroModal`.
- `services/FinanceiroService.ts`, `utils/financeiro.ts`, `utils/financeiroResumo.ts`, `utils/financeiroConta.ts` (com testes).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E04 | `utils/financeiroImportacao.ts` (`.pdf` entre as extensões, com teste), textos da `AnexarExtratoTab`, novidade |
| E05 | `components/financeiro/EnsinarCategorias.tsx` dentro da aba Anexar extrato, `FinanceiroService.ts` (sugestões e ensinar), tipo `FinanceiroSugestaoCategoria`, novidade |
| E06 | aba "Anexar extrato" (`components/financeiro/AnexarExtratoTab.tsx`, `?aba=anexar`), `utils/financeiroImportacao.ts` com teste, `FinanceiroService.ts` (importar, listar, desfazer), tipo `FinanceiroImportacao`, novidade |
| E07 | `components/financeiro/RecorrentesSugeridos.tsx` no `ResumoTab.tsx`, `utils/financeiroRecorrentes.ts` com teste, novidade |
| E08 | `DashboardTab.tsx`: aviso de fechar quando um extrato anexado já cobre o mês (`extratoCobreOMes` em `utils/financeiroImportacao.ts`, com teste). O painel do mês já se recalcula a cada abertura com os lançamentos importados, e o fechamento segue com um toque (P6) |
| E09 | `components/financeiro/ProximoMes.tsx` no `ResumoTab.tsx` (reserva editável, guardada no aparelho), `utils/financeiroAnalise.ts` com teste, novidade |
| E10 | aba "Preferências de investimento" (`components/financeiro/PerfilInvestidorTab.tsx`, `?aba=perfil`), `utils/financeiroPerfil.ts` com teste, tipos `FinanceiroPerguntaPerfil` e `FinanceiroPerfilInvestidor`, novidade |
| E11 | aba "Prospecção" (`components/financeiro/ProspeccaoTab.tsx`, `?aba=prospeccao`), `utils/financeiroProspeccao.ts` com teste, tipos `FinanceiroProspeccao*`, novidade |
| E12 | `components/financeiro/MelhorAporte.tsx` na `InvestimentosTab.tsx` (destaque, nota, alvos e pesos no aparelho, hora e atraso), `utils/financeiroAporte.ts` com teste, novidade |
| E16 | aba "Anexar extrato" trocada pelo botão no topo de `pages/Financeiro.tsx` (`?aba=anexar` abre a janela), `components/financeiro/AnexarExtratoModal.tsx` (nome da conta com as já usadas, lista do que foi achado com "Está certo" e "Não é transferência"), marcas Revisar e Transferência no `ExtratoTab`, totais de `utils/financeiro.ts` e `utils/financeiroResumo.ts` sem transferência |
