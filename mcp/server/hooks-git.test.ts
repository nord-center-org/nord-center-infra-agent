import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";
import { argumentosCommit } from "./hooks-git.js";

const MODELOS = path.join(INFRA_ROOT, "templates", "githooks");
const BASH = "/bin/bash";

/** PATH com git, coreutils e, opcionalmente, um gitleaks falso que sai com o código pedido. */
function pathFalso(codigoGitleaks?: number): string {
  const pasta = mkdtempSync(path.join(tmpdir(), "bin-"));
  for (const ferramenta of ["git", "timeout", "cat", "tr", "grep", "jq", "node", "dirname", "env", "mktemp", "rm", "bash", "sh"]) {
    // Prefere o binário do sistema: wrappers no PATH do ambiente podem depender de outras variáveis.
    const doSistema = ["/usr/bin", "/bin"].map(p => path.join(p, ferramenta)).find(p => existsSync(p));
    const origem = doSistema ?? spawnSync("sh", ["-c", `command -v ${ferramenta}`], { encoding: "utf8" }).stdout.trim();
    if (origem) execFileSync("ln", ["-s", origem, path.join(pasta, ferramenta)]);
  }
  if (codigoGitleaks !== undefined) {
    writeFileSync(path.join(pasta, "gitleaks"), `#!/bin/sh\nexit ${codigoGitleaks}\n`);
    chmodSync(path.join(pasta, "gitleaks"), 0o755);
  }
  return pasta;
}

function repoTemporario(): string {
  const raiz = mkdtempSync(path.join(tmpdir(), "hooks-"));
  const git = (...args: string[]) => execFileSync("git", args, { cwd: raiz });
  git("init", "-q", "-b", "chore-teste");
  git("config", "user.email", "teste@example.com");
  git("config", "user.name", "Teste");
  writeFileSync(path.join(raiz, "a.txt"), "a\n");
  git("add", "a.txt");
  return raiz;
}

function rodar(script: string, cwd: string, PATH: string, entrada = "", args: string[] = []) {
  return spawnSync(BASH, [path.join(MODELOS, script), ...args], { cwd, input: entrada, encoding: "utf8", env: { PATH, HOME: cwd } });
}

test("argumentosCommit força os hooks versionados quando .githooks/ existe", () => {
  const raiz = mkdtempSync(path.join(tmpdir(), "mcp-"));
  assert.deepEqual(argumentosCommit(raiz, "msg", ["a.ts"]), ["commit", "--only", "-m", "msg", "--", "a.ts"]);
  mkdirSync(path.join(raiz, ".githooks"));
  assert.deepEqual(argumentosCommit(raiz, "msg", ["a.ts"]).slice(0, 3), ["-c", "core.hooksPath=.githooks", "commit"]);
});

test("argumentosCommit recusa --no-verify e -n", () => {
  const raiz = mkdtempSync(path.join(tmpdir(), "mcp-"));
  for (const valor of ["--no-verify", "-n", "-an"]) {
    assert.throws(() => argumentosCommit(raiz, "msg", [valor]), /pula os hooks/);
    assert.throws(() => argumentosCommit(raiz, valor, ["a.ts"]), /pula os hooks/);
  }
  assert.doesNotThrow(() => argumentosCommit(raiz, "corrige -n no texto", ["no-verify.md"]));
});

test("pre-commit bloqueia sem o Gitleaks (falha fechada)", () => {
  const r = rodar("pre-commit", repoTemporario(), pathFalso());
  assert.equal(r.status, 1);
  assert.match(r.stderr, /Gitleaks não instalado/);
});

test("pre-commit bloqueia quando o Gitleaks acha segredo, falha ou passa do tempo", () => {
  const raiz = repoTemporario();
  assert.match(rodar("pre-commit", raiz, pathFalso(1)).stderr, /possível segredo/);
  assert.match(rodar("pre-commit", raiz, pathFalso(2)).stderr, /falhou \(código 2\)/);
  assert.match(rodar("pre-commit", raiz, pathFalso(124)).stderr, /passou de/);
  assert.equal(rodar("pre-commit", raiz, pathFalso(0)).status, 0);
});

