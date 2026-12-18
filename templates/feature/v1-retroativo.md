# <Nome da feature> — v1 (retroativo)

<!-- Registro de uma funcionalidade que já existia antes do registro de features. Descreve o código de HOJE, sem inventar histórico: o que não se sabe fica "não registrada". O pedido que levou ao registro vira a v2. Regras em policies/features.md, seção 4 ("v1 retroativo"). -->

| | |
|---|---|
| Data | AAAA-MM-DD <!-- data em que o código foi lido --> |
| Tipo | retroativo: registra o estado encontrado no código |
| Branch | `<branch do registro>` |
| PRs | <links> |
| Código lido | `develop` em AAAA-MM-DD: <commit curto de cada repositório lido> |
| Rascunho por | <agente> |
| Revisado por | <pessoa que conferiu contra o app> |

## O que existe hoje

<De duas a cinco frases para quem não conhece o sistema: o que a tela faz, quem usa e o resultado.>

## Onde está

- **App:** <Menu > Item> (`/rota`)
- **Contexto por repositório:** [banco](contexto/nord-tool-scripts-sql.md), [backend](contexto/nord-tool-backend.md), [frontend](contexto/nord-tool-frontend.md) <!-- só os repositórios que a feature toca -->
- **Collection:** [`collections/<slug>.postman_collection.json`](collections/<slug>.postman_collection.json) <!-- remova se a feature não tem API -->

## Regras de negócio encontradas

<Cada regra como está no código, com o lugar onde foi encontrada. Os IDs são os mesmos da ficha.>

- **RN-01** <regra>. _Encontrada em `<arquivo>`._

## Decisões

As decisões que levaram a este comportamento **não foram registradas** quando a funcionalidade foi feita. Quando o código mostra uma escolha que alguém poderia ter feito de outro jeito, ela fica listada aqui para a próxima versão saber que existe:

- **<escolha visível no código>:** motivo não registrado.

## Fora deste registro

- <Partes de segurança que ficaram só com o que o usuário vê (policies/features.md, "Segurança fora da documentação aberta").>
- <Partes que não foi possível confirmar no código, e por quê.>

## Validação

<Como o registro foi conferido: código lido, telas abertas, collection rodada com Newman e o resultado.>

## Pendências e riscos

<Comportamentos estranhos encontrados (não corrigidos aqui), testes que faltam, dívidas técnicas.>
