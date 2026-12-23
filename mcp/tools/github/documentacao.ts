// Documentação obrigatória nos PRs (SPEC-24 E05): confere na infra, pela API do GitHub, a branch de mesmo nome.
import type { ServerConfig } from "../../server/config.js";
import type { ProjectName } from "../../server/projects.js";
import { avaliarDocumentacao, exigeDocumentacao, type AvaliacaoDocumentacao } from "../../server/documentacao-feature.js";
import { GitHubApiError, encodePath, githubRequest, repoPath } from "./client.js";

const INFRA = "/repos/nord-center-org/nord-center-infra-agent";

interface Comparacao { files?: Array<{ filename: string }> }
interface PullFechado { number: number; merged_at: string | null }

/** Arquivos que a branch muda na infra; se ela já entrou (e a comparação vem vazia ou a branch sumiu), os do PR mesclado. */
async function arquivosDaInfra(config: ServerConfig, branch: string): Promise<string[] | undefined> {
  try {
    const comparacao = await githubRequest<Comparacao>(config, `${INFRA}/compare/develop...${encodePath(branch)}`);
    const arquivos = (comparacao.files ?? []).map((arquivo) => arquivo.filename);
    if (arquivos.length) return arquivos;
  } catch (error) {
    if (!(error instanceof GitHubApiError) || error.status !== 404) throw error;
  }
  const params = new URLSearchParams({ state: "closed", head: `nord-center-org:${branch}`, base: "develop", per_page: "20" });
  const pulls = await githubRequest<PullFechado[]>(config, `${INFRA}/pulls?${params}`);
  const mesclado = pulls.find((pull) => pull.merged_at);
  if (!mesclado) return undefined;
  const arquivos = await githubRequest<Array<{ filename: string }>>(config, `${INFRA}/pulls/${mesclado.number}/files?per_page=100`);
  return arquivos.map((arquivo) => arquivo.filename);
}

/** Recusa o PR feature-/fix- sem a documentação da feature na infra; devolve o aviso de endpoint sem collection, se houver. */
export async function verificarDocumentacao(config: ServerConfig, project: ProjectName, head: string, base: string, arquivosCodigo?: string[]): Promise<AvaliacaoDocumentacao> {
  if (!exigeDocumentacao(project, head, base)) return avaliarDocumentacao(project, head, base, undefined);
  const infra = await arquivosDaInfra(config, head);
  let codigo = arquivosCodigo;
  if (!codigo && project === "nord-tool-backend") {
    const comparacao = await githubRequest<Comparacao>(config, repoPath(project, `/compare/${encodePath(base)}...${encodePath(head)}`));
    codigo = (comparacao.files ?? []).map((arquivo) => arquivo.filename);
  }
  const avaliacao = avaliarDocumentacao(project, head, base, infra, codigo ?? []);
  if (!avaliacao.permitido) throw new Error(avaliacao.motivo);
  return avaliacao;
}
