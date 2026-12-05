// Auditoria visual do NordTool: percorre as rotas em várias larguras, tira print e mede falhas comuns.
// uso: NT_EMAIL=… NT_SENHA=… [LARGURAS=375,1280] [SO_TELA=1] node auditoria-ui.mjs <saida> "<rotas separadas por vírgula>"
// Interface base v2: ver v2.md. Precisa do frontend local (NT_BASE, padrão http://127.0.0.1:5199) já apontando para um backend.
import { createRequire } from "node:module";
// O Playwright não é dependência deste repositório nem do frontend: procura na pasta de onde o script é rodado,
// depois ao lado do script e por fim no NODE_PATH. Instalação (gratuita): npm i --no-save playwright && npx playwright install chromium
function carregarPlaywright() {
  for (const base of [process.cwd() + "/", import.meta.url]) {
    try { return createRequire(base)("playwright"); } catch { /* tenta a próxima */ }
  }
  console.error("Playwright não encontrado. Na pasta de onde vai rodar: npm i --no-save playwright && npx playwright install chromium");
  process.exit(1);
}
const { chromium } = carregarPlaywright();
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.NT_BASE ?? "http://127.0.0.1:5199";
const EMAIL = process.env.NT_EMAIL, SENHA = process.env.NT_SENHA;
if (!EMAIL || !SENHA) { console.error("Defina NT_EMAIL e NT_SENHA (conta de teste local)."); process.exit(1); }
const SAIDA = process.argv[2] ?? "saida";
const ROTAS = (process.argv[3] ?? "").split(",").filter(Boolean);
const LARGURAS = (process.env.LARGURAS ?? "375,768,1280,1920").split(",").map(Number);
fs.mkdirSync(SAIDA, { recursive: true });

const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });

// Login uma vez e guarda a sessão (sessionStorage) para injetar nas outras páginas.
const ctxLogin = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const pl = await ctxLogin.newPage();
await pl.goto(BASE + "/login");
await pl.fill('input[type="email"], input[name="email"]', EMAIL);
await pl.fill('input[type="password"]', SENHA);
await pl.keyboard.press("Enter");
await pl.waitForURL(u => !u.pathname.startsWith("/login"), { timeout: 20000 });
await pl.waitForTimeout(1500);
const sessao = await pl.evaluate(() => JSON.stringify({ s: Object.entries(sessionStorage), l: Object.entries(localStorage) }));
await ctxLogin.close();

