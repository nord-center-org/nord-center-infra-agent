# Controle de Chaves

| | |
|---|---|
| Slug | `controle-chaves` |
| Status | ativa |
| Versão atual | [v2](v2.md) |
| Onde no app | `/organizacional/controle-chaves` |

Registra a retirada e o recebimento de chaves de apartamentos e ferramentas.
Apartamento e ferramenta são selecionados em buscas separadas. A obra filtra
as retiradas de apartamentos. Quem libera ou recebe é o usuário logado.
A confirmação e a edição identificam o item pelo tipo correto (v2).

Código frontend: `src/react-app/pages/Controle_de_chaves.tsx` e
`src/react-app/services/ControleChavesService.ts`.

| Versão | Resumo |
|---|---|
| [v1](v1.md) | Registro retroativo do módulo já existente. |
| [v2](v2.md) | Corrige o rótulo de ferramentas na confirmação e na edição. |
