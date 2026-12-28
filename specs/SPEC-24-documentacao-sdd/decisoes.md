# SPEC-24 — Decisões

<!-- Uma decisão integrada não é apagada: se mudar, uma nova entrada registra o que mudou e por quê. -->

## Tomadas no plano de origem

### D1 — Segurança fora da documentação aberta

- **Decisão:** autenticação, sessão, 2FA, permissões internas, limites de tentativa, WAF e rate limit, chaves e rotação não ganham ficha detalhada em `features/`. Fica só o que o usuário vê; o detalhe vai para um lugar restrito.
- **Por quê:** a infra é pública; detalhe de controle de segurança ajuda quem ataca.
- **Alternativas descartadas:** documentar tudo na infra (expõe os controles); não documentar a segurança em lugar nenhum (perde a memória das decisões).
- **Decidido por:** zzNICK (plano de specs, 26/11/2026, "decisão confirmada")

### D2 — Fluxo SDD para toda spec nova

- **Decisão:** spec, plano por repositório, partes de até 500 linhas, aprovação, implementação e atualização da ficha, do contexto e da collection no mesmo conjunto de PRs.
- **Por quê:** a documentação é escrita antes e corrigida depois da entrega, então não fica para trás.
- **Alternativas descartadas:** documentar só no fim (fica desatualizada); adotar o Spec Kit do GitHub como formato (o formato de referência é o da infra; ferramentas podem ser avaliadas depois).
- **Decidido por:** zzNICK (plano de specs, 26/11/2026)

## Tomadas durante o planejamento e a implementação

### D3 — Collection da funcionalidade recortada da collection geral

- **Decisão:** a collection de cada funcionalidade é gerada a partir de `collections/nord-tool/` (domínio → slug), em vez de ser escrita à mão.
- **Por quê:** a collection geral já cobre as 339 operações do backend, com o contrato do OpenAPI e o que o front lê. Duas fontes divergiriam na primeira mudança.
- **Alternativas descartadas:** uma collection escrita à mão por funcionalidade (duplica 733 requisições); só um link para o domínio da collection geral (`newman-run.ps1 -Feature` não roda um link).
- **Decidido por:** agente (Claude Code), sujeito à resposta P1

### D4 — Documentação retroativa por lotes, um PR por funcionalidade

