# Service

## Regras

- Arquivo `src/react-app/services/<Nome>Service.ts` que exporta um objeto `export const <nome>Service = { ... }`, um método por endpoint do backend.
- Toda chamada passa por `apiFetch<T>` (JSON) ou `apiBlob` (arquivo) de `apiClient.ts`, que monta URL, token e cabeçalhos e lança `ApiError` com `status` e `cdErro`. O caminho é relativo à base da API (`const BASE = "/caixinha"`).
- Tipos de resposta vêm de `@/shared/types`; o tipo do corpo enviado (`<Nome>Form`) e do filtro ficam no service, com os mesmos nomes de campo do Form do backend.
- Monte query string com `URLSearchParams`, sem parâmetro vazio.
- Normalize a resposta para a tela nunca receber `undefined` em lista ou número (`lista?.lancamentos ?? []`, `normalizarResumo`). A normalização pura fica em `utils/` e tem teste.
- Endpoints e contratos são os que o backend já expõe; endpoint novo nasce no backend no mesmo conjunto de PRs.

## Exemplo

`services/CaixinhaService.ts`:

```ts
export const caixinhaService = {
  listar: async (filtro: FiltroCaixinha = {}): Promise<CaixinhaLista> => {
    const lista = await apiFetch<CaixinhaLista>(`${BASE}/lancamentos${consulta(filtro)}`);
    return { lancamentos: lista?.lancamentos ?? [], responsaveis: lista?.responsaveis ?? [] };
  },
  alterar: (id: number, form: LancamentoForm) =>
    apiFetch<CaixinhaLancamento>(`${BASE}/lancamentos/${id}`, { method: "PUT", body: json(form) }),
};
```

## Não faça

- `fetch` direto, URL absoluta ou token montado à mão.
- Engolir o erro: deixe a `ApiError` subir para a página ou o componente mostrar.
- Estado de React ou acesso ao DOM no service.
