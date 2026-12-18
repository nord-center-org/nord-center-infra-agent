# Validação de código feito por agente de IA

Todo PR aberto por um agente (pelo MCP `create_pr` ou à mão pela identidade do agente) traz na descrição a seção `## Checklist de IA` com **todos** os itens abaixo marcados. Um item que não vale para o PR é marcado e explicado: `- [x] Novidades (não se aplica: só CI)`. Item desmarcado significa que o PR não está pronto: o MCP recusa abrir o PR e quem revisa não aprova.

O checklist não substitui a revisão: ele registra o que o agente conferiu, para quem revisa saber onde olhar.

## Checklist

```markdown
## Checklist de IA

- [ ] Escopo: o diff faz só o que foi pedido e o plano aprovado (`vN.md` da feature ou `plano.md` da spec) cobre o que entrou.
- [ ] Código atual conferido: li os arquivos que mudei e os que os chamam; nada foi suposto a partir de nome ou memória.
- [ ] Dependências: toda biblioteca nova ou atualizada existe na versão indicada, está no lockfile e foi justificada em "Decisões".
- [ ] Segurança: autorização decidida no servidor, entrada validada, erro sem detalhe interno (stack, SQL, nome de classe).
- [ ] Segredos e dados pessoais: nenhum segredo, credencial ou dado pessoal real no diff, nos testes, nos logs ou na descrição.
- [ ] Testes: rodei os testes e checagens do repositório e colei abaixo o comando e o resultado; o que não rodei está dito.
- [ ] Compatibilidade: migrações, IDs, contratos de API e dados salvos continuam válidos para quem já usa.
- [ ] Tamanho: até 500 linhas contadas, ou dividido em partes `<mãe>-NNN`, ou mecânico com `Comando:`.
- [ ] Novidades e APK: mudança visível tem entrada em Novidades (`policies/novidades.md`); mudança no app Android gera APK no mesmo PR (`policies/app-android.md`).
- [ ] Documentação: `vN.md`, spec, steering ou README atualizados no mesmo conjunto de PRs.
```

## Por que cada item

- **Escopo e código atual:** os erros mais comuns de agente são fazer a mais e inventar o que não leu (função, coluna ou rota que não existe).
- **Dependências:** pacote inexistente ou com nome parecido é um vetor de ataque conhecido; versão que não existe quebra o build.
- **Segurança, segredos e dados pessoais:** o agente tende a copiar exemplos com credenciais e a confiar no front para autorizar.
- **Testes:** "deve funcionar" não é validação. O comando e a saída ficam na descrição, inclusive quando falham.
- **Compatibilidade, tamanho, Novidades e documentação:** as regras do repositório que um agente esquece por não ver o contexto todo (`policies/features.md`, SPEC-01 E03).

## Onde é cobrado

- **MCP:** `create_pr` recusa PR sem a seção ou com item desmarcado e, para branches `refactor-`, `ci-`, `chore-` e `test-`, sem `## Decisões` com pelo menos um item (`mcp/server/descricao-pr.ts`).
- **Modelo de PR:** `.github/pull_request_template.md` em cada repositório traz as seções prontas.
- **Revisão:** quem revisa confere os itens marcados contra o diff.
