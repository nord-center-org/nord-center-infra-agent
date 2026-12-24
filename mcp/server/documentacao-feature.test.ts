import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";
import { avaliarDocumentacao, exigeDocumentacao, pastaCorresponde, pastasAlteradas } from "./documentacao-feature.js";

test("exigeDocumentacao: só feature-/fix- dos repositórios de código para develop", () => {
  assert.equal(exigeDocumentacao("nord-tool-backend", "feature-chaves", "develop"), true);
  assert.equal(exigeDocumentacao("nord-tool-scripts-sql", "fix-chaves-qr", "develop"), true);
  for (const branch of ["chore-x", "ci-x", "test-x", "refactor-x", "docs-x"]) assert.equal(exigeDocumentacao("nord-tool-frontend", branch, "develop"), false, branch);
  assert.equal(exigeDocumentacao("nord-tool-backend", "feature-chaves-001", "feature-chaves"), false, "parte para a mãe fica fora");
  assert.equal(exigeDocumentacao("nord-center-infra-agent", "feature-chaves", "develop"), false, "a infra fica fora");
});

test("pastaCorresponde: feature-<slug>[-vN] e fix-<slug>[-<resumo>]", () => {
  assert.equal(pastaCorresponde("feature-controle-chaves", "controle-chaves"), true);
  assert.equal(pastaCorresponde("feature-controle-chaves-v3", "controle-chaves"), true);
  assert.equal(pastaCorresponde("feature-controle-chaves-v3", "controle"), false);
  assert.equal(pastaCorresponde("feature-controle-chaves", "controle"), false);
  assert.equal(pastaCorresponde("fix-controle-chaves-qr", "controle-chaves"), true);
  assert.equal(pastaCorresponde("fix-controle-chaves", "controle-chaves"), true);
  assert.equal(pastaCorresponde("fix-controle-chavesx", "controle-chaves"), false);
  assert.equal(pastaCorresponde("chore-controle-chaves", "controle-chaves"), false);
});

test("etapa de spec: documentação em specs/SPEC-NN-*/ ou em features/", () => {
  const ok = avaliarDocumentacao("nord-tool-frontend", "feature-spec-37-e02-nomes", "develop", ["specs/SPEC-37-games-nomes-eca/plano.md"]);
  assert.equal(ok.permitido, true);
  assert.deepEqual(ok.pastas, ["specs/SPEC-37-games-nomes-eca"]);
  const outraSpec = avaliarDocumentacao("nord-tool-frontend", "feature-spec-37-e02-nomes", "develop", ["specs/SPEC-20-privacidade-lgpd/plano.md", "specs/todas-as-specs.md"]);
  assert.equal(outraSpec.permitido, false);
  assert.match(outraSpec.motivo, /SPEC-37/);
});

test("pastasAlteradas: só arquivos dentro de features/<pasta>/", () => {
  assert.deepEqual(pastasAlteradas(["features/b/v2.md", "features/a/README.md", "features/README.md", "specs/x.md", "features/a/v1.md"]), ["a", "b"]);
});

test("avaliarDocumentacao: recusa sem a branch na infra ou sem a pasta da feature", () => {
  const semBranch = avaliarDocumentacao("nord-tool-backend", "feature-x", "develop", undefined);
  assert.equal(semBranch.permitido, false);
  assert.match(semBranch.motivo, /não tem a branch feature-x/);
  const outraPasta = avaliarDocumentacao("nord-tool-backend", "feature-x", "develop", ["features/y/v1.md", "specs/a.md"]);
  assert.equal(outraPasta.permitido, false);
  assert.match(outraPasta.motivo, /não altera a pasta da feature/);
});

test("avaliarDocumentacao: passa com a pasta da feature alterada (aceite da E05)", () => {
  const ok = avaliarDocumentacao("nord-tool-frontend", "feature-x-v2", "develop", ["features/x/v2.md", "features/x/README.md"]);
  assert.equal(ok.permitido, true);
  assert.deepEqual(ok.pastas, ["x"]);
  assert.equal(ok.aviso, undefined);
  assert.equal(avaliarDocumentacao("nord-tool-backend", "chore-x", "develop", undefined).permitido, true, "chore- não exige");
});

