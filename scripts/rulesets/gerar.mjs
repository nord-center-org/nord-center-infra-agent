#!/usr/bin/env node
// SPEC-01 E02: monta o ruleset de importação (Settings > Rules > Rulesets > Import a ruleset)
// a partir das regras comuns (config/rulesets/<branch>.json) e dos checks do repositório
// (config/rulesets/checks.json). Uso: node scripts/rulesets/gerar.mjs <repositório> <develop|master>
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const BRANCHES = ["develop", "master"];

export function lerJson(caminho) {
  return JSON.parse(readFileSync(join(RAIZ, caminho), "utf8"));
}

/** A branch do ruleset, tirada de conditions.ref_name.include (refs/heads/<branch>). */
export function branchDoRuleset(base) {
  const refs = base?.conditions?.ref_name?.include ?? [];
  if (refs.length !== 1 || !refs[0].startsWith("refs/heads/")) throw new Error("o ruleset precisa mirar exatamente uma branch");
  return refs[0].slice("refs/heads/".length);
}

/** Junta as regras comuns e os checks do repositório para a branch do ruleset num arquivo pronto para importar. */
export function montarRuleset(base, checks, repositorio) {
  const branch = branchDoRuleset(base);
  const lista = checks[repositorio]?.[branch];
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new Error(`sem checks obrigatórios para ${repositorio}/${branch} em config/rulesets/checks.json`);
  }
  if (Array.isArray(base.bypass_actors) && base.bypass_actors.length > 0) {
    throw new Error("a lista de bypass precisa ficar vazia (SPEC-01 P3)");
  }
  const { $comentario, ...ruleset } = base;
  return {
    ...ruleset,
    bypass_actors: [],
    rules: [
      ...ruleset.rules,
      {
        type: "required_status_checks",
        parameters: {
          strict_required_status_checks_policy: false,
          do_not_enforce_on_create: false,
          required_status_checks: lista.map(context => ({ context })),
        },
      },
    ],
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [repositorio, branch] = process.argv.slice(2);
  if (!repositorio || !BRANCHES.includes(branch)) {
    console.error("Uso: node scripts/rulesets/gerar.mjs <repositório> <develop|master>");
    process.exit(2);
  }
  try {
    const ruleset = montarRuleset(lerJson(`config/rulesets/${branch}.json`), lerJson("config/rulesets/checks.json"), repositorio);
    process.stdout.write(JSON.stringify(ruleset, null, 2) + "\n");
  } catch (erro) {
    console.error(erro.message);
    process.exit(1);
  }
}
