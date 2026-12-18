/**
 * SPEC-01 E06: o que a descrição de um PR aberto pelo agente precisa ter (policies/validacao-codigo-ia.md).
 * - "## Checklist de IA" com todos os itens marcados (item que não vale é marcado e explicado);
 * - em branches refactor-, ci-, chore- e test-, "## Decisões" com ao menos um item.
 */
export const PREFIXOS_COM_DECISOES = ["refactor-", "ci-", "chore-", "test-"] as const;
const SECAO_CHECKLIST = "Checklist de IA";
const SECAO_DECISOES = "Decisões";
/** Os itens obrigatórios, na ordem de policies/validacao-codigo-ia.md; cada um pode ter explicação depois do nome. */
export const ITENS_CHECKLIST = [
  "Escopo",
  "Código atual conferido",
  "Dependências",
  "Segurança",
  "Segredos e dados pessoais",
  "Testes",
  "Compatibilidade",
  "Tamanho",
  "Novidades e APK",
  "Documentação",
] as const;

/** Nome do item de uma linha "- [x] Nome: explicação" (sem a explicação), ou null se a linha não é item. */
export function nomeDoItem(linha: string): { nome: string; marcado: boolean } | null {
  const m = /^\s*[-*]\s+\[([ xX])\]\s+(.*)$/.exec(linha);
  if (!m) return null;
  const texto = m[2].trim().toLowerCase();
  const nome = ITENS_CHECKLIST.find(item => texto === item.toLowerCase() || new RegExp(`^${item.toLowerCase()}[\\s:(.,—-]`).test(texto));
  return { nome: nome ?? m[2].trim(), marcado: m[1] !== " " };
}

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
    const itens = checklist.split("\n").map(nomeDoItem).filter(i => i !== null);
    const faltando = ITENS_CHECKLIST.filter(item => !itens.some(i => i.nome === item));
    const abertos = ITENS_CHECKLIST.filter(item => itens.some(i => i.nome === item && !i.marcado));
    if (faltando.length) problemas.push(`faltam itens do checklist: ${faltando.join(", ")}`);
    if (abertos.length) problemas.push(`item(ns) do checklist desmarcado(s): ${abertos.join(", ")}; marque e, se não se aplica, explique entre parênteses`);
  }
  if (exigeDecisoes(head)) {
    const decisoes = secao(corpo, SECAO_DECISOES);
    const itens = (decisoes ?? "").split("\n").filter(l => /^\s*([-*]|\d+\.)\s+\S/.test(l));
    if (!itens.length) problemas.push(`branch ${head.split("-")[0]}- exige "## ${SECAO_DECISOES}" com ao menos um item (o porquê das escolhas)`);
  }
  if (problemas.length) throw new Error(`PR recusado (SPEC-01 E06): ${problemas.join("; ")}.`);
}
