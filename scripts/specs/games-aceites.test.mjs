import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {montarPainel,validarPainelGames} from "./games-aceites.mjs";
import {celulas} from "./lib.mjs";
const pasta=new URL("../../specs/SPEC-41-nordtool-games/",import.meta.url);
const c=()=>({ficha:readFileSync(new URL("README.md",pasta),"utf8"),plano:readFileSync(new URL("plano.md",pasta),"utf8"),matriz:readFileSync(new URL("../../features/games/inventario-33-jogos.md",pasta),"utf8"),dados:JSON.parse(readFileSync(new URL("aceites-dados.json",pasta),"utf8"))});
test("painel SPEC-41: exatamente 353 etapas e 33 IDs; status vem da ficha",()=>{
 const v=c(),p=montarPainel(v),rows=[...p.matchAll(/^\| E\d{3} \|/gm)];assert.equal(rows.length,353);assert.equal([...p.split("## Três números por jogo")[1].matchAll(/^\| [a-z]+ \|/gm)].length,33);assert.match(p,/etapas concluídas/);assert.deepEqual(validarPainelGames(fileURLToPath(new URL("../../",import.meta.url))),[]);
});
test("painel SPEC-41: prova parcial não altera contador, conclusão sem PR é recusada",()=>{
 const v=c(),a=montarPainel(v).match(/\*\*(\d+\/\d+) etapas concluídas\*\*/)[1];(v.dados.etapas.E001??={}).evidencia="teste novo | sem merge";const p=montarPainel(v);assert.ok(p.includes("teste novo \\| sem merge"));assert.ok(p.includes(a));
 v.ficha=v.ficha.replace(/^\| E001 \|[^\n\r]+/m,l=>{const c=celulas(l);c[3]="concluida";c[6]="-";return `| ${c.join(" | ")} |`;});assert.throws(()=>montarPainel(v),/Conclusão sem PR: E001/);
});
test("painel SPEC-41: métricas exigem prova e valores observados, IDs estáveis",()=>{
 const v=c();v.dados.jogos.kart={fpsPC:59.8};assert.throws(()=>montarPainel(v),/sem prova/);v.dados.jogos.kart.provaPC="PC físico, SHA e seed";assert.ok(montarPainel(v).includes("| kart | 59.8 | Pendente | Pendente | PC físico"));v.dados.jogos.kart.fpsPC=0;assert.throws(()=>montarPainel(v),/Medida inválida/);delete v.dados.jogos.kart;v.dados.jogos.inexistente={};assert.throws(()=>montarPainel(v),/jogo desconhecido/);
});
