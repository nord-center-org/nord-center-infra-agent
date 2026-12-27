#!/usr/bin/env node
// Conversor dos subagentes (SPEC-02 E01): lê as definições neutras de agents/ e gera o formato de cada runtime.
// Sem dependências: só Node. Uso em agents/README.md.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const PASTA_AGENTES = path.join(RAIZ, "agents");
export const SERVIDOR_MCP = "nord-center-infra-agent";
export const PROJETOS = ["nord-tool-backend", "nord-tool-frontend", "nord-tool-scripts-sql", "nord-center-infra-agent"];
export const ESCREVE = ["nao", "docs", "plano", "testes", "codigo"];
export const MODELOS = ["forte", "medio", "rapido"];
export const RUNTIMES = ["claude-code", "opencode", "managed-agents"];
const OBRIGATORIOS = ["nome", "papel", "projetos", "ferramentas", "escreve", "modelo", "schema", "limites"];
const MARCA = "Gerado por nord-center-infra-agent/scripts/agentes/converter.mjs";

/** Lê o cabeçalho entre --- (uma chave por linha; valor que começa com [ ou { é JSON) e o corpo. */
export function lerDefinicao(texto, arquivo = "definição") {
  const casamento = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(texto.replace(/\r\n/g, "\n"));
  if (!casamento) throw new Error(`${arquivo}: falta o cabeçalho entre ---.`);
  const cabecalho = {};
  for (const linha of casamento[1].split("\n")) {
    if (!linha.trim()) continue;
    const separador = linha.indexOf(":");
    if (separador < 1) throw new Error(`${arquivo}: linha do cabeçalho sem "chave: valor": ${linha}`);
    const chave = linha.slice(0, separador).trim();
    const bruto = linha.slice(separador + 1).trim();
    let valor = bruto;
    if (/^[[{]/.test(bruto)) {
      try { valor = JSON.parse(bruto); } catch { throw new Error(`${arquivo}: ${chave} não é JSON válido.`); }
    }
    cabecalho[chave] = valor;
  }
  return { cabecalho, corpo: casamento[2].trim() };
}

/** Confere o cabeçalho; devolve a lista de problemas (vazia quando está certo). */
export function validarDefinicao({ cabecalho }, arquivo, ferramentasMcp, schemas) {
  const problemas = [];
  for (const campo of OBRIGATORIOS) if (cabecalho[campo] === undefined || cabecalho[campo] === "") problemas.push(`${arquivo}: falta o campo ${campo}.`);
  const nomeArquivo = path.basename(arquivo, ".md");
  if (cabecalho.nome && cabecalho.nome !== nomeArquivo) problemas.push(`${arquivo}: nome "${cabecalho.nome}" diferente do arquivo (${nomeArquivo}).`);
  if (cabecalho.nome && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(cabecalho.nome)) problemas.push(`${arquivo}: nome só com minúsculas, números e hífen.`);
  if (cabecalho.projetos !== undefined && (!Array.isArray(cabecalho.projetos) || !cabecalho.projetos.length || cabecalho.projetos.some((p) => !PROJETOS.includes(p)))) problemas.push(`${arquivo}: projetos deve ser uma lista com ${PROJETOS.join(", ")}.`);
  if (cabecalho.ferramentas !== undefined) {
    if (!Array.isArray(cabecalho.ferramentas)) problemas.push(`${arquivo}: ferramentas deve ser uma lista.`);
    else for (const f of cabecalho.ferramentas) if (ferramentasMcp && !ferramentasMcp.includes(f)) problemas.push(`${arquivo}: a ferramenta ${f} não existe no MCP.`);
  }
  if (cabecalho.schema && schemas && !schemas.includes(cabecalho.schema)) problemas.push(`${arquivo}: o schema ${cabecalho.schema} não existe em agents/schema/.`);
  if (cabecalho.escreve && !ESCREVE.includes(cabecalho.escreve)) problemas.push(`${arquivo}: escreve deve ser ${ESCREVE.join(", ")}.`);
  if (cabecalho.modelo && !MODELOS.includes(cabecalho.modelo)) problemas.push(`${arquivo}: modelo deve ser ${MODELOS.join(", ")}.`);
  const limites = cabecalho.limites;
  if (limites !== undefined && (typeof limites !== "object" || Array.isArray(limites) || !Number.isInteger(limites.voltas) || limites.voltas <= 0 || !Number.isInteger(limites.arquivos) || limites.arquivos < 0)) problemas.push(`${arquivo}: limites deve ser {"voltas": inteiro > 0, "arquivos": inteiro >= 0}.`);
  if (cabecalho.escreve === "nao" && limites?.arquivos > 0) problemas.push(`${arquivo}: quem não escreve tem limites.arquivos 0.`);
  return problemas;
}

/** Nomes das ferramentas registradas no MCP (registerTool("nome") em mcp/). */
export function ferramentasDoMcp(raiz = RAIZ) {
  const nomes = new Set();
  const visitar = (pasta) => {
    for (const item of readdirSync(pasta, { withFileTypes: true })) {
      const caminho = path.join(pasta, item.name);
      if (item.isDirectory()) { if (!["node_modules", "dist"].includes(item.name)) visitar(caminho); }
      else if (item.name.endsWith(".ts")) for (const m of readFileSync(caminho, "utf8").matchAll(/registerTool\(\s*"([a-z_]+)"/g)) nomes.add(m[1]);
    }
  };
  visitar(path.join(raiz, "mcp"));
  return [...nomes].sort();
}

/** Nomes dos schemas de saída exportados em agents/schema/ (SPEC-02 E02); undefined quando a pasta não existe. */
export function schemasExportados(pasta = PASTA_AGENTES) {
  const dir = path.join(pasta, "schema");
  return existsSync(dir) ? readdirSync(dir).filter((a) => a.endsWith(".json")).map((a) => a.slice(0, -5)).sort() : undefined;
}

export function carregarDefinicoes(pasta = PASTA_AGENTES, ferramentasMcp = ferramentasDoMcp(), schemas = schemasExportados(pasta)) {
  const definicoes = [];
  const problemas = [];
  for (const arquivo of readdirSync(pasta).filter((a) => a.endsWith(".md") && a !== "README.md").sort()) {
    try {
      const definicao = lerDefinicao(readFileSync(path.join(pasta, arquivo), "utf8"), arquivo);
      problemas.push(...validarDefinicao(definicao, arquivo, ferramentasMcp, schemas));
      definicoes.push(definicao);
    } catch (error) { problemas.push(error.message); }
  }
  return { definicoes, problemas };
}

const nativasClaude = (escreve) => ["Read", "Grep", "Glob", ...(escreve === "nao" ? [] : ["Edit", "Write"]), ...(["testes", "codigo"].includes(escreve) ? ["Bash"] : [])];

/** Gera o conteúdo de um subagente num runtime: { caminho relativo, texto }. */
export function gerar(definicao, runtime, modelos) {
  const { cabecalho: c, corpo } = definicao;
  const modelo = modelos[runtime]?.[c.modelo];
  if (!modelo) throw new Error(`config/modelos.json não traduz ${c.modelo} para ${runtime}.`);
  const aviso = `<!-- ${MARCA} a partir de agents/${c.nome}.md. Não edite aqui: mude a definição na infra e gere de novo. -->`;
  if (runtime === "claude-code") {
    const ferramentas = [...nativasClaude(c.escreve), ...c.ferramentas.map((f) => `mcp__${SERVIDOR_MCP}__${f}`)];
    return { caminho: `.claude/agents/${c.nome}.md`, texto: `---\nname: ${c.nome}\ndescription: ${c.papel}\ntools: ${ferramentas.join(", ")}\nmodel: ${modelo}\n---\n${aviso}\n\n${corpo}\n` };
  }
  if (runtime === "opencode") {
    const escreve = c.escreve !== "nao";
    const bash = ["testes", "codigo"].includes(c.escreve);
    return { caminho: `.opencode/agent/${c.nome}.md`, texto: `---\ndescription: ${c.papel}\nmode: subagent\nmodel: ${modelo}\ntools:\n  write: ${escreve}\n  edit: ${escreve}\n  bash: ${bash}\n---\n${aviso}\n\n${corpo}\n` };
  }
  if (runtime === "managed-agents") {
    const json = { $gerado: `${MARCA} a partir de agents/${c.nome}.md`, name: c.nome, description: c.papel, model: modelo, system: corpo, mcp_server: SERVIDOR_MCP, tools: c.ferramentas, writes: c.escreve, output_schema: c.schema, limits: c.limites };
    return { caminho: `agents/managed/${c.nome}.json`, texto: `${JSON.stringify(json, null, 2)}\n` };
  }
  throw new Error(`runtime desconhecido: ${runtime} (use ${RUNTIMES.join(", ")}).`);
}

/** Todos os arquivos de um runtime para um projeto. */
export function gerarParaProjeto(definicoes, runtime, projeto, modelos) {
  if (!PROJETOS.includes(projeto)) throw new Error(`projeto desconhecido: ${projeto}.`);
  return definicoes.filter((d) => d.cabecalho.projetos.includes(projeto)).map((d) => gerar(d, runtime, modelos));
}

/** Compara o gerado com a pasta do consumidor: arquivos faltando, diferentes e gerados que sobraram. */
export function compararSaida(arquivos, saida) {
  const problemas = [];
  for (const { caminho, texto } of arquivos) {
    const destino = path.join(saida, caminho);
    if (!existsSync(destino)) problemas.push(`falta ${caminho}`);
    else if (readFileSync(destino, "utf8") !== texto) problemas.push(`diferente: ${caminho}`);
  }
  const pastas = new Set(arquivos.map((a) => path.dirname(a.caminho)));
  for (const pasta of pastas) {
    const absoluta = path.join(saida, pasta);
    if (!existsSync(absoluta)) continue;
    for (const nome of readdirSync(absoluta)) {
      const relativo = path.join(pasta, nome);
      if (arquivos.some((a) => a.caminho === relativo)) continue;
      if (readFileSync(path.join(absoluta, nome), "utf8").includes(MARCA)) problemas.push(`sobrando (gerado e sem definição): ${relativo}`);
    }
  }
  return problemas;
}

function opcoes(args) {
  const o = {};
  for (let i = 0; i < args.length; i += 2) {
    if (!args[i].startsWith("--") || args[i + 1] === undefined) throw new Error(`opção inválida: ${args[i]}`);
    o[args[i].slice(2)] = args[i + 1];
  }
  return o;
}

export function main(argv = process.argv.slice(2)) {
  const [comando, ...resto] = argv;
  const { definicoes, problemas } = carregarDefinicoes();
  if (problemas.length) { console.error(problemas.join("\n")); return 1; }
  if (comando === "validar") { console.log(`Definições válidas: ${definicoes.length} subagentes em agents/.`); return 0; }
  if (comando !== "gerar" && comando !== "verificar") { console.error("uso: converter.mjs validar | gerar|verificar --runtime <runtime> --projeto <projeto> --saida <pasta>"); return 2; }
  const { runtime, projeto, saida } = opcoes(resto);
  if (!runtime || !projeto || !saida) { console.error("informe --runtime, --projeto e --saida."); return 2; }
  const modelos = JSON.parse(readFileSync(path.join(RAIZ, "config", "modelos.json"), "utf8"));
  const arquivos = gerarParaProjeto(definicoes, runtime, projeto, modelos);
  if (comando === "verificar") {
    const diferencas = compararSaida(arquivos, saida);
    if (diferencas.length) { console.error(`Subagentes de ${projeto} fora do que a infra gera (rode gerar):\n${diferencas.join("\n")}`); return 1; }
    console.log(`Subagentes de ${projeto} iguais aos da infra (${arquivos.length}).`);
    return 0;
  }
  for (const { caminho, texto } of arquivos) {
    const destino = path.join(saida, caminho);
    mkdirSync(path.dirname(destino), { recursive: true });
    writeFileSync(destino, texto);
  }
  console.log(`${arquivos.length} subagentes gerados para ${projeto} (${runtime}) em ${saida}.`);
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main();
