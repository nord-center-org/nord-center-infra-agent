# SPEC-34 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Cinco nichos com demonstração de 2 horas

- **Decisão:** Obras, Pessoal, Fitness, Músicos e Games aparecem juntos na Central, cada um com uma demonstração de 2 horas, sem cadastro e com limite por aparelho. Quem assina no prazo leva o que montou.
- **Por quê:** porta de entrada sem atrito para os cinco nichos; só Obras cobra no começo.
- **Alternativas descartadas:** vender só Obras para empresas no MVP (plano de specs de 26/11/2026).
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

### D2 — Pessoal sem saúde e Casamento como Eventos

- **Decisão:** Pessoal estreia sem a parte de saúde; o Casamento vira o módulo Eventos, vendido à parte para pessoa e empresa.
- **Por quê:** rodadas do plano unificado.
- **Alternativas descartadas:** manter o Casamento como tela própria de Pessoal.
- **Decidido por:** rodadas do plano unificado (dezembro de 2026)

## Tomadas durante o planejamento e a implementação

### D3 — Primeiro organizar, depois demonstrar

- **Decisão:** a Central nasce só com as telas que já existem (E01 a E04), sem rota nova e sem o botão Experimentar; a demonstração vem depois, isolada (E05 a E08).
- **Por quê:** a organização em nichos não depende da conta da SPEC-21, e mostrar Experimentar antes de existir a demonstração levaria a erro ou a checkout, o que o mapa de navegação proíbe.
- **Alternativas descartadas:** entregar a Central já com a demonstração, esperando toda a SPEC-21.
- **Decidido por:** agente (Claude Code, Helena)

### D4 — A demonstração é um usuário temporário, e não uma cópia de tabelas

- **Decisão:** nos nichos pessoais, cada demonstração é um usuário temporário com perfil `DEMONSTRACAO`, dono dos próprios dados; em Obras, também uma conta temporária da SPEC-21. Levar para a conta de verdade é trocar o perfil (e o tipo da conta), e não copiar dados.
- **Por quê:** os módulos pessoais são por usuário e ficam fora da conta (SPEC-21, respostas da P1 e da P2); o filtro por dono, e em Obras o filtro e o RLS por conta, já isolam uma demonstração das outras. Tabelas paralelas duplicariam cada módulo e as suas regras.
- **Alternativas descartadas:** esquema separado para demonstrações; dados só no navegador (não serviriam para levar à conta).
- **Decidido por:** agente (Claude Code, Helena)

### D5 — Saúde vai com Treinos para o Fitness

- **Decisão:** a parte de saúde que existe hoje (dieta e medidas, dentro de Treinos) acompanha Treinos para o nicho Fitness.
- **Por quê:** é o jeito de Pessoal estrear sem saúde sem apagar nada; no código, a saúde só existe dentro de Treinos.
- **Alternativas descartadas:** esconder a dieta e as medidas até haver um nicho de saúde.
- **Decidido por:** agente (Claude Code, Helena)

## Perguntas ao responsável

### P1 — As E01 a E03 podem andar antes da SPEC-21?

- **Contexto:** a ficha diz "Bloqueada por SPEC-21", o que trava todas as etapas. As E01 a E03 só reorganizam o menu, o início e duas entradas com as telas e permissões de hoje, sem conta, cobrança ou demonstração. A SPEC-21 ainda espera a SPEC-03 e a SPEC-11, que esperam passos do dono.
- **Recomendação:** mudar a ficha para "Bloqueada por: —" e deixar a SPEC-21 em "Depende de", com as E04 a E10 como `bloqueada` até as etapas da SPEC-21 de que dependem. Assim os nichos aparecem na Central já com o que existe.
- **Decidir em:** antes da aprovação
- **Resposta:** mudar a ficha para "Bloqueada por: —" e deixar a SPEC-21 em "Depende de", com as E04 a E10 como `bloqueada` até as etapas da SPEC-21 de que dependem. Assim os nichos aparecem na Central já com o que existe. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P2 — A demonstração de 2 horas substitui o plano gratuito de 15 minutos?

