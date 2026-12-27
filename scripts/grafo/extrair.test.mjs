// SPEC-02 E09: o extrator do grafo de código sobre o exemplo em scripts/grafo/exemplo/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chamadasApiFetch, chavesNaLinha, extrair, gravarSqlite, normalizarCaminho, semComentarios, tabelasDoSql } from "./extrair.mjs";

const exemplo = path.join(path.dirname(fileURLToPath(import.meta.url)), "exemplo");
const arestas = (grafo) => new Set([...grafo.arestas.values()].map((a) => `${a.origem} -${a.tipo}-> ${a.destino}`));

test("caminhos e SQL", () => {
  assert.equal(normalizarCaminho("/api/v1/nord-tool/placas/{idObra}/"), "/placas/{}");
  assert.equal(normalizarCaminho("placas/{}?x=1"), "/placas/{}");
  assert.deepEqual(tabelasDoSql("WITH ult AS (SELECT * FROM placa) UPDATE placa_modelo SET x = 1 FROM ult JOIN obra o ON true"), { le: ["placa", "obra"], escreve: ["placa_modelo"] });
  assert.equal(semComentarios('a // "x"\nb /* y\n z */ c "// não"').split("\n").length, 3);
  assert.match(semComentarios('c "// não"'), /"\/\/ não"/);
  const chaves = new Set(["SPS.RET.A", "SPS.RET.B", "SPD.APAGAR.01", "SPS.OUTRA"]);
  assert.deepEqual(chavesNaLinha('q("SPS.RET." + grupo.name()); q("SPS.OUTRA")', chaves), ["SPS.RET.A", "SPS.RET.B", "SPS.OUTRA"]);
  assert.deepEqual(chavesNaLinha('"SPD.APAGAR.%02d".formatted(i)', chaves), ["SPD.APAGAR.01"]);
  assert.deepEqual(chavesNaLinha('"SPS.RET." sem concatenar', chaves), []);
  assert.deepEqual(chamadasApiFetch('apiFetch<A<B>>(`${X}/${id}`, { method: "DELETE" })', new Map([["X", "/a"]])).map((c) => [c.verbo, c.caminho]), [["DELETE", "/a/{}"]]);
});

test("backend: endpoint → controller → service → repositório → query → tabela", () => {
  const a = arestas(extrair("backend", path.join(exemplo, "backend")));
  for (const esperada of [
    "metodo:PlacaController.listar -expoe-> endpoint:GET /placas/obras/{}",
    "metodo:PlacaController.inserir -expoe-> endpoint:POST /placas/obras/{}",
    "metodo:PlacaController.versao -expoe-> endpoint:GET /placas/{}/versao",
    "metodo:PlacaController.versao -chama-> metodo:PlacaService.versao",
    "metodo:PlacaController.inserir -chama-> metodo:PlacaService.inserir",
    "metodo:PlacaController.listar -chama-> metodo:PlacaService.listar",
    "classe:PlacaServiceImpl -implementa-> classe:PlacaService",
    "metodo:PlacaServiceImpl.inserir -chama-> metodo:PlacaRepository.inserir",
    "metodo:PlacaServiceImpl.inserir -chama-> metodo:PlacaServiceImpl.validar",
    "metodo:PlacaRepositoryImpl.listar -usa_query-> query:SPS.PLACA.LISTAR",
    "metodo:PlacaRepositoryImpl.inserir -usa_query-> query:SPI.PLACA.INSERIR",
    "query:SPS.PLACA.LISTAR -le_tabela-> tabela:placa",
    "query:SPS.PLACA.LISTAR -le_tabela-> tabela:placa_modelo",
    "query:SPI.PLACA.INSERIR -escreve_tabela-> tabela:placa",
  ]) assert.ok(a.has(esperada), esperada);
  assert.ok(![...a].some((x) => x.includes("PlacaRepositoryImpl.PlacaRepositoryImpl -usa_query")), "o construtor não conta como uso da query");
  assert.ok(![...a].some((x) => x.includes("SPD.NAO.EXISTE")), "comentário não conta");
});

