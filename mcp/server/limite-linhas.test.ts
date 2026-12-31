import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";
import { ARQUIVO_LIMITE, CONFIG_PADRAO, avaliarLimite, carregarConfigLimite, contarLinhas, descricaoComComando, lerConfigLimite, naoConta, padroesNaoContam } from "./limite-linhas.js";
import { isAllowedPullBase, isPartBranch } from "./branches.js";
import { execucoesVigentes } from "./execucoes.js";

const SCRIPT = path.join(INFRA_ROOT, "templates", "limite-linhas", "limite-linhas.sh");
const config = lerConfigLimite(readFileSync(ARQUIVO_LIMITE, "utf8"));
const linhas = (n: number) => Array.from({ length: n }, (_, i) => `linha ${i}`).join("\n") + "\n";

test("a configuração versionada segue a D1 e a P4", () => {
  assert.equal(config.limite, 500);
  assert.deepEqual(config.repositorios.sort(), ["nord-tool-backend", "nord-tool-frontend", "nord-tool-scripts-sql"]);
  assert.equal(config.rotuloMecanico, "mecanico");
  assert.ok(!config.repositorios.includes("nord-center-infra-agent"), "a infra fica fora");
});

test("o modelo do script tem os mesmos padrões da configuração, na mesma ordem", () => {
  const script = readFileSync(SCRIPT, "utf8");
  const bloco = /NAO_CONTAM=\(\n([\s\S]*?)\n\)/.exec(script)?.[1];
  assert.ok(bloco, "bloco NAO_CONTAM no script");
  const doScript = [...bloco.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(doScript, padroesNaoContam(config));
});

test("naoConta: sem barra compara o nome; com barra, o caminho desde a raiz", () => {
  const p = padroesNaoContam(config);
  for (const f of ["package-lock.json", "web/package-lock.json", "src-tauri/Cargo.lock", "README.md", "docs/x/y.md", "src/test/java/a/BTest.java", "src/a/b.test.ts", "DML/01.x_dml.sql", "dist/assets/a.js", "dados/a.csv"]) assert.equal(naoConta(f, p), true, f);
  for (const f of ["src/main/java/A.java", "src/a/b.ts", "DDL/01.x_ddl.sql", "MIGRACAO/caixinha/01.staging.sql", "a/dist/b.js", "testes.ts", "a.md.ts"]) assert.equal(naoConta(f, p), false, f);
});

test("contarLinhas soma inseridas e removidas só do que conta", () => {
  const c = contarLinhas([
    { filename: "src/a.ts", additions: 10, deletions: 5 },
    { filename: "package-lock.json", additions: 900, deletions: 900 },
    { filename: "src/b.ts", additions: 20, deletions: 0 },
  ], config);
  assert.equal(c.total, 35);
  assert.equal(c.foraDaConta, 1800);
  assert.deepEqual(c.contados.map((x) => x.arquivo), ["src/b.ts", "src/a.ts"]);
});

test("avaliarLimite: 500 passa, 501 é recusado, mecânico com comando passa, infra fica fora", () => {
  const arquivo = (n: number) => [{ filename: "src/a.ts", additions: n, deletions: 0 }];
  assert.equal(avaliarLimite(config, "nord-tool-backend", arquivo(500)).permitido, true);
  const recusado = avaliarLimite(config, "nord-tool-backend", arquivo(501));
  assert.equal(recusado.permitido, false);
  assert.match(recusado.motivo, /501 linhas/);
  assert.equal(avaliarLimite(config, "nord-tool-frontend", arquivo(501), "  ").permitido, false, "comando em branco não vale");
  assert.equal(avaliarLimite(config, "nord-tool-frontend", arquivo(5000), "npx prettier --write src").permitido, true);
  assert.equal(avaliarLimite(config, "nord-center-infra-agent", arquivo(5000)).aplica, false);
});

test("configuração ausente ou inválida mantém o limite (falha fechada)", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "limite-"));
  assert.deepEqual(carregarConfigLimite(path.join(dir, "nao-existe.json")), CONFIG_PADRAO);
  const invalido = path.join(dir, "invalido.json");
  writeFileSync(invalido, JSON.stringify({ limite: 0, repositorios: [], rotuloMecanico: "mecanico" }));
  assert.deepEqual(carregarConfigLimite(invalido), CONFIG_PADRAO);
  assert.throws(() => lerConfigLimite(JSON.stringify({ ...config, naoContam: { x: ["$(rm -rf /)"] } })), /naoContam.x/);
});

