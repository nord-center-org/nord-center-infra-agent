// Gera agents/schema/<nome>.json a partir de mcp/server/saida-agente.ts (SPEC-02 E02). Rode depois de npm run build:
//   node scripts/exportar-schemas.mjs            grava os arquivos
//   node scripts/exportar-schemas.mjs --verificar sai com 1 se os arquivos estiverem diferentes do código
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { jsonSchemas } from "../dist/server/saida-agente.js";

const pasta = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "agents", "schema");
const verificar = process.argv.includes("--verificar");
const diferentes = [];
mkdirSync(pasta, { recursive: true });
for (const [nome, schema] of Object.entries(jsonSchemas())) {
  const arquivo = path.join(pasta, `${nome}.json`);
  const texto = `${JSON.stringify(schema, null, 2)}\n`;
  if (verificar) { if (!existsSync(arquivo) || readFileSync(arquivo, "utf8") !== texto) diferentes.push(`agents/schema/${nome}.json`); }
  else writeFileSync(arquivo, texto);
}
if (diferentes.length) { console.error(`JSON Schema fora do código (rode node scripts/exportar-schemas.mjs):\n${diferentes.join("\n")}`); process.exitCode = 1; }
else console.log(verificar ? "JSON Schemas iguais ao código." : `JSON Schemas gravados em ${pasta}.`);