- **Decisão:** os lotes seguem o inventário do Bento (Vistoria e entrega, Planejamento, Registro de campo, Cadastros), com um PR por funcionalidade e revisão humana por lote.
- **Por quê:** a spec pede o MVP primeiro e revisão por pessoa; PR por funcionalidade mantém cada revisão pequena.
- **Alternativas descartadas:** um PR por lote (grande demais para revisar com atenção).
- **Decidido por:** agente (Claude Code), com o inventário do Bento (#239)

## Perguntas ao responsável

### P1 — Collections em Postman (o que já existe) ou Bruno (o que a spec diz)?

- **Contexto:** a spec fala em "collection Bruno". A infra já usa Postman v2.1 com Newman: a collection geral gerada (339 operações), o modelo `templates/collections/` e o `scripts/api/newman-run.ps1`, que já aceita `-Feature <slug>`. O Bruno guarda cada requisição num arquivo `.bru`, bom para revisar em diff, mas exigiria converter tudo e trocar o executor.
- **Recomendação:** manter Postman v2.1 com Newman e gerar o recorte por funcionalidade (D3). Não tem custo nem ferramenta nova, e continua uma fonte só. O Bruno importa collections Postman, então quem preferir pode abrir nele.
- **Decidir em:** antes da aprovação
- **Resposta:** manter Postman v2.1 com Newman e gerar o recorte por funcionalidade (D3). Não tem custo nem ferramenta nova, e continua uma fonte só. O Bruno importa collections Postman, então quem preferir pode abrir nele. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P2 — Onde fica o detalhe de segurança: repositório privado agora, ou quando a primeira spec restrita começar?

- **Contexto:** a spec propõe um repositório privado só para segurança, com acesso só dos responsáveis, fora da allowlist do MCP. As specs restritas (SPEC-04, 12, 13 e 17) vão precisar dele. Repositório privado é gratuito no plano atual.
- **Recomendação:** a SPEC-24 só define a regra e o que fica fora (E01). O repositório é criado pelo dono quando a primeira spec restrita começar (SPEC-04, item 6 do MVP), como passo 👤 daquela spec. Assim nada fica num repositório vazio esperando.
- **Decidir em:** antes da aprovação
- **Resposta:** a SPEC-24 só define a regra e o que fica fora (E01). O repositório é criado pelo dono quando a primeira spec restrita começar (SPEC-04, item 6 do MVP), como passo 👤 daquela spec. Assim nada fica num repositório vazio esperando. Decisão do Nicolas, repassada pelo Rodolfo no chat: usar a recomendação (2026-12-18, zzNICK)

### P3 — Os testes de permissão da collection geral podem ficar na infra pública?

- **Contexto:** a collection geral tem requisições como "usuário comum → 403 ACESSO_NEGADO" e "admin se desativar → 422 ULTIMO_ADMIN". Elas mostram qual perfil acessa cada rota, o que a D1 chama de permissão interna.
- **Recomendação:** os recortes em `features/` levam só os testes do comportamento da funcionalidade. Os testes de permissão continuam na collection geral até o repositório restrito existir (P2) e então mudam para lá. Até lá, nenhum teste de permissão novo entra na collection pública (revisão do Bento no #247). A collection geral não expõe senha nem token, só o código de resposta.
- **Decidir em:** E04
- **Resposta:** Os recortes em `features/` publicam apenas testes de comportamento da funcionalidade. Os testes internos de permissão existentes permanecem na collection geral até a migração para o repositório restrito da SPEC-04. Não serão adicionados novos testes de permissão à collection pública até lá (2026-12-18, zzNICK; recomendação adotada conforme autorização das 10:57, comunicada por Rodolfo).

### P4 — Controle de Chaves e Treinamentos entram no lote de cadastros do MVP?

- **Contexto:** o inventário deixa a inclusão das duas rotas "a confirmar". As duas já têm ficha (`controle-chaves` v3, `controle-treinamentos`). Treinamentos sustenta Projetos (nomes do TRC).
- **Recomendação:** entram as duas: já têm ficha, então o trabalho é completar o contexto e a collection, e Projetos depende de Treinamentos.
- **Decidir em:** E09
- **Resposta:** pendente

### P5 — Quem revisa a documentação retroativa?

- **Contexto:** a spec pede que uma pessoa revise o rascunho gerado pela IA. Helena e Bento fazem revisão cruzada, mas são agentes; a revisão de que a ficha descreve o app real precisa de alguém que usa o NordTool.
- **Recomendação:** o Rodolfo revisa cada lote no ambiente de teste, conferindo as fichas com o app, e o Nicolas decide os casos em que o código e o uso real divergem.
- **Decidir em:** E06
- **Resposta:** pendente

## Registro da E02

- O PR [#279](https://github.com/nord-center-org/nord-center-infra-agent/pull/279) integrou a validação de fichas e collections em Develop. Corrigir uma versão histórica não exige criar contexto; uma ficha ou versão nova exige o contexto dos repositórios envolvidos. A leitura dinâmica em JavaScript do Postman não é tratada como valor literal.

## Registro da E03

- O PR [#283](https://github.com/nord-center-org/nord-center-infra-agent/pull/283) integrou a consulta de contexto por funcionalidade em Develop. A consulta é de leitura, limitada ao catálogo e ao contexto do repositório solicitado; não exige token de GitHub nem devolve o contexto de outro projeto.

## Correção do recorte E04 após #290

- A seleção de cada caso declara se exige obra/fase. Os cabeçalhos padrão da suíte geral não são prova dessa dependência; consultas pessoais/independentes não preparam fase nem enviam esses cabeçalhos. Entrega, Controle de Chaves, Placas e o caso contextual da Escadinha continuam com preparação e guarda; o caso de Escadinha sem obra continua sem contexto. A revisão do #290 identificou o salto indevido de Meus Dados, Bloco de Notas e Treinos quando a conta não tem fase ou tem múltiplas fases. Conferido com o código do backend e fichas das funcionalidades.
- A collection geral permanece intacta. Esta correção não conclui E04: o aceite com backend local, base isolada e conta de QA continua pendente.
