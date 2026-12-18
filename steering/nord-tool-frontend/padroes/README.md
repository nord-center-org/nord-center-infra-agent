# Frontend: padrões por tipo de arquivo

Um arquivo por tipo. Leia o de cada tipo que a tarefa cria ou altera (pelo MCP: `get_project_document`). Os exemplos são da Caixinha (`gestao/caixinha`), que tem todas as camadas.

| Tipo | Arquivo | Pasta |
|---|---|---|
| Página (rota) | [page.md](page.md) | `src/react-app/pages` |
| Componente | [componente.md](componente.md) | `src/react-app/components/<recurso>` |
| Service (chamada à API) | [service.md](service.md) | `src/react-app/services` |
| Util (regra pura) | [util.md](util.md) | `src/react-app/utils` |

Tipos compartilhados com a API ficam em `src/shared/types.ts`; hooks reaproveitáveis em `src/react-app/hooks` (`use<Nome>.ts`).
