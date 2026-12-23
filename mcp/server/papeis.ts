import { readFileSync } from "node:fs";
import path from "node:path";
import { INFRA_ROOT } from "./projects.js";

/** SPEC-02 E03: ferramentas do MCP por papel e caminhos de escrita (config/papeis.json). */
export interface Papel { ferramentas: string[] | "todas"; caminhos: string[] }
export interface ConfigPapeis { leitura: string[]; papeis: Record<string, Papel> }

/** Ferramentas que escrevem em arquivo; nelas o caminho é conferido contra o papel. */
export const FERRAMENTAS_COM_CAMINHO = ["update_file", "apply_changes_and_merge", "git_commit"] as const;

const PADRAO = path.join(INFRA_ROOT, "config", "papeis.json");
let cache: ConfigPapeis | undefined;

export function carregarPapeis(arquivo = PADRAO): ConfigPapeis {
  if (arquivo === PADRAO && cache) return cache;
  const dados = JSON.parse(readFileSync(arquivo, "utf8")) as ConfigPapeis;
  if (!Array.isArray(dados.leitura) || !dados.papeis || typeof dados.papeis !== "object") throw new Error(`${arquivo} precisa de leitura e papeis.`);
  for (const [nome, papel] of Object.entries(dados.papeis)) {
    if (papel.ferramentas !== "todas" && !Array.isArray(papel.ferramentas)) throw new Error(`Papel ${nome}: ferramentas precisa ser uma lista ou "todas".`);
    if (!Array.isArray(papel.caminhos)) throw new Error(`Papel ${nome}: caminhos precisa ser uma lista.`);
  }
  if (arquivo === PADRAO) cache = dados;
  return dados;
}

/** Confere o nome do papel; vazio ou ausente vira undefined (só leitura). */
export function validarPapel(papel: string | undefined, config = carregarPapeis()): string | undefined {
  const nome = papel?.trim();
  if (!nome) return undefined;
  if (!config.papeis[nome]) throw new Error(`Papel MCP desconhecido: ${nome}. Use um de: ${Object.keys(config.papeis).join(", ")}.`);
  return nome;
}

/** Decide se a ferramenta entra no servidor do papel. Sem papel, só as de leitura. */
export function ferramentaLiberada(papel: string | undefined, ferramenta: string, config = carregarPapeis()): boolean {
  if (!papel) return config.leitura.includes(ferramenta);
  const definido = config.papeis[papel];
  if (!definido) return false;
  return definido.ferramentas === "todas" || definido.ferramentas.includes(ferramenta);
}

function globParaRegex(glob: string): RegExp {
  let fonte = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") {
      const barra = glob[i + 2] === "/";
      fonte += barra ? "(?:.*/)?" : ".*";
      i += barra ? 2 : 1;
    } else if (c === "*") fonte += "[^/]*";
    else if (c === "?") fonte += "[^/]";
    else fonte += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${fonte}$`);
}

export function caminhoPermitido(papel: string | undefined, caminho: string, config = carregarPapeis()): boolean {
  if (!papel) return false;
  const normalizado = caminho.replace(/\\/g, "/").replace(/^\.\//, "");
  return (config.papeis[papel]?.caminhos ?? []).some((glob) => globParaRegex(glob).test(normalizado));
}

/** Lança antes de qualquer escrita quando algum caminho fica fora do papel. */
export function exigirCaminhos(papel: string | undefined, caminhos: string[], config = carregarPapeis()): void {
  const fora = caminhos.filter((caminho) => !caminhoPermitido(papel, caminho, config));
  if (fora.length) {
    throw new Error(`Escrita recusada: o papel ${papel ?? "(sem papel, só leitura)"} não pode escrever em ${fora.join(", ")}. Caminhos do papel em config/papeis.json.`);
  }
}
