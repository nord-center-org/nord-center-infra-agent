import {createServer} from 'node:http';
import {readFileSync, statSync,existsSync} from 'node:fs';
import {resolve,extname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {WebSocketServer} from 'ws';
import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const root='/tmp/nordgames/fe/dist',cache=new Map();
const users={host:{id:9900,nome:"Anfitriao QA"},a:{id:9901,nome:"Rapido QA"},b:{id:9902,nome:"Lento QA"}};
for(const [k,u] of Object.entries(users))Object.assign(u,{email:k+"@example.invalid",perfil:"QA",permissoes:["GAMES","GAMES_EMULACAO"].map(cdModulo=>({cdModulo,cdAcao:"ADMIN"}))});
const vaga={host:0,a:1,b:2};
let game="truco";
let posts=0;let traffic={total:0,jsCss:0,n:0};
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.wasm':'application/wasm','.ico':'image/x-icon'};
const server=createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname.startsWith('/api/')){
  let body=[];const key=String(req.headers.authorization??"").match(/qa-(host|a|b)/)?.[1]??"host";
  if(req.method==="POST"&&u.pathname.endsWith("/games/telemetria")) posts++;
  if(u.pathname.endsWith("/games/salas")&&req.method==="POST") body={codigo:"QAT3",jogo:game,vaga:0,anfitriao:true,bilhete:"qa-host"};
  if(u.pathname.endsWith("/games/salas/QAT3/entrar")&&req.method==="POST")body={codigo:"QAT3",jogo:game,vaga:vaga[key],anfitriao:key==="host",bilhete:"qa-"+key};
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
 send(key,{t:"sala",anfitriao:key==="host",vaga:vaga[key],jogo:game,jogadores:jogadores(),emPartida},25);
 setTimeout(broadcast,40);
 s.on("message",buf=>{
  let m;try{m=JSON.parse(String(buf))}catch{return}
  if(m.t==="ping"){send(key,{t:"pong"});return}
  if(key==="host"){
   if(m.t==="fase"){emPartida=m.emPartida;return}
   if(m.t==="para"){
    const dst=Object.keys(vaga).find(k=>vaga[k]===m.vaga);
    if(dst&&m.d?.k==="latencia"){probes.push({vaga:m.vaga,seq:m.d.seq,at:Date.now()});send(dst,{t:"host",d:m.d},dst==="b"?85:8)}
    else if(dst){if(m.d?.k==="partida")indices.set(dst,m.d.eu);if(m.d?.k==="quadro")frames.push({dst,d:m.d,seat:indices.get(dst)});if(m.d?.k==="mao")hands.push({dst,d:m.d});send(dst,{t:"host",d:m.d});}
   }else if(m.t==="todos"){if(["quadro","mao"].includes(m.d?.k))broadcastPrivate.push(m.d.k);for(const k of soc.keys())if(k!=="host")send(k,{t:"host",d:m.d})}else if(m.t==="fechar"){for(const k of soc.keys())send(k,{t:"fechada",motivo:"QA"});}
  }else if(m.t==="entrada"){
   if(m.d&&Object.hasOwn(m.d,"latEco")){ecos.push({vaga:vaga[key],seq:m.d.latEco});if(key!=="b"||!silenciarB)send("host",{t:"entrada",vaga:vaga[key],d:m.d},key==="b"?85:8)}
   else send("host",{t:"entrada",vaga:vaga[key],d:m.d});
  }
 });
 s.on("close",()=>{if(soc.get(key)===s){soc.delete(key);broadcast()}});
});
await new Promise(r=>server.listen(4188,"127.0.0.1",r));
const br=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],headless:true});
try{
 const ctx=await br.newContext({viewport:{width:1280,height:800}}),errs=[],external=[];
 const make=async(key,viewport)=>{const p=await ctx.newPage();await p.setViewportSize(viewport);p.on("pageerror",e=>errs.push(key+":"+e.message));p.on("request",r=>{if(!["http://127.0.0.1:4188","data:","blob:"].some(x=>r.url().startsWith(x)))external.push(r.url())});
 await p.addInitScript(({u,key})=>{sessionStorage.setItem("@NordTool:sessao",JSON.stringify({token:"qa-"+key,expiraEm:new Date(Date.now()+3600000).toISOString(),sessaoExpiraEm:new Date(Date.now()+3600000).toISOString(),inatividadeMinutos:60,usuario:u}));localStorage.setItem("@NordTool:tutorial_visto:"+u.id,"1");localStorage.setItem("nordtool:exibicao-avatar","2d");localStorage.setItem("nord-bombas-guia-v27","visto");localStorage.setItem("nord-games-guia:truco","visto");Object.defineProperty(window,"RTCPeerConnection",{value:undefined,configurable:true});},{u:users[key],key});return p};
 const h=await make("host",{width:1280,height:800});await h.goto("http://127.0.0.1:4188/gestao/games?aba=biblioteca",{waitUntil:"domcontentloaded"});
 const card=h.getByRole("button",{name:/Truco/i}).first(); await card.click({timeout:60000});
 await h.getByRole("button",{name:"Jogar agora",exact:true}).click({timeout:30000});
 await h.getByRole("button",{name:/Voltar à biblioteca/}).click({timeout:30000});
 await h.getByRole("button",{name:"Configurações do emulador"}).first().click({timeout:60000});await h.getByRole("button",{name:/Coop local.*Modo Tela/}).click({timeout:20000});
 await h.getByLabel("Código da sala",{exact:true}).waitFor({timeout:30000});assert.equal(await h.getByLabel("Código da sala",{exact:true}).textContent(),"QAT3");
 const a=await make("a",{width:390,height:844});await a.goto("http://127.0.0.1:4188/gestao/games/controle?sala=QAT3",{waitUntil:"domcontentloaded"});
 const b=await make("b",{width:390,height:844});await b.goto("http://127.0.0.1:4188/gestao/games/controle?sala=QAT3",{waitUntil:"domcontentloaded"});
 await h.bringToFront();await h.getByText(/Rapido/).first().waitFor({timeout:60000});await h.getByText(/Lento/).first().waitFor({timeout:30000});
 await h.screenshot({path:"/tmp/e031-proof/lobby-qr.png"});
 await h.getByRole("button",{name:"Começar",exact:true}).click();
 await h.getByRole("button",{name:"Configurações do jogo"}).first().waitFor({timeout:35000});
 const until=async(pred,ms=30000)=>{let end=Date.now()+ms;while(!pred()&&Date.now()<end)await new Promise(r=>setTimeout(r,100));assert.ok(pred(),"fixture timeout: "+JSON.stringify({frames:frames.length,hands:hands.length,errs}));};
 // Dismiss a first-use guide if shown; this is ordinary game navigation, not engine injection.
 const btn=h.getByRole("button",{name:/Entendi|Começar a jogar|Fechar guia/i}).first();if(await btn.isVisible())await btn.click();
 await until(()=>["a","b"].every(k=>hands.some(x=>x.dst===k&&x.d.c?.length===3)&&frames.filter(x=>x.dst===k&&x.d.s?.maos).length>=6),45000);
 const first=k=>hands.find(x=>x.dst===k&&x.d.c?.length===3).d.c;
 const initial={a:first("a"),b:first("b")};assert.equal(new Set([...initial.a,...initial.b]).size,6);
 for(const {dst,d,seat} of frames.filter(x=>x.d.s?.maos&&["a","b"].includes(x.dst)&&Number.isInteger(x.seat))){assert.deepEqual(d.s.maos.map((m,i)=>i===seat?m.length:0),d.s.maos.map(m=>m.length),JSON.stringify({dst,seat,counts:d.s.maos.map(m=>m.length)}));assert.ok((d.s.maos[seat]?.length??0)<=3);for(const v of d.s.vazas)for(const j of v.jogadas)if(j.coberta)assert.equal(j.carta,null);}
 assert.ok(["a","b"].every(k=>frames.filter(x=>x.dst===k&&x.d.s?.maos&&Number.isInteger(x.seat)).length>=6));
 for (const k of ["a","b"]) {
   assert.ok(frames.some(x=>x.dst===k&&Number.isInteger(x.seat)&&JSON.stringify(x.d.s?.maos?.[x.seat]?.map(c=>"T:"+c.valor+":"+c.naipe))===JSON.stringify(initial[k])), "quadro coincide com mão "+k);
   const other=k==="a"?"b":"a"; const page=k==="a"?a:b;
   // A página própria tem três cartas, não as seis da mesa.
   const texto=await page.locator("body").innerText();
   for(const card of initial[k]) {const [,v,n]=card.split(":");assert.match(texto,new RegExp(v+"\\s*·\\s*"+n));}
   for(const card of initial[other]) {const [,v,n]=card.split(":");assert.doesNotMatch(texto,new RegExp(v+"\\s*·\\s*"+n));}
 }
 assert.deepEqual(broadcastPrivate,[]);
 await a.bringToFront();await a.screenshot({path:"/tmp/e031-proof/celular-a.png"});await b.bringToFront();await b.screenshot({path:"/tmp/e031-proof/celular-b.png"});await h.bringToFront();await h.screenshot({path:"/tmp/e031-proof/mesa.png"});
 const antes=soc.get("a"),n=hands.length;antes.close(1012,"QA reconexao");
 await until(()=>soc.get("a")&&soc.get("a")!==antes&&hands.slice(n).some(x=>x.dst==="a"&&JSON.stringify(x.d.c)===JSON.stringify(initial.a)),30000);
 assert.equal(posts,0);assert.deepEqual(errs,[]);assert.deepEqual(external,[]);
 console.log("PASS Truco host + dois celulares QR com privacidade; fixture WebSocket",JSON.stringify({maos:initial,frames:frames.length,hands:hands.length,reconexao:"mesma mao",broadcastPrivate,posts,errs,external}));
 await ctx.close();
}finally{await br.close();wss.close();server.close()}
