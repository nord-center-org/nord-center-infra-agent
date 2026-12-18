import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";
import { loadFeatureContext } from "./feature-contexto.js";
import type { ProjectName } from "./projects.js";

const slug = "controle-chaves";
const frontend = "nord-tool-frontend";
const back = "nord-tool-backend";

async function fixture(t: TestContext) {
  const root = await mkdtemp(path.join(tmpdir(), "nord-feature-contexto-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  async function save(name: string, body: string) {
    const file = path.join(root, name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, body, "utf8");
  }
  const featureDir = "features/" + slug;
  await save("features/README.md", "| Feature | Slug | Versão atual | Repositórios | Status |\n" +
    "|---|---|---|---|---|\n" +
    "| Exemplo | [" + String.fromCharCode(96) + slug + String.fromCharCode(96) +
    "](" + slug + "/README.md) | v10 | frontend | ativa |\n");
  await save(featureDir + "/README.md", "Ficha da funcionalidade");
  await save(featureDir + "/v2.md", "Versão antiga");
  await save(featureDir + "/v10.md", "Versão atual");
  return { root, featureDir, save };
}

test("retorna ficha, maior versão numérica e só o contexto do frontend", async t => {
  const { root, featureDir, save } = await fixture(t);
  await save(featureDir + "/contexto/" + frontend + ".md", "Somente frontend");
  await save(featureDir + "/contexto/" + back + ".md", "Não retornar este contexto");
  await save(featureDir + "/collections/teste.postman_collection.json", "Não carregar conteúdo");
  await save(featureDir + "/collections/interno.txt", "Não listar");
  const result = await loadFeatureContext(slug, frontend, root);
  assert.deepEqual(result, {
    slug, project: frontend,
    ficha: { path: featureDir + "/README.md", content: "Ficha da funcionalidade" },
    versao: { path: featureDir + "/v10.md", content: "Versão atual" },
    contexto: { path: featureDir + "/contexto/" + frontend + ".md", content: "Somente frontend" },
    collections: ["teste.postman_collection.json"],
  });
});

test("ficha legada devolve contexto nulo e nenhuma collection", async t => {
  const { root, featureDir, save } = await fixture(t);
  await save(featureDir + "/contexto/" + back + ".md", "Não fazer fallback para o backend");
  const result = await loadFeatureContext(slug, frontend, root);
  assert.equal(result.contexto, null);
  assert.deepEqual(result.collections, []);
});

test("rejeita slug fora do catálogo, mesmo se existir uma pasta", async t => {
  const { root, save } = await fixture(t);
  await save("features/rascunho/README.md", "Rascunho");
  await save("features/rascunho/v1.md", "Rascunho");
  await assert.rejects(loadFeatureContext("rascunho", frontend, root), /não encontrada no catálogo/);
  await assert.rejects(loadFeatureContext("nao-existe", frontend, root), /não encontrada no catálogo/);
});

test("rejeita entradas fora do formato e projetos não allowlistados", async t => {
  const { root } = await fixture(t);
  for (const invalid of ["../features", "controle/chaves", "controle\\chaves", "%2e%2e", "CONTROLE"]) {
    await assert.rejects(loadFeatureContext(invalid, frontend, root), /Slug de feature inválido/);
  }
  await assert.rejects(loadFeatureContext(slug, "outro-projeto" as ProjectName, root), /Projeto de contexto inválido/);
});

test("não segue diretório de contexto que aponta fora da feature", async t => {
  const { root, featureDir, save } = await fixture(t);
  await save("fora/" + frontend + ".md", "Fora da feature");
  try {
    await symlink(path.join(root, "fora"), path.join(root, featureDir, "contexto"), process.platform === "win32" ? "junction" : "dir");
  } catch (error) {
    if (process.platform === "win32" && (error as NodeJS.ErrnoException).code === "EPERM") {
      t.skip("ambiente Windows sem permissão para criar junction; o CI Linux testa esta fronteira");
      return;
    }
    throw error;
  }
  await assert.rejects(loadFeatureContext(slug, frontend, root), /entrada que não é/);
});

test("recusa documentos maiores que o limite", async t => {
  const { root, featureDir, save } = await fixture(t);
  await save(featureDir + "/v10.md", "A".repeat(100_001));
  await assert.rejects(loadFeatureContext(slug, frontend, root), /acima do limite/);
});

test("não trata arquivo comum como pasta de contexto", async t => {
  const { root, featureDir, save } = await fixture(t);
  await save(featureDir + "/contexto", "Não é um diretório");
  await assert.rejects(loadFeatureContext(slug, frontend, root), /entrada que não é/);
});
