# Política de branches

- `master` é a branch canônica que espelha o código liberado para produção. Ela não precisa ser a branch padrão do GitHub; `develop` pode continuar como padrão.
- `main`, se existir em algum repositório, não é branch canônica de produção e também fica fora de alterações automáticas.
- `develop` é o único destino permitido para integração automática em qualquer repositório trabalhado por esta infra.
- Para toda tarefa, incluindo elaboração do plano, criar uma branch de trabalho a partir da referência atualizada de `develop` antes de editar qualquer arquivo; manter nela plano, implementação, documentação e commits.
- `develop` é protegida: não editar arquivos, commitar, fazer push, cherry-pick ou executar merge local diretamente nela.
- Após concluir todo o plano, revisar o diff e passar todas as verificações, publicar somente a branch de trabalho e abrir um Pull Request exclusivamente com destino `develop`.
- Assim que o plano estiver completo, o PR estiver mergeable e CI/revisões/proteções exigidas tiverem passado, siga o nível de autonomia do projeto (`policies/autonomia.md`): no nível 0 o agente abre o PR e para, e uma pessoa mescla.
- Se PR, sincronização, validação ou resolução de conflito falhar, deixar o trabalho na branch e reportar. Se o GitHub exigir aprovação humana, aguardar no PR; nunca contornar a regra nem fazer merge local.
- Promover de `develop` para `master` é um processo de release separado; o agente não publica nem mescla automaticamente em `master`.
- As regras nativas de proteção do GitHub (rulesets) são **obrigatórias** em `develop` e `master` dos repositórios públicos (`nord-tool-backend` e `nord-tool-frontend`): exigem PR com aprovação, checks obrigatórios e bloqueiam push direto, force push e exclusão, sem bypass para ninguém (ADR-014). O MCP também rejeita operações diretas em `develop`, `main` e `master`, com ou sem regras nativas.
- Nos repositórios privados (`nord-tool-scripts-sql` e esta infra), o plano gratuito do GitHub não oferece ruleset. Neles a proteção é o MCP, os hooks locais e o token do agente com mínimo privilégio; a credencial do agente fica privada e o caminho de escrita permanece limitado às ferramentas do servidor.
- Não fazer push forçado, excluir branches ou contornar proteções.
- Se `develop` não existir ou não puder ser atualizada, se o PR não puder ser criado ou, quando o nível de autonomia permitir, mesclado por indisponibilidade de ferramenta, proteção/revisão exigida ou conflito, interromper e informar; não fazer merge local e não usar `main`, `master` ou outro destino.
- Respeite proteções adicionais definidas no repositório remoto, mesmo que sejam mais restritivas.

## Rulesets nativos (SPEC-01 E02)

As definições ficam versionadas em `config/rulesets/`:

- `develop.json` e `master.json`: regras comuns das duas branches: PR com 1 aprovação, descarte da aprovação a cada push, aprovação do último push obrigatória, bloqueio de force push e de exclusão, lista de bypass vazia. O método de merge é a única diferença: `develop` aceita só squash; `master` aceita só merge commit, porque nela entra só o PR de promoção e o merge commit preserva os commits de `develop` (SPEC-01, P8);
- `checks.json`: os checks obrigatórios de cada repositório **e de cada branch**, com o nome do job no GitHub Actions. Em `master`, o PR de promoção (`develop` → `master`, `policies/release.md`) tem como head o commit de `develop`, que já carrega os checks do push em `develop`; por isso `master` exige só esses. `Limite de linhas` não roda em PR para `master` nem no push e fica só em `develop`.

O arquivo de importação junta os dois e é gerado, não editado à mão:

```bash
node scripts/rulesets/gerar.mjs nord-tool-backend develop > develop-backend.json
```

`node --test scripts/rulesets/gerar.test.mjs` confere as regras exigidas, e o workflow `Specs` roda esse teste em todo PR.

### Aplicar (admin do repositório)

Para `nord-tool-backend` e `nord-tool-frontend`, e para cada branch (`develop` e `master`):

1. Gere o arquivo com o comando acima.
2. No GitHub: **Settings > Rules > Rulesets > New ruleset > Import a ruleset** e escolha o arquivo gerado.
3. Confira na tela: **Enforcement status** "Active", **Bypass list** vazia, **Target branches** só a branch certa e, em **Require status checks to pass**, os nomes de `checks.json`. Se o GitHub não reconhecer um check, abra um PR qualquer, deixe o CI rodar e confira o nome exato do job na aba **Checks**.
4. Salve com **Create**.

Depois, em **Settings > General > Pull Requests** dos dois repositórios: deixe marcados **Allow squash merging** e **Allow merge commits** (cada ruleset restringe o método da sua branch), desmarque **Allow rebase merging** e ligue **Automatically delete head branches**.

### Conferir

- A lista **Settings > Rules > Rulesets** mostra `develop` e `master` como "Active".
- Push direto em `develop` é recusado com `GH013`, também com o token do agente.
- Force push e exclusão de `develop` são recusados.
- Um PR sem aprovação, ou com push depois da aprovação, não pode ser mesclado.
- Num PR para `develop`, o botão oferece só squash; no PR de promoção para `master`, só merge commit.
- Antes de importar o de `master`, abra o PR de promoção (sem mesclar) e confira na aba **Checks** que os nomes de `checks.json` para `master` aparecem como concluídos no commit de head.

Quando um job mudar de nome, atualize `checks.json` no mesmo PR que muda o workflow e reimporte o ruleset; um check obrigatório que não roda mais deixa todos os PRs travados.
