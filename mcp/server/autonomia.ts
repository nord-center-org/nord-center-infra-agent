// Níveis de autonomia do agente (policies/autonomia.md). A configuração fica em config/autonomia.json.
import { readFileSync } from "node:fs";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";

export type Nivel = 0 | 1 | 2 | 3;

export interface MudancaDeNivel { data: string; projeto: string; de: Nivel; para: Nivel; motivo: string; prs?: string[] }

export interface ConfigAutonomia {
  padrao: Nivel;
  projetos: Record<string, Nivel>;
  historico: MudancaDeNivel[];
}

export interface DecisaoMerge { permitido: boolean; nivel: Nivel; motivo: string; aguardando?: string }

export const ARQUIVO_AUTONOMIA = path.join(INFRA_ROOT, "config", "autonomia.json");
const PROTEGIDAS = new Set(["master", "main"]);
const PREFIXOS_NIVEL_2 = ["docs-", "test-", "chore-"];
const PREFIXOS_NIVEL_3 = ["feature-", "fix-", "refactor-"];
const RE_PARTE = /^(.+)-(\d{3})$/;
const NIVEIS: readonly number[] = [0, 1, 2, 3];

/** "feature-x-001" → "feature-x"; null quando a branch não é uma parte. */
export function maeDaParte(branch: string): string | null {
  return RE_PARTE.exec(branch)?.[1] ?? null;
}

export function lerAutonomia(texto: string): ConfigAutonomia {
  const dados = JSON.parse(texto) as Partial<ConfigAutonomia>;
  const nivel = (valor: unknown, onde: string): Nivel => {
    if (!NIVEIS.includes(valor as number)) throw new Error(`config/autonomia.json: ${onde} deve ser 0, 1, 2 ou 3 (veio ${JSON.stringify(valor)}).`);
    return valor as Nivel;
  };
  const projetos: Record<string, Nivel> = {};
  for (const [nome, valor] of Object.entries(dados.projetos ?? {})) projetos[nome] = nivel(valor, `projetos.${nome}`);
  return { padrao: nivel(dados.padrao ?? 0, "padrao"), projetos, historico: dados.historico ?? [] };
}

/** Lê config/autonomia.json a cada chamada; arquivo ausente ou inválido vale nível 0 (falha fechada). */
export function carregarAutonomia(arquivo = ARQUIVO_AUTONOMIA): ConfigAutonomia {
  try {
    return lerAutonomia(readFileSync(arquivo, "utf8"));
  } catch {
    return { padrao: 0, projetos: {}, historico: [] };
  }
}

export const nivelDoProjeto = (config: ConfigAutonomia, projeto: string): Nivel => config.projetos[projeto] ?? config.padrao;

/**
 * Se o agente pode mesclar um PR de head para base, pelo nível do projeto:
 * - nível 0: nunca mescla; o PR espera a confirmação de uma pessoa;
 * - nível 1: só partes (<mãe>-NNN) na própria branch mãe; nunca em develop;
 * - nível 2: também mescla em develop branches docs-, test- e chore-;
 * - nível 3: também mescla em develop branches feature-, fix- e refactor- (mesclagem automática);
 * - master e main: nunca, em nenhum nível.
 */
export function podeMesclar(config: ConfigAutonomia, projeto: string, base: string, head: string): DecisaoMerge {
  const nivel = nivelDoProjeto(config, projeto);
  const humano = "confirmação humana";
  if (PROTEGIDAS.has(base)) return { permitido: false, nivel, motivo: `${base} nunca recebe merge do agente.`, aguardando: humano };
  if (nivel === 0) return { permitido: false, nivel, motivo: `Autonomia nível 0 em ${projeto}: o agente abre o PR e uma pessoa mescla.`, aguardando: humano };
  if (maeDaParte(head) === base) return { permitido: true, nivel, motivo: `Nível ${nivel}: parte ${head} na branch mãe ${base}.` };
  if (nivel >= 2 && base === "develop" && PREFIXOS_NIVEL_2.some((p) => head.startsWith(p))) {
    return { permitido: true, nivel, motivo: `Nível ${nivel}: ${head} pode entrar em develop.` };
  }
  if (nivel === 3 && base === "develop" && PREFIXOS_NIVEL_3.some((p) => head.startsWith(p))) {
    return { permitido: true, nivel, motivo: `Nível 3: ${head} pode entrar em develop (mesclagem automática).` };
  }
  return { permitido: false, nivel, motivo: `Nível ${nivel} em ${projeto} não permite o merge de ${head} em ${base}.`, aguardando: humano };
}
