// Exercício opcional do runner real usando HTTP efêmero local e dados fictícios.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
const cwd = fileURLToPath(new URL("../../..", import.meta.url));

for (const tipo of ["token", "login", "ambíguo"]) test("Newman controle-chaves: " + tipo, { timeout: 90000 }, async () => {
  const erros = [], trilha = [];
  const server = createServer((req,res) => {
    const rota = new URL(req.url, "http://localhost").pathname;
    const chamada = rota.split("/api/v1/nord-tool/")[1];
    trilha.push(chamada);
    let body;
    if (chamada === "auth/login" && tipo === "login" && req.method === "POST") {
      body = {token:"somente-token-de-fixture"};
    } else {
      if (req.headers.authorization !== "Bearer somente-token-de-fixture") erros.push("autenticação da fixture não enviada");
      if (chamada === "contexto/obras") {
        body = [{id:10, fases:tipo === "ambíguo" ? [{id:20},{id:21}] : [{id:20}]}];
      } else if (["controleChaves/obras","controleChaves/dashboard","controleChaves/ferramentas"].includes(chamada)) {
        if (req.headers["x-obra"] !== "10" || req.headers["x-fase"] !== "20") erros.push("contexto não propagado");
        body = chamada.endsWith("/dashboard") ? {qtChavesEmCampo:0,retiradasRecentes:[]} : [];
      } else { erros.push("rota inesperada"); }
    }
    res.writeHead(200, { "Content-Type":"application/json" });
    res.end(JSON.stringify({timestamp:"2026-01-01T00:00:00Z",nrStatus:200,txMensagem:"OK",body}));
  }).listen(0,"127.0.0.1");
  await once(server,"listening");
  const subprocess = spawn(process.env.NORD_TEST_PWSH || "pwsh", [
    "-NoProfile","-File","scripts/api/newman-run.ps1","-Feature","controle-chaves",
    "-BaseUrl","http://127.0.0.1:"+server.address().port,
    "-TokenEnvVar","NORD_FIXTURE_TOKEN","-EmailEnvVar","NORD_FIXTURE_EMAIL","-SenhaEnvVar","NORD_FIXTURE_SENHA",
    "-NewmanVersion","6.2.1",
  ], {cwd, env:{...process.env, NORD_FIXTURE_TOKEN:tipo === "login"?"":"somente-token-de-fixture",
    NORD_FIXTURE_EMAIL:tipo === "login"?"nord@example.test":"", NORD_FIXTURE_SENHA:tipo === "login"?"senha-ficticia":""}});
  let out = "";
  subprocess.stdout.on("data", p => out += p);
  subprocess.stderr.on("data", p => out += p);
  try {
    const [code] = await once(subprocess, "close");
    assert.equal(code, tipo === "ambíguo" ? 1 : 0, out);
    assert.deepEqual(erros, []);
    assert.deepEqual(trilha, [...(tipo === "login" ? ["auth/login"] : []), "contexto/obras", ...(tipo === "ambíguo" ? [] : ["controleChaves/obras","controleChaves/dashboard","controleChaves/ferramentas"])], out);
  } finally { server.close(); }
});

for (const [slug, rota, corpo] of [["meus-dados","conta/dados",{nmNome:"Pessoa QA"}], ["bloco-notas","blocos-notas",[]], ["treinos","treinos/sessoes",[]]]) {
  for (const fases of [[],[{id:20},{id:21}]]) test(`Newman ${slug}: ${fases.length} fases`, {timeout:90000}, async () => {
    const trilha=[], erros=[];
    const server=createServer((req,res)=>{
      const chamada=new URL(req.url,"http://localhost").pathname.split("/api/v1/nord-tool/")[1];
      trilha.push(chamada);
      if (req.headers.authorization!=="Bearer somente-token-de-fixture") erros.push("token ausente");
      if (req.headers["x-obra"]!==undefined||req.headers["x-fase"]!==undefined) erros.push("contexto indevido");
      const body=chamada==="contexto/obras"?[{id:10,fases}]:corpo;
      res.writeHead(200,{"Content-Type":"application/json"});
      res.end(JSON.stringify({timestamp:"2026-01-01T00:00:00Z",nrStatus:200,txMensagem:"OK",body}));
    }).listen(0,"127.0.0.1");
    await once(server,"listening");
    const subprocess=spawn(process.env.NORD_TEST_PWSH||"pwsh",[
      "-NoProfile","-File","scripts/api/newman-run.ps1","-Feature",slug,
      "-BaseUrl","http://127.0.0.1:"+server.address().port,
      "-TokenEnvVar","NORD_FIXTURE_TOKEN","-NewmanVersion","6.2.1",
    ],{cwd,env:{...process.env,NORD_FIXTURE_TOKEN:"somente-token-de-fixture"}});
    let out="";
    subprocess.stdout.on("data",p=>out+=p);
    subprocess.stderr.on("data",p=>out+=p);
    try {
      const [code]=await once(subprocess,"close");
      assert.equal(code,0,out);
      assert.deepEqual(trilha,[rota],out);
      assert.deepEqual(erros,[]);
    } finally {server.close();}
  });
}
