import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ServerConfig } from "./config.js";
import { registerCiTools } from "../tools/ci/index.js";
import { registerGitTools } from "../tools/git/index.js";
import { registerGitHubTools } from "../tools/github/index.js";
import { registerApplyAndMergeTool } from "../tools/github/apply-and-merge.js";
import { registerProjectContext } from "../tools/projects/index.js";
import { registerAgentTools } from "../tools/agentes/index.js";
import { ferramentaLiberada } from "./papeis.js";

/** Ferramentas que precisam do clone local do projeto; ficam fora do serviço remoto (SPEC-02 E04). */
export const FERRAMENTAS_LOCAIS = ["git_status", "git_diff", "git_commit"];

export function createMcpServer(config: ServerConfig): McpServer {
  const server = new McpServer({ name: config.name, version: config.version });
  // SPEC-02 E03: registra só as ferramentas do papel; as outras nem aparecem na lista.
  const registrar = server.registerTool.bind(server) as (...args: unknown[]) => { remove(): void };
  const fora: Array<{ remove(): void }> = [];
  (server as unknown as { registerTool: (...args: unknown[]) => unknown }).registerTool = (...args: unknown[]) => {
    const ferramenta = registrar(...args);
    const nome = String(args[0]);
    if (!ferramentaLiberada(config.papel, nome) || (config.remoto && FERRAMENTAS_LOCAIS.includes(nome))) fora.push(ferramenta);
    return ferramenta;
  };
  registerGitHubTools(server, config);
  registerApplyAndMergeTool(server, config);
  registerGitTools(server, config);
  registerCiTools(server, config);
  registerProjectContext(server, config);
  registerAgentTools(server);
  for (const ferramenta of fora) ferramenta.remove();
  return server;
}
