import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { projectInputSchema, type ServerConfig } from "../../server/config.js";
import { issueContextToken } from "../../server/context-gate.js";
import { lerDocumentoSobDemanda, loadProjectContext } from "../../server/contexto.js";

import { FEATURE_SLUG, loadFeatureContext } from "../../server/feature-contexto.js";

function asTextResult(value: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(value, null, 2) }] };
}

export function registerProjectContext(server: McpServer, config: ServerConfig) {
  const projects = config.allowedProjects;
  const projectSchema = projectInputSchema(config);
  server.registerTool("get_project_context", {
    title: "Carregar contexto do projeto",
    description: "Retorna as policies, os catálogos de features e de specs e o perfil, steering e skills Markdown do projeto selecionado na allowlist. As pastas references/ das skills e padroes/ das steerings vêm só como índice em sobDemanda; leia o arquivo da tarefa com get_project_document. Para uma funcionalidade específica, use get_feature_context.",
    inputSchema: { project: projectSchema },
  }, async ({ project }) => {
    try {
      const context = await loadProjectContext(project);
      return asTextResult({ ...context, context_token: issueContextToken(project), token_expires_in_seconds: 7200 });
    } catch (error) {
      return { ...asTextResult({ error: error instanceof Error ? error.message : String(error) }), isError: true };
    }
  });

  server.registerTool("get_project_document", {
    title: "Ler documento sob demanda",
    description: "Lê um documento do índice sobDemanda de get_project_context (padrão por tipo de classe ou referência de skill). Leia o padrão de cada tipo de classe que a tarefa cria ou altera.",
    inputSchema: { project: projectSchema, path: z.string().min(1).describe("Caminho exatamente como aparece em sobDemanda, por exemplo steering/nord-tool-backend/padroes/controller.md.") },
  }, async ({ project, path }) => {
    try {
      return asTextResult(await lerDocumentoSobDemanda(project, path));
    } catch (error) {
      return { ...asTextResult({ error: error instanceof Error ? error.message : String(error) }), isError: true };
    }
  });


  server.registerTool("get_feature_context", {
    title: "Ler contexto da funcionalidade",
    description: "Retorna a ficha e a versão mais recente da feature, só o contexto do projeto solicitado e os nomes das collections. Não requer context_token.",
    inputSchema: {
      slug: z.string().max(80).regex(FEATURE_SLUG).describe("Slug de uma funcionalidade do catálogo."),
      project: projectSchema,
    },
    annotations: { readOnlyHint: true, openWorldHint: false, destructiveHint: false, idempotentHint: true },
  }, async ({ slug, project }) => {
    try {
      return asTextResult(await loadFeatureContext(slug, project));
    } catch (error) {
      const message = error instanceof Error && !("code" in error)
        ? error.message : "Não foi possível ler a documentação da feature.";
      return { ...asTextResult({ error: message }), isError: true };
    }
  });


  for (const project of projects) {
    const uri = `nord-center-infra://projects/${project}/context`;
    server.registerResource(`${project}-context`, uri, {
      title: `Contexto do projeto ${project}`,
      description: "Perfil, steering e skills específicos do projeto.",
      mimeType: "application/json",
    }, async () => {
      const context = await loadProjectContext(project);
      return { contents: [{ uri, mimeType: "application/json", text: JSON.stringify(context, null, 2) }] };
    });
  }
}
