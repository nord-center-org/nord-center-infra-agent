// Documentação obrigatória nos PRs (SPEC-24 E05): um PR feature-/fix- de repositório de código para develop só passa
// quando a branch de mesmo nome na infra altera a pasta da feature em features/<slug>/ (policies/features.md).
// O CI de cada repositório aplica a mesma regra com scripts/documentacao-feature.sh (modelo em templates/documentacao-feature/).

export const REPOSITORIOS_COM_DOCUMENTACAO = ["nord-tool-backend", "nord-tool-frontend", "nord-tool-scripts-sql"] as const;

export interface AvaliacaoDocumentacao {
  aplica: boolean;
  permitido: boolean;
  motivo: string;
  pastas?: string[];
  aviso?: string;
}

const tipoESlug = /^(feature|fix)-(.+)$/;
const escapar = (texto: string) => texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A regra vale em PR para develop de branch feature-/fix- dos repositórios de código; partes <mãe>-NNN para a mãe ficam fora. */
export function exigeDocumentacao(projeto: string, head: string, base: string): boolean {
  return (REPOSITORIOS_COM_DOCUMENTACAO as readonly string[]).includes(projeto) && base === "develop" && tipoESlug.test(head);
}

/** feature-<slug> e feature-<slug>-vN apontam para features/<slug>/; fix-<slug> e fix-<slug>-<resumo> também. */
export function pastaCorresponde(branch: string, pasta: string): boolean {
  const casamento = tipoESlug.exec(branch);
  if (!casamento || !pasta) return false;
  const [, tipo, resto] = casamento;
  if (tipo === "feature") return new RegExp(`^${escapar(pasta)}(-v\\d+)?$`).test(resto);
  return resto === pasta || resto.startsWith(`${pasta}-`);
}

/** Etapa de spec (feature-spec-NN-eMM-…): a documentação fica na pasta da spec, specs/SPEC-NN-…, conforme policies/specs.md. Devolve NN. */
export function specDaBranch(branch: string): string | undefined {
  return /^(?:feature|fix)-spec-(\d{2})-/.exec(branch)?.[1];
}

/** Pastas de features/ que os arquivos alterados tocam (features/<pasta>/…). */
export function pastasAlteradas(arquivos: string[]): string[] {
  const pastas = new Set<string>();
  for (const arquivo of arquivos) {
    const partes = arquivo.split("/");
    if (partes[0] === "features" && partes.length >= 3 && partes[1]) pastas.add(partes[1]);
  }
  return [...pastas].sort();
}

/**
 * Decide se o PR pode ser aberto. arquivosInfra é a lista de arquivos que a branch de mesmo nome muda na infra
 * (undefined quando a branch não existe nem foi mesclada). arquivosCodigo serve só para o aviso de endpoint sem collection.
 */
export function avaliarDocumentacao(projeto: string, head: string, base: string, arquivosInfra: string[] | undefined, arquivosCodigo: string[] = []): AvaliacaoDocumentacao {
  if (!exigeDocumentacao(projeto, head, base)) {
    return { aplica: false, permitido: true, motivo: `${head} para ${base} não exige documentação da feature (só feature-/fix- dos repositórios de código para develop).` };
  }
  const instrucao = `Abra na infra (nord-center-infra-agent) a branch ${head}, com a ficha e o vN.md em features/<slug>/ (ou a linha em "Correções", num fix), antes deste PR (policies/features.md).`;
  if (!arquivosInfra) return { aplica: true, permitido: false, motivo: `Documentação da feature: a infra não tem a branch ${head} nem um PR mesclado com esse nome. ${instrucao}` };
  const spec = specDaBranch(head);
  if (spec) {
    // Etapa de spec: vale a ficha da spec ou qualquer ficha de feature que a etapa atualize.
    const pastasSpec = [...new Set(arquivosInfra.filter((arquivo) => arquivo.startsWith(`specs/SPEC-${spec}-`)).map((arquivo) => arquivo.split("/").slice(0, 2).join("/")))];
    const documentos = [...pastasSpec, ...pastasAlteradas(arquivosInfra).map((pasta) => `features/${pasta}`)].sort();
    if (!documentos.length) return { aplica: true, permitido: false, motivo: `Documentação da feature: a branch ${head} da infra não altera specs/SPEC-${spec}-…/ nem features/. Registre a etapa na ficha da spec (policies/specs.md) ou a feature em features/<slug>/ antes deste PR.` };
    return { aplica: true, permitido: true, motivo: `Documentação da etapa em ${documentos.join(", ")}/ na branch ${head} da infra.`, pastas: documentos };
  }
  const pastas = pastasAlteradas(arquivosInfra).filter((pasta) => pastaCorresponde(head, pasta));
  if (!pastas.length) return { aplica: true, permitido: false, motivo: `Documentação da feature: a branch ${head} da infra não altera a pasta da feature em features/. ${instrucao}` };
  const avaliacao: AvaliacaoDocumentacao = { aplica: true, permitido: true, motivo: `Documentação da feature em features/${pastas.join(", features/")}/ na branch ${head} da infra.`, pastas };
  const mexeEmController = projeto === "nord-tool-backend" && arquivosCodigo.some((arquivo) => /Controller\.java$/.test(arquivo));
  if (mexeEmController && !arquivosInfra.some((arquivo) => arquivo.startsWith("collections/"))) {
    avaliacao.aviso = `O PR altera *Controller.java e a branch ${head} da infra não mexe em collections/: confira na revisão se o endpoint precisa de collection (SPEC-24 E04).`;
  }
  return avaliacao;
}