/** Repositório com ESLint falso que lê o stdin e reprova o texto RUIM. */
function repoComEslint(): string {
  const raiz = repoTemporario();
  writeFileSync(path.join(raiz, "package.json"), '{"devDependencies":{"eslint":"9"}}');
  mkdirSync(path.join(raiz, "node_modules", ".bin"), { recursive: true });
  const eslint = path.join(raiz, "node_modules", ".bin", "eslint");
  writeFileSync(eslint, "#!/bin/sh\nif grep -q RUIM; then echo ruim >&2; exit 1; fi\n");
  chmodSync(eslint, 0o755);
  return raiz;
}

test("pre-commit: o ESLint lê a versão staged, nos dois sentidos do staging parcial", () => {
  const raiz = repoComEslint();
  writeFileSync(path.join(raiz, "x.ts"), "const ok = 1;\n");
  execFileSync("git", ["add", "x.ts"], { cwd: raiz });
  writeFileSync(path.join(raiz, "x.ts"), "RUIM\n");
  const bom = rodar("pre-commit", raiz, pathFalso(0));
  assert.equal(bom.status, 0, `staged bom, cópia ruim: passa (${bom.stderr})`);
  execFileSync("git", ["add", "x.ts"], { cwd: raiz });
  writeFileSync(path.join(raiz, "x.ts"), "const ok = 1;\n");
  const r = rodar("pre-commit", raiz, pathFalso(0));
  assert.equal(r.status, 1, "staged ruim, cópia boa: bloqueia");
  assert.match(r.stderr, /versão staged de x\.ts/);
});

test("pre-commit: falha ao listar os staged bloqueia em vez de parecer lista vazia", () => {
  const raiz = repoComEslint();
  writeFileSync(path.join(raiz, "x.ts"), "RUIM\n");
  execFileSync("git", ["add", "x.ts"], { cwd: raiz });
  const bin = pathFalso(0);
  const gitReal = execFileSync("sh", ["-c", "command -v git"], { encoding: "utf8" }).trim();
  unlinkSync(path.join(bin, "git"));
  writeFileSync(path.join(bin, "git"), `#!/bin/sh\n[ "$1" = diff ] && exit 128\nexec ${gitReal} "$@"\n`);
  chmodSync(path.join(bin, "git"), 0o755);
  const r = rodar("pre-commit", raiz, bin);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /não consegui listar/);
});

test("integração: git commit de verdade com os argumentos do MCP roda o hook, mesmo com hooksPath trocado no clone", () => {
  const raiz = repoTemporario();
  mkdirSync(path.join(raiz, ".githooks"));
  execFileSync("cp", [path.join(MODELOS, "pre-commit"), path.join(raiz, ".githooks", "pre-commit")]);
  execFileSync("git", ["config", "core.hooksPath", "/dev/null"], { cwd: raiz });
  const commit = (codigo: number) => spawnSync("git", argumentosCommit(raiz, "teste", ["a.txt"]), { cwd: raiz, encoding: "utf8", env: { PATH: pathFalso(codigo), HOME: raiz } });
  const bloqueado = commit(1);
  assert.notEqual(bloqueado.status, 0);
  assert.match(bloqueado.stderr, /possível segredo/);
  assert.equal(spawnSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: raiz }).status, 128, "nenhum commit criado");
  assert.equal(commit(0).status, 0);
  assert.equal(spawnSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: raiz }).status, 0);
});

test("pre-push recusa develop, master e main e exige a base", () => {
  const raiz = repoTemporario();
  execFileSync("git", ["commit", "-q", "-m", "a"], { cwd: raiz });
  const sha = execFileSync("git", ["rev-parse", "HEAD"], { cwd: raiz, encoding: "utf8" }).trim();
  const zero = "0".repeat(40);
  for (const branch of ["develop", "master", "main"]) {
    const r = rodar("pre-push", raiz, pathFalso(0), `refs/heads/x ${sha} refs/heads/${branch} ${zero}\n`, ["origin"]);
    assert.equal(r.status, 1);
    assert.match(r.stderr, new RegExp(`push direto em ${branch}`));
  }
  const r = rodar("pre-push", raiz, pathFalso(0), `refs/heads/x ${sha} refs/heads/chore-x ${zero}\n`, ["origin"]);
  assert.match(r.stderr, /base origin\/develop não encontrada/);
});

