#!/usr/bin/env node
// SPEC-02 E09: extrai o grafo de código de um repositório do NordTool para um SQLite.
//   node scripts/grafo/extrair.mjs --tipo backend|frontend|sql --raiz <pasta> --saida grafo.sqlite [--commit <sha>]
// Cada repositório gera o próprio arquivo no CI. As arestas entre repositórios (tela → endpoint, query → tabela)
// fecham na consulta, porque os nós de endpoint e de tabela têm o mesmo id nos três arquivos.
// Leitura por expressões regulares sobre as convenções dos repositórios (steering), sem dependências:
// JavaParser e tree-sitter ficaram para quando a heurística errar nos casos do piloto (passo 3).
import { readFileSync, readdirSync, statSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Prefixo comum dos controllers; o front chama os mesmos caminhos sem ele (API_BASE). */
export const PREFIXO_API = "/api/v1/nord-tool";
export const VERSAO_SCHEMA = 1;

const VERBOS = { GetMapping: "GET", PostMapping: "POST", PutMapping: "PUT", DeleteMapping: "DELETE", PatchMapping: "PATCH" };

/** Normaliza um caminho de endpoint: sem o prefixo da API, sem query string e com parâmetros como {}. */
export function normalizarCaminho(caminho) {
  let c = caminho.trim().replace(/\?.*$/, "");
  if (c.startsWith(PREFIXO_API)) c = c.slice(PREFIXO_API.length);
  c = c.replace(/\{[^}]*\}/g, "{}").replace(/\/+/g, "/");
  if (c.length > 1) c = c.replace(/\/$/, "");
  return c.startsWith("/") ? c : `/${c}`;
}

export const idEndpoint = (verbo, caminho) => `endpoint:${verbo} ${normalizarCaminho(caminho)}`;

/** Lê o arquivo com fim de linha \n, também quando foi salvo com \r\n (Windows). */
const lerTexto = (arquivo) => readFileSync(arquivo, "utf8").replace(/\r\n?/g, "\n");

function listar(pasta, filtro, saida = []) {
  if (!existsSync(pasta)) return saida;
  for (const nome of readdirSync(pasta)) {
    if (nome === "node_modules" || nome.startsWith(".")) continue;
    const completo = path.join(pasta, nome);
    if (statSync(completo).isDirectory()) listar(completo, filtro, saida);
    else if (filtro(completo)) saida.push(completo);
  }
  return saida.sort();
}

/** Troca comentários por espaços, mantendo as linhas e os textos entre aspas. */
export function semComentarios(fonte) {
  let saida = "";
  for (let i = 0; i < fonte.length; i++) {
    const c = fonte[i];
    if (c === "/" && fonte[i + 1] === "/") { while (i < fonte.length && fonte[i] !== "\n") i++; saida += "\n"; continue; }
    if (c === "/" && fonte[i + 1] === "*") {
      i += 2;
      while (i < fonte.length && !(fonte[i] === "*" && fonte[i + 1] === "/")) { if (fonte[i] === "\n") saida += "\n"; i++; }
      i++; continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      const fim = c; saida += c; i++;
      while (i < fonte.length && fonte[i] !== fim) { if (fonte[i] === "\\") { saida += fonte[i++]; } saida += fonte[i++] ?? ""; }
      saida += fim; continue;
    }
    saida += c;
  }
  return saida;
}

/** Conta chaves fora de textos entre aspas. */
function saldoChaves(linha) {
  let saldo = 0, aspas = null;
  for (let i = 0; i < linha.length; i++) {
    const c = linha[i];
    if (aspas) { if (c === "\\") i++; else if (c === aspas) aspas = null; continue; }
    if (c === '"' || c === "'" || c === "`") aspas = c;
    else if (c === "{") saldo++;
    else if (c === "}") saldo--;
  }
  return saldo;
}

