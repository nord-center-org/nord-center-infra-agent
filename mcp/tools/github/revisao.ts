import type { ServerConfig } from "../../server/config.js";
import type { ProjectName } from "../../server/projects.js";
import { githubRequest, repoPath } from "./client.js";

interface Comment { body: string; user: { id: number; login: string } | null; }
interface Review { state: string; commit_id: string; user: { id: number } | null; }
interface Status { commit_sha?: string; status?: string; has_unresolved_findings?: boolean | null; }

/** A revisão deve ser independente e sobre o SHA efetivamente testado. */
export function revisaoValida(head: string, comments: Comment[], reviews: Review[]): boolean {
  const latest = new Map<number, Review>();
  for (const review of reviews) {
    if (review.user && ["APPROVED", "CHANGES_REQUESTED", "DISMISSED"].includes(review.state)) latest.set(review.user.id, review);
  }
  if ([...latest.values()].some(r => r.state === "CHANGES_REQUESTED")) return false;
  const human = [...latest.values()].some(r => r.state === "APPROVED" && r.commit_id === head);
  const summary = comments.filter(c => c.user?.id === 199175422 && c.user.login === "chatgpt-codex-connector[bot]" && c.body.includes("codex-review-state:v1")).at(-1);
  if (!summary) return human;
  try {
    const marker = /<!-- codex-review-state:v1 (.*?) -->/.exec(summary.body);
    if (!marker) return false;
    const state = JSON.parse(marker[1]) as { code_review?: Status; security_review?: Status };
    const completed = (r?: Status) => r?.commit_sha === head && r.status === "completed" && r.has_unresolved_findings === false;
    if ((state.security_review?.commit_sha || state.security_review?.status) && !completed(state.security_review)) return false;
    if (state.code_review?.commit_sha !== head) {
      // Resumo antigo limpo não substitui revisão atual, mas não invalida aprovação nativa do SHA atual.
      return human && state.code_review?.status === "completed" && state.code_review.has_unresolved_findings === false;
    }
    return completed(state.code_review);
  } catch { return false; }
}

async function todas<T>(config: ServerConfig, project: ProjectName, suffix: string): Promise<T[]> {
  const result: T[] = [];
  for (let page = 1; page <= 10; page++) {
    const items = await githubRequest<T[]>(config, repoPath(project, suffix + "?per_page=100&page=" + page));
    result.push(...items);
    if (items.length < 100) return result;
  }
  throw new Error("Merge bloqueado: não foi possível verificar todas as revisões.");
}

export async function exigirRevisaoAtual(config: ServerConfig, project: ProjectName, number: number, head: string): Promise<void> {
  const [comments, reviews] = await Promise.all([
    todas<Comment>(config, project, "/issues/" + number + "/comments"),
    todas<Review>(config, project, "/pulls/" + number + "/reviews"),
  ]);
  if (!revisaoValida(head, comments, reviews)) throw new Error("Merge bloqueado: revisão independente do SHA atual ainda não aprovada ou há apontamentos pendentes. PR permanece aberto.");
}
