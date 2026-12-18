import { test } from "node:test";
import assert from "node:assert/strict";
import { lerJson, montarRuleset } from "./gerar.mjs";

const checks = lerJson("config/rulesets/checks.json");

for (const branch of ["develop", "master"]) {
  const base = lerJson(`config/rulesets/${branch}.json`);

  test(`${branch}: regras exigidas pela SPEC-01 E02`, () => {
    assert.equal(base.enforcement, "active");
    assert.deepEqual(base.conditions.ref_name.include, [`refs/heads/${branch}`]);
    assert.deepEqual(base.bypass_actors, []);
    const tipos = base.rules.map(r => r.type);
    assert.ok(tipos.includes("deletion"), "bloqueia exclusão");
    assert.ok(tipos.includes("non_fast_forward"), "bloqueia force push");
    const pr = base.rules.find(r => r.type === "pull_request").parameters;
    assert.equal(pr.required_approving_review_count, 1);
    assert.equal(pr.dismiss_stale_reviews_on_push, true);
    assert.equal(pr.require_last_push_approval, true);
    assert.deepEqual(pr.allowed_merge_methods, branch === "master" ? ["merge"] : ["squash"]);
  });

  for (const repositorio of ["nord-tool-backend", "nord-tool-frontend"]) {
    test(`${branch}/${repositorio}: o ruleset montado leva os checks do repositório`, () => {
      const ruleset = montarRuleset(base, checks, repositorio);
      assert.equal(ruleset.$comentario, undefined, "o comentário não vai para a importação");
      const status = ruleset.rules.find(r => r.type === "required_status_checks").parameters.required_status_checks;
      assert.deepEqual(status.map(s => s.context), checks[repositorio][branch]);
      if (branch === "develop") assert.ok(status.some(s => s.context === "Limite de linhas"), "develop exige o check da SPEC-01 E03");
      else assert.ok(!status.some(s => s.context === "Limite de linhas"), "master não exige: o workflow ignora PR para master e não roda no push");
    });
  }
}

test("master só exige checks que o commit de develop já carrega (push em develop)", () => {
  for (const repositorio of ["nord-tool-backend", "nord-tool-frontend"]) {
    const develop = new Set(checks[repositorio].develop);
    for (const nome of checks[repositorio].master) assert.ok(develop.has(nome), `${repositorio}: ${nome}`);
  }
});

test("repositório sem checks é recusado", () => {
  assert.throws(() => montarRuleset(lerJson("config/rulesets/develop.json"), checks, "nord-tool-scripts-sql"), /sem checks/);
});

test("bypass preenchido é recusado", () => {
  const base = { ...lerJson("config/rulesets/develop.json"), bypass_actors: [{ actor_id: 1, actor_type: "OrganizationAdmin", bypass_mode: "always" }] };
  assert.throws(() => montarRuleset(base, checks, "nord-tool-backend"), /bypass/);
});
