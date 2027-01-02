import {createServer} from 'node:http';
import {readFileSync, statSync,existsSync} from 'node:fs';
import {resolve,extname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {WebSocketServer} from 'ws';
import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const root=process.env.QA_DIST??'/tmp/nordgames/fe044/dist',cache=new Map();
const users={host:{id:9900,nome:"Anfitriao QA"},a:{id:9901,nome:"Rapido QA"},b:{id:9902,nome:"Lento QA"}};
for(const [k,u] of Object.entries(users))Object.assign(u,{email:k+"@example.invalid",perfil:"QA",permissoes:["GAMES","GAMES_EMULACAO"].map(cdModulo=>({cdModulo,cdAcao:"ADMIN"}))});
const vaga={host:0,a:1,b:2};
const game=process.argv[2]??"fps"; const label={fps:"Pixel Shot",kart:"Nord Kart"}[game];assert.ok(label);const contrato={versao:1,protocolo:"nativo",autoridade:"anfitriao",vagas:8,espectadores:12};
let posts=0;let traffic={total:0,jsCss:0,n:0};
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.wasm':'application/wasm','.ico':'image/x-icon'};
const server=createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname.startsWith('/api/')){
  let body=[];const key=String(req.headers.authorization??"").match(/qa-(host|a|b)/)?.[1]??"host";
  if(req.method==="POST"&&u.pathname.endsWith("/games/telemetria")) posts++;
  if(u.pathname.endsWith("/games/salas")&&req.method==="POST") body={codigo:"QAT3",jogo:game,vaga:0,anfitriao:true,bilhete:"qa-host",contrato};
  if(u.pathname.endsWith("/games/salas/QAT3/entrar")&&req.method==="POST")body={codigo:"QAT3",jogo:game,vaga:vaga[key],anfitriao:key==="host",bilhete:"qa-"+key,contrato};
  if(u.pathname.endsWith('/sac/novidades'))body={chamados:[],abertos:null};
  if(u.pathname.includes('/avatar/')||u.pathname.endsWith('/avatar'))body=null;
  if(u.pathname.includes('/auth/me'))body=users[key];
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({body}));return;
 }
 let p=resolve(root,'.'+decodeURIComponent(u.pathname));if(!p.startsWith(root+'/')&&p!==root){res.writeHead(403);res.end();return;}
 if(!existsSync(p)||!statSync(p).isFile()){if(req.headers.accept?.includes('text/html'))p=root+'/index.html';else{res.writeHead(404);res.end();return}}
 let a=cache.get(p);if(!a){const raw=readFileSync(p),type=mime[extname(p)]??'application/octet-stream';const gz=/^(text\/|application\/(json|wasm))/.test(type)?gzipSync(raw):null;a={raw,type,gz,mtime:statSync(p).mtime.toUTCString()};cache.set(p,a)}
 const use=!!a.gz&&req.headers['accept-encoding']?.includes('gzip');
 const headers={'Content-Type':a.type,'Last-Modified':a.mtime,'Vary':'Accept-Encoding','Content-Length':(use?a.gz:a.raw).length};
 if(p.endsWith('/index.html')||p.endsWith('/tema-inicial.js'))headers['Cache-Control']='no-cache';
 if(use)headers['Content-Encoding']='gzip';const data=use?a.gz:a.raw;traffic.total+=data.length;traffic.n++;if(/\.(js|css)$/.test(p))traffic.jsCss+=data.length;res.writeHead(200,headers);res.end(data);
});

