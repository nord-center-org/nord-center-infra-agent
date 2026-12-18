/**
 * SPEC-01 E06: o que a descrição de um PR aberto pelo agente precisa ter (policies/validacao-codigo-ia.md).
 * - "## Checklist de IA" com todos os itens marcados (item que não vale é marcado e explicado);
 * - em branches refactor-, ci-, chore- e test-, "## Decisões" com ao menos um item.
 */
export const PREFIXOS_COM_DECISOES = ["refactor-", "ci-", "chore-", "test-"] as const;
const SECAO_CHECKLIST = "Checklist de IA";
const SECAO_DECISOES = "Decisões";
const MINIMO_ITENS_CHECKLIST = 10;

/** Corpo da seção "## <titulo>" até o próximo "## " (comentários HTML removidos), ou null se não existe. */
export function secao(corpo: string, titulo: string): string | null {
  const semComentarios = corpo.replace(/<!--[\s\S]*?-->/g, "");
  const linhas = semComentarios.split(/\r?\n/);
  const inicio = linhas.findIndex(l => l.trim().toLowerCase() === `## ${titulo}`.toLowerCase());
  if (inicio < 0) return null;
  const fim = linhas.findIndex((l, i) => i > inicio && /^##\s/.test(l));
  return linhas.slice(inicio + 1, fim < 0 ? undefined : fim).join("\n");
}

export function exigeDecisoes(head: string): boolean {
  return PREFIXOS_COM_DECISOES.some(prefixo => head.startsWith(prefixo));
}

/** Lança erro explicando o que falta; não devolve nada quando a descrição está completa. */
export function validarDescricaoPr(head: string, corpo: string): void {
  const problemas: string[] = [];
  const checklist = secao(corpo, SECAO_CHECKLIST);
  if (checklist === null) {
    problemas.push(`falta a seção "## ${SECAO_CHECKLIST}" (modelo em policies/validacao-codigo-ia.md)`);
  } else {
    const itens = checklist.split("\n").filter(l => /^\s*[-*]\s+\[[ xX]\]/.test(l));
    const abertos = itens.filter(l => /^\s*[-*]\s+\[ \]/.test(l));
    if (itens.length < MINIMO_ITENS_CHECKLIST) problemas.push(`o checklist tem ${itens.length} itens; o modelo tem ${MINIMO_ITENS_CHECKLIST}`);
    if (abertos.length) problemas.push(`${abertos.length} item(ns) do checklist desmarcado(s): marque e, se não se aplica, explique entre parênteses`);
  }
  if (exigeDecisoes(head)) {
    const decisoes = secao(corpo, SECAO_DECISOES);
    const itens = (decisoes ?? "").split("\n").filter(l => /^\s*([-*]|\d+\.)\s+\S/.test(l));
    if (!itens.length) problemas.push(`branch ${head.split("-")[0]}- exige "## ${SECAO_DECISOES}" com ao menos um item (o porquê das escolhas)`);
  }
  if (problemas.length) throw new Error(`PR recusado (SPEC-01 E06): ${problemas.join("; ")}.`);
}
