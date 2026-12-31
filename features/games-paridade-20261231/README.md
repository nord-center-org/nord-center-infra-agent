# Paridade da entrega integral do NordGames (registro excepcional)

| | |
|---|---|
| Slug | `games-paridade-20261231` |
| Status | em integração (registro de entrega, não novo jogo) |
| Versão atual | [v1](v1.md) |
| Repositórios | nord-tool-scripts-sql, nord-tool-backend, nord-tool-frontend |
| Onde no app | NordGames (`/gestao/games`) |

## O que faz

Registra a recuperação integral da implementação local de Wilddraw e a preservação das melhorias de Nord Kart na mesma base Develop. Este registro transversal existe porque a branch de entrega foi expressamente fixada pela exceção de 31/12/2026; não cria uma funcionalidade autônoma nem um novo jogo. O catálogo e as regras de produto continuam em [Games](../games/README.md).

## Regras de negócio vigentes

- **RN-01** Wilddraw mantém ID `limiar` e o candidato integral 120/120, sem publicação parcial. _(v1)_
- **RN-02** Nord Kart preserva o motor e as pistas já integradas, sem substituir a identidade dos jogos ou os saves. _(v1)_
- **RN-03** Integração SQL → backend → frontend → infra, somente após CI, revisão, backup e restauração verificados. _(v1)_

## Onde está no código

- **SQL:** DDL 140–157 incorporados no código por #143; aplicação real ainda bloqueada pelo backup.
- **Backend:** candidato exato `6b6eb3ff7b49e994370ff4514c293ced426b8624`, PR #314.
- **Frontend:** candidato exato `53982de8ae63be18bc9aa4c35d49e2f294e68881`, branch integral, módulos Games/Wilddraw/Kart.

## Versões

| Versão | Data | Resumo | Branch | PRs |
|---|---|---|---|---|
| [v1](v1.md) | 2026-12-31 | Recuperação integral e validação de paridade; ainda não publicada | `feature-games-paridade-20261231` | [SQL #143](https://github.com/nord-center-org/nord-tool-scripts-sql/pull/143), [backend #314](https://github.com/nord-center-org/nord-tool-backend/pull/314), [frontend #556](https://github.com/nord-center-org/nord-tool-frontend/pull/556) |

## Correções

| Data | Branch | O que foi corrigido | PRs |
|---|---|---|---|

## Dependências e impactos

[Games](../games/README.md), [registro excepcional](../../policies/references/entrega-integral-games-20261231.md), SPEC-41 e SPEC-11. A pendência de backup é [#130](https://github.com/nord-center-org/nord-tool-scripts-sql/issues/130). Nenhuma mudança de produção ou custo autorizada.
