import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { RAIZ, carregarDefinicoes, schemasExportados, compararSaida, ferramentasDoMcp, gerar, gerarParaProjeto, lerDefinicao, main, validarDefinicao } from "./converter.mjs";

const modelos = JSON.parse(readFileSync(path.join(RAIZ, "config", "modelos.json"), "utf8"));
const base = `---
nome: exemplo
papel: Faz um exemplo.
projetos: ["nord-tool-backend"]
ferramentas: ["get_file"]
escreve: nao
modelo: forte
schema: revisao
limites: {"voltas": 5, "arquivos": 0}
---
Instruções.`;

test("as definições versionadas são válidas e cobrem os papéis da D1", () => {
  const { definicoes, problemas } = carregarDefinicoes();
  assert.deepEqual(problemas, []);
  const nomes = definicoes.map((d) => d.cabecalho.nome);
  for (const papel of ["orquestrador", "planejador", "executor-backend", "executor-frontend", "executor-sql", "testador", "revisor", "seguranca", "consertador", "diagnostico"]) assert.ok(nomes.includes(papel), papel);
  for (const quem of ["revisor", "seguranca", "diagnostico"]) assert.equal(definicoes.find((d) => d.cabecalho.nome === quem).cabecalho.escreve, "nao", `${quem} não escreve (D1)`);
});

test("o conversor falha com campo faltando, ferramenta inexistente ou valor fora da lista", () => {
  const mcp = ferramentasDoMcp();
  assert.ok(mcp.includes("get_file") && mcp.includes("create_pr"));
  assert.deepEqual(validarDefinicao(lerDefinicao(base, "exemplo.md"), "exemplo.md", mcp), []);
  const semSchema = lerDefinicao(base.replace("schema: revisao\n", ""), "exemplo.md");
  assert.match(validarDefinicao(semSchema, "exemplo.md", mcp).join(), /falta o campo schema/);
  assert.match(validarDefinicao(lerDefinicao(base.replace('["get_file"]', '["apagar_tudo"]'), "exemplo.md"), "exemplo.md", mcp).join(), /apagar_tudo não existe/);
  assert.match(validarDefinicao(lerDefinicao(base.replace("modelo: forte", "modelo: gigante"), "exemplo.md"), "exemplo.md", mcp).join(), /modelo deve ser/);
  assert.match(validarDefinicao(lerDefinicao(base.replace('"arquivos": 0', '"arquivos": 3'), "exemplo.md"), "exemplo.md", mcp).join(), /não escreve tem limites.arquivos 0/);
  assert.throws(() => lerDefinicao("sem cabeçalho", "x.md"), /falta o cabeçalho/);
  const schemas = schemasExportados();
  assert.ok(schemas.includes("revisao"));
  assert.match(validarDefinicao(lerDefinicao(base.replace("schema: revisao", "schema: inventado"), "exemplo.md"), "exemplo.md", mcp, schemas).join(), /schema inventado não existe/);
});

test("Claude Code: quem não escreve só lê, e as ferramentas do MCP ganham o prefixo do servidor", () => {
  const { caminho, texto } = gerar(lerDefinicao(base, "exemplo.md"), "claude-code", modelos);
  assert.equal(caminho, ".claude/agents/exemplo.md");
  assert.match(texto, /^---\nname: exemplo\ndescription: Faz um exemplo\.\ntools: Read, Grep, Glob, mcp__nord-center-infra-agent__get_file\nmodel: opus\n---\n/);
  const codigo = gerar(lerDefinicao(base.replace("escreve: nao", "escreve: codigo").replace('"arquivos": 0', '"arquivos": 5'), "exemplo.md"), "claude-code", modelos);
  assert.match(codigo.texto, /tools: Read, Grep, Glob, Edit, Write, Bash, /);
});

test("OpenCode e Managed Agents saem com o modelo traduzido pela tabela", () => {
  const def = lerDefinicao(base, "exemplo.md");
  const opencode = gerar(def, "opencode", modelos);
  assert.equal(opencode.caminho, ".opencode/agent/exemplo.md");
  assert.match(opencode.texto, /model: anthropic\/claude-opus-5-5\ntools:\n  write: false\n  edit: false\n  bash: false/);
  const managed = JSON.parse(gerar(def, "managed-agents", modelos).texto);
  assert.equal(managed.model, "claude-opus-5-5");
  assert.deepEqual(managed.tools, ["get_file"]);
  assert.equal(managed.system, "Instruções.");
});

test("verificar acusa arquivo faltando, diferente e gerado que sobrou; passa depois de gerar", () => {
  const saida = mkdtempSync(path.join(tmpdir(), "agentes-"));
  const args = ["--runtime", "claude-code", "--projeto", "nord-tool-backend", "--saida", saida];
  assert.equal(main(["verificar", ...args]), 1, "vazio: faltam todos");
  assert.equal(main(["gerar", ...args]), 0);
  assert.equal(main(["verificar", ...args]), 0);
  const { definicoes } = carregarDefinicoes();
  const arquivos = gerarParaProjeto(definicoes, "claude-code", "nord-tool-backend", modelos);
  writeFileSync(path.join(saida, arquivos[0].caminho), "editado à mão\n");
  assert.match(compararSaida(arquivos, saida).join(), /diferente/);
  assert.equal(main(["gerar", ...args]), 0);
  mkdirSync(path.join(saida, ".claude", "agents"), { recursive: true });
  writeFileSync(path.join(saida, ".claude", "agents", "antigo.md"), "Gerado por nord-center-infra-agent/scripts/agentes/converter.mjs\n");
  writeFileSync(path.join(saida, ".claude", "agents", "meu.md"), "subagente do próprio repositório\n");
  const problemas = compararSaida(arquivos, saida);
  assert.equal(problemas.length, 1);
  assert.match(problemas[0], /sobrando.*antigo\.md/);
  assert.ok(!arquivos.some((a) => a.caminho.includes("executor-frontend")), "o backend não recebe o executor do frontend");
});
