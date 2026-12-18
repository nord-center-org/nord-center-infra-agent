// Programação incremental (SPEC-01 E03): limite de linhas por parte. A configuração fica em config/programacao-incremental.json
// e o CI de cada repositório aplica a mesma regra com scripts/limite-linhas.sh (modelo em templates/limite-linhas/).
import { readFileSync } from "node:fs";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";

export interface ConfigLimite {
  limite: number;
  repositorios: string[];
  rotuloMecanico: string;
  naoContam: Record<string, string[]>;
}

/** Arquivo como a API de comparação do GitHub devolve (compare e pulls/files). */
export interface ArquivoAlterado { filename: string; additions: number; deletions: number }

export interface Contagem { total: number; foraDaConta: number; contados: Array<{ arquivo: string; linhas: number }> }

export interface AvaliacaoLimite {
  aplica: boolean;
  permitido: boolean;
  total: number;
  limite: number;
  motivo: string;
  contados?: Contagem["contados"];
}

export const ARQUIVO_LIMITE = path.join(INFRA_ROOT, "config", "programacao-incremental.json");

// Usado quando o arquivo falta ou é inválido: a regra continua valendo (falha fechada).
export const CONFIG_PADRAO: ConfigLimite = {
  limite: 500,
  repositorios: ["nord-tool-backend", "nord-tool-frontend", "nord-tool-scripts-sql"],
  rotuloMecanico: "mecanico",
  naoContam: {},
};

export function lerConfigLimite(texto: string): ConfigLimite {
  const dados = JSON.parse(texto) as Partial<ConfigLimite>;
  if (!Number.isInteger(dados.limite) || (dados.limite as number) <= 0) throw new Error("config/programacao-incremental.json: limite deve ser um inteiro positivo.");
  if (!Array.isArray(dados.repositorios) || !dados.repositorios.every((r) => typeof r === "string")) throw new Error("config/programacao-incremental.json: repositorios deve ser uma lista de nomes.");
  if (typeof dados.rotuloMecanico !== "string" || !dados.rotuloMecanico) throw new Error("config/programacao-incremental.json: rotuloMecanico é obrigatório.");
  const naoContam: Record<string, string[]> = {};
  for (const [grupo, padroes] of Object.entries(dados.naoContam ?? {})) {
    if (!Array.isArray(padroes) || !padroes.every((p) => typeof p === "string" && /^[A-Za-z0-9._*/-]+$/.test(p))) {
      throw new Error(`config/programacao-incremental.json: naoContam.${grupo} aceita só letras, números, '.', '_', '-', '/' e '*'.`);
    }
    naoContam[grupo] = padroes;
  }
  return { limite: dados.limite as number, repositorios: dados.repositorios, rotuloMecanico: dados.rotuloMecanico, naoContam };
}

/** Lê a configuração a cada chamada; ausente ou inválida vale CONFIG_PADRAO, que conta tudo (falha fechada). */
export function carregarConfigLimite(arquivo = ARQUIVO_LIMITE): ConfigLimite {
  try {
    return lerConfigLimite(readFileSync(arquivo, "utf8"));
  } catch {
    return CONFIG_PADRAO;
  }
}

export const padroesNaoContam = (config: ConfigLimite): string[] => Object.values(config.naoContam).flat();

const paraRegex = (padrao: string) => new RegExp(`^${padrao.split("*").map((parte) => parte.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`);

/** Mesma regra do scripts/limite-linhas.sh: padrão sem barra compara o nome do arquivo; com barra, o caminho desde a raiz. */
export function naoConta(caminho: string, padroes: string[]): boolean {
  const nome = caminho.slice(caminho.lastIndexOf("/") + 1);
  return padroes.some((padrao) => paraRegex(padrao).test(padrao.includes("/") ? caminho : nome));
}

export function contarLinhas(arquivos: ArquivoAlterado[], config: ConfigLimite): Contagem {
  const padroes = padroesNaoContam(config);
  const contagem: Contagem = { total: 0, foraDaConta: 0, contados: [] };
  for (const arquivo of arquivos) {
    const linhas = arquivo.additions + arquivo.deletions;
    if (naoConta(arquivo.filename, padroes)) {
      contagem.foraDaConta += linhas;
    } else {
      contagem.total += linhas;
      contagem.contados.push({ arquivo: arquivo.filename, linhas });
    }
  }
  contagem.contados.sort((a, b) => b.linhas - a.linhas);
  return contagem;
}

/** Decide se o PR pode ser aberto: até o limite passa; acima, só mudança mecânica com o comando registrado. */
export function avaliarLimite(config: ConfigLimite, projeto: string, arquivos: ArquivoAlterado[], comandoMecanico?: string): AvaliacaoLimite {
  const { limite } = config;
  if (!config.repositorios.includes(projeto)) return { aplica: false, permitido: true, total: 0, limite, motivo: `${projeto} fica fora do limite de linhas (config/programacao-incremental.json).` };
  const contagem = contarLinhas(arquivos, config);
  const base = { aplica: true, total: contagem.total, limite, contados: contagem.contados.slice(0, 20) };
  if (contagem.total <= limite) return { ...base, permitido: true, motivo: `${contagem.total} linhas contadas, dentro do limite de ${limite}.` };
  if (comandoMecanico?.trim()) return { ...base, permitido: true, motivo: `${contagem.total} linhas, acima de ${limite}, aceitas como mudança mecânica (${config.rotuloMecanico}).` };
  return {
    ...base,
    permitido: false,
    motivo: `${contagem.total} linhas contadas, acima do limite de ${limite}: divida em partes <mãe>-001, <mãe>-002… (policies/features.md), ou, se a mudança for feita por ferramenta, use mecanico com o comando.`,
  };
}

/** Garante a linha `Comando: <comando>` na descrição de um PR mecânico. */
export function descricaoComComando(descricao: string, comando: string): string {
  const linha = `Comando: ${comando.trim().replace(/\s*\n\s*/g, " ")}`;
  // Só espaço e tab na mesma linha: um "Comando:" vazio seguido de outra seção não conta como preenchido.
  if (/^[ \t]*Comando:[ \t]*\S/m.test(descricao)) return descricao;
  if (/^[ \t]*Comando:[ \t]*$/m.test(descricao)) return descricao.replace(/^[ \t]*Comando:[ \t]*$/m, linha);
  return descricao.trim() ? `${descricao.trimEnd()}\n\n${linha}\n` : `${linha}\n`;
}
