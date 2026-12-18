# <Nome da feature> — frontend (nord-tool-frontend)

<!-- Contexto da feature neste repositório: o retrato ATUAL, reescrito a cada versão que muda o frontend. Regras em policies/features.md, seção 4. -->

| | |
|---|---|
| Feature | [`<slug>`](../README.md) |
| Atualizado na versão | [vN](../vN.md) |

## Rotas e telas

| Rota | Página | Quem vê | O que mostra |
|---|---|---|---|
| `/<rota>` | `src/react-app/pages/<Pagina>.tsx` | <perfil ou permissão, pelo nome> | <resumo da tela> |

## Componentes

- `src/react-app/components/<pasta>/<Componente>.tsx`: <o que faz e onde é usado>.

## Services e chamadas de API

| Função | Arquivo | Endpoint |
|---|---|---|
| `<listarRecursos>` | `src/react-app/services/<recurso>Service.ts` | `GET /api/<recurso>` |

## Estados da tela

- **Carregando:** <skeleton, spinner ou nada>.
- **Vazio:** <mensagem e ação oferecida>.
- **Erro:** <mensagem e como tentar de novo>.
- **Sucesso:** <o que confirma a ação para quem usa>.

## Cuidados

<Uso no celular e no app Android, offline, permissões de navegador, novidades da tela inicial.>
