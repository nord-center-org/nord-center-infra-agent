import {createServer} from 'node:http';
import {readFileSync, statSync,existsSync} from 'node:fs';
import {resolve,extname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {WebSocketServer} from 'ws';
import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const root='/tmp/nordgames/e038/dist',cache=new Map();
const users={host:{id:9900,nome:"Anfitriao QA"},a:{id:9901,nome:"Rapido QA"},b:{id:9902,nome:"Lento QA"}};
for(const [k,u] of Object.entries(users))Object.assign(u,{email:k+"@example.invalid",perfil:"QA",permissoes:["GAMES","GAMES_EMULACAO"].map(cdModulo=>({cdModulo,cdAcao:"ADMIN"}))});
const vaga={host:0,a:1,b:2};
let game="bombas";
const contrato={versao:1,protocolo:"nativo",autoridade:"anfitriao",vagas:8,espectadores:12}; let variante="valido",entradasAntes=0;
let posts=0;let traffic={total:0,jsCss:0,n:0};
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.wasm':'application/wasm','.ico':'image/x-icon'};
const server=createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname.startsWith('/api/')){
  let body=[];const key=String(req.headers.authorization??"").match(/qa-(host|a|b)/)?.[1]??"host";
  if(req.method==="POST"&&u.pathname.endsWith("/games/telemetria")) posts++;
  if(req.method==="GET"&&u.pathname.endsWith("/games/salas")){
    const a={codigo:"QAT4",jogo:"bombas",jogadores:1,maxJogadores:8,espectadores:0,anfitriaoConectado:true,emPartida:false,modo:"sobrevivencia",anfitriaoNome:"Anfitrião QA",contrato};
    body=[a,{...a,codigo:"AB3K",jogo:"kart",modo:"voltas",emPartida:true,anfitriaoNome:"João QA",nomesJogadores:["Helena QA"]},{...a,codigo:"CD4X",anfitriaoNome:"conta@example.invalid",contrato:null},{...a,codigo:"EF5Z",privada:true,anfitriaoNome:"Privada QA"},{...a,codigo:"GH6Z",anfitriaoConectado:false,anfitriaoNome:"Offline QA"}];
  }

  if(u.pathname.endsWith("/games/salas")&&req.method==="POST") body={codigo:"QAT4",jogo:game,vaga:0,anfitriao:true,bilhete:"qa-host",contrato};
  if(u.pathname.endsWith("/games/salas/QAT4/entrar")&&req.method==="POST")body={codigo:"QAT4",jogo:game,vaga:vaga[key],anfitriao:key==="host",bilhete:"qa-"+key,contrato:key==="b"&&variante==="rest"?{...contrato,versao:2}:contrato};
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

const wss=new WebSocketServer({server}),soc=new Map(),probes=[],ecos=[];let silenciarB=false,emPartida=false;
const jogadores=()=>[...soc.keys()].map(k=>({vaga:vaga[k],idUsuario:users[k].id,nome:users[k].nome,avatar:null,conectado:true}));
const send=(key,obj,delay=0)=>{const w=soc.get(key);if(w?.readyState===1)setTimeout(()=>{if(w.readyState===1)w.send(JSON.stringify(obj))},delay)};
const broadcast=()=>{for(const k of soc.keys())send(k,{t:"jogadores",jogadores:jogadores()})};
wss.on("connection",(s,req)=>{
 const key=new URL(req.url,"http://127.0.0.1").searchParams.get("bilhete")?.replace("qa-","");if(!(key in vaga)){s.close();return}soc.set(key,s);
 const v=key==="b"?variante:"valido";
 const saudacao={t:"sala",anfitriao:key==="host",vaga:vaga[key],codigo:"QAT4",jogo:game,jogadores:jogadores(),emPartida,contrato};
 if(v==="versao")saudacao.contrato={...contrato,versao:2};
 if(v==="downgrade")delete saudacao.contrato;
 if(v==="vaga")saudacao.vaga=7;
 if(v==="jogo")saudacao.jogo="kart";
 send(key,{t:"jogadores",jogadores:[]},5);
 send(key,saudacao,700);

 setTimeout(broadcast,750);
 s.on("message",buf=>{
  let m;try{m=JSON.parse(String(buf))}catch{return}
  if(key==="b"&&m.t==="entrada"&&v!=="valido")entradasAntes++; if(m.t==="ping"){send(key,{t:"pong"});return}
  if(key==="host"){
   if(m.t==="fase"){emPartida=m.emPartida;return}
   if(m.t==="para"){
    const dst=Object.keys(vaga).find(k=>vaga[k]===m.vaga);
    if(dst&&m.d?.k==="latencia"){probes.push({vaga:m.vaga,seq:m.d.seq,at:Date.now()});send(dst,{t:"host",d:m.d},dst==="b"?85:8)}
    else if(dst)send(dst,{t:"host",d:m.d});
   }else if(m.t==="todos"){for(const k of soc.keys())if(k!=="host")send(k,{t:"host",d:m.d})}else if(m.t==="fechar"){for(const k of soc.keys())send(k,{t:"fechada",motivo:"QA"});}
  }else if(m.t==="entrada"){
   if(m.d&&Object.hasOwn(m.d,"latEco")){ecos.push({vaga:vaga[key],seq:m.d.latEco});if(key!=="b"||!silenciarB)send("host",{t:"entrada",vaga:vaga[key],d:m.d},key==="b"?85:8)}
   else send("host",{t:"entrada",vaga:vaga[key],d:m.d});
  }
 });
 s.on("close",()=>{if(soc.get(key)===s){soc.delete(key);broadcast()}});
});
await new Promise(r=>server.listen(4191,"127.0.0.1",r));
const br=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],headless:true});
try{
 const ctx=await br.newContext({viewport:{width:1280,height:800}}),errs=[],external=[];
 const make=async(key,viewport)=>{const p=await ctx.newPage();await p.setViewportSize(viewport);p.on("pageerror",e=>errs.push(key+":"+e.message));p.on("request",r=>{if(!["http://127.0.0.1:4191","data:","blob:"].some(x=>r.url().startsWith(x)))external.push(r.url())});
 await p.addInitScript(({u,key})=>{sessionStorage.setItem("@NordTool:sessao",JSON.stringify({token:"qa-"+key,expiraEm:new Date(Date.now()+3600000).toISOString(),sessaoExpiraEm:new Date(Date.now()+3600000).toISOString(),inatividadeMinutos:60,usuario:u}));localStorage.setItem("@NordTool:tutorial_visto:"+u.id,"1");localStorage.setItem("nordtool:exibicao-avatar","2d");localStorage.setItem("nord-bombas-guia-v27","visto");Object.defineProperty(window,"RTCPeerConnection",{value:undefined,configurable:true});},{u:users[key],key});return p};
 const h=await make("host",{width:1280,height:800});await h.goto("http://127.0.0.1:4191/gestao/games?aba=salas",{waitUntil:"domcontentloaded"});
 const area=h.getByRole("region",{name:"Salas dos jogos Nord"});
 await area.getByText(/Bombardeio · Anfitrião QA/).waitFor({timeout:45000});
 assert.equal(await area.getByText(/Privada QA|Offline QA|conta@example.invalid/).count(),0);assert.equal(await area.getByText("Versão incompatível",{exact:false}).count(),1);
 await area.getByLabel("Buscar sala pública").fill("joao");await area.getByText(/Nord Kart.*João QA/).waitFor();assert.equal(await area.getByRole("link",{name:"Ingressar"}).count(),1);
 await area.getByLabel("Modo de jogo").selectOption("voltas");await area.getByLabel("Versão da sala").selectOption("v1");await area.getByLabel("Ocupação da sala").selectOption("jogando");assert.equal(await area.getByRole("link",{name:"Ingressar"}).count(),1);
 await area.getByRole("button",{name:"Limpar filtros"}).click();await area.getByLabel("Ocupação da sala").selectOption("livre");assert.equal(await area.getByRole("link",{name:"Ingressar"}).count(),1);
 await area.getByLabel("Versão da sala").selectOption("incompativel");assert.equal(await area.getByRole("link",{name:"Ingressar"}).count(),0);await area.getByRole("button",{name:"Limpar filtros"}).click();
 await h.screenshot({path:"/tmp/e041-proof/diretorio-desktop.png"});
 const a=await make("a",{width:390,height:844});await a.goto("http://127.0.0.1:4191/gestao/games?aba=salas",{waitUntil:"domcontentloaded"});
 const mobile=a.getByRole("region",{name:"Salas dos jogos Nord"});await mobile.getByText(/Bombardeio · Anfitrião QA/).waitFor({timeout:45000});
 await mobile.getByLabel("Buscar sala pública").fill("QAT4");await mobile.getByRole("link",{name:"Ingressar"}).waitFor();await a.screenshot({path:"/tmp/e041-proof/diretorio-mobile.png"});await mobile.getByRole("link",{name:"Ingressar"}).click();
 await a.getByText("Conectado",{exact:true}).waitFor({timeout:45000});assert.ok(a.url().includes("sala=QAT4"));await a.screenshot({path:"/tmp/e041-proof/controle-mobile.png"});
 assert.equal(posts,0);assert.deepEqual(errs,[]);assert.deepEqual(external,[]);
 console.log("PASS diretório real app, filtros, sala privada/offline e identidade de login ocultas, incompatível sem ingressar, entrada mobile direta",JSON.stringify({posts,errs,external,url:a.url()}));
 await ctx.close();
}finally{await br.close();wss.close();server.close()}
