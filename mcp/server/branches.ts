// Padrão de nome das branches de trabalho definido em policies/features.md.
const workBranchPattern = /^(feature|fix|refactor|test|ci|chore|docs)-[a-z0-9]+(-[a-z0-9]+)*$/;
const partSuffix = /^(.+)-(\d{3})$/;

export const WORK_BRANCH_MAX_LENGTH = 50;
export const WORK_BRANCH_RULE = "Use <tipo>-<slug> com tipo feature, fix, refactor, test, ci, chore ou docs, só minúsculas, números e hífens, até 50 caracteres (policies/features.md).";

export const isWorkBranch = (branch: string) => branch.length <= WORK_BRANCH_MAX_LENGTH && workBranchPattern.test(branch);

/** Parte de uma branch mãe: <mãe>-NNN, com a mãe também no padrão de trabalho (SPEC-01 E03). */
export const isPartBranch = (branch: string) => {
  const mae = partSuffix.exec(branch)?.[1];
  return mae !== undefined && isWorkBranch(branch) && isWorkBranch(mae);
};

/** Destino aceito para um PR: develop, ou a própria branch mãe quando a origem é uma parte. */
export const isAllowedPullBase = (head: string, base: string) => base === "develop" || (isPartBranch(head) && partSuffix.exec(head)?.[1] === base);
