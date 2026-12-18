// Execuções do GitHub Actions de um commit. Uma execução cancelada porque outra do mesmo workflow a substituiu
// (concurrency com cancel-in-progress, ex.: Limite de linhas ao mudar rótulo ou descrição) não reprova o commit.
export interface Execucao { id: number; name: string; status: string; conclusion: string | null; workflow_id?: number; run_number?: number }

/** Fica só a execução mais recente de cada workflow; sem workflow_id, cada execução conta sozinha. */
export function execucoesVigentes<T extends Execucao>(execucoes: T[]): T[] {
  const recentes = new Map<string, T>();
  for (const execucao of execucoes) {
    const chave = execucao.workflow_id === undefined ? `id:${execucao.id}` : `wf:${execucao.workflow_id}`;
    const atual = recentes.get(chave);
    if (!atual || execucao.id > atual.id) recentes.set(chave, execucao);
  }
  return execucoes.filter((execucao) => recentes.get(execucao.workflow_id === undefined ? `id:${execucao.id}` : `wf:${execucao.workflow_id}`) === execucao);
}
