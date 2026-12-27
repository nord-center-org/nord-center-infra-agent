# SPEC-14 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Problem Details (RFC 9457) como formato único de erro

- **Decisão:** todo erro sai no formato do RFC 9457, com `cdErro`, `idCorrelacao` e `campos` como extensões.
- **Por quê:** é o padrão nativo do Spring 6 em diante e é lido por qualquer cliente.
- **Alternativas descartadas:** manter o formato próprio.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D2 — A passada de cada módulo vem depois da migração dele na SPEC-09

- **Decisão:** quando a SPEC-09 já tiver migrado o módulo, a passada desta spec vem logo depois; quando não, a passada vem antes e a SPEC-09 move os arquivos já revisados.
- **Por quê:** as duas specs mexem nos mesmos controllers e DTOs; a ordem evita refazer o trabalho.
- **Alternativas descartadas:** fazer as duas ao mesmo tempo no mesmo PR, o que passa do limite de 500 linhas.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Na troca do formato de erro, os campos antigos ficam por quanto tempo?

- **Contexto:** o front publicado e o app Android instalado leem `nrStatus`, `txMensagem` e `cdErro` do formato de hoje. Uma troca seca quebra as versões antigas do app.
- **Recomendação:** a resposta de erro leva os dois formatos até a versão do app com o tratamento novo (E03) ser a mínima aceita; aí os campos antigos saem num PR próprio.
- **Decidir em:** antes da aprovação
- **Resposta:** a resposta de erro leva os dois formatos até a versão do app com o tratamento novo (E03) ser a mínima aceita; aí os campos antigos saem num PR próprio. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — Onde a documentação da API fica publicada?

- **Contexto:** a spec pede uma página (Redoc ou Scalar) em `develop`, protegida por login. Hoje o springdoc está desligado nos perfis publicados.
- **Recomendação:** no próprio backend de `develop`, só para ADM logado, sem hospedagem nova; em produção, desligada.
- **Decidir em:** E04
- **Resposta:** pendente

### P3 — Qual módulo vem primeiro nas passadas?

- **Contexto:** a spec sugere Financeiro, Vistoria e entrega e Cronograma, pelos mais usados. O plano unificado diz que só Obras cobra no começo, e a spec diz para começar pelos módulos vendidos.
- **Recomendação:** vistoria e entrega, depois cronograma e planejamento, depois o Financeiro e o resto.
- **Decidir em:** antes da aprovação
- **Resposta:** vistoria e entrega, depois cronograma e planejamento, depois o Financeiro e o resto. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)