const medir = () => {
  const vw = innerWidth;
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none" && cs.opacity !== "0" && r.right > 0 && r.left < innerWidth && r.bottom > -5000; };
  const desc = el => { const t = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || el.getAttribute("placeholder") || "").trim().replace(/\s+/g, " ").slice(0, 40); return `${el.tagName.toLowerCase()}${t ? ` "${t}"` : ""}`; };
  const dentroDeRolagem = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === "auto" || o === "scroll" || o === "hidden" || o === "clip") return true; } return false; };
  const doc = document.documentElement;
  const transbordo = Math.max(doc.scrollWidth, document.body.scrollWidth) - vw;
  const forasDaTela = [];
  for (const el of document.querySelectorAll("body *")) {
    if (forasDaTela.length > 12) break;
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 2 && r.left < vw && !dentroDeRolagem(el) && getComputedStyle(el).position !== "fixed") forasDaTela.push(`${desc(el)} (${Math.round(r.left)}→${Math.round(r.right)})`);
  }
  const clicaveis = [...document.querySelectorAll("button, a[href], [role=button], input:not([type=hidden]), select, textarea, [role=tab]")].filter(vis);
  const pequenos = clicaveis.filter(el => { const r = el.getBoundingClientRect(); const t = el.getAttribute("type"); if (t === "checkbox" || t === "radio" || t === "range") return false; return r.height < 32 || r.width < 24; });
  const semNome = clicaveis.filter(el => (el.tagName === "BUTTON" || el.getAttribute("role") === "button") && !(el.textContent || "").trim() && !el.getAttribute("aria-label") && !el.getAttribute("title") && !el.getAttribute("aria-labelledby"));
  const textos = [...document.querySelectorAll("body *")].filter(el => vis(el) && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
  const fontes = {}; let minusculos = 0;
  for (const el of textos) { const f = parseFloat(getComputedStyle(el).fontSize); fontes[f] = (fontes[f] || 0) + 1; if (f < 12) minusculos++; }
  const cortados = textos.filter(el => el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== "visible" && getComputedStyle(el).textOverflow !== "ellipsis" && el.clientWidth > 0).slice(0, 8).map(desc);
  const alturasBotao = {}; for (const b of clicaveis.filter(e => e.tagName === "BUTTON")) { const h = Math.round(b.getBoundingClientRect().height); alturasBotao[h] = (alturasBotao[h] || 0) + 1; }
  const raios = {}; for (const b of clicaveis.filter(e => e.tagName === "BUTTON")) { const r = getComputedStyle(b).borderTopLeftRadius; raios[r] = (raios[r] || 0) + 1; }
  const h1 = [...document.querySelectorAll("h1")].filter(vis).map(e => e.textContent.trim().slice(0, 50));
  return { grosso: matchMedia("(pointer: coarse)").matches, transbordo, forasDaTela, pequenos: pequenos.length, pequenosEx: [...new Set(pequenos.map(e => `${desc(e)} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`))].slice(0, 30), semNome: semNome.length, semNomeEx: semNome.slice(0, 6).map(e => e.outerHTML.slice(0, 120)), minusculos, fontes, cortados, alturasBotao, raios, h1, altura: doc.scrollHeight, clicaveis: clicaveis.length };
};

const resultados = [];
for (const rota of ROTAS) {
  for (const w of LARGURAS) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 812 : w < 1000 ? 1024 : w < 1600 ? 800 : 1080 }, deviceScaleFactor: 1, hasTouch: w < 1000, isMobile: w < 600 });
    await ctx.addInitScript(dados => { const { s, l } = JSON.parse(dados); try { for (const [k, v] of s) sessionStorage.setItem(k, v); for (const [k, v] of l) if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch { /* */ } }, sessao);
    const p = await ctx.newPage();
    const erros = [];
    p.on("pageerror", e => erros.push("pageerror: " + e.message.slice(0, 160)));
    p.on("console", m => { if (m.type() === "error") erros.push(m.text().slice(0, 160)); });
    const nome = (rota.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "inicio") + "_" + w;
    try {
      await p.goto(BASE + rota, { waitUntil: "domcontentloaded", timeout: 30000 });
      await p.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
      await p.waitForTimeout(1200);
      // Fecha tutorial/novidades que abrem sozinhos, para medir a tela de verdade.
      for (let i = 0; i < 3; i++) { if (await p.locator('[role="dialog"][aria-modal="true"]').count()) { await p.keyboard.press("Escape"); await p.waitForTimeout(300); } }
      const m = await p.evaluate(medir);
      await p.screenshot({ path: path.join(SAIDA, nome + ".png"), fullPage: !process.env.SO_TELA, timeout: 20000 }).catch(async () => p.screenshot({ path: path.join(SAIDA, nome + ".png") }));
      resultados.push({ rota, w, url: p.url().replace(BASE, ""), erros: [...new Set(erros)].slice(0, 6), ...m });
      process.stdout.write(`${rota} ${w}: transbordo=${m.transbordo} pequenos=${m.pequenos} semNome=${m.semNome} <12px=${m.minusculos} erros=${erros.length}\n`);
    } catch (e) {
      resultados.push({ rota, w, falha: String(e).slice(0, 200) });
      process.stdout.write(`${rota} ${w}: FALHA ${String(e).slice(0, 120)}\n`);
    }
    await ctx.close();
  }
}
fs.writeFileSync(path.join(SAIDA, "resultado.json"), JSON.stringify(resultados, null, 1));
await browser.close();