const wss=new WebSocketServer({server}),soc=new Map(),probes=[],ecos=[],frames=[],hands=[],broadcastPrivate=[],indices=new Map();let silenciarB=false,emPartida=false;
const jogadores=()=>[...soc.keys()].map(k=>({vaga:vaga[k],idUsuario:users[k].id,nome:users[k].nome,avatar:null,conectado:true}));
const send=(key,obj,delay=0)=>{const w=soc.get(key);if(w?.readyState===1)setTimeout(()=>{if(w.readyState===1)w.send(JSON.stringify(obj))},delay)};
const broadcast=()=>{for(const k of soc.keys())send(k,{t:"jogadores",jogadores:jogadores()})};
wss.on("connection",(s,req)=>{
 const key=new URL(req.url,"http://127.0.0.1").searchParams.get("bilhete")?.replace("qa-","");if(!(key in vaga)){s.close();return}soc.set(key,s);
 send(key,{t:"sala",anfitriao:key==="host",vaga:vaga[key],codigo:"QAT3",jogo:game,jogadores:jogadores(),emPartida,contrato},25);
 setTimeout(broadcast,40);
 s.on("message",buf=>{
  let m;try{m=JSON.parse(String(buf))}catch{return}
  if(m.t==="ping"){send(key,{t:"pong"});return}
  if(key==="host"){
   if(m.t==="fase"){emPartida=m.emPartida;return}
   if(m.t==="para"){
    const dst=Object.keys(vaga).find(k=>vaga[k]===m.vaga);
    if(dst&&m.d?.k==="latencia"){probes.push({vaga:m.vaga,seq:m.d.seq,at:Date.now()});send(dst,{t:"host",d:m.d},dst==="b"?85:8)}
    else if(dst){if(m.d?.k==="partida")indices.set(dst,m.d.eu);if(m.d?.k==="quadro")frames.push({dst,d:m.d,seat:indices.get(dst)});if(m.d?.k==="mao")hands.push({dst,d:m.d});send(dst,{t:"host",d:m.d},m.d?.k==="quadro"?100:0);}
   }else if(m.t==="todos"){for(const k of soc.keys())if(k!=="host"){if(m.d?.k==="quadro")frames.push({dst:k,d:m.d,seat:indices.get(k)});send(k,{t:"host",d:m.d},m.d?.k==="quadro"?100:0)}}else if(m.t==="fechar"){for(const k of soc.keys())send(k,{t:"fechada",motivo:"QA"});}
  }else if(m.t==="entrada"){
   if(m.d&&Object.hasOwn(m.d,"latEco")){ecos.push({vaga:vaga[key],seq:m.d.latEco});if(key!=="b"||!silenciarB)send("host",{t:"entrada",vaga:vaga[key],d:m.d},key==="b"?85:8)}
   else send("host",{t:"entrada",vaga:vaga[key],d:m.d});
  }
 });
 s.on("close",()=>{if(soc.get(key)===s){soc.delete(key);broadcast()}});
});
await new Promise(r=>server.listen(4194,"127.0.0.1",r));
const br=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],headless:true});
try{
 const ctx=await br.newContext({viewport:{width:1280,height:800}}),errs=[],external=[];
 const make=async(key,viewport)=>{const p=await ctx.newPage();await p.setViewportSize(viewport);p.on("pageerror",e=>errs.push(key+":"+e.message));p.on("request",r=>{if(!["http://127.0.0.1:4194","data:","blob:"].some(x=>r.url().startsWith(x)))external.push(r.url())});
 await p.addInitScript(({u,key})=>{sessionStorage.setItem("@NordTool:sessao",JSON.stringify({token:"qa-"+key,expiraEm:new Date(Date.now()+3600000).toISOString(),sessaoExpiraEm:new Date(Date.now()+3600000).toISOString(),inatividadeMinutos:60,usuario:u}));localStorage.setItem("@NordTool:tutorial_visto:"+u.id,"1");localStorage.setItem("nordtool:exibicao-avatar","2d");localStorage.setItem("nord-bombas-guia-v27","visto");localStorage.setItem("nord-games-guia:truco","visto");Object.defineProperty(window,"RTCPeerConnection",{value:undefined,configurable:true});},{u:users[key],key});return p};
 const h=await make("host",{width:1280,height:800});await h.goto("http://127.0.0.1:4194/gestao/games?aba=biblioteca",{waitUntil:"domcontentloaded"});
 const card=h.getByRole("button",{name:new RegExp(label,"i")}).first(); await card.click({timeout:60000});
 await h.getByRole("button",{name:"Jogar agora",exact:true}).click({timeout:30000});
 await h.getByRole("button",{name:/Voltar à biblioteca/}).click({timeout:30000});
 await h.getByRole("button",{name:"Configurações do emulador"}).first().click({timeout:60000});await h.getByRole("button",{name:/Coop local.*Modo Tela/}).click({timeout:20000});
 await h.getByLabel("Código da sala",{exact:true}).waitFor({timeout:30000});assert.equal(await h.getByLabel("Código da sala",{exact:true}).textContent(),"QAT3");
 const a=await make("a",{width:390,height:844});await a.goto("http://127.0.0.1:4194/gestao/games/controle?sala=QAT3",{waitUntil:"domcontentloaded"});
 const b=await make("b",{width:390,height:844});await b.goto("http://127.0.0.1:4194/gestao/games/controle?sala=QAT3",{waitUntil:"domcontentloaded"});
 await h.bringToFront();await h.getByText(/Rapido/).first().waitFor({timeout:60000});await h.getByText(/Lento/).first().waitFor({timeout:30000});
 await h.screenshot({path:"/tmp/e044-proof/"+game+"-lobby.png"});
 await h.getByRole("button",{name:"Começar",exact:true}).click();
 await h.getByRole("button",{name:"Configurações do jogo"}).first().waitFor({timeout:35000});
 const until=async(pred,ms=30000)=>{let end=Date.now()+ms;while(!pred()&&Date.now()<end)await new Promise(r=>setTimeout(r,100));assert.ok(pred(),"fixture timeout: "+JSON.stringify({frames:frames.length,hands:hands.length,errs}));};
 // Dismiss a first-use guide if shown; this is ordinary game navigation, not engine injection.
 const btn=h.getByRole("button",{name:/Entendi|Começar a jogar|Fechar guia/i}).first();if(await btn.isVisible())await btn.click();

 const hasState=d=>game==="fps"?Array.isArray(d.s?.soldados):Array.isArray(d.s?.karts);
 await until(()=>["a","b"].every(k=>frames.filter(x=>x.dst===k&&hasState(x.d)).length>=6),45000);
 if(game==="kart"){
   const atual=()=>frames.filter(x=>x.dst==="a"&&hasState(x.d)).at(-1)?.d.s?.extra;
   const press=async p=>{await p.bringToFront();await p.keyboard.down("z");await p.waitForTimeout(220);await p.keyboard.up("z");await p.waitForTimeout(350);};
   // Real public input only. Start requires a track selection and each participating racer to confirm.
   for(let tent=0;tent<12&&atual()?.garagem?.ativa;tent++){
     const e=atual(), g=e?.garagem;
     if(g?.etapa==="cenario"){const chooser=indices.get("a")===0?a:indices.get("b")===0?b:h;await press(chooser);continue;}
     for(const [k,p] of [["a",a],["b",b]]){const i=indices.get(k);if(Number.isInteger(i)&&!atual()?.garagem?.pronto?.[i])await press(p);}
     const assentos=[indices.get("a"),indices.get("b")];if(!assentos.includes(0)&&!atual()?.garagem?.pronto?.[0])await press(h);
   }
   await until(()=>atual()&&!atual().garagem.ativa&&atual().garagem.largada===0,30000);
   console.log("Kart real start",JSON.stringify({pronto:atual().garagem.pronto,participa:atual().participa}));
 }
 await a.bringToFront();
 const ver=a.getByRole("button",{name:"Ver o jogo aqui",exact:true});if(await ver.isVisible())await ver.click();
 await a.screenshot({path:"/tmp/e044-proof/"+game+"-espelho-debug.png"});
 console.log("DEBUG",await a.evaluate(()=>({webgl:!!document.createElement("canvas").getContext("webgl2"),text:document.body.innerText.slice(0,350),canvases:document.querySelectorAll("canvas").length})));
 const el=a.locator(game==="fps"?"[data-mira-canonica]":"[data-giro-visual]").first();
 await el.waitFor({state:"attached",timeout:30000});
 // Input from the real public controller via keyboard; verify visible anticipation and no stale motion after release.
 await a.keyboard.down("ArrowRight");
 const amostra=await a.waitForFunction(()=>{const n=Number(document.querySelector("[data-giro-visual]")?.getAttribute("data-giro-visual"));return Math.abs(n)>.005?n:false},{},{timeout:15000});
 const valor=await amostra.jsonValue();assert.ok(Math.abs(valor)>.005&&Math.abs(valor)<=(game==="fps"?.1651:.1261));
 await a.screenshot({path:"/tmp/e044-proof/"+game+"-a.png"});
 await a.keyboard.up("ArrowRight");
 await a.waitForFunction(()=>Math.abs(Number(document.querySelector("[data-giro-visual]")?.getAttribute("data-giro-visual")))<.003,{},{timeout:10000});
 assert.equal(posts,0);assert.deepEqual(errs,[]);assert.deepEqual(external,[]);
 console.log("PASS antecipação visual no espelho real",JSON.stringify({game,valor,frames:frames.length,posts,errs,external}));
 await ctx.close();
}finally{await br.close();wss.close();server.close()}
