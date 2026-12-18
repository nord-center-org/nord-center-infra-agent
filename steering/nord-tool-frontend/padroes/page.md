# Página

## Regras

- Arquivo `src/react-app/pages/<Nome>.tsx` com `export default function <Nome>Page()`, registrado como `<Route>` em `App.tsx`. Página nova e pesada entra com `lazy(() => import(...))` dentro de `<Suspense>`, como as outras 26.
- A página orquestra: estado da tela, filtros, carga pelo service e abertura de modais. Formulário, modal e lista grande são componentes em `components/<recurso>/`; cálculo e formatação vão para `utils/` ([util.md](util.md)).
- Toda carga tem três estados visíveis: carregando, erro (mensagem da `ApiError` ou um texto padrão em português) e vazio. Ao trocar filtro, descarte a resposta velha (contador em `useRef`, como `requisicao.current` na Caixinha).
- Conflito de versão (`ApiError` com `status === 409`) recarrega os dados e avisa a pessoa; não sobrescreve.
- Importe pelo alias `@/react-app/...` e `@/shared/types`. Ícones de `lucide-react`.
- Página que passa de 500 linhas é sinal de dividir em componentes.
- Mudança visível ao usuário entra em Novidades (`policies/novidades.md`).

## Exemplo

`pages/Caixinha.tsx`:

```tsx
const recarregar = useCallback(async (silencioso = false) => {
  const minha = ++requisicao.current;
  if (!silencioso) setCarregando(true);
  try {
    const [lista, novoResumo] = await Promise.all([caixinhaService.listar(filtroServidor), caixinhaService.resumo(filtroServidor)]);
    if (minha !== requisicao.current) return; // chegou uma resposta mais nova
    setLancamentos(lista.lancamentos);
    setErroCarga(null);
  } catch (e) {
    if (minha !== requisicao.current) return;
    setErroCarga(e instanceof Error && e.message ? e.message : "Não foi possível carregar a Caixinha.");
  } finally {
    if (minha === requisicao.current) setCarregando(false);
  }
}, [filtroServidor]);
```

## Não faça

- `fetch` ou `apiFetch` direto na página; use o service do recurso.
- Esconder botão como única proteção: a permissão é decidida no backend.
- Guardar token ou dado pessoal em `localStorage`.