test("descricaoComComando acrescenta a linha uma vez só", () => {
  assert.equal(descricaoComComando("", "npm run format"), "Comando: npm run format\n");
  assert.equal(descricaoComComando("Resumo", "npm run format"), "Resumo\n\nComando: npm run format\n");
  assert.equal(descricaoComComando("Resumo\nComando: x", "y"), "Resumo\nComando: x");
});

test("isPartBranch e isAllowedPullBase", () => {
  assert.equal(isPartBranch("feature-login-001"), true);
  assert.equal(isPartBranch("feature-login-v2-012"), true);
  assert.equal(isPartBranch("feature-login"), false);
  assert.equal(isPartBranch("chore-001"), false, "a mãe precisa ter slug");
  assert.equal(isAllowedPullBase("feature-login-001", "feature-login"), true);
  assert.equal(isAllowedPullBase("feature-login-001", "feature-outra"), false);
  assert.equal(isAllowedPullBase("feature-login", "develop"), true);
  assert.equal(isAllowedPullBase("feature-login", "master"), false);
});

// Aceite do script num repositório temporário (precisa de git e bash, como no CI).
function repo() {
  const dir = mkdtempSync(path.join(tmpdir(), "limite-git-"));
  const git = (...args: string[]) => execFileSync("git", ["-c", "user.name=teste", "-c", "user.email=teste@example.invalid", ...args], { cwd: dir });
  git("init", "-q", "-b", "develop");
  git("commit", "-q", "--allow-empty", "-m", "base");
  git("checkout", "-q", "-b", "feature-x-001");
  const escrever = (arquivo: string, n: number) => { mkdirSync(path.dirname(path.join(dir, arquivo)), { recursive: true }); writeFileSync(path.join(dir, arquivo), linhas(n)); };
  const commit = () => { git("add", "-A"); git("commit", "-q", "-m", "parte"); };
  const rodar = (env: Record<string, string> = {}) => spawnSync("bash", [SCRIPT, "develop"], { cwd: dir, env: { ...process.env, ...env }, encoding: "utf8" });
  return { escrever, commit, rodar };
}

test("script: 501 linhas de código falham; lockfile, teste, carga SQL e Markdown não contam", () => {
  const r = repo();
  r.escrever("src/a.ts", 300);
  r.escrever("src/b c.ts", 200);
  r.escrever("package-lock.json", 5000);
  r.escrever("src/test/java/ATest.java", 900);
  r.escrever("DML/01.x_dml.sql", 900);
  r.escrever("docs/guia.md", 900);
  r.commit();
  const ok = r.rodar();
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /500 contadas de 500/);
  r.escrever("src/c.ts", 1);
  r.commit();
  const falha = r.rodar();
  assert.equal(falha.status, 1);
  assert.match(falha.stdout, /501 contadas/);
  assert.equal(r.rodar({ MECANICO: "true" }).status, 1, "mecânico sem comando");
  assert.equal(r.rodar({ MECANICO: "true", COMANDO: "npx prettier --write src" }).status, 0);
});

test("script: base inexistente ou limite inválido falham fechado (saída 2)", () => {
  const r = repo();
  r.escrever("src/a.ts", 1);
  r.commit();
  const semBase = spawnSync("bash", [SCRIPT, "nao-existe"], { cwd: path.dirname(SCRIPT), encoding: "utf8" });
  assert.equal(semBase.status, 2);
  assert.equal(r.rodar({ LIMITE_LINHAS: "abc" }).status, 2);
});

test("descricaoComComando preenche o Comando: vazio em vez de aceitar a seção seguinte", () => {
  assert.equal(descricaoComComando("Resumo\nComando:\n## Testes", "npm run format"), "Resumo\nComando: npm run format\n## Testes");
});