/** A linha abre alguma chave fora de textos entre aspas. */
function abreChave(linha) {
  let aspas = null;
  for (let i = 0; i < linha.length; i++) {
    const c = linha[i];
    if (aspas) { if (c === "\\") i++; else if (c === aspas) aspas = null; continue; }
    if (c === '"' || c === "'" || c === "`") aspas = c;
    else if (c === "{") return true;
  }
  return false;
}

class Grafo {
  constructor(projeto) { this.projeto = projeto; this.nos = new Map(); this.arestas = new Map(); }
  no(id, tipo, nome, arquivo = null, linha = null) {
    const atual = this.nos.get(id);
    if (!atual || (atual.arquivo === null && arquivo !== null)) this.nos.set(id, { id, tipo, nome, arquivo, linha, projeto: this.projeto });
    return id;
  }
  aresta(origem, destino, tipo, arquivo = null, linha = null) {
    const chave = `${origem}|${destino}|${tipo}`;
    if (!this.arestas.has(chave)) this.arestas.set(chave, { origem, destino, tipo, arquivo, linha });
  }
}

// ---------- SQL (queries dos .properties e DDL) ----------

/** Tabelas que um SQL lê e escreve. */
export function tabelasDoSql(sql) {
  const texto = sql.replace(/\s+/g, " ");
  const escreve = new Set(), le = new Set();
  const nome = "([a-z_][a-z0-9_]*(?:\\.[a-z_][a-z0-9_]*)?)";
  for (const m of texto.matchAll(new RegExp(`\\b(?:INSERT\\s+INTO|UPDATE|DELETE\\s+FROM|MERGE\\s+INTO)\\s+${nome}`, "gi"))) escreve.add(m[1].toLowerCase());
  for (const m of texto.matchAll(new RegExp(`\\b(?:FROM|JOIN|USING)\\s+${nome}`, "gi"))) le.add(m[1].toLowerCase());
  const reservadas = new Set(["select", "lateral", "unnest", "generate_series", "jsonb_array_elements", "jsonb_each", "values", "only", "set", "skip", "nowait", "of", "cast", "extract"]);
  for (const t of escreve) le.delete(t);
  // Nome com ponto só vale como esquema.tabela do public; o resto é alias.coluna (por exemplo EXTRACT(x FROM c.dh)).
  const filtrar = (s) => [...s].filter((t) => !t.includes(".") || t.startsWith("public.")).map((t) => t.replace(/^public\./, "")).filter((t) => !reservadas.has(t));
  // CTEs (WITH nome AS) não são tabelas.
  const ctes = new Set([...texto.matchAll(/(?:\bWITH|,)\s*(?:RECURSIVE\s+)?([a-z_][a-z0-9_]*)\s+AS\s+(?:(?:NOT\s+)?MATERIALIZED\s+)?\(/gi)].map((m) => m[1].toLowerCase()));
  return { le: filtrar(le).filter((t) => !ctes.has(t)), escreve: filtrar(escreve).filter((t) => !ctes.has(t)) };
}

/** Chaves de query de um .properties, com o SQL e a linha da chave (aceita continuação com \). */
export function lerProperties(texto) {
  const linhas = texto.split(/\r?\n/);
  const saida = [];
  for (let i = 0; i < linhas.length; i++) {
    const m = /^([A-Za-z0-9_.-]+)\s*=(.*)$/.exec(linhas[i]);
    if (!m) continue;
    const inicio = i + 1;
    let valor = m[2];
    while (valor.endsWith("\\") && i + 1 < linhas.length) valor = `${valor.slice(0, -1)} ${linhas[++i]}`;
    saida.push({ chave: m[1], sql: valor, linha: inicio });
  }
  return saida;
}

function extrairQueries(grafo, raiz, arquivos) {
  const chaves = new Set();
  for (const arquivo of arquivos) {
    const relativo = path.relative(raiz, arquivo);
    for (const { chave, sql, linha } of lerProperties(lerTexto(arquivo))) {
      chaves.add(chave);
      const idQuery = grafo.no(`query:${chave}`, "query", chave, relativo, linha);
      const { le, escreve } = tabelasDoSql(sql);
      for (const t of le) grafo.aresta(idQuery, grafo.no(`tabela:${t}`, "tabela", t), "le_tabela", relativo, linha);
      for (const t of escreve) grafo.aresta(idQuery, grafo.no(`tabela:${t}`, "tabela", t), "escreve_tabela", relativo, linha);
    }
  }
  return chaves;
}

export function extrairSql(raiz, projeto = "nord-tool-scripts-sql") {
  const grafo = new Grafo(projeto);
  for (const arquivo of listar(raiz, (a) => a.endsWith(".sql"))) {
    const relativo = path.relative(raiz, arquivo);
    const linhas = lerTexto(arquivo).split("\n");
    linhas.forEach((texto, i) => {
      const m = /\bCREATE\s+(?:UNLOGGED\s+)?TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-z_][a-z0-9_.]*)/i.exec(texto);
      if (m) {
        const t = m[1].toLowerCase().replace(/^public\./, "");
        grafo.no(`tabela:${t}`, "tabela", t, relativo, i + 1);
      }
    });
  }
  return grafo;
}

