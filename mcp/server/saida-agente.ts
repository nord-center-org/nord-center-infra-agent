// Saída tipada dos subagentes (SPEC-02 E02, decisão D2): JSON validado por schema, com confiança e evidências.
// O schema usa o zod 4 (zod/v4, incluído no pacote zod 3.25), que exporta JSON Schema nativamente (resposta da P2).
import { z } from "zod/v4";

export const CONFIANCAS = ["baixa", "media", "alta"] as const;
export const SEVERIDADES = ["bloqueante", "alta", "media", "baixa"] as const;
/** Repetições permitidas fora do schema antes de perguntar (D2: até duas). */
export const MAX_REPETICOES = 2;

// Texto com ao menos um caractere que não é espaço; a regra vai para o JSON Schema exportado como pattern.
const texto = z.string().regex(/\S/, "texto vazio ou só com espaços");

const decisao = z.object({
  o_que: texto,
  por_que: texto,
  alternativas: z.array(texto),
}).strict();

const base = z.object({
  resultado: texto.describe("o que foi feito ou encontrado, em uma ou duas frases"),
  arquivos: z.array(texto).describe("arquivos lidos ou alterados"),
  decisoes: z.array(decisao),
  confianca: z.enum(CONFIANCAS).describe("declarada pelo modelo; só serve para triagem (D2)"),
  evidencias: z.array(texto).describe("arquivo:linha, trecho de log ou link que sustenta o resultado"),
  pendencias: z.array(texto),
}).strict();

const apontamento = z.object({
  severidade: z.enum(SEVERIDADES),
  local: texto.describe("arquivo:linha"),
  descricao: texto,
}).strict();

const hipotese = z.object({
  descricao: texto,
  confianca: z.enum(CONFIANCAS),
  como_confirmar: texto,
}).strict();

/** Um schema por valor do campo `schema` das definições em agents/. */
export const SCHEMAS_SAIDA = {
  orquestracao: base,
  plano: base,
  execucao: base,
  testes: base,
  conserto: base,
  revisao: base.extend({ apontamentos: z.array(apontamento) }),
  seguranca: base.extend({ apontamentos: z.array(apontamento) }),
  diagnostico: base.extend({ hipoteses: z.array(hipotese).min(1) }),
} as const;

export type NomeSchema = keyof typeof SCHEMAS_SAIDA;
export const NOMES_SCHEMA = Object.keys(SCHEMAS_SAIDA) as NomeSchema[];

export interface AvaliacaoSaida {
  decisao: "aceitar" | "repetir" | "perguntar";
  motivo: string;
  erros: string[];
}

const descreverErros = (erro: z.ZodError) => erro.issues.map((i) => `${i.path.length ? i.path.join(".") : "(raiz)"}: ${i.message}`);

/**
 * Decide o que fazer com a saída de um subagente (tentativa conta a partir de 1).
 * Fora do schema: repetir até a 2ª repetição; na terceira falha, perguntar.
 * Dentro do schema, mas com confiança baixa ou sem evidência: perguntar. O resto: aceitar.
 */
export function avaliarSaida(schema: string, tentativa: number, saida: unknown): AvaliacaoSaida {
  if (!(schema in SCHEMAS_SAIDA)) return { decisao: "perguntar", motivo: `schema desconhecido: ${schema} (use ${NOMES_SCHEMA.join(", ")}).`, erros: [] };
  if (!Number.isInteger(tentativa) || tentativa < 1) return { decisao: "perguntar", motivo: "tentativa deve ser um inteiro a partir de 1.", erros: [] };
  let valor = saida;
  if (typeof saida === "string") {
    try { valor = JSON.parse(saida); } catch { valor = undefined; }
  }
  const resultado = SCHEMAS_SAIDA[schema as NomeSchema].safeParse(valor);
  if (!resultado.success) {
    const erros = valor === undefined ? ["(raiz): a saída não é JSON"] : descreverErros(resultado.error);
    if (tentativa <= MAX_REPETICOES) return { decisao: "repetir", motivo: `saída fora do schema ${schema} (tentativa ${tentativa}); corrija e responda de novo.`, erros };
    return { decisao: "perguntar", motivo: `saída fora do schema ${schema} pela ${tentativa}ª vez; uma pessoa decide.`, erros };
  }
  if (resultado.data.confianca === "baixa") return { decisao: "perguntar", motivo: "confiança baixa: uma pessoa confere antes de seguir.", erros: [] };
  if (!resultado.data.evidencias.length) return { decisao: "perguntar", motivo: "sem evidência: uma pessoa confere antes de seguir.", erros: [] };
  return { decisao: "aceitar", motivo: `saída válida no schema ${schema}.`, erros: [] };
}

/** JSON Schema de cada saída, para os runtimes que validam sozinhos (agents/schema/). */
export function jsonSchemas(): Record<NomeSchema, unknown> {
  return Object.fromEntries(NOMES_SCHEMA.map((nome) => [nome, { $id: `https://github.com/nord-center-org/nord-center-infra-agent/agents/schema/${nome}.json`, title: `Saída do subagente (${nome})`, ...z.toJSONSchema(SCHEMAS_SAIDA[nome]) }])) as Record<NomeSchema, unknown>;
}
