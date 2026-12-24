# Grafo de código (SPEC-02 E09)

`extrair.mjs` lê um repositório do NordTool e grava um SQLite com os nós e as arestas do código, para os agentes consultarem o impacto de uma mudança sem ler o repositório inteiro.

```bash
node scripts/grafo/extrair.mjs --tipo backend  --raiz ../nord-tool-backend     --saida grafo-backend.sqlite
node scripts/grafo/extrair.mjs --tipo frontend --raiz ../nord-tool-frontend    --saida grafo-frontend.sqlite
node scripts/grafo/extrair.mjs --tipo sql      --raiz ../nord-tool-scripts-sql --saida grafo-sql.sqlite
node --test scripts/grafo/extrair.test.mjs
```

Precisa do Node 22.5 ou mais novo (`node:sqlite`) e de nenhuma dependência.

## O que entra

| Repositório | Nós | Arestas |
|---|---|---|
| backend | `classe:`, `metodo:Classe.metodo`, `endpoint:VERBO /caminho`, `query:CHAVE`, `tabela:nome` | `define`, `implementa`, `estende`, `chama`, `expoe`, `usa_query`, `le_tabela`, `escreve_tabela` |
| frontend | `service:`, `front:Arquivo:objeto.metodo`, `tela:` (pages), `componente:`, `endpoint:` | `define`, `usa`, `chama_endpoint` |
| sql | `tabela:` do DDL, com arquivo e linha | — |

O id de `endpoint:` e de `tabela:` é o mesmo nos três arquivos, então tela → endpoint → controller → query → tabela fecha na consulta. O id de método do front leva o objeto exportado (`front:Arquivo:objeto.metodo`), porque um service pode exportar mais de um. O caminho do endpoint sai sem `/api/v1/nord-tool`, sem query string e com os parâmetros como `{}`.

Tabelas `meta` (versão do schema, projeto, data e commit), `nos` e `arestas`.

## Como lê

Por expressões regulares sobre as convenções dos repositórios (steering): campos injetados por construtor, `@RequestMapping` na classe e `@GetMapping` e afins nos métodos, chaves de `src/main/resources/query/*.properties` citadas no código (direto, num campo ou por prefixo montado, como `"SPS.RETENCAO." + grupo`), `apiFetch` e `apiBlob` nos services do front e o import dos services nas telas.

Limites conhecidos, medidos em 2026-12-23:

- 85 das 837 queries do backend ficam sem quem as use, porque a chave é montada em mais de uma parte (`"EXP." + modulo + "." + item`, na exportação de dados).
- Uma chamada do front (`${caminhoAcesso(id)}/previa`) monta o caminho numa função e fica sem par no backend; as outras 385 casam (2026-12-24, com apiBlob).
- Chamada por interface fica no método da interface; a ligação com a implementação é a aresta `implementa`.

JavaParser ou tree-sitter entram se o piloto (passo 3) mostrar que a leitura erra.