const comandoBloqueado = (comando: string, cwd = repoTemporario()) =>
  rodar("bloquear-git.sh", cwd, pathFalso(), JSON.stringify({ tool_name: "Bash", tool_input: { command: comando } }));

test("bloquear-git bloqueia com código 2 o que pula hooks ou força push", () => {
  for (const comando of [
    "git commit --no-verify -m x",
    "git commit -n -m x",
    "git -C repo commit -anm x",
    "git push --no-verify origin chore-x",
    "git push origin develop",
    "git push origin HEAD:master",
    "git push -u origin refs/heads/main",
    "git push --force origin chore-x",
    "git push -f origin chore-x",
    "git push --force-with-lease origin chore-x",
    "git push origin +chore-x",
    "git config core.hooksPath /dev/null",
    "git -c core.hooksPath=/tmp commit -m x",
    "git push origin chore-x && git push --force origin chore-x",
    "git status; git push origin develop",
    "git push origin chore-x | cat\ngit push -f origin chore-x",
  ]) {
    const r = comandoBloqueado(comando);
    assert.equal(r.status, 2, `${comando}: ${r.stderr}`);
  }
});

test("bloquear-git libera o fluxo normal", () => {
  for (const comando of ["git status", "git commit -m 'msg' -- a.ts", "git commit --amend --no-edit", "git push -u origin chore-spec-01-develop-x", "git push --follow-tags origin chore-x", "ls"]) {
    const r = comandoBloqueado(comando);
    assert.equal(r.status, 0, `${comando}: ${r.stderr}`);
  }
});

test("bloquear-git bloqueia push estando em develop", () => {
  const raiz = repoTemporario();
  execFileSync("git", ["commit", "-q", "-m", "a"], { cwd: raiz });
  execFileSync("git", ["checkout", "-q", "-b", "develop"], { cwd: raiz });
  assert.equal(comandoBloqueado("git push", raiz).status, 2);
});

test("bloquear-git confere a branch do repositório escolhido por git -C", () => {
  const emDevelop = repoTemporario();
  execFileSync("git", ["commit", "-q", "-m", "a"], { cwd: emDevelop });
  execFileSync("git", ["checkout", "-q", "-b", "develop"], { cwd: emDevelop });
  const emTrabalho = repoTemporario();
  execFileSync("git", ["commit", "-q", "-m", "a"], { cwd: emTrabalho });
  assert.equal(comandoBloqueado(`git -C ${emTrabalho} push -u origin chore-teste`, emDevelop).status, 0);
  assert.equal(comandoBloqueado(`git -C "${emDevelop}" push`, emTrabalho).status, 2);
  assert.equal(comandoBloqueado(`git -c user.name=x -C ${emDevelop} push`, emTrabalho).status, 2);
});

test("bloquear-git falha fechado com entrada inválida", () => {
  const r = rodar("bloquear-git.sh", repoTemporario(), pathFalso(), "não é json");
  assert.equal(r.status, 2);
});

test("as cópias da própria infra são idênticas aos modelos", async () => {
  const { readFileSync } = await import("node:fs");
  for (const [modelo, copia] of [["pre-commit", ".githooks/pre-commit"], ["pre-push", ".githooks/pre-push"], ["instalar-hooks.sh", "scripts/instalar-hooks.sh"], ["bloquear-git.sh", ".claude/hooks/bloquear-git.sh"], ["settings.json", ".claude/settings.json"]]) {
    assert.equal(readFileSync(path.join(INFRA_ROOT, copia), "utf8"), readFileSync(path.join(MODELOS, modelo), "utf8"), copia);
  }
});
