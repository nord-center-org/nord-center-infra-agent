// Limite de linhas nas ferramentas de PR (SPEC-01 E03): conta pela API de comparação do GitHub antes de abrir o PR.
import type { ServerConfig } from "../../server/config.js";
import type { ProjectName } from "../../server/projects.js";
import { avaliarLimite, carregarConfigLimite, descricaoComComando, type ArquivoAlterado, type AvaliacaoLimite } from "../../server/limite-linhas.js";
import { encodePath, githubJson, githubRequest, repoPath } from "./client.js";

// A comparação devolve no máximo 300 arquivos; com esse número não dá para saber se veio tudo.
const MAX_ARQUIVOS_COMPARE = 300;

interface Comparacao { files?: ArquivoAlterado[] }

/** Conta as linhas de base...head e recusa acima do limite, salvo mudança mecânica com o comando registrado. */
export async function verificarLimite(config: ServerConfig, project: ProjectName, base: string, head: string, comandoMecanico?: string): Promise<AvaliacaoLimite> {
  const limite = carregarConfigLimite();
  if (!limite.repositorios.includes(project)) return avaliarLimite(limite, project, [], comandoMecanico);
  const comparacao = await githubRequest<Comparacao>(config, repoPath(project, `/compare/${encodePath(base)}...${encodePath(head)}`));
  const arquivos = comparacao.files ?? [];
  if (arquivos.length >= MAX_ARQUIVOS_COMPARE && !comandoMecanico?.trim()) {
    throw new Error(`Limite de linhas: a comparação ${base}...${head} tem ${MAX_ARQUIVOS_COMPARE} arquivos ou mais e não pode ser contada inteira; divida em partes.`);
  }
  const avaliacao = avaliarLimite(limite, project, arquivos, comandoMecanico);
  if (!avaliacao.permitido) throw new Error(`Limite de linhas: ${avaliacao.motivo}`);
  return avaliacao;
}

/** Descrição do PR com a linha `Comando:` quando a mudança é mecânica. */
export const descricaoDoPr = (body: string, comandoMecanico?: string) => (comandoMecanico?.trim() ? descricaoComComando(body, comandoMecanico) : body);

/** Aplica o rótulo mecânico ao PR recém-aberto. */
export async function rotularMecanico(config: ServerConfig, project: ProjectName, number: number): Promise<string> {
  const { rotuloMecanico } = carregarConfigLimite();
  await githubJson(config, repoPath(project, `/issues/${number}/labels`), "POST", { labels: [rotuloMecanico] });
  return rotuloMecanico;
}
