import { PROJECT_NAMES, type ProjectName } from "./projects.js";
import { z } from "zod";
import { validarPapel } from "./papeis.js";

export interface ServerConfig {
  name: string;
  version: string;
  githubToken?: string;
  allowedProjects: readonly ProjectName[];
  /** SPEC-02 E03: papel do cliente (MCP_PAPEL no stdio, credencial no HTTP); sem papel, só leitura. */
  papel?: string;
  /** SPEC-02 E04: serviço remoto, sem clones locais; desliga git_status, git_diff e git_commit. */
  remoto?: boolean;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  return {
    name: "nord-center-infra-agent",
    version: "0.1.0",
    githubToken: env.GITHUB_TOKEN,
    allowedProjects: PROJECT_NAMES,
    papel: validarPapel(env.MCP_PAPEL),
    remoto: env.MCP_REMOTO === "true" || Boolean(env.RAILWAY_ENVIRONMENT),
  };
}

export function projectInputSchema(config: ServerConfig) {
  const projects = [...config.allowedProjects] as [ProjectName, ...ProjectName[]];
  if (projects.length === 0) throw new Error("A credencial MCP precisa autorizar ao menos um projeto.");
  return z.enum(projects);
}
