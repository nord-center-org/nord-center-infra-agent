import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { INFRA_ROOT, type ProjectName } from "./projects.js";

/** Limite do que vai inteiro em get_project_context. */
export const MAX_CONTEXT_CHARS = 100_000;

/**
 * Pastas lidas só quando a tarefa pede (SPEC-01 E08): `references/` das skills e `padroes/` das steerings.
 * Elas entram no contexto como índice (caminho, título e tamanho); o conteúdo vem de get_project_document.
 */
export const PASTAS_SOB_DEMANDA = ["references", "padroes"] as const;

export interface DocumentoSobDemanda { path: string; titulo: string; caracteres: number }

export async function markdownFiles(directory: string): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const files: string[] = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(entryPath));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) files.push(entryPath);
  }
  return files;
}

const relativo = (filePath: string) => path.relative(INFRA_ROOT, filePath).split(path.sep).join("/");

export function ehSobDemanda(caminhoRelativo: string): boolean {
  return caminhoRelativo.split("/").slice(0, -1).some(parte => (PASTAS_SOB_DEMANDA as readonly string[]).includes(parte));
}

function titulo(conteudo: string, caminho: string): string {
  return /^#\s+(.+)$/m.exec(conteudo)?.[1].trim() ?? path.posix.basename(caminho, ".md");
}

/** Steering e skills do projeto, cada caminho relativo à raiz da infra. */
async function arquivosDoProjeto(project: ProjectName): Promise<string[]> {
  return [
    ...await markdownFiles(path.join(INFRA_ROOT, "steering", project)),
    ...await markdownFiles(path.join(INFRA_ROOT, "skills", project)),
  ];
}

export async function loadProjectContext(project: ProjectName) {
  const profilePath = path.join(INFRA_ROOT, "projects", `${project}.md`);
  const comuns = [
    ...await markdownFiles(path.join(INFRA_ROOT, "policies")),
    path.join(INFRA_ROOT, "features", "README.md"),
    path.join(INFRA_ROOT, "specs", "todas-as-specs.md"),
    profilePath,
  ];
  const documents: Array<{ path: string; content: string }> = [];
  const sobDemanda: DocumentoSobDemanda[] = [];
  let totalChars = 0;

  for (const filePath of [...comuns, ...await arquivosDoProjeto(project)]) {
    const content = await readFile(filePath, "utf8");
    const relativePath = relativo(filePath);
    if (ehSobDemanda(relativePath)) {
      sobDemanda.push({ path: relativePath, titulo: titulo(content, relativePath), caracteres: content.length });
      continue;
    }
    totalChars += content.length;
    if (totalChars > MAX_CONTEXT_CHARS) {
      throw new Error(`O contexto de ${project} excede o limite de ${MAX_CONTEXT_CHARS} caracteres.`);
    }
    documents.push({ path: relativePath, content });
  }

  if (!documents.some((document) => document.path === `projects/${project}.md`)) {
    throw new Error(`Perfil do projeto não encontrado: projects/${project}.md`);
  }

  return { project, documents, totalCharacters: totalChars, sobDemanda };
}

/** Conteúdo de um documento do índice sobDemanda do projeto; qualquer outro caminho é recusado. */
export async function lerDocumentoSobDemanda(project: ProjectName, caminho: string): Promise<{ path: string; content: string }> {
  const candidatos = [...await markdownFiles(path.join(INFRA_ROOT, "policies")), ...await arquivosDoProjeto(project)];
  const permitidos = candidatos.filter(arquivo => ehSobDemanda(relativo(arquivo)));
  const arquivo = permitidos.find(item => relativo(item) === caminho);
  if (!arquivo) {
    throw new Error(`Documento fora do índice sobDemanda de ${project}: ${caminho}. Use um caminho devolvido por get_project_context.`);
  }
  return { path: caminho, content: await readFile(arquivo, "utf8") };
}