test("avaliarDocumentacao: avisa, sem bloquear, endpoint novo sem collection", () => {
  const semCollection = avaliarDocumentacao("nord-tool-backend", "feature-x", "develop", ["features/x/v1.md"], ["src/main/java/a/XController.java"]);
  assert.equal(semCollection.permitido, true);
  assert.match(semCollection.aviso ?? "", /collections\//);
  const comCollection = avaliarDocumentacao("nord-tool-backend", "feature-x", "develop", ["features/x/v1.md", "collections/nord-tool/fonte/x.json"], ["src/main/java/a/XController.java"]);
  assert.equal(comCollection.aviso, undefined);
  assert.equal(avaliarDocumentacao("nord-tool-frontend", "feature-x", "develop", ["features/x/v1.md"], ["src/XController.java"]).aviso, undefined, "aviso só no backend");
});

// O modelo do job do CI aplica a mesma regra (templates/documentacao-feature/documentacao-feature.sh).

const SCRIPT_DOC = path.join(INFRA_ROOT, "templates", "documentacao-feature", "documentacao-feature.sh");

function rodarScript(branch: string, arquivosInfra: string[] | "ausente", arquivosPr: string[] = []) {
  const dir = mkdtempSync(path.join(tmpdir(), "doc-feature-"));
  const infra = path.join(dir, "infra.txt");
  const pr = path.join(dir, "pr.txt");
  if (arquivosInfra !== "ausente") writeFileSync(infra, arquivosInfra.join("\n") + "\n");
  writeFileSync(pr, arquivosPr.join("\n") + "\n");
  const env = { ...process.env, ARQUIVOS_INFRA: arquivosInfra === "ausente" ? "ausente" : infra, ARQUIVOS_PR: pr };
  return spawnSync("bash", [SCRIPT_DOC, branch], { env, encoding: "utf8" });
}

test("script do CI: mesma decisão do MCP nos casos do aceite", () => {
  const casos: Array<[string, string[] | "ausente", number]> = [
    ["chore-x", "ausente", 0],
    ["feature-x", "ausente", 1],
    ["feature-x", ["features/y/v1.md"], 1],
    ["feature-x", ["features/x/v1.md"], 0],
    ["feature-x-v2", ["features/x/v2.md"], 0],
    ["feature-x-v2", ["features/x-v/v2.md"], 1],
    ["fix-x-qr", ["features/x/README.md"], 0],
    ["fix-xy", ["features/x/README.md"], 1],
    ["feature-spec-37-e02-nomes", ["specs/SPEC-37-games-nomes-eca/README.md"], 0],
    ["feature-spec-37-e02-nomes", ["features/games/v2.md"], 0],
    ["feature-spec-37-e02-nomes", ["specs/SPEC-20-privacidade-lgpd/plano.md", "specs/todas-as-specs.md"], 1],
    ["feature-spec-37-e02-nomes", "ausente", 1],
  ];
  for (const [branch, infra, esperado] of casos) {
    const resultado = rodarScript(branch, infra);
    assert.equal(resultado.status, esperado, `${branch}: ${resultado.stdout}${resultado.stderr}`);
    const doMcp = avaliarDocumentacao("nord-tool-backend", branch, "develop", infra === "ausente" ? undefined : infra);
    assert.equal(doMcp.permitido, esperado === 0, `MCP e script divergem em ${branch}`);
  }
});

test("script do CI: aviso de endpoint sem collection não bloqueia", () => {
  const semCollection = rodarScript("feature-x", ["features/x/v1.md"], ["src/main/java/a/XController.java"]);
  assert.equal(semCollection.status, 0);
  assert.match(semCollection.stdout, /::warning::/);
  const comCollection = rodarScript("feature-x", ["features/x/v1.md", "collections/nord-tool/fonte/x.json"], ["src/main/java/a/XController.java"]);
  assert.doesNotMatch(comCollection.stdout, /::warning::/);
});

test("o PR mesclado da infra é lido em todas as páginas da lista de arquivos", async () => {
  const { arquivosDoPr } = await import("../tools/github/documentacao.js");
  const pedidos: string[] = [];
  const tamanhos = [100, 100, 37];
  const ler = async (_config: unknown, caminho: string) => {
    pedidos.push(caminho);
    const pagina = Number(/page=(\d+)$/.exec(caminho)?.[1]);
    return Array.from({ length: tamanhos[pagina - 1] ?? 0 }, (_, i) => ({ filename: `features/x/${pagina}-${i}.md` }));
  };
  const arquivos = await arquivosDoPr({ name: "t", version: "0", allowedProjects: [] }, 7, ler as never);
  assert.equal(arquivos.length, 237);
  assert.equal(pedidos.length, 3);
  assert.match(pedidos[0], /\/pulls\/7\/files\?per_page=100&page=1$/);
});