// ---------- Backend Java ----------

const RE_METODO = /^\s*(?:@\w+(?:\([^)]*\))?\s+)*(?:(?:public|protected|private|static|final|abstract|synchronized|default)\s+)*(?:<[^>]+>\s+)?[\w$.<>?,\[\]\s]+?\s+(\w+)\s*\(/;
const NAO_METODO = new Set(["if", "for", "while", "switch", "catch", "return", "new", "else", "try", "synchronized", "throw"]);

function primeiroTexto(anotacao) {
  const m = /"([^"]*)"/.exec(anotacao);
  return m ? m[1] : "";
}

/** Chaves de query citadas numa linha: o texto exato ou um prefixo montado ("SPS.X." + nome, "SPD.Y.%02d".formatted). */
export function chavesNaLinha(linha, chavesQuery) {
  const achadas = [];
  for (const c of linha.matchAll(/"([A-Z]{3}\.[A-Za-z0-9_.%-]*)"(\s*\+)?/g)) {
    if (chavesQuery.has(c[1])) { achadas.push(c[1]); continue; }
    const prefixo = c[1].includes("%") ? c[1].slice(0, c[1].indexOf("%")) : c[2] ? c[1] : null;
    if (prefixo && prefixo.length > 4) for (const chave of chavesQuery) if (chave.startsWith(prefixo)) achadas.push(chave);
  }
  return achadas;
}

