# SPEC-39 — Contexto: nord-tool-frontend

Conferido em `origin/develop` em 2026-12-27.

## Hoje

- `pages/Financeiro.tsx` com as abas Resumo, Painel, Extrato e Investimentos e o filtro "De quem".
- `components/financeiro/`: `ResumoTab`, `DashboardTab`, `PainelMes`, `ExtratoTab` (lista de lançamentos, sem upload), `FaturaCard`, `GraficoFatura`, `InvestimentosTab`, `InvestimentoModais`, `LancamentoFinanceiroModal`, `CadastrosFinanceiroModal`, `ConfiguracaoFinanceiroModal`.
- `services/FinanceiroService.ts`, `utils/financeiro.ts`, `utils/financeiroResumo.ts`, `utils/financeiroConta.ts` (com testes).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E06 | `components/financeiro/AnexarExtrato.tsx`, `ImportacoesLista.tsx`, `FinanceiroService.ts`, novidades |
| E07 | `components/financeiro/RecorrentesSugeridos.tsx` no `ResumoTab.tsx`, `utils/financeiroRecorrentes.ts` com teste, novidade |
| E08 | `DashboardTab.tsx`, `PainelMes.tsx` |
| E09 | bloco "Próximo mês" |
| E10 | aba `PerfilInvestidorTab.tsx` |
| E11 | aba `ProspeccaoTab.tsx` |
| E12 | `InvestimentosTab.tsx` (destaque, colunas, hora e atraso) |
