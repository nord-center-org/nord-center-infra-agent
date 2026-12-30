import test from "node:test";
import assert from "node:assert/strict";
import {verificarRodadaWilddraw} from "./validar-wilddraw-rodada2.mjs";
import {readFileSync} from "node:fs";
const arquivo=()=>readFileSync(new URL("../../features/games/rodada2-implantacao.md",import.meta.url),"utf8");
test("registro real tem 120 perguntas únicas e contagem declarada confere",()=>{
 const r=verificarRodadaWilddraw(arquivo());assert.equal(r.total+r.faltam.length,120);assert.equal(r.prontoLocal,r.total===120);
 assert.ok(r.faltam.every(x=>x.q>=1&&x.q<=120));
});
test("cabeçalho falso de entrega não autoriza ignorar áudio ou QA pendente",()=>{
 let t=arquivo().replace(/\d+\/120 itens verificados/u,"120/120 itens verificados").replace(/^\| 79 \|.*$/m,"| 79 | Trilha | Pendente Sound - arquivos bloqueados |");
 assert.throws(()=>verificarRodadaWilddraw(t),/cabeçalho declara/);
});
test("não aceita linhas duplicadas, ausência ou uma marca vaga como validação",()=>{
 const t=arquivo();const l=t.match(/^\| 56 \|.*$/m)[0];
 assert.throws(()=>verificarRodadaWilddraw(t+"\n"+l),/duplicada/);
 assert.throws(()=>verificarRodadaWilddraw(t.replace(l,"")),/120 perguntas/);
 assert.throws(()=>verificarRodadaWilddraw(t.replace(l,"| 56 | Itens | Validado local |")),/cabeçalho/);
});
test("mantém adiamento explícito de monetização, sem mudar escopo de cobrança",()=>{
 const t=arquivo().replace(/^\| 58 \|.*$/m,"| 58 | Monetização | Validado local - cobrança indevida ativada no jogo |");
 assert.throws(()=>verificarRodadaWilddraw(t),/monetização adiada/);
});
