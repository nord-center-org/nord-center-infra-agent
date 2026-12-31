import { constants } from "node:fs";
import { lstat, open, readdir, realpath } from "node:fs/promises";
import path from "node:path";
import { INFRA_ROOT, PROJECT_NAMES, type ProjectName } from "./projects.js";

export const FEATURE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VERSION_FILE = /^v([1-9]\d*)\.md$/;
const COLLECTION_FILE = /^[a-z0-9]+(?:-[a-z0-9]+)*\.postman_collection\.json$/;
/** Limite do contexto de uma feature; o do projeto subiu para 120 mil (ADR-021), este fica em 100 mil. */
const MAX_CONTEXT_CHARS = 100_000;
const MAX_FILE_BYTES = MAX_CONTEXT_CHARS * 4;

function inside(root: string, file: string) {
  const rel = path.relative(root, file);
  return rel !== "" && rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
}

async function entry(parent: string, name: string, kind: "file" | "directory") {
  const candidate = path.join(parent, name);
  const stat = await lstat(candidate).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return undefined;
    throw error;
  });
  if (!stat) return null;
  const resolved = await realpath(candidate);
  if ((kind === "file" ? !stat.isFile() : !stat.isDirectory()) || !inside(parent, resolved)) {
    throw new Error("O catálogo contém uma entrada que não é um arquivo ou diretório permitido.");
  }
  return resolved;
}

async function markdown(parent: string, name: string, relative: string) {
  const file = await entry(parent, name, "file");
  if (!file) return null;
  const handle = await open(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const stat = await handle.stat();
    if (!stat.isFile() || stat.size > MAX_FILE_BYTES) throw new Error("Documento de feature acima do limite ou inválido.");
    const content = await handle.readFile("utf8");
    if (content.length > MAX_CONTEXT_CHARS) throw new Error("Documento de feature acima do limite.");
    return { path: relative, content };
  } finally {
    await handle.close();
  }
}

function catalogHas(source: string, slug: string) {
  // Apenas a tabela principal e links para a ficha correspondente. Texto e
  // links de outras seções não transformam uma pasta em feature publicada.
  const lines = source.split(/\r?\n/);
  const table = lines.findIndex(line => /^\|\s*Feature\s*\|\s*Slug\s*\|/.test(line));
  if (table < 0) return false;
  const link = "[" + String.fromCharCode(96) + slug + String.fromCharCode(96) + "](" + slug + "/README.md)";
  for (let i = table + 2; i < lines.length && /^\|/.test(lines[i]); i++) {
    if (lines[i].split("|")[2]?.trim() === link) return true;
  }
  return false;
}

export async function loadFeatureContext(slug: string, project: ProjectName, infraRoot = INFRA_ROOT) {
  if (slug.length > 80 || !FEATURE_SLUG.test(slug)) throw new Error("Slug de feature inválido.");
  if (!PROJECT_NAMES.includes(project)) throw new Error("Projeto de contexto inválido.");

  const root = await entry(await realpath(infraRoot), "features", "directory");
  if (!root) throw new Error("Catálogo de features indisponível.");
  const index = await markdown(root, "README.md", "features/README.md");
  if (!index || !catalogHas(index.content, slug)) throw new Error("Feature não encontrada no catálogo.");
  const folder = await entry(root, slug, "directory");
  if (!folder) throw new Error("Pasta da feature não encontrada.");
  const base = "features/" + slug;
  const names = await readdir(folder);
  const versions = names.flatMap(name => {
    const match = VERSION_FILE.exec(name);
    return match ? [{ name, number: BigInt(match[1]) }] : [];
  }).sort((a, b) => a.number > b.number ? -1 : a.number < b.number ? 1 : 0);
  const [latest] = versions;
  if (!latest) throw new Error("Feature sem versão publicada.");

  const ficha = await markdown(folder, "README.md", base + "/README.md");
  const versao = await markdown(folder, latest.name, base + "/" + latest.name);
  if (!ficha || !versao) throw new Error("Documentação publicada da feature incompleta.");
  const contextFolder = await entry(folder, "contexto", "directory");
  const contextName = project + ".md";
  const contexto = contextFolder ? await markdown(contextFolder, contextName, base + "/contexto/" + contextName) : null;
  const collectionFolder = await entry(folder, "collections", "directory");
  const collections = collectionFolder
    ? (await readdir(collectionFolder, { withFileTypes: true }))
      .filter(item => item.isFile() && COLLECTION_FILE.test(item.name))
      .map(item => item.name).sort()
    : [];
  const total = ficha.content.length + versao.content.length + (contexto?.content.length ?? 0) +
    collections.reduce((chars, name) => chars + name.length, 0);
  if (total > MAX_CONTEXT_CHARS) throw new Error("Contexto da feature acima do limite.");
  return { slug, project, ficha, versao, contexto, collections };
}
