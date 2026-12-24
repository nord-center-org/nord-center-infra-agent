import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { loadConfig } from "./config.js";
import { createMcpServer } from "./factory.js";
import { loadHttpConfig } from "./http-config.js";
import { INFRA_ROOT } from "./projects.js";
import { caminhoPermitido, carregarPapeis, exigirCaminhos, ferramentaLiberada, validarPapel } from "./papeis.js";

async function ferramentas(papel?: string, remoto = false): Promise<string[]> {
  const server = createMcpServer({ ...loadConfig({}), papel, remoto });
  const client = new Client({ name: "teste-papeis", version: "0.0.0" });
  const [lado, outro] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(lado), client.connect(outro)]);
  const nomes = (await client.listTools()).tools.map((tool) => tool.name).sort();
  await client.close();
  return nomes;
}

test("aceite: com o papel do Revisor, update_file não está na lista de ferramentas", async () => {
  const revisor = await ferramentas("revisor");
  assert.ok(!revisor.includes("update_file"));
  assert.ok(!revisor.includes("git_commit"));
  assert.ok(revisor.includes("get_pull_request"));
  assert.ok((await ferramentas("executor")).includes("update_file"), "o executor vê update_file");
});

test("sem papel o MCP fica só leitura", async () => {
  const nomes = await ferramentas(undefined);
  for (const escrita of ["create_branch", "update_file", "create_pr", "merge_pull_request", "apply_changes_and_merge", "git_commit"]) assert.ok(!nomes.includes(escrita), escrita);
  assert.ok(nomes.includes("get_file"));
  assert.equal(loadConfig({}).papel, undefined);
  assert.equal(loadConfig({ MCP_PAPEL: "testador" }).papel, "testador");
  assert.throws(() => loadConfig({ MCP_PAPEL: "inventado" }), /Papel MCP desconhecido/);
});

test("aceite: o Testador escrevendo em src/main é recusado", () => {
  assert.throws(() => exigirCaminhos("testador", ["src/main/java/A.java"]), /testador não pode escrever em src\/main\/java\/A.java/);
  assert.doesNotThrow(() => exigirCaminhos("testador", ["src/test/java/ATest.java", "src/app/a.test.ts", "src/pages/__tests__/b.tsx"]));
  assert.throws(() => exigirCaminhos(undefined, ["README.md"]), /sem papel/);
  assert.ok(caminhoPermitido("executor", ".github/workflows/ci.yml"));
  assert.ok(!caminhoPermitido("revisor", "src/a.ts"));
  assert.ok(!caminhoPermitido("testador", "src/a.ts"));
  assert.ok(caminhoPermitido("testador", "a.test.ts"), "** também casa com a raiz");
});

test("todo papel lê os documentos do projeto sob demanda (get_project_document)", () => {
  for (const nome of Object.keys(carregarPapeis().papeis)) assert.ok(ferramentaLiberada(nome, "get_project_document"), nome);
});

test("a credencial HTTP leva o papel, e papel inventado é recusado", () => {
  const token = "x".repeat(40);
  const base = { MCP_HOST: "127.0.0.1" };
  const comPapel = loadHttpConfig({ ...base, MCP_CLIENT_TOKENS: JSON.stringify([{ id: "rev", token, projects: ["nord-tool-backend"], papel: "revisor" }]) }, loadConfig({ GITHUB_TOKEN: "github-teste-nao-usado" }));
  assert.equal(comPapel.credentials[0].papel, "revisor");
  const semPapel = loadHttpConfig({ ...base, MCP_CLIENT_TOKENS: JSON.stringify([{ id: "lei", token, projects: ["nord-tool-backend"] }]) }, loadConfig({ GITHUB_TOKEN: "github-teste-nao-usado" }));
  assert.equal(semPapel.credentials[0].papel, undefined);
  assert.throws(() => loadHttpConfig({ ...base, MCP_CLIENT_TOKENS: JSON.stringify([{ id: "x", token, projects: ["nord-tool-backend"], papel: "chefe" }]) }, loadConfig({ GITHUB_TOKEN: "github-teste-nao-usado" })), /Papel MCP desconhecido/);
});

test("cada subagente de agents/ tem papel com as ferramentas dele, e caminhos só para quem escreve", () => {
  const config = carregarPapeis();
  const escrita = ["create_branch", "update_file", "create_pr", "merge_pull_request", "apply_changes_and_merge", "git_commit"];
  for (const arquivo of readdirSync(path.join(INFRA_ROOT, "agents")).filter((a) => a.endsWith(".md") && a !== "README.md")) {
    const texto = readFileSync(path.join(INFRA_ROOT, "agents", arquivo), "utf8");
    const nome = /^nome: (\S+)$/m.exec(texto)?.[1] ?? "";
    const lista = JSON.parse(/^ferramentas: (.+)$/m.exec(texto)?.[1] ?? "[]") as string[];
    assert.ok(validarPapel(nome, config), `${arquivo}: falta o papel ${nome} em config/papeis.json`);
    for (const ferramenta of lista) assert.ok(ferramentaLiberada(nome, ferramenta, config), `${nome}: ${ferramenta} fora do papel`);
  }
  for (const [nome, papel] of Object.entries(config.papeis)) {
    const escreve = papel.ferramentas === "todas" || papel.ferramentas.some((f) => escrita.includes(f));
    assert.equal(papel.caminhos.length > 0, escreve, `${nome}: caminhos só para papel que escreve`);
  }
  for (const ferramenta of config.leitura) assert.ok(!escrita.includes(ferramenta), `${ferramenta} não é de leitura`);
});

test("SPEC-02 E04: no serviço remoto as ferramentas git_* ficam desligadas", async () => {
  const remoto = await ferramentas("executor", true);
  for (const local of ["git_status", "git_diff", "git_commit"]) assert.ok(!remoto.includes(local), local);
  assert.ok(remoto.includes("apply_changes_and_merge"), "a escrita pela API do GitHub continua");
  assert.ok((await ferramentas("executor")).includes("git_commit"), "localmente continua");
  assert.equal(loadConfig({ MCP_REMOTO: "true" }).remoto, true);
  assert.equal(loadConfig({ RAILWAY_ENVIRONMENT: "production" }).remoto, true);
  assert.equal(loadConfig({}).remoto, false);
});
