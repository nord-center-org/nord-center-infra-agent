import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { NOMES_SCHEMA, avaliarSaida } from "../../server/saida-agente.js";

export function registerAgentTools(server: McpServer): void {
  server.registerTool("validar_saida_agente", {
    description: "Valida a saída de um subagente contra o schema do papel (campo schema em agents/<nome>.md; SPEC-02 E02). Devolve decisao=aceitar, repetir (fora do schema, até a 2ª repetição) ou perguntar (confiança baixa, sem evidência ou terceira falha), com os erros. tentativa começa em 1.",
    inputSchema: { papel: z.enum(NOMES_SCHEMA as [string, ...string[]]), tentativa: z.number().int().min(1).max(10), saida: z.union([z.string(), z.record(z.unknown())]) },
  }, async ({ papel, tentativa, saida }) => ({ content: [{ type: "text" as const, text: JSON.stringify(avaliarSaida(papel, tentativa, saida), null, 2) }] }));
}