test("execucoesVigentes ignora a execução cancelada que outra do mesmo workflow substituiu", () => {
  const runs = [
    { id: 1, name: "Limite de linhas", status: "completed", conclusion: "cancelled", workflow_id: 10 },
    { id: 3, name: "Limite de linhas", status: "completed", conclusion: "success", workflow_id: 10 },
    { id: 2, name: "Pipeline", status: "completed", conclusion: "success", workflow_id: 20 },
  ];
  assert.deepEqual(execucoesVigentes(runs).map((r) => r.id), [3, 2]);
  const falhaRecente = [{ ...runs[1], id: 1 }, { ...runs[0], id: 3, conclusion: "failure" }];
  assert.deepEqual(execucoesVigentes(falhaRecente).map((r) => r.conclusion), ["failure"], "a mais recente vale, mesmo reprovada");
});

test("script: na mãe, os squashes das partes não contam de novo; os commits diretos contam", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "limite-mae-"));
  const git = (...args: string[]) => execFileSync("git", ["-c", "user.name=teste", "-c", "user.email=teste@example.invalid", ...args], { cwd: dir, encoding: "utf8" }).trim();
  const escrever = (arquivo: string, n: number) => writeFileSync(path.join(dir, arquivo), linhas(n));
  git("init", "-q", "-b", "develop");
  git("commit", "-q", "--allow-empty", "-m", "base");
  git("checkout", "-q", "-b", "feature-x");
  const partes: string[] = [];
  for (const nome of ["a.ts", "b.ts"]) {
    escrever(nome, 300);
    git("add", "-A");
    git("commit", "-q", "-m", `squash de ${nome}`);
    partes.push(git("rev-parse", "HEAD"));
  }
  const rodar = (env: Record<string, string>) => spawnSync("bash", [SCRIPT, "develop"], { cwd: dir, env: { ...process.env, ...env }, encoding: "utf8" });
  assert.equal(rodar({}).status, 1, "600 linhas sem saber das partes");
  assert.equal(rodar({ COMMITS_PARTES: partes.join("\n") }).status, 0);
  escrever("c.ts", 501);
  git("add", "-A");
  git("commit", "-q", "-m", "direto na mãe");
  const direto = rodar({ COMMITS_PARTES: partes.join(" ") });
  assert.equal(direto.status, 1, "commit direto na mãe acima do limite");
  assert.match(direto.stdout, /501 contadas/);
});

test("script: na mãe, partes mescladas por merge commit também não contam de novo", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "limite-mae-merge-"));
  const git = (...args: string[]) => execFileSync("git", ["-c", "user.name=teste", "-c", "user.email=teste@example.invalid", ...args], { cwd: dir, encoding: "utf8" }).trim();
  const escrever = (arquivo: string, n: number) => writeFileSync(path.join(dir, arquivo), linhas(n));
  git("init", "-q", "-b", "develop");
  git("commit", "-q", "--allow-empty", "-m", "base");
  git("checkout", "-q", "-b", "feature-x");
  const merges: string[] = [];
  for (const [parte, nome] of [["feature-x-001", "a.ts"], ["feature-x-002", "b.ts"]]) {
    git("checkout", "-q", "-b", parte, "feature-x");
    escrever(nome, 300);
    git("add", "-A");
    git("commit", "-q", "-m", `parte ${nome}`);
    git("checkout", "-q", "feature-x");
    git("merge", "-q", "--no-ff", "-m", `Merge ${parte}`, parte);
    merges.push(git("rev-parse", "HEAD"));
  }
  const rodar = (env: Record<string, string>) => spawnSync("bash", [SCRIPT, "develop"], { cwd: dir, env: { ...process.env, ...env }, encoding: "utf8" });
  assert.equal(rodar({}).status, 1, "600 linhas sem saber das partes");
  const ok = rodar({ COMMITS_PARTES: merges.join("\n") });
  assert.equal(ok.status, 0, ok.stdout + ok.stderr);
  assert.match(ok.stdout, /0 contadas de 500/);
  escrever("c.ts", 501);
  git("add", "-A");
  git("commit", "-q", "-m", "direto na mãe");
  const direto = rodar({ COMMITS_PARTES: merges.join(" ") });
  assert.equal(direto.status, 1, "commit direto na mãe acima do limite");
  assert.match(direto.stdout, /501 contadas/);
});
