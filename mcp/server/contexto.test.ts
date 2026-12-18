import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_CONTEXT_CHARS, ehSobDemanda, lerDocumentoSobDemanda, loadProjectContext } from "./contexto.js";
import type { ProjectName } from "./projects.js";

const PROJETOS: ProjectName[] = ["nord-tool-backend", "nord-tool-frontend", "nord-tool-scripts-sql"];

test("references/ e padroes/ são sob demanda; o resto vai inteiro", () => {
  assert.ok(ehSobDemanda("steering/nord-tool-backend/padroes/controller.md"));
  assert.ok(ehSobDemanda("skills/nord-tool-frontend/criacao-avatares/references/piloto.md"));
  assert.ok(!ehSobDemanda("steering/nord-tool-backend/testing.md"));
  assert.ok(!ehSobDemanda("skills/nord-tool-frontend/criacao-avatares/SKILL.md"));
  assert.ok(!ehSobDemanda("steering/nord-tool-backend/padroes.md"));
});

for (const projeto of PROJETOS) {
  test(`o contexto de ${projeto} cabe no limite e não repete os documentos sob demanda`, async () => {
    const contexto = await loadProjectContext(projeto);
    assert.ok(contexto.totalCharacters <= MAX_CONTEXT_CHARS, `${contexto.totalCharacters} caracteres`);
    assert.ok(contexto.documents.every(documento => !ehSobDemanda(documento.path)));
    assert.ok(contexto.sobDemanda.every(item => ehSobDemanda(item.path) && item.titulo && item.caracteres > 0));
  });
}

test("os padrões por tipo de classe do backend e do front aparecem no índice", async () => {
  const esperados: Array<[ProjectName, string[]]> = [
    ["nord-tool-backend", ["controller", "form", "dto", "domain", "repository", "service", "exception", "mapper"]],
    ["nord-tool-frontend", ["page", "componente", "service", "util"]],
  ];
  for (const [projeto, nomes] of esperados) {
    const { sobDemanda } = await loadProjectContext(projeto);
    for (const nome of nomes) {
      assert.ok(sobDemanda.some(item => item.path === `steering/${projeto}/padroes/${nome}.md`), `${projeto}: ${nome}.md`);
    }
  }
});

test("get_project_document lê um item do índice e recusa o que está fora dele", async () => {
  const { sobDemanda } = await loadProjectContext("nord-tool-backend");
  const lido = await lerDocumentoSobDemanda("nord-tool-backend", sobDemanda[0].path);
  assert.equal(lido.content.length, sobDemanda[0].caracteres);
  for (const caminho of [
    "steering/nord-tool-backend/testing.md",
    "steering/nord-tool-frontend/padroes/page.md",
    "steering/nord-tool-backend/padroes/../../../policies/permissions.md",
    "/etc/passwd",
  ]) {
    await assert.rejects(lerDocumentoSobDemanda("nord-tool-backend", caminho), /fora do índice sobDemanda/, caminho);
  }
});

test("todo item do índice sobDemanda pode ser lido, inclusive as referências das policies", async () => {
  for (const projeto of ["nord-tool-backend", "nord-tool-frontend", "nord-tool-scripts-sql"] as const) {
    const { sobDemanda } = await loadProjectContext(projeto);
    assert.ok(sobDemanda.some(item => item.path === "policies/references/credenciais.md"), `${projeto}: matriz de credenciais no índice`);
    for (const item of sobDemanda) {
      const documento = await lerDocumentoSobDemanda(projeto, item.path);
      assert.equal(documento.content.length, item.caracteres, `${projeto}: ${item.path}`);
    }
  }
});
