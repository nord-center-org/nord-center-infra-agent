// SPEC-02 E07: confere as travas de segurança e de custo do modelo revisao-ia.yml.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const texto = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "revisao-ia.yml"), "utf8");
const semComentarios = texto.split("\n").filter((linha) => !linha.trimStart().startsWith("#")).join("\n");

test("só roda em pull_request, nunca em pull_request_target (D9)", () => {
  assert.match(semComentarios, /^on:\n {2}pull_request:\n/m);
  assert.doesNotMatch(semComentarios, /pull_request_target/);
});

test("permissões mínimas: lê o código e comenta, sem push", () => {
  const bloco = /^permissions:\n((?: {2}.+\n)+)/m.exec(semComentarios)?.[1] ?? "";
  assert.deepEqual(bloco.trim().split("\n").map((l) => l.trim()).sort(), ["contents: read", "pull-requests: write"]);
  assert.doesNotMatch(semComentarios, /contents: write/);
  assert.match(semComentarios, /github_token: \$\{\{ secrets\.GITHUB_TOKEN \}\}/);
});

test("não roda em rascunho, em PR mecânico nem em PR de fork", () => {
  assert.match(semComentarios, /github\.event\.pull_request\.draft == false/);
  assert.match(semComentarios, /!contains\(github\.event\.pull_request\.labels\.\*\.name, 'mecanico'\)/);
  assert.match(semComentarios, /github\.event\.pull_request\.head\.repo\.full_name == github\.repository/);
});

test("limita turnos, tempo e ferramentas, e segue o Revisor da E01", () => {
  assert.match(semComentarios, /--max-turns \d+/);
  assert.match(semComentarios, /timeout-minutes: \d+/);
  assert.match(semComentarios, /--allowedTools "[^"]+"/);
  assert.doesNotMatch(/--allowedTools "([^"]+)"/.exec(semComentarios)[1], /\b(Edit|Write|git push)\b/);
  // --allowedTools só dispensa a pergunta; quem limita o que existe é --tools (CLI do Claude Code).
  assert.deepEqual(/--tools "([^"]+)"/.exec(semComentarios)?.[1].split(","), ["Read", "Grep", "Glob", "Bash"]);
  assert.match(semComentarios, /--disallowedTools "Edit,Write,mcp__\*"/);
  assert.match(semComentarios, /gh pr view [^`]*--json title,body,files/);
  assert.match(semComentarios, /\.claude\/agents\/revisor\.md/);
  for (const eixo of ["Corretude", "Segurança", "Testes", "Steerings", "Desempenho", "Legibilidade"]) assert.match(semComentarios, new RegExp(eixo));
});