- **Contexto:** o plano unificado põe a demonstração de 2 horas, sem cadastro, como porta de entrada; o plano de specs tem o plano gratuito de 15 minutos por dia por conta (SPEC-23). As duas coisas se sobrepõem, e o plano unificado lista essa diferença como pendente do responsável.
- **Recomendação:** a demonstração vira a porta de entrada para quem ainda não tem conta; os 15 minutos por dia ficam para conta cadastrada que não assinou, se você quiser manter os dois. Se não, a SPEC-23 é descartada e a demonstração fica sozinha.
- **Decidir em:** antes da aprovação
- **Resposta:** a demonstração vira a porta de entrada para quem ainda não tem conta; os 15 minutos por dia ficam para conta cadastrada que não assinou, se você quiser manter os dois. Se não, a SPEC-23 é descartada e a demonstração fica sozinha. Decisão do Nicolas no chat: usar a recomendação, com a autorização de 2026-12-18 ("Use as recomendações e continue") repetida por ele em 2026-12-27 (2026-12-27, zzNICK)

### P3 — Como limitar a demonstração por aparelho sem guardar dado pessoal?

- **Contexto:** a spec pede limite por aparelho. Não existe identificador de aparelho para visitante: o que existe hoje (`/auth/aparelho`) é do app Android, para quem já tem conta.
- **Recomendação:** um identificador aleatório gerado e guardado no aparelho, gravado no servidor só como hash, mais um limite por IP (também em hash) e o captcha da SPEC-17. Uma demonstração por nicho por aparelho a cada 30 dias. Não é infalível (limpar o navegador zera), e o captcha e o limite por IP cobrem o resto.
- **Decidir em:** E05
- **Resposta:** pendente

### P4 — A demonstração começa vazia ou com um exemplo pronto?

- **Contexto:** vazia, a pessoa não vê o valor nos primeiros minutos; com exemplo, é preciso manter dados fictícios por nicho (uma obra com apartamentos, um repertório, uma semana de treinos).
- **Recomendação:** começar com um exemplo pronto e editável em cada nicho, todo fictício, que sai quando ela leva a demonstração para a conta (E07).
- **Decidir em:** E05
- **Resposta:** pendente

### P5 — Quem já tem conta pode levar uma demonstração?

- **Contexto:** "leva o que montou, uma vez só" está claro para quem assina pela primeira vez. Para quem já tem conta, levar a demonstração juntaria dois usuários.
- **Recomendação:** levar só quando a demonstração vira um cadastro novo. Quem já tem conta assina o nicho na própria conta e começa sem os dados da demonstração.
- **Decidir em:** E07
- **Resposta:** pendente

### P6 — Para que conta vão os dados atuais do Casamento?

- **Contexto:** hoje os dados do Casamento são da equipe para todos os perfis menos o Básico (`EscopoDono`), que já vê só os próprios (`id_usuario_dono`). No Eventos, o evento de uma pessoa é dela, como os outros módulos pessoais, e o de uma empresa é da conta da SPEC-21.
- **Recomendação:** se o casamento da equipe é de uma pessoa só, ele vira um evento dela (dono = essa pessoa), e você diz quem é. Se não, vai para a conta interna NordTool da SPEC-21 como um evento de empresa. Os dados do perfil Básico ficam com o dono que já têm.
- **Decidir em:** E09
- **Resposta:** pendente

### P7 — Endereço da Central de nichos

- **Contexto:** o plano unificado fala em rotas canônicas (`/obras`, `/pessoal`…) com o monólito modular da SPEC-09. A Central precisa de um endereço já na E02, e o início (`/`) hoje mostra os cards dos grupos.
- **Recomendação:** a Central vira o próprio início (`/`), com os cards por nicho no lugar dos cards por grupo, e os nichos continuam abrindo as rotas atuais. As rotas canônicas ficam para a SPEC-09.
- **Decidir em:** E02
- **Resposta:** pendente

### P8 — Games entra na demonstração?

- **Contexto:** Games é grátis e, para visitante sem cadastro, esbarra no acesso etário e na moderação da SPEC-37 E03 (ECA Digital).
- **Recomendação:** Games fica sem demonstração e abre direto para quem tem conta, até a SPEC-37 E03 definir o acesso etário. Os outros quatro nichos têm demonstração.
- **Decidir em:** E05
- **Resposta:** pendente
