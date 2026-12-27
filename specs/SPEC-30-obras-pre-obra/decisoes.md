# SPEC-30 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Pré-obra mínima, viabilidade e fila de liberação

- **Decisão:** pré-obra mínima (empreendimento e checklist de documentos com validade) mais a viabilidade econômica; orçamento por versões e projetos na mesma fila de liberação até "liberado para obra"; as ondas seguintes vêm depois.
- **Por quê:** rodada 2 do plano unificado (q11 e q12).
- **Alternativas descartadas:** começar pelas ondas de estudos técnicos.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — A fila parte do Controle de projetos que já existe

- **Decisão:** o Controle de projetos (v1) ganha a revisão da folha e passa a liberar pela fila comum, numa v2.
- **Por quê:** ele já registra para quem cada folha foi liberada e as reentregas; uma fila nova ao lado duplicaria o registro.
- **Alternativas descartadas:** uma tela nova de liberação de projetos.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — Quais documentos entram no checklist padrão?

- **Contexto:** a spec pede um checklist com validade, sem listar os documentos.
- **Recomendação:** um padrão com matrícula, certidões do terreno, alvará de construção, licenças ambientais e aprovação na prefeitura, que cada conta ajusta.
- **Decidir em:** E01
- **Resposta:** pendente

### P2 — Qual planilha de viabilidade serve de referência para o cálculo?

- **Contexto:** o cálculo de VGV, custo e margem precisa bater com o que a construtora já usa.
- **Recomendação:** você envia uma planilha de viabilidade da Cury sem dados reais, e os testes do cálculo comparam com ela.
- **Decidir em:** E02
- **Resposta:** pendente

### P3 — O orçamento usa uma base de composições?

- **Contexto:** um orçamento executivo costuma usar composições de custo (por exemplo SINAPI ou a base da própria construtora). Uma base externa tem licença e atualização.
- **Recomendação:** a primeira versão não traz base pronta: cada conta lança os itens e os preços, e pode importar de planilha. Uma base de composições fica para depois, se valer o custo.
- **Decidir em:** antes da aprovação
- **Resposta:** a primeira versão não traz base pronta: cada conta lança os itens e os preços, e pode importar de planilha. Uma base de composições fica para depois, se valer o custo. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P4 — Qual onda da pré-obra vem depois?

- **Contexto:** a spec lista estudo de massa, solo, estudo social, laudo de vizinhança e geração de projeto como ondas seguintes.
- **Recomendação:** laudo de vizinhança primeiro, porque é o que mais aparece na rotina de obra e protege a construtora; os estudos vêm depois.
- **Decidir em:** E06
- **Resposta:** pendente
