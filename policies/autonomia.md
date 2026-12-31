# Autonomia do agente

O agente ganha liberdade para mesclar aos poucos, com histórico. Todo projeto começa no **nível 0**. Origem: SPEC-01, decisão D2.

## 1. Níveis

| Nível | O que o agente pode mesclar sozinho |
|---|---|
| **0** | nada: abre o PR e para; uma pessoa revisa e mescla |
| **1** | só as partes (`<mãe>-001`, `<mãe>-002`…) na própria branch mãe; a mãe para `develop` continua com uma pessoa |
| **2** | o do nível 1 e, em `develop`, as branches `docs-`, `test-` e `chore-` |
| **3** | o do nível 2 e qualquer branch de trabalho válida para `develop`, inclusive feature/fix/refactor/ci, com CI verde e revisão independente no SHA atual |

Em nenhum nível o agente mescla em `master` ou `main`. Todo merge permitido é squash pelo PR, depois de o CI, a revisão e as proteções exigidas passarem. Em nível 3, não há clique humano por PR de trabalho; revisão no SHA atual, segurança, dependências entre repositórios, backup/restauração e demais políticas continuam obrigatórios. A promoção para produção, mudanças de autonomia, segredos, pagamentos e ações reservadas ao dono não entram nessa autorização.

## 2. Onde fica

- O nível de cada projeto fica em [`config/autonomia.json`](../config/autonomia.json), com `padrao` para os projetos que não aparecem na lista e o `historico` de mudanças.
- O MCP lê o arquivo a cada pedido de merge (`mcp/server/autonomia.ts`). `merge_pull_request` e `apply_changes_and_merge` consultam o nível antes de mesclar e, quando ele não permite, devolvem o PR com `merged: false` e `aguardando: "confirmação humana"`.
- Arquivo ausente ou inválido vale nível 0.
- Agentes fora do MCP (o modo agente da Lugia, o Claude Code local) seguem a mesma regra pelo prompt e pelas policies.

## 3. Como sobe

- **0 → 1:** 10 partes seguidas mescladas sem revert nem correção logo depois do merge.
- **1 → 2:** mais 20 partes nas mesmas condições.
- **2 → 3:** decisão expressa do responsável, registrada em PR revisado. Os quatro projetos atuais recebem nível 3 pela decisão de Nicolas em 31/12/2026 às 15:18 BRT; o padrão de novos projetos fica 0.
- A subida é decidida pelo responsável pelo projeto, num PR que muda `config/autonomia.json` e acrescenta ao `historico` a data, o motivo e os PRs que justificam. O agente pode preparar esse PR, mas nunca o mescla.

## 4. Como desce

- Um incidente causado por uma mudança do agente (revert, correção urgente, dado perdido, segredo exposto) desce o projeto um nível, no mesmo dia, com o registro no `historico`.
- Enquanto a regra nativa do GitHub não estiver ativa num repositório (SPEC-01 E02), o nível do MCP é a principal trava; por isso a descida não espera a análise do incidente.