/** Lê um arquivo Java: classe, campos injetados, métodos, endpoints, chamadas e queries usadas. */
export function lerJava(fonte, relativo, chavesQuery = new Set()) {
  const texto = semComentarios(fonte);
  const linhas = texto.split("\n");
  const pacote = /^\s*package\s+([\w.]+)\s*;/m.exec(texto)?.[1] ?? "";
  const cabecalho = /\b(class|interface|enum|record)\s+(\w+)(?:<[^>{]*>)?([^{]*)\{/.exec(texto);
  if (!cabecalho) return null;
  const classe = cabecalho[2];
  const implementa = [...(/\bimplements\s+([^{]+)/.exec(cabecalho[3])?.[1] ?? "").split(",")].map((s) => s.trim().replace(/<.*$/, "")).filter(Boolean);
  const estende = /\bextends\s+([\w.]+)/.exec(cabecalho[3])?.[1];
  const antes = texto.slice(0, cabecalho.index);
  const base = /@RequestMapping\(([^)]*)\)/.exec(antes);
  const prefixo = base ? primeiroTexto(base[1]) : "";
  const linhaClasse = texto.slice(0, cabecalho.index).split("\n").length;
  const campos = new Map();
  for (const m of texto.matchAll(/^\s*(?:private|protected|public)?\s*(?:final\s+)?([A-Z][\w]*(?:<[^;=()]*>)?)\s+(\w+)\s*;/gm)) campos.set(m[2], m[1].replace(/<.*$/, ""));
  // Repositórios que guardam a query num campo (this.qBuscar = queries.get("SPS...")) e usam o campo nos métodos.
  const aliasQuery = new Map();
  for (const m of texto.matchAll(/(?:this\.)?(\w+)\s*=\s*[^;=]*"([A-Z]{3}\.[A-Za-z0-9_.-]+)"/g)) if (chavesQuery.has(m[2])) aliasQuery.set(m[1], m[2]);
  const metodos = [];
  const queriesDaClasse = [];
  let profundidade = 0, atual = null, anotacoes = [];
  linhas.forEach((linha, i) => {
    const numero = i + 1;
    const aberta = anotacoes.at(-1);
    const parenteses = (t) => (t.match(/\(/g) ?? []).length - (t.match(/\)/g) ?? []).length;
    if (profundidade === 1 && !atual && aberta && parenteses(aberta.argumentos) > 0) {
      // Anotação que continua na linha seguinte, como @PostMapping(value = "/x",\n consumes = ...).
      aberta.argumentos += ` ${linha.trim()}`;
    } else if (profundidade === 1 && !atual) {
      const anotacao = /^\s*@([\w.]+)(\(.*)?$/.exec(linha);
      const m = anotacao ? null : RE_METODO.exec(linha);
      if (anotacao) anotacoes.push({ nome: anotacao[1].split(".").pop(), argumentos: anotacao[2] ?? "" });
      else if (m && !NAO_METODO.has(m[1]) && !/=/.test(linha.split("(")[0])) {
        atual = { nome: m[1], linha: numero, anotacoes, chamadas: [], queries: [], abriu: false };
        metodos.push(atual);
        anotacoes = [];
      } else if (linha.trim()) anotacoes = [];
    }
    if (atual) {
      for (const c of linha.matchAll(/\b(\w+)\.(\w+)\s*\(/g)) if (campos.has(c[1])) atual.chamadas.push({ tipo: campos.get(c[1]), metodo: c[2], linha: numero });
      for (const c of linha.matchAll(/\bthis\.(\w+)\s*\(|(?<![.\w])(\w+)\s*\(/g)) {
        const nome = c[1] ?? c[2];
        if (nome && !NAO_METODO.has(nome) && nome !== atual.nome) atual.chamadas.push({ tipo: classe, metodo: nome, linha: numero, local: true });
      }
      const construtor = atual.nome === classe;
      // O construtor só valida ou guarda as chaves; quem usa a query é o método que a executa.
      for (const chave of chavesNaLinha(linha, chavesQuery)) {
        if (!construtor) atual.queries.push({ chave, linha: numero });
        else if (![...aliasQuery.values()].includes(chave)) queriesDaClasse.push({ chave, linha: numero });
      }
      if (!construtor) for (const [alias, chave] of aliasQuery) if (new RegExp(`\\b${alias}\\b`).test(linha)) atual.queries.push({ chave, linha: numero });
    }
    else if (profundidade >= 1) {
      // Chave guardada num campo da classe (lista, mapa) e usada por nome montado no método: fica ligada à classe.
      for (const chave of chavesNaLinha(linha, chavesQuery)) if (![...aliasQuery.values()].includes(chave)) queriesDaClasse.push({ chave, linha: numero });
    }
    profundidade += saldoChaves(linha);
    if (atual) {
      // A assinatura pode ocupar várias linhas: o método só fecha depois de abrir o corpo, ou no ; de uma declaração sem corpo.
      // Um corpo aberto e fechado na mesma linha (int x() { return 1; }) também fecha.
      if (profundidade > 1) atual.abriu = true;
      else if (atual.abriu || /;\s*$/.test(linha) || abreChave(linha)) atual = null;
    }
  });
  const endpoints = [];
  for (const metodo of metodos) {
    for (const a of metodo.anotacoes) {
      let verbo = VERBOS[a.nome];
      if (!verbo && a.nome === "RequestMapping") verbo = /RequestMethod\.(\w+)/.exec(a.argumentos)?.[1];
      if (!verbo) continue;
      endpoints.push({ metodo: metodo.nome, verbo, caminho: `${prefixo}${primeiroTexto(a.argumentos)}`, linha: metodo.linha });
    }
  }
  const usadas = new Set(metodos.flatMap((m) => m.queries.map((q) => q.chave)));
  return { pacote, classe, implementa, estende, arquivo: relativo, linha: linhaClasse, metodos, endpoints, queries: queriesDaClasse.filter((q) => !usadas.has(q.chave)) };
}

export function extrairBackend(raiz, projeto = "nord-tool-backend") {
  const grafo = new Grafo(projeto);
  const chaves = extrairQueries(grafo, raiz, listar(path.join(raiz, "src", "main", "resources"), (a) => a.endsWith(".properties") && a.includes(`${path.sep}query${path.sep}`)));
  const classes = listar(path.join(raiz, "src", "main", "java"), (a) => a.endsWith(".java"))
    .map((a) => lerJava(lerTexto(a), path.relative(raiz, a), chaves)).filter(Boolean);
  const conhecidas = new Set(classes.map((c) => c.classe));
  for (const c of classes) {
    const idClasse = grafo.no(`classe:${c.classe}`, "classe", `${c.pacote}.${c.classe}`, c.arquivo, c.linha);
    for (const i of c.implementa) if (conhecidas.has(i)) grafo.aresta(idClasse, `classe:${i}`, "implementa", c.arquivo, c.linha);
    if (c.estende && conhecidas.has(c.estende)) grafo.aresta(idClasse, `classe:${c.estende}`, "estende", c.arquivo, c.linha);
    for (const q of c.queries) grafo.aresta(idClasse, `query:${q.chave}`, "usa_query", c.arquivo, q.linha);
    for (const m of c.metodos) {
      const idMetodo = grafo.no(`metodo:${c.classe}.${m.nome}`, "metodo", `${c.classe}.${m.nome}`, c.arquivo, m.linha);
      grafo.aresta(idClasse, idMetodo, "define", c.arquivo, m.linha);
      for (const q of m.queries) grafo.aresta(idMetodo, `query:${q.chave}`, "usa_query", c.arquivo, q.linha);
    }
  }
  const metodosPorClasse = new Map(classes.map((c) => [c.classe, new Set(c.metodos.map((m) => m.nome))]));
  for (const c of classes) {
    for (const m of c.metodos) {
      for (const ch of m.chamadas) {
        if (!metodosPorClasse.get(ch.tipo)?.has(ch.metodo)) continue;
        if (ch.local && ch.tipo !== c.classe) continue;
        grafo.aresta(`metodo:${c.classe}.${m.nome}`, `metodo:${ch.tipo}.${ch.metodo}`, "chama", c.arquivo, ch.linha);
      }
    }
    for (const e of c.endpoints) {
      const id = idEndpoint(e.verbo, e.caminho);
      grafo.no(id, "endpoint", id.slice("endpoint:".length), c.arquivo, e.linha);
      grafo.aresta(`metodo:${c.classe}.${e.metodo}`, id, "expoe", c.arquivo, e.linha);
    }
  }
  return grafo;
}

// ---------- Frontend React ----------

/** Constantes de texto do arquivo (const BASE = "/x" ou `${BASE}/y`), já resolvidas. */
function constantesDeTexto(texto) {
  const brutas = new Map();
  for (const m of texto.matchAll(/^\s*(?:export\s+)?const\s+([A-Z_][A-Z0-9_]*)\s*(?::\s*string\s*)?=\s*(["'`])([^"'`\n]*)\2\s*;?/gm)) brutas.set(m[1], m[3]);
  const resolvidas = new Map();
  const resolver = (nome, visitados = new Set()) => {
    if (resolvidas.has(nome)) return resolvidas.get(nome);
    if (visitados.has(nome) || !brutas.has(nome)) return null;
    visitados.add(nome);
    const valor = brutas.get(nome).replace(/\$\{(\w+)\}/g, (_, n) => resolver(n, visitados) ?? "{}");
    resolvidas.set(nome, valor);
    return valor;
  };
  for (const nome of brutas.keys()) resolver(nome);
  return resolvidas;
}

/** Lê um literal (aspas ou template) a partir de i; devolve o caminho e o índice depois dele. */
function lerLiteral(texto, i, constantes) {
  const aspa = texto[i];
  let caminho = "", j = i + 1;
  while (j < texto.length && texto[j] !== aspa) {
    if (aspa === "`" && texto[j] === "$" && texto[j + 1] === "{") {
      let k = j + 2, nivel = 1;
      while (k < texto.length && nivel > 0) { if (texto[k] === "{") nivel++; else if (texto[k] === "}") nivel--; k++; }
      const expr = texto.slice(j + 2, k - 1).trim();
      if (constantes.has(expr)) caminho += constantes.get(expr);
      else if (caminho === "" || caminho.endsWith("/")) caminho += "{}";
      // Interpolação colada no fim de um trecho (por exemplo /lancamentos${qs}) é query string: fica fora.
      j = k; continue;
    }
    if (texto[j] === "\\") j++;
    caminho += texto[j++];
  }
  return { caminho, fim: j + 1 };
}

/** Chamadas de apiFetch e apiBlob num trecho: caminho, verbo e linha (o verbo vem de corpo("X") ou method: "X" nos argumentos). */
export function chamadasApiFetch(texto, constantes = new Map(), linhaInicial = 1) {
  const chamadas = [];
  for (const m of texto.matchAll(/\bapi(?:Fetch|Blob)\b/g)) {
    let i = m.index + m[0].length;
    while (/\s/.test(texto[i])) i++;
    if (texto[i] === "<") { let nivel = 0; do { if (texto[i] === "<") nivel++; else if (texto[i] === ">") nivel--; i++; } while (i < texto.length && nivel > 0); }
    while (/\s/.test(texto[i])) i++;
    if (texto[i] !== "(") continue;
    i++;
    while (/\s/.test(texto[i])) i++;
    if (!["'", '"', "`"].includes(texto[i])) continue;
    const { caminho, fim } = lerLiteral(texto, i, constantes);
    let k = fim, nivel = 1, aspas = null;
    while (k < texto.length && nivel > 0) {
      const c = texto[k];
      if (aspas) { if (c === "\\") k++; else if (c === aspas) aspas = null; }
      else if (c === '"' || c === "'" || c === "`") aspas = c;
      else if (c === "(") nivel++;
      else if (c === ")") nivel--;
      k++;
    }
    const argumentos = texto.slice(fim, k);
    const verbo = /corpo\(\s*["'](\w+)["']/.exec(argumentos)?.[1] ?? /method:\s*["'](\w+)["']/.exec(argumentos)?.[1] ?? "GET";
    chamadas.push({ verbo: verbo.toUpperCase(), caminho, linha: linhaInicial + texto.slice(0, m.index).split("\n").length - 1 });
  }
  return chamadas;
}

/** Lê um service: o objeto exportado (ou funções exportadas) e, por método, os endpoints que ele chama. */
export function lerServiceFront(fonte, relativo) {
  const texto = semComentarios(fonte);
  const constantes = constantesDeTexto(texto);
  const nomeService = path.basename(relativo).replace(/\.(ts|tsx)$/, "");
  const linhas = texto.split("\n");
  const metodos = [];
  let atual = null, dentroObjeto = false, profundidade = 0, objeto = null;
  const objetos = [];
  const abrir = (nome, numero, dono = null) => { atual = { nome, objeto: dono, linha: numero, chamadas: [], trecho: [] }; metodos.push(atual); };
  linhas.forEach((linha, i) => {
    const numero = i + 1;
    const inicioObjeto = /^export\s+const\s+(\w+)\s*(?::[^=]+)?=\s*\{/.exec(linha);
    if (inicioObjeto && profundidade === 0) { dentroObjeto = true; objeto = inicioObjeto[1]; objetos.push(objeto); }
    const funcao = profundidade === 0 ? /^export\s+(?:async\s+)?function\s+(\w+)/.exec(linha) : null;
    if (funcao) abrir(funcao[1], numero);
    if (dentroObjeto && profundidade === 1) {
      const prop = /^\s*(?:async\s+)?(\w+)\s*(?::\s*(?:async\s*)?(?:\([^)]*\)|\w+)\s*(?::\s*[^=]+)?=>|\([^)]*\)\s*(?::[^{]+)?\{)/.exec(linha);
      if (prop) abrir(prop[1], numero, objeto);
    }
    if (atual) atual.trecho.push(linha);
    profundidade += saldoChaves(linha);
    if (dentroObjeto && profundidade <= 0) { dentroObjeto = false; atual = null; }
    if (funcao === null && !dentroObjeto && profundidade === 0) atual = null;
  });
  for (const m of metodos) { m.chamadas = chamadasApiFetch(m.trecho.join("\n"), constantes, m.linha); delete m.trecho; }
  return { service: nomeService, objetos, arquivo: relativo, metodos };
}

/** Id do método de um service: o objeto exportado faz parte dele, porque um arquivo pode exportar mais de um. */
const idMetodoFront = (s, objeto, nome) => `front:${s.service}:${objeto ? `${objeto}.` : ""}${nome}`;

export function extrairFrontend(raiz, projeto = "nord-tool-frontend") {
  const grafo = new Grafo(projeto);
  const pastaApp = path.join(raiz, "src", "react-app");
  const ehCodigo = (a) => /\.(ts|tsx)$/.test(a) && !/\.(test|spec)\.(ts|tsx)$/.test(a) && !a.endsWith(".d.ts");
  const services = listar(path.join(pastaApp, "services"), ehCodigo).map((a) => lerServiceFront(lerTexto(a), path.relative(raiz, a)));
  const porImport = new Map();
  for (const s of services) {
    const idService = grafo.no(`service:${s.service}`, "service", s.service, s.arquivo, 1);
    porImport.set(s.service, s);
    for (const m of s.metodos) {
      const idMetodo = grafo.no(idMetodoFront(s, m.objeto, m.nome), "metodo_front", `${m.objeto ?? s.service}.${m.nome}`, s.arquivo, m.linha);
      grafo.aresta(idService, idMetodo, "define", s.arquivo, m.linha);
      for (const c of m.chamadas) {
        const id = idEndpoint(c.verbo, c.caminho);
        grafo.no(id, "endpoint", id.slice("endpoint:".length));
        grafo.aresta(idMetodo, id, "chama_endpoint", s.arquivo, c.linha);
      }
    }
  }
  for (const arquivo of listar(pastaApp, (a) => ehCodigo(a) && !a.includes(`${path.sep}services${path.sep}`))) {
    const relativo = path.relative(raiz, arquivo);
    const texto = semComentarios(lerTexto(arquivo));
    const usados = new Map();
    for (const m of texto.matchAll(/import\s*\{([^}]+)\}\s*from\s*["'][^"']*\/services\/(\w+)["']/g)) {
      const s = porImport.get(m[2]);
      if (!s) continue;
      for (const nome of m[1].split(",").map((n) => n.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop()).filter(Boolean)) {
        if (s.objetos.includes(nome)) usados.set(nome, { s, objeto: nome });
        else if (s.metodos.some((mm) => mm.nome === nome && !mm.objeto)) usados.set(nome, { s, funcao: nome });
      }
    }
    if (!usados.size) continue;
    const tipo = relativo.includes(`${path.sep}pages${path.sep}`) ? "tela" : "componente";
    const idArquivo = grafo.no(`${tipo}:${relativo.replace(/\\/g, "/")}`, tipo, path.basename(relativo), relativo, 1);
    texto.split("\n").forEach((linha, i) => {
      for (const [nome, uso] of usados) {
        const re = uso.objeto ? new RegExp(`\\b${nome}\\.(\\w+)\\s*\\(`, "g") : new RegExp(`(?<![.\\w])${nome}\\s*\\(`, "g");
        for (const m of linha.matchAll(re)) {
          const metodo = uso.objeto ? m[1] : uso.funcao;
          const dono = uso.objeto ?? null;
          if (uso.s.metodos.some((mm) => mm.nome === metodo && mm.objeto === dono)) grafo.aresta(idArquivo, idMetodoFront(uso.s, dono, metodo), "usa", relativo, i + 1);
        }
      }
    });
  }
  return grafo;
}

// ---------- SQLite ----------

export async function gravarSqlite(grafo, saida, meta = {}) {
  const { DatabaseSync } = await import("node:sqlite");
  if (existsSync(saida)) rmSync(saida);
  const db = new DatabaseSync(saida);
  db.exec(`
    CREATE TABLE meta (chave TEXT PRIMARY KEY, valor TEXT);
    CREATE TABLE nos (id TEXT PRIMARY KEY, tipo TEXT NOT NULL, nome TEXT NOT NULL, arquivo TEXT, linha INTEGER, projeto TEXT NOT NULL);
    CREATE TABLE arestas (origem TEXT NOT NULL, destino TEXT NOT NULL, tipo TEXT NOT NULL, arquivo TEXT, linha INTEGER, PRIMARY KEY (origem, destino, tipo));
    CREATE INDEX arestas_destino ON arestas (destino, tipo);
  `);
  const insMeta = db.prepare("INSERT INTO meta VALUES (?, ?)");
  for (const [k, v] of Object.entries({ versao_schema: String(VERSAO_SCHEMA), projeto: grafo.projeto, gerado_em: new Date().toISOString(), ...meta })) insMeta.run(k, v);
  const insNo = db.prepare("INSERT INTO nos VALUES (?, ?, ?, ?, ?, ?)");
  const insAresta = db.prepare("INSERT INTO arestas VALUES (?, ?, ?, ?, ?)");
  db.exec("BEGIN");
  for (const n of grafo.nos.values()) insNo.run(n.id, n.tipo, n.nome, n.arquivo?.replace(/\\/g, "/") ?? null, n.linha, n.projeto);
  for (const a of grafo.arestas.values()) insAresta.run(a.origem, a.destino, a.tipo, a.arquivo?.replace(/\\/g, "/") ?? null, a.linha);
  db.exec("COMMIT");
  db.close();
  return { nos: grafo.nos.size, arestas: grafo.arestas.size };
}

export function extrair(tipo, raiz) {
  if (tipo === "backend") return extrairBackend(raiz);
  if (tipo === "frontend") return extrairFrontend(raiz);
  if (tipo === "sql") return extrairSql(raiz);
  throw new Error(`Tipo desconhecido: ${tipo} (use backend, frontend ou sql).`);
}

async function principal(argv) {
  const arg = (nome) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : undefined; };
  const tipo = arg("tipo"), raiz = arg("raiz") ?? ".", saida = arg("saida") ?? "grafo-codigo.sqlite";
  if (!tipo) { console.error("uso: extrair.mjs --tipo backend|frontend|sql --raiz <pasta> --saida <arquivo.sqlite> [--commit <sha>]"); return 2; }
  const grafo = extrair(tipo, path.resolve(raiz));
  const total = await gravarSqlite(grafo, saida, arg("commit") ? { commit: arg("commit") } : {});
  const porTipo = {};
  for (const a of grafo.arestas.values()) porTipo[a.tipo] = (porTipo[a.tipo] ?? 0) + 1;
  console.log(JSON.stringify({ tipo, saida, ...total, arestas_por_tipo: porTipo }));
  return 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await principal(process.argv.slice(2));
