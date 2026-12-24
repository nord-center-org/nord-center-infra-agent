import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";
import { NOMES_SCHEMA, avaliarSaida, jsonSchemas } from "./saida-agente.js";

const valida = {
  resultado: "Revisei o diff do PR.",
  arquivos: ["src/a.ts"],
  decisoes: [{ o_que: "Aceitar o nome", por_que: "segue o steering", alternativas: [] }],
  confianca: "alta",
  evidencias: ["src/a.ts:12"],
  pendencias: [],
};

test("saída válida é aceita, também como texto JSON", () => {
  assert.equal(avaliarSaida("execucao", 1, valida).decisao, "aceitar");
  assert.equal(avaliarSaida("execucao", 1, JSON.stringify(valida)).decisao, "aceitar");
  assert.equal(avaliarSaida("revisao", 1, { ...valida, apontamentos: [{ severidade: "media", local: "src/a.ts:3", descricao: "nome genérico" }] }).decisao, "aceitar");
});

test("aceite: saída inválida devolve repetir com os erros", () => {
  const semConfianca = { ...valida } as Record<string, unknown>;
  delete semConfianca.confianca;
  const r = avaliarSaida("execucao", 1, semConfianca);
  assert.equal(r.decisao, "repetir");
  assert.ok(r.erros.some((e) => e.startsWith("confianca")), r.erros.join());
  assert.equal(avaliarSaida("execucao", 2, "não é JSON").decisao, "repetir", "a 2ª repetição ainda repete");
  assert.match(avaliarSaida("execucao", 1, "não é JSON").erros[0], /não é JSON/);
  assert.equal(avaliarSaida("execucao", 1, { ...valida, extra: 1 }).decisao, "repetir", "campo a mais fica fora do schema");
  assert.equal(avaliarSaida("revisao", 1, valida).decisao, "repetir", "o revisor precisa de apontamentos");
  assert.equal(avaliarSaida("diagnostico", 1, { ...valida, hipoteses: [] }).decisao, "repetir", "o diagnóstico precisa de ao menos uma hipótese");
});

test("texto só com espaços é recusado no MCP e no JSON Schema exportado", () => {
  assert.equal(avaliarSaida("execucao", 1, { ...valida, evidencias: [" "] }).decisao, "repetir");
  const schema = jsonSchemas().execucao as { properties: { evidencias: { items: { pattern?: string } } } };
  const pattern = schema.properties.evidencias.items.pattern;
  assert.ok(pattern, "o JSON Schema precisa levar a regra de texto não vazio");
  assert.ok(!new RegExp(pattern).test(" ") && new RegExp(pattern).test("a.ts:1"));
});

test("aceite: confiança baixa ou sem evidência devolve perguntar", () => {
  assert.equal(avaliarSaida("execucao", 1, { ...valida, confianca: "baixa" }).decisao, "perguntar");
  assert.equal(avaliarSaida("execucao", 1, { ...valida, evidencias: [] }).decisao, "perguntar");
});

test("aceite: a terceira falha devolve perguntar", () => {
  const r = avaliarSaida("plano", 3, { resultado: "" });
  assert.equal(r.decisao, "perguntar");
  assert.ok(r.erros.length > 0);
  assert.equal(avaliarSaida("nao-existe", 1, valida).decisao, "perguntar");
});

test("cada schema usado em agents/ existe, e o JSON Schema exportado está igual ao código", () => {
  const pasta = path.join(INFRA_ROOT, "agents");
  for (const arquivo of ["orquestrador", "planejador", "executor-backend", "executor-frontend", "executor-sql", "testador", "revisor", "seguranca", "consertador", "diagnostico"]) {
    const schema = /^schema: (\S+)$/m.exec(readFileSync(path.join(pasta, `${arquivo}.md`), "utf8"))?.[1];
    assert.ok(schema && (NOMES_SCHEMA as string[]).includes(schema), `${arquivo}: schema ${schema}`);
  }
  for (const [nome, schema] of Object.entries(jsonSchemas())) {
    const arquivo = path.join(pasta, "schema", `${nome}.json`);
    assert.ok(existsSync(arquivo), `falta agents/schema/${nome}.json (rode npm run schemas)`);
    assert.equal(readFileSync(arquivo, "utf8"), `${JSON.stringify(schema, null, 2)}\n`, `agents/schema/${nome}.json fora do código (rode npm run schemas)`);
  }
});
