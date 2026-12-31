# Exceção extraordinária — Wilddraw e Nord Kart, 31/12/2026

Decisão expressa de Nicolas, 15h01 BRT: “Sim, exceção formal só desta entrega”, respondendo à pergunta sobre uma única entrega integral por repositório, mantendo todos os testes, revisão e backup antes de aplicar migrações. Motivo: equiparar o localhost e Develop para clonagem, incluindo o trabalho local já concluído, sem 125 partes residuais.

| Repositório | Branch de entrega (não teste) | SHA exato do candidato | Teto contado |
|---|---|---|---:|
| nord-tool-frontend | feature-games-paridade-20261231 | 53982de8ae63be18bc9aa4c35d49e2f294e68881 | 57263 |
| nord-tool-backend | feature-games-paridade-20261231 | 6b6eb3ff7b49e994370ff4514c293ced426b8624 | 11481 |

SQL #143 já integrado em c1db4a01693651c434655f886258955157f82352; não há outra mudança de código SQL nesta entrega. CD SQL anterior não aplicou as migrações. O backup #130 permanece aberto; nenhuma DDL, flags, credencial, taxa ou deploy de produção autorizados por esta decisão. Não autorizar merge backend que dependa do esquema sem comprovar recuperação e aplicação segura das migrações necessárias.

## Escopo e controles

- O limite padrão continua 500. Somente os dois heads exatos acima, branch de entrega no mesmo repositório e destino Develop, com registro idêntico já presente no commit da base, podem usar teto distinto para a contagem existente. Qualquer divergência mantém a regra normal. Os PRs de registro e CI são pequenos, revisados, mesclados por humano antes dos PRs de entrega. Não inserir o registro de aprovação na própria entrega.
- A revisão Codex do candidato, revisão humana, pipeline completo (lint, testes, build, segurança, CI), checagem de conflitos e CD são mantidos. A integração final continua SQL→backend→frontend→infra, com confirmação de publicação; nunca main/master. A exceção não aprova um merge automático nem mudança adicional. Alteração no head exige nova decisão formal. Revogar registro e trecho de CI após a publicação ou cancelamento.
- O MCP padrão continua conservador; abertura e merge da entrega excepcional serão submetidos ao fluxo humano com os controles acima, sem declarar alteração mecânica.
- Evidência local: frontend 3308/3308, lint zero erros/22 avisos, TSC e Vite build verdes, Gitleaks zero. Orçamento do Wilddraw medido 1871/1136 KiB gzip, acima da meta 1200/300; o CI atual reporta esse orçamento como aviso (não bloqueante). Não alterar a meta ou ocultar o aviso; otimização é pendência SPEC-41. Kart exatamente igual ao código publicado no Develop atual, sem perda de arquivos locais do Wilddraw. Backend 31/31 partes internas, 1549 testes sem banco passaram, 20 guardas DB não executados nesta base; JaCoCo, PMD prioridade 5, SpotBugs e Gitleaks verdes. Não confundir estes resultados com publicação integral.

Branch clonável de teste (sem promoção): test-games-paridade-local-20261231 nos três repositórios de código. Não alterar checkout ativo até a entrega autorizada; preservar saves e dados.
