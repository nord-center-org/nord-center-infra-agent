# Autonomia do agente

O agente ganha liberdade para mesclar aos poucos, com histórico. Todo projeto começa no **nível 0**. Origem: SPEC-01, decisão D2.

## 1. Níveis

| Nível | O que o agente pode mesclar sozinho |
|---|---|
| **0** | nada: abre o PR e para; uma pessoa revisa e mescla |
| **1** | só as partes (`<mãe>-001`, `<mãe>-002`…) na própria branch mãe; a mãe para `develop` continua com uma pessoa |
| **2** | o do nível 1 e, em `develop`, as branches `docs-`, `test-` e `chore-` |
| **3** | o do nível 2 e, em `develop`, também as branches `feature-`, `fix-` e `refactor-` (mesclagem automática) |

Em nenhum nível o agente mescla em `master` ou `main`. Todo merge permitido é squash pelo PR, depois de o CI e as proteções exigidas passarem.

## 2. Onde fica

- O nível de cada projeto fica em [`config/autonomia.json`](../config/autonomia.json), com `padrao` para os projetos que não aparecem na lista e o `historico` de mudanças.
- O MCP lê o arquivo a cada pedido de merge (`mcp/server/autonomia.ts`). `merge_pull_request` e `apply_changes_and_merge` consultam o nível antes de mesclar e, quando ele não permite, devolvem o PR com `merged: false` e `aguardando: "confirmação humana"`.
- Arquivo ausente ou inválido vale nível 0.
- Agentes fora do MCP (o modo agente da Lugia, o Claude Code local) seguem a mesma regra pelo prompt e pelas policies.

## 3. Como sobe

- **0 → 1:** 10 partes seguidas mescladas sem revert nem correção logo depois do merge.
- **1 → 2:** mais 20 partes nas mesmas condições.
- A subida é decidida pelo responsável pelo projeto, num PR que muda `config/autonomia.json` e acrescenta ao `historico` a data, o motivo e os PRs que justificam. O agente pode preparar esse PR, mas nunca o mescla.

## 4. Como desce

- Um incidente causado por uma mudança do agente (revert, correção urgente, dado perdido, segredo exposto) desce o projeto um nível, no mesmo dia, com o registro no `historico`.
- Enquanto a regra nativa do GitHub não estiver ativa num repositório (SPEC-01 E02), o nível do MCP é a principal trava; por isso a descida não espera a análise do incidente.
