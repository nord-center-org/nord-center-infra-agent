# Menu principal

| | |
|---|---|
| Slug | `menu-principal` |
| Status | ativa |
| Versão atual | [v3](v3.md) |
| Repositórios | nord-tool-frontend |
| Onde no app | Menu lateral e cards do Início (`/`) |

## O que faz

Organiza as telas do NordTool em grupos, numa lista só que alimenta o menu lateral, os cards do Início, a busca do menu e o "Ver como" da tela de Acessos. Cada pessoa vê só os grupos e telas que pode abrir.

## Regras de negócio vigentes

- **RN-01** Uma tela fica em um único grupo; o catálogo `nichos.ts` é a fonte única do menu e dos cards do Início. _(v3)_
- **RN-02** Grupo sem nenhuma tela liberada some do menu. _(v1)_
- **RN-03** Ordem: Visão Geral, Ferramentas, Pessoal, Fitness, Músicos, Games, Obras (Planejamento da obra, Campo, Qualidade e materiais, Entrega e Equipe), Marketing e Ajuda. Ferramentas, Marketing e Ajuda permanecem fora dos nichos. _(v3)_
- **RN-04** No Início, card sem nenhuma tela liberada não aparece. Os cards dos nichos aparecem apenas se a pessoa puder abrir alguma tela deles. _(v3)_
- **RN-05** A busca do menu também acha as telas pelos nomes antigos dos grupos ("organizacional", "mapeamentos", "gestão individual" e "Estúdio e divulgação"), pelos nomes dos nichos e pelas telas (inclusive Casamento). _(v3)_

## Onde está no código

- **Frontend:**
  - `utils/nichos.ts`: catálogo dos cinco nichos (nome, ícone, descrição e grupos) e grupos transversais;
  - `utils/navegacao.ts`: `GRUPOS_NAVEGACAO`, `CARDS_DO_INICIO`, `gruposPermitidos` e `buscarNoMenu`;
  - `components/Layout.tsx`: menu lateral;
  - `pages/Home.tsx`: cards;
  - `utils/presetsAcesso.ts`: "Ver como".

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | (retroativo) | Grupos Visão Geral, Entrega, Mapeamentos, Organizacional, Gestão Individual e Ferramentas | — | — |
| [v2](v2.md) | 2026-12-09 | Grupos por uso: primeiro ferramentas e vida pessoal, depois a obra por etapa; cards vazios somem | `feature-menu-principal-v2` | [frontend#329](https://github.com/nord-center-org/nord-tool-frontend/pull/329), [infra#205](https://github.com/nord-center-org/nord-center-infra-agent/pull/205) |

| [v3](v3.md) | 2026-12-28 | Catálogo único dos cinco nichos, compatibilidade de rotas e favoritos (SPEC-34 E01) | `feature-spec-34-e01-catalogo-nichos` | [frontend#449](https://github.com/nord-center-org/nord-tool-frontend/pull/449) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|
| 2026-12-19 | `fix-menu-principal-estado-obras` | No menu lateral, carregamento, falha de consulta com nova tentativa e lista vazia com link para Ajuda são estados distintos. O seletor continua único e as permissões não mudam. | [frontend#409](https://github.com/nord-center-org/nord-tool-frontend/pull/409) |

## Dependências e impactos

- **[Acessos v4](../acessos/v4.md):** com o cadastro aberto, a maioria das pessoas novas só tem os acessos básicos, e o menu precisa fazer sentido para elas.
- **[Favoritos do menu](../menu-favoritos/README.md):** os favoritos guardam a rota, então continuam valendo.
- **Grupos abertos no menu lateral:** ficam guardados pelo nome do grupo; os nomes antigos simplesmente deixam de ser usados.
