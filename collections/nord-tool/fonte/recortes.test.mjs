import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { gerarRecortes, recortesPorDominio } from "./recortes.mjs";

const raiz = fileURLToPath(new URL("../../..", import.meta.url));
const geral = JSON.parse(readFileSync(resolve(raiz,"collections/nord-tool/nord-tool.postman_collection.json"),"utf8"));
const folhas = itens => itens.flatMap(i => i.item ? folhas(i.item) : [i]);

test("recortes versionados batem com o gerador e a collection geral", () => {
  execFileSync(process.execPath, ["collections/nord-tool/fonte/gerar.mjs", "--verificar"], {cwd:raiz});
  for (const slugs of Object.values(recortesPorDominio)) {
    for (const slug of Object.keys(slugs)) {
      const dir = resolve(raiz, "features", slug, "collections");
      assert.ok(lstatSync(dir).isDirectory());
      const doc = JSON.parse(readFileSync(resolve(dir, slug+".postman_collection.json"),"utf8"));
      assert.equal(doc.auth.bearer[0].value, "{{token}}");
      const items = doc.item.filter(i => !i.name.startsWith("Preparação:"));
      assert.equal(doc.item.length - items.length, Number(slugs[slug].some(c => c[2])));
      const semContexto = r => ({...r, header:r.header.filter(h => !["X-Obra","X-Fase"].includes(h.key))});
      assert.ok(items.length > 0);
      for (const [idx, i] of items.entries()) {
        const contexto = slugs[slug][idx][2];
        assert.equal(typeof contexto, "boolean");
        assert.equal(i.request.header.some(h => h.key === "X-Obra"), contexto);
        assert.equal(i.request.header.some(h => h.key === "X-Fase"), contexto);
        assert.equal(i.event.some(e => e.listen === "prerequest" && e.script.exec.some(l => l.includes("nordContextoPronto"))), contexto);
        if (i.name.endsWith(" (contrato)")) {
          const caso = slugs[slug].find(([op,,,seletor]) => seletor && i.name === op + " (contrato)");
          assert.ok(caso, "somente casos explicitamente selecionados");
          const [op, status, requerContexto, seletor] = caso;
          const orig = folhas(geral.item).filter(a => a.name.startsWith(op) && a.name.includes(seletor));
          assert.equal(orig.length, 1);
          const {description: _descricao, auth: _auth, ...publicavel} = orig[0].request;
          assert.deepEqual(i.request, requerContexto ? publicavel : semContexto(publicavel));
          assert.deepEqual(i.event.find(e => e.listen === "test").script.exec, [
            "eval(pm.collectionVariables.get('nordLib'));",
            "nord.verificar(" + JSON.stringify({op,status}) + ");",
          ]);
        } else {
          const original = folhas(geral.item).find(original => original.name === i.name)?.request;
          assert.deepEqual(i.request, contexto ? original : semContexto(original));
        }
        assert.equal(i.request.method, "GET");
        assert.ok(!i.request.auth);
      }
      const spec = JSON.parse(doc.variable.find(x => x.key === "nordContratos").value);
      assert.ok(Object.keys(spec.respostas).every(op => slugs[slug].some(([chave]) => chave === op)));
      assert.doesNotMatch(JSON.stringify(doc.item), /tokenUsuario|ACESSO_NEGADO|ULTIMO_ADMIN/);
    }
  }
});

function fixture(alteracoes = {}, mapa) {
  const op = "GET /a";
  const r = { tipo: "req", op, nome: "Caso", ...alteracoes };
  return {
    dominios: [{ arquivo:"dominio.mjs", itens:[r] }],
    itens: [{item:[{ name:"Caso", request:{ method:"GET", header:[] }, event:[] }]}],
    statusReal: {}, libSandbox:"", schemas:{}, respostas:{}, frontPorOp:{},
    existeSlug:s => s === "exemplo", mapa: mapa ?? {"dominio.mjs":{exemplo:[[op,200,false]]}},
  };
}

test("mapeamento rejeita slug inválido, domínio ausente, caso ambíguo e caso repetido", () => {
  assert.throws(() => gerarRecortes(fixture({}, {"dominio.mjs":{"../exemplo":[["GET /a",200,false]]}})), /Slug/);
  assert.throws(() => gerarRecortes(fixture({}, {"outro.mjs":{exemplo:[["GET /a",200,false]]}})), /ausente/);
  const f = fixture();
  f.dominios[0].itens.push(f.dominios[0].itens[0]);
  f.itens[0].item.push(f.itens[0].item[0]);
  assert.throws(() => gerarRecortes(f), /ambíguo/);
  assert.throws(() => gerarRecortes(fixture({}, {"dominio.mjs":{exemplo:[["GET /a",200,false],["GET /a",200,false]]}})), /repetido/);
});

test("não publica testes internos, dependências de preparação global ou operações de escrita", () => {
  for (const alteracao of [
    {auth:"usuario"}, {status:403}, {obs:"permissão de teste"}, {pre:"script"},
    {guardar:{variavel:"body.id"}}, {query:{id:"{{outroCaso}}"}}, {op:"POST /a"},
  ]) assert.throws(() => gerarRecortes(fixture(alteracao)), /dependente/);
});


test("contexto é obrigatório na seleção, não inferido pelos cabeçalhos padrão", () => {
  assert.throws(() => gerarRecortes(fixture({}, {"dominio.mjs":{exemplo:[["GET /a",200]]}})), /Contexto não declarado/);
  assert.throws(() => gerarRecortes(fixture({}, {"dominio.mjs":{exemplo:[["GET /a",200,true]]}})), /sem cabeçalhos/);
  const f = fixture();
  f.itens[0].item[0].request.header = [{key:"X-Obra",value:"{{idObra}}"},{key:"X-Fase",value:"{{idFase}}"}];
  assert.deepEqual(gerarRecortes(f).get("exemplo").item[0].request.header, []);
  assert.equal(gerarRecortes(f).get("exemplo").item.length, 1);
});
