# SPEC-03 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Java 21 e Spring Boot 4.x

- **Decisão:** backend em Java 21 e na linha 4.x mais recente na data do início, pelo caminho 2.7 → 3.5 → 4.x com OpenRewrite.
- **Por quê:** a linha 2.7 está fora do suporte open source e tem CVEs sem correção, o que impede o scan de bloquear.
- **Alternativas descartadas:** parar no 3.5 (suporte curto).
- **Decidido por:** plano de specs (26/11/2026)

### D2 — Scans bloqueantes com exceções versionadas

- **Decisão:** OSV, Trivy e `npm audit` bloqueiam HIGH e CRITICAL com correção, também no PR; exceção só por arquivo com CVE, justificativa e expiração.
- **Por quê:** alerta que ninguém é obrigado a ler não protege.
- **Alternativas descartadas:** manter `continue-on-error`.
- **Decidido por:** plano de specs (26/11/2026)

## Tomadas durante o planejamento e a implementação

### D3 — Java 21 antes do framework, e jjwt antes do Boot 3

- **Decisão:** a E01 troca só o Java no Boot 2.7.18 e a E02 só o jjwt, antes do Boot 3.5.
- **Por quê:** o Boot 2.7.18 roda em Java 21 e o jjwt 0.12 roda no Boot 2.7; separar deixa a E03, a maior, com uma causa a menos de quebra.
- **Alternativas descartadas:** tudo num salto só para o 3.5.
- **Decidido por:** agente (Claude Code)

### D4 — Frontend com o Bento, backend com a Helena

- **Decisão:** E01 a E05 com a Helena, E06 a E10 com o Bento, cada um revisando o outro.
- **Por quê:** divisão do plano unificado (plataforma e telas).
- **Alternativas descartadas:** —
- **Decidido por:** plano unificado (rodada 6)

### D5 — Itens da situação atual que já mudaram

- **Decisão:** o plano parte do código conferido em 18/12/2026, que difere da spec em dois pontos: o `SecurityConfig` já usa `SecurityFilterChain`, e o `index.html` já não aponta para `static.getmocha.com` (os resíduos do Mocha estão no `package.json` e no `vite.config.ts`).
- **Por quê:** a E03 e a E07 ficam menores.
- **Alternativas descartadas:** —
- **Decidido por:** agente (Claude Code)

## Perguntas ao responsável

<!--
Obrigatória: todo plano levanta ao menos uma pergunta sobre as decisões e dúvidas que não cabem a quem planeja.
Cada pergunta tem Recomendação, Decidir em ("antes da aprovação" ou a etapa, ex.: E03) e Resposta ("pendente" até ser respondida).
O CI recusa aprovar o plano com pergunta "antes da aprovação" pendente, e o `pegar` recusa a etapa com pergunta dela pendente.
Ao responder, mantenha a pergunta e preencha: "- **Resposta:** <texto> (AAAA-MM-DD, <login>)".
-->

### P1 — A troca mecânica `javax` → `jakarta` pode passar de 500 linhas num PR só?

- **Contexto:** cerca de 200 arquivos de `src/` importam `javax.validation`. A troca é gerada pelo OpenRewrite, sem decisão humana em cada linha, mas soma bem mais de 500 linhas. Partir por pacote gera PRs que não compilam sozinhos.
- **Recomendação:** aceitar a exceção só para essa parte, com o PR contendo exclusivamente a troca gerada e o comando para reproduzi-la; qualquer ajuste manual vai na parte 2.
- **Decidir em:** antes da aprovação
- **Resposta:** aceitar a exceção só para essa parte, com o PR contendo exclusivamente a troca gerada e o comando para reproduzi-la; qualquer ajuste manual vai na parte 2. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P2 — Se a E04 começar antes da 4.1 sair, usar a 4.0 ou esperar?

- **Contexto:** a 4.0 encerra o suporte open source em 31/12/2026; a 4.1 vai até cerca de julho de 2027.
- **Recomendação:** esperar a 4.1 se ela sair em até 30 dias do início da E04; senão, ir para a 4.0 e subir para a 4.1 num PR pequeno depois.
- **Decidir em:** E04
- **Resposta:** a 4.1 já saiu (4.1.4) e a 4.2 também (4.2.1 no Maven Central em 2026-12-18), então não há o que esperar: a E04 usa a 4.x mais recente na data, hoje a 4.2.x, longe do fim de suporte da 4.0. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P3 — Prazo máximo de uma exceção de vulnerabilidade

- **Contexto:** a spec exige expiração, mas não diz quanto.
- **Recomendação:** 30 dias, renováveis uma vez com nova justificativa.
- **Decidir em:** E05
- **Resposta:** 30 dias, renováveis uma vez com nova justificativa. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P4 — SheetJS pelo CDN oficial ou `exceljs`?

- **Contexto:** 16 arquivos usam a API do `xlsx`. O SheetJS corrigido só sai pelo CDN dele (tarball fixado no lockfile); o `exceljs` está no npm, mas tem outra API.
- **Recomendação:** SheetJS pelo CDN, pela troca menor e de mesma API.
- **Decidir em:** E08
- **Resposta:** SheetJS pelo CDN oficial, com o tarball fixado no lockfile, pela troca menor e de mesma API. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)

### P5 — Tailwind 4 entra nesta spec ou fica para depois do MVP?

- **Contexto:** o Tailwind 4 troca o arquivo de configuração e pode mudar o visual de todas as telas, perto da estreia dos cinco nichos.
- **Recomendação:** fica para depois do MVP, registrado como pendência; Vite, ESLint e o resto entram na E09.
- **Decidir em:** E09
- **Resposta:** o Tailwind 4 fica para depois do MVP, registrado como pendência; Vite, ESLint e o resto entram na E09. Decisão do Nicolas (usar as recomendações e resolver todos os specs), repassada pelo Rodolfo no chat (2026-12-18, zzNICK)
