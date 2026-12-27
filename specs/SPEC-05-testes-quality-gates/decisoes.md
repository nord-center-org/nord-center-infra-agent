# SPEC-05 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Testes de repository com Testcontainers como exceção fechada no backend

- **Decisão:** as queries de `query/*.properties` passam a ser testadas com Testcontainers e Postgres, como exceção fechada da política de testes.
- **Por quê:** pega erro de SQL antes do deploy.
- **Alternativas descartadas:** manter as queries sem teste.
- **Decidido por:** ADR-015 (SPEC-01 E05)

## Tomadas durante o planejamento e a implementação

### D2 — O que já está em outras specs não se repete aqui

- **Decisão:** a estrutura de dependências entre módulos fica com a SPEC-09 (E02 e E11), o Testcontainers do backend com a SPEC-15 E02 e o gate de carga com a SPEC-08.
- **Por quê:** essas specs já planejaram o mesmo trabalho; repetir faria dois PRs mexerem nos mesmos arquivos.
- **Alternativas descartadas:** fazer aqui e tirar de lá.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — A cobertura começa em 90% ou no valor de hoje?

- **Contexto:** os `utils/` já têm muitos testes, mas `services/` quase não tem. Ligar 90% em tudo no primeiro dia trava todo PR do front até a E04.
- **Recomendação:** 90% em `utils/**` desde a E03, e `services/**` começando no valor medido, subindo a cada PR da E04 até 90%.
- **Decidir em:** E03
- **Resposta:** pendente

### P2 — Qual painel único de qualidade?

- **Contexto:** a spec sugere avaliar SonarQube ou SonarCloud. O backend e o frontend são repositórios públicos, e o plano unificado pede custo zero até o primeiro cliente pagar.
- **Recomendação:** SonarCloud no plano gratuito para projetos públicos, informando por PR sem bloquear no começo.
- **Decidir em:** E09
- **Resposta:** pendente

### P3 — Qual é o limite do chunk inicial?

- **Contexto:** a spec deixa o limite a definir; three.js e pdfjs pesam no carregamento.
- **Recomendação:** medir na E08 com o three.js e o pdfjs já sob demanda e travar o limite em 10% acima dessa medida.
- **Decidir em:** E08
- **Resposta:** pendente
