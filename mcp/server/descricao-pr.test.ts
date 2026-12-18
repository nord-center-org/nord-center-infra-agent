import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";
import { ITENS_CHECKLIST, exigeDecisoes, nomeDoItem, secao, validarDescricaoPr } from "./descricao-pr.js";

const modelo = readFileSync(path.join(INFRA_ROOT, "templates", "github", "pull_request_template.md"), "utf8");
const marcado = modelo.replace(/- \[ \]/g, "- [x]");
const comDecisao = marcado.replace("## Decisões\n", "## Decisões\n\n- D1: manter o formato atual porque o CI já depende dele.\n");

test("o modelo de PR e a política trazem o mesmo checklist", () => {
  const politica = readFileSync(path.join(INFRA_ROOT, "policies", "validacao-codigo-ia.md"), "utf8");
  const itens = (texto: string | null) => (texto ?? "").split("\n").filter(l => l.startsWith("- ["));
  const daPolitica = itens(secao(politica.split("```markdown")[1].split("```")[0], "Checklist de IA"));
  assert.equal(daPolitica.length, 10);
  assert.deepEqual(itens(secao(modelo, "Checklist de IA")), daPolitica);
  assert.deepEqual(daPolitica.map(l => nomeDoItem(l)?.nome), [...ITENS_CHECKLIST]);
});

test("o modelo como está é recusado: os itens começam desmarcados", () => {
  assert.throws(() => validarDescricaoPr("feature-x", modelo), /item\(ns\) do checklist desmarcado\(s\): Escopo, Código atual conferido/);
});

test("feature com o checklist todo marcado passa sem Decisões", () => {
  assert.doesNotThrow(() => validarDescricaoPr("feature-x", marcado));
});

test("sem a seção do checklist é recusado", () => {
  assert.throws(() => validarDescricaoPr("feature-x", "## Resumo\n\nalgo"), /falta a seção "## Checklist de IA"/);
});

test("checklist incompleto é recusado", () => {
  assert.throws(() => validarDescricaoPr("fix-x", "## Checklist de IA\n\n- [x] Escopo\n- [x] Testes\n"), /faltam itens do checklist: Código atual conferido, Dependências/);
});

test("dez cópias do mesmo item não valem pelo checklist", () => {
  const repetido = "## Checklist de IA\n\n" + "- [x] Escopo\n".repeat(10);
  assert.throws(() => validarDescricaoPr("feature-x", repetido), /faltam itens do checklist: Código atual conferido/);
});

test("item marcado com explicação conta; nome parecido não conta", () => {
  const corpo = marcado.replace(/- \[x\] Tamanho:[^\n]*/, "- [x] Tamanho (mecânico, ver Comando)").replace(/- \[x\] Testes:[^\n]*/, "- [x] Testes2");
  assert.throws(() => validarDescricaoPr("feature-x", corpo), /faltam itens do checklist: Testes\./);
});

test("chore-, refactor-, ci- e test- exigem Decisões com um item", () => {
  for (const head of ["chore-a", "refactor-a", "ci-a", "test-a"]) {
    assert.ok(exigeDecisoes(head));
    assert.throws(() => validarDescricaoPr(head, marcado), /exige "## Decisões"/, head);
    assert.doesNotThrow(() => validarDescricaoPr(head, comDecisao), head);
  }
  assert.ok(!exigeDecisoes("feature-chore-x"));
  assert.ok(!exigeDecisoes("docs-x"));
});

test("item dentro de comentário HTML não conta como decisão nem como checklist", () => {
  const soComentario = marcado.replace("## Decisões\n", "## Decisões\n\n<!-- - item escondido -->\n");
  assert.throws(() => validarDescricaoPr("chore-x", soComentario), /exige "## Decisões"/);
});

test("a cópia do modelo de PR na própria infra é idêntica ao modelo", () => {
  assert.equal(readFileSync(path.join(INFRA_ROOT, ".github", "pull_request_template.md"), "utf8"), modelo);
});

test("as duas ferramentas que abrem PR validam a descrição antes de escrever no GitHub", () => {
  const casos: Array<[string, string, string]> = [
    ["index.ts", "registerTool(\"create_pr\"", "githubJson<"],
    ["apply-and-merge.ts", "registerTool(\"apply_changes_and_merge\"", "readBranch(config"],
  ];
  for (const [arquivo, ferramenta, primeiraChamada] of casos) {
    const fonte = readFileSync(path.join(INFRA_ROOT, "mcp", "tools", "github", arquivo), "utf8");
    const handler = fonte.slice(fonte.indexOf(ferramenta));
    const validacao = handler.indexOf("validarDescricaoPr(");
    assert.ok(validacao > 0, `${arquivo}: ${ferramenta} não chama validarDescricaoPr`);
    assert.ok(validacao < handler.indexOf(primeiraChamada), `${arquivo}: valida depois de chamar o GitHub`);
  }
});
