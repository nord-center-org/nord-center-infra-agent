import { existsSync } from "node:fs";
import path from "node:path";

/** Pasta dos hooks versionados (SPEC-01 E04). */
export const PASTA_HOOKS = ".githooks";
/** Tempo do commit com hooks: Gitleaks e ESLint passam dos 15 s dos outros comandos. */
export const TEMPO_COMMIT_MS = 180_000;

const PULA_HOOKS = /^(--no-verify|-[a-zA-Z]*n[a-zA-Z]*)$/;

/**
 * Monta os argumentos do `git commit` do MCP. Com `.githooks/` no projeto, força os hooks
 * versionados (`-c core.hooksPath=.githooks`) mesmo que o clone aponte para outro lugar.
 * Recusa qualquer argumento que pule os hooks (`--no-verify`, `-n`).
 */
export function argumentosCommit(raiz: string, mensagem: string, arquivos: string[]): string[] {
  for (const valor of [mensagem, ...arquivos]) {
    if (PULA_HOOKS.test(valor.trim())) throw new Error(`Commit recusado: '${valor.trim()}' pula os hooks (SPEC-01 E04).`);
  }
  const hooks = existsSync(path.join(raiz, PASTA_HOOKS)) ? ["-c", `core.hooksPath=${PASTA_HOOKS}`] : [];
  return [...hooks, "commit", "--only", "-m", mensagem, "--", ...arquivos];
}
