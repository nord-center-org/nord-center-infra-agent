# SPEC-26 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Hierarquia cadastrável junto com a SPEC-21

- **Decisão:** empreendimento, fase, torre, pavimento e unidade viram cadastro, e o modelo de ciclos da Escadinha fica configurável por construtora, com o padrão atual como modelo pronto. Entra junto com a SPEC-21, numa migração só, no padrão expandir e contrair.
- **Por quê:** atender construtoras com hierarquias diferentes, a partir dos processos da Cury.
- **Alternativas descartadas:** manter as fases fixas no código.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D2 — Reaproveitar o cadastro de obra e fase que já existe

- **Decisão:** a obra e a fase do cadastro atual (`/administracao/obras` e `/fases`) continuam; entram só torre, pavimento e unidade.
- **Por quê:** a obra e a fase já são cadastro no backend, com apartamentos vinculados à fase; refazer duplicaria o que funciona.
- **Alternativas descartadas:** criar a hierarquia inteira do zero.
- **Decidido por:** agente (Claude Code, Helena)

### D3 — Migração pelo código do apartamento

- **Decisão:** torre, pavimento e unidade são preenchidos a partir do código de cada apartamento e das torres da Escadinha.
- **Por quê:** o código já carrega fase, torre e unidade (`interpretarApartamento` no frontend); é a fonte mais completa dos dados atuais.
- **Alternativas descartadas:** pedir o cadastro manual de tudo.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — O empreendimento é a obra que já existe no cadastro?

- **Contexto:** hoje a obra tem fases (Nord 1, Nord 2 e Energy), e o Controle de Chaves chama a fase de "obra". A spec fala em empreendimento, fase, torre, pavimento e unidade.
- **Recomendação:** sim. A obra do cadastro atual é o empreendimento, e as fases ficam como estão. Nas telas, o nome muda para "Empreendimento" só onde hoje aparece "Obra" no sentido do conjunto.
- **Decidir em:** antes da aprovação
- **Resposta:** sim. A obra do cadastro atual é o empreendimento, e as fases ficam como estão. Nas telas, o nome muda para "Empreendimento" só onde hoje aparece "Obra" no sentido do conjunto. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — O código do apartamento continua o mesmo?

- **Contexto:** o código (`N1-01-0101`) aparece em documentos, termos de reprova, filtros e no Controle de Chaves.
- **Recomendação:** os apartamentos atuais mantêm o código. Os novos têm o código montado pela hierarquia (sigla da fase, torre e unidade), com o formato configurável por conta.
- **Decidir em:** antes da aprovação
- **Resposta:** os apartamentos atuais mantêm o código. Os novos têm o código montado pela hierarquia (sigla da fase, torre e unidade), com o formato configurável por conta. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Modelo de ciclos: biblioteca por conta com cópia por obra?

- **Contexto:** hoje cada obra grava o próprio modelo de ciclos. A spec pede o modelo configurável por construtora, com o padrão atual como semente.
- **Recomendação:** a conta tem uma biblioteca de modelos; cada obra escolhe um e ajusta a sua cópia, sem mudar o da conta.
- **Decidir em:** E05
- **Resposta:** pendente

### P4 — O que fazer com os apartamentos de código fora do padrão?

- **Contexto:** a migração lê fase, torre e unidade do código; um código que não segue o padrão não tem de onde tirar a torre.
- **Recomendação:** eles ficam num relatório no PR da migração, sem torre e pavimento, até alguém ajustar no cadastro novo; nada é apagado.
- **Decidir em:** E02
- **Resposta:** pendente