test("frontend: tela → service → endpoint, com o mesmo id de endpoint do backend", () => {
  const a = arestas(extrair("frontend", path.join(exemplo, "frontend")));
  for (const esperada of [
    "tela:src/react-app/pages/Placas.tsx -usa-> front:PlacaService:placaService.listar",
    "tela:src/react-app/pages/Placas.tsx -usa-> front:PlacaService:placaService.inserir",
    "tela:src/react-app/pages/Placas.tsx -usa-> front:PlacaService:imagemPlacaService.excluir",
    "front:PlacaService:placaService.listar -chama_endpoint-> endpoint:GET /placas/obras/{}",
    "front:PlacaService:placaService.inserir -chama_endpoint-> endpoint:POST /placas/obras/{}",
    "front:PlacaService:placaService.excluir -chama_endpoint-> endpoint:DELETE /placas/{}",
    "front:PlacaService:imagemPlacaService.excluir -chama_endpoint-> endpoint:DELETE /placas/{}/imagem",
    "front:PlacaService:imagemPlacaService.baixar -chama_endpoint-> endpoint:GET /placas/{}/imagem",
  ]) assert.ok(a.has(esperada), esperada);
  assert.ok(!a.has("tela:src/react-app/pages/Placas.tsx -usa-> front:PlacaService:placaService.excluir"), "o excluir de cada objeto é um nó próprio");
});

test("properties e Java salvos com CRLF (Windows) dão o mesmo grafo", async () => {
  const { mkdtempSync: tmp, cpSync, readdirSync: ls, readFileSync: ler, writeFileSync: gravar, statSync: st } = await import("node:fs");
  const pasta = tmp(path.join(tmpdir(), "grafo-crlf-"));
  try {
    cpSync(path.join(exemplo, "backend"), pasta, { recursive: true });
    const converter = (dir) => { for (const n of ls(dir)) { const c = path.join(dir, n); if (st(c).isDirectory()) converter(c); else gravar(c, ler(c, "utf8").replace(/\n/g, "\r\n")); } };
    converter(pasta);
    assert.deepEqual([...arestas(extrair("backend", pasta))].sort(), [...arestas(extrair("backend", path.join(exemplo, "backend")))].sort());
  } finally { rmSync(pasta, { recursive: true, force: true }); }
});

test("sql: tabelas do DDL, com arquivo e linha", () => {
  const grafo = extrair("sql", path.join(exemplo, "sql"));
  assert.deepEqual([...grafo.nos.values()].map((n) => [n.id, n.arquivo, n.linha]), [["tabela:placa_modelo", "DDL/10.placa_ddl.sql", 1], ["tabela:placa", "DDL/10.placa_ddl.sql", 2]]);
  assert.throws(() => extrair("outro", exemplo), /Tipo desconhecido/);
});

test("SQLite: nós, arestas e meta", async () => {
  const pasta = mkdtempSync(path.join(tmpdir(), "grafo-"));
  try {
    const arquivo = path.join(pasta, "grafo.sqlite");
    const total = await gravarSqlite(extrair("backend", path.join(exemplo, "backend")), arquivo, { commit: "abc" });
    const { DatabaseSync } = await import("node:sqlite");
    const db = new DatabaseSync(arquivo);
    assert.equal(db.prepare("SELECT count(*) n FROM nos").get().n, total.nos);
    assert.equal(db.prepare("SELECT valor FROM meta WHERE chave = 'commit'").get().valor, "abc");
    assert.equal(db.prepare("SELECT arquivo FROM nos WHERE id = 'tabela:placa'").get().arquivo, null, "a tabela vem do DDL, no arquivo do SQL");
    db.close();
  } finally { rmSync(pasta, { recursive: true, force: true }); }
});
