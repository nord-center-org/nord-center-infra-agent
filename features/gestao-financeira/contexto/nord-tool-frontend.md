# Gestão financeira — frontend (nord-tool-frontend)

| | |
|---|---|
| Feature | [`gestao-financeira`](../README.md) |
| Atualizado na versão | [v2](../v2.md) |
| Raiz | `src/react-app/` |

## Telas

`pages/Financeiro.tsx` (`/gestao/financeiro`) com as abas Resumo, Painel, Extrato, Anexar extrato (`?aba=anexar`) e Investimentos, e o filtro "De quem".

## Arquivos

- **Componentes:** `components/financeiro/` (`ResumoTab` com `RecorrentesSugeridos`, `DashboardTab`, `PainelMes`, `ExtratoTab`, `AnexarExtratoTab` com `EnsinarCategorias`, `InvestimentosTab` e os modais).
- **Serviço:** `services/FinanceiroService.ts`.
- **Regras puras (com teste):** `utils/financeiro.ts`, `financeiroResumo.ts`, `financeiroConta.ts`, `financeiroImportacao.ts`, `financeiroRecorrentes.ts`.
- **Tipos:** `shared/types.ts` (`Financeiro*`).

## Cuidados

"Ignorar" uma recorrência sugerida fica só no aparelho (localStorage).
