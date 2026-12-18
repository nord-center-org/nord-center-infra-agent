// Limite de linhas nas ferramentas de PR (SPEC-01 E03): conta pela API de comparação do GitHub antes de abrir o PR.
import type { ServerConfig } from "../../server/config.js";
import type { ProjectName } from "../../server/projects.js";
import { avaliarLimite, carregarConfigLimite, descricaoComComando, type ArquivoAlterado, type AvaliacaoLimite } from "../../server/limite-linhas.js";
import { encodePath, githubJson, githubRequest, repoPath } from "./client.js";

// A comparação devolve no máximo 300 arquivos; com esse número não dá para saber se veio tudo.
const MAX_ARQUIVOS_COMPARE = 300;

interface Comparacao { files?: ArquivoAlterado[]; commits?: Array<{ sha: string; parents: Array<{ sha: string }> }>; total_commits?: number }
interface PullFechado { merged_at: string | null; merge_commit_sha: string | null; head: { ref: string } }
interface Commit { files?: ArquivoAlterado[] }

// Squashes das partes <mãe>-NNN já mescladas na mãe: passaram pelo limite e não contam de novo no PR da mãe.
async function commitsDasPartes(config: ServerConfig, project: ProjectName, mae: string): Promise<Set<string>> {
  const partes = new Set<string>();
  const parte = new RegExp(`^${mae.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-\\d{3}$`);
  for (let pagina = 1; pagina <= 10; pagina++) {
    const params = new URLSearchParams({ state: "closed", base: mae, per_page: "100", page: String(pagina) });
    const pulls = await githubRequest<PullFechado[]>(config, `${repoPath(project, "/pulls")}?${params}`);
    for (const pull of pulls) if (pull.merged_at && pull.merge_commit_sha && parte.test(pull.head.ref)) partes.add(pull.merge_commit_sha);
    if (pulls.length < 100) break;
  }
  return partes;
}

/** Conta as linhas de base...head e recusa acima do limite, salvo mudança mecânica com o comando registrado. */
export async function verificarLimite(config: ServerConfig, project: ProjectName, base: string, head: string, comandoMecanico?: string): Promise<AvaliacaoLimite> {
  const limite = carregarConfigLimite();
  if (!limite.repositorios.includes(project)) return avaliarLimite(limite, project, [], comandoMecanico);
  const comparacao = await githubRequest<Comparacao>(config, repoPath(project, `/compare/${encodePath(base)}...${encodePath(head)}`));
  let arquivos = comparacao.files ?? [];
  const partes = await commitsDasPartes(config, project, head);
  if (partes.size) {
    // PR da branch mãe: conta só os commits feitos direto nela (merges de develop ficam fora).
    const commits = comparacao.commits ?? [];
    if ((comparacao.total_commits ?? commits.length) > commits.length) throw new Error(`Limite de linhas: a mãe ${head} tem mais commits do que a comparação devolve; não é seguro contar só parte deles.`);
    const diretos = commits.filter((c) => c.parents.length === 1 && !partes.has(c.sha));
    arquivos = [];
    for (const commit of diretos) {
      const detalhe = await githubRequest<Commit>(config, repoPath(project, `/commits/${commit.sha}`));
      arquivos.push(...(detalhe.files ?? []));
    }
  }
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
