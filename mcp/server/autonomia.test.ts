import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { carregarAutonomia, lerAutonomia, maeDaParte, podeMesclar, type ConfigAutonomia } from "./autonomia.js";

const config = (padrao: 0 | 1 | 2 | 3, projetos: Record<string, 0 | 1 | 2 | 3> = {}): ConfigAutonomia => ({ padrao, projetos, historico: [] });

test("maeDaParte reconhece só o sufixo de 3 dígitos", () => {
  assert.equal(maeDaParte("feature-login-001"), "feature-login");
  assert.equal(maeDaParte("feature-login-v2-012"), "feature-login-v2");
  assert.equal(maeDaParte("feature-login-v2"), null);
  assert.equal(maeDaParte("feature-login-01"), null);
});

test("nível 0 nunca mescla", () => {
  for (const [base, head] of [["develop", "chore-x"], ["feature-a", "feature-a-001"], ["develop", "docs-y"]]) {
    const d = podeMesclar(config(0), "nord-tool-backend", base, head);
    assert.equal(d.permitido, false);
    assert.equal(d.aguardando, "confirmação humana");
  }
});

test("nível 1 só mescla parte na própria mãe", () => {
  const c = config(1);
  assert.equal(podeMesclar(c, "p", "feature-a", "feature-a-001").permitido, true);
  assert.equal(podeMesclar(c, "p", "feature-b", "feature-a-001").permitido, false, "parte de outra mãe");
  assert.equal(podeMesclar(c, "p", "develop", "feature-a").permitido, false, "mãe para develop");
  assert.equal(podeMesclar(c, "p", "develop", "docs-x").permitido, false, "docs só no nível 2");
});

test("nível 2 também mescla docs-, test- e chore- em develop", () => {
  const c = config(2);
  for (const head of ["docs-x", "test-y", "chore-z"]) assert.equal(podeMesclar(c, "p", "develop", head).permitido, true, head);
  assert.equal(podeMesclar(c, "p", "develop", "feature-a").permitido, false);
  assert.equal(podeMesclar(c, "p", "develop", "fix-a").permitido, false);
});

test("nível 3 também mescla feature-, fix- e refactor- em develop", () => {
  const c = config(3);
  for (const head of ["docs-x", "test-y", "chore-z", "feature-a", "fix-b", "refactor-c"]) {
    assert.equal(podeMesclar(c, "p", "develop", head).permitido, true, head);
  }
  assert.equal(podeMesclar(c, "p", "develop", "hotfix-a").permitido, false, "prefixo fora da lista");
  assert.equal(podeMesclar(c, "p", "feature-a", "feature-a-001").permitido, true, "parte na mãe");
  assert.equal(podeMesclar(config(2), "p", "develop", "feature-a").permitido, false, "nível 2 não mescla feature-");
});

test("master e main nunca, em nenhum nível", () => {
  for (const nivel of [0, 1, 2, 3] as const) {
    for (const base of ["master", "main"]) assert.equal(podeMesclar(config(nivel), "p", base, "docs-x").permitido, false);
  }
});

test("o nível do projeto vence o padrão", () => {
  const c = config(0, { "nord-tool-frontend": 2 });
  assert.equal(podeMesclar(c, "nord-tool-frontend", "develop", "docs-x").permitido, true);
  assert.equal(podeMesclar(c, "nord-tool-backend", "develop", "docs-x").permitido, false);
});

test("configuração inválida ou ausente falha fechada no nível 0", () => {
  assert.throws(() => lerAutonomia('{"padrao": 4}'), /0, 1, 2 ou 3/);
  const dir = mkdtempSync(path.join(tmpdir(), "autonomia-"));
  assert.equal(carregarAutonomia(path.join(dir, "nao-existe.json")).padrao, 0);
  const invalido = path.join(dir, "invalido.json");
  writeFileSync(invalido, '{"padrao": 2, "projetos": {"x": 9}}');
  assert.deepEqual(carregarAutonomia(invalido), { padrao: 0, projetos: {}, historico: [] });
});

test("o config/autonomia.json versionado bate com a última mudança do histórico", () => {
  const c = carregarAutonomia();
  assert.equal(c.padrao, 0);
  assert.ok(c.historico.length > 0);
  for (const [projeto, nivel] of Object.entries(c.projetos)) {
    const ultima = [...c.historico].reverse().find((m) => m.projeto === projeto || m.projeto === "todos");
    assert.equal(nivel, ultima?.para, projeto);
  }
});
