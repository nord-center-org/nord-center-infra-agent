# SPEC-24 — Contexto: nord-center-infra-agent

Conferido em `origin/develop` em 2026-12-18.

## Hoje

- `features/`: 43 pastas com ficha (`README.md`) e versões (`vN.md`); nenhuma tem `contexto/` nem `collections/`.
- `features/README.md`: catálogo com uma linha repetida (`bloco-notas`). A lista "ainda sem registro" tem rotas duplicadas e uma já registrada (`/configuracoes`).
- `policies/features.md`, seção 4: árvore só com ficha e versões; sem segurança, contexto e collections.
- `templates/feature/`: `README.md` e `vN.md`. `templates/collections/exemplo.postman_collection.json`: modelo Postman com `{{baseUrl}}` e `{{token}}`.
- `collections/nord-tool/`: collection geral gerada (`fonte/gerar.mjs`, domínios em `fonte/dominios/*.mjs`), 339 operações e 733 requisições, cobertura em `cobertura.md`.
- `scripts/api/newman-run.ps1`: roda collections com o Newman; `-Feature <slug>` lê `features/<slug>/collections/`.
- `mcp/tools/projects/index.ts`: `get_project_context` devolve policies, catálogos e o perfil do projeto; não há ferramenta por funcionalidade.
- `.github/workflows/specs.yml`: job `specs`; não valida `features/`.
- `README.md` com 4 seções; não há mapa do sistema (`docs/architecture.md` trata da infra de agentes).

## Muda nesta spec

| Etapa | Arquivos |
|---|---|
| E01 | `policies/features.md`, `templates/feature/contexto/*.md`, `templates/feature/v1-retroativo.md`, `features/README.md` |
| E02 | `scripts/features/validar.mjs`, `scripts/features/validar.test.mjs`, `.github/workflows/specs.yml` |
| E03 | `mcp/tools/projects/index.ts`, `mcp/server/*.test.ts`, `mcp/README.md` |
| E04 | `collections/nord-tool/fonte/`, `features/<slug>/collections/*.postman_collection.json` |
| E05 | `mcp/tools/github/`, `mcp/server/`, `templates/` (job modelo) |
| E06–E10 | `features/<slug>/README.md`, `v1.md`, `contexto/*.md`, `features/README.md` |
| E11 | `README.md`, `docs/mapa-do-sistema.md` |

## Entregue em Develop: E02

- O job `features` em `.github/workflows/specs.yml` executa os testes de `scripts/features/validar.test.mjs` e valida catálogo, fichas, versões e collections Postman por funcionalidade. Os avisos de conteúdo restrito não incluem os valores encontrados e não substituem revisão humana.

## Entregue em Develop: E03

- A ferramenta MCP get_feature_context retorna a ficha, a versão mais recente, o contexto do projeto solicitado quando houver e os nomes das collections. Slugs e projetos são validados; links simbólicos e caminhos fora do catálogo são recusados.
