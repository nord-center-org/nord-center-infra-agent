import {createServer} from 'node:http';
import {readFileSync, statSync,existsSync} from 'node:fs';
import {resolve,extname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {WebSocketServer} from 'ws';
import {chromium} from 'playwright-core';
import c from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const root=process.env.QA_DIST??'/tmp/nordgames/fe/dist',cache=new Map();
const users={host:{id:9900,nome:"Anfitriao QA"},a:{id:9901,nome:"Rapido QA"},b:{id:9902,nome:"Lento QA"}};
for(const [k,u] of Object.entries(users))Object.assign(u,{email:k+"@example.invalid",perfil:"QA",permissoes:["GAMES","GAMES_EMULACAO"].map(cdModulo=>({cdModulo,cdAcao:"ADMIN"}))});
const vaga={host:0,a:1,b:2};
const game=process.argv[2]??"cartas"; const label={cartas:"Four Colors",naval:"Naval war",truco:"Truco"}[game];assert.ok(label);const contrato={versao:1,protocolo:"nativo",autoridade:"anfitriao",vagas:8,espectadores:12};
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

const wss=new WebSocketServer({server}),soc=new Map(),probes=[],ecos=[],frames=[],hands=[],broadcastPrivate=[],indices=new Map(),epochs=new Map();let silenciarB=false,emPartida=false;
const jogadores=()=>[...soc.keys()].map(k=>({vaga:vaga[k],idUsuario:users[k].id,nome:users[k].nome,avatar:null,conectado:true}));
const send=(key,obj,delay=0)=>{const w=soc.get(key);if(w?.readyState===1)setTimeout(()=>{if(w.readyState!==1||soc.get(key)!==w)return;w.send(JSON.stringify(obj));if(obj.t==="host"){const d=obj.d,epoch=epochs.get(key);if(d?.k==="partida")indices.set(key,d.eu);if(d?.k==="quadro")frames.push({dst:key,d,seat:indices.get(key),epoch});if(d?.k==="mao")hands.push({dst:key,d,seat:indices.get(key),epoch});}},delay)};
const broadcast=()=>{for(const k of soc.keys())send(k,{t:"jogadores",jogadores:jogadores()})};
wss.on("connection",(s,req)=>{
 const key=new URL(req.url,"http://127.0.0.1").searchParams.get("bilhete")?.replace("qa-","");if(!(key in vaga)){s.close();return}soc.set(key,s);epochs.set(key,(epochs.get(key)??0)+1);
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
    else if(dst)send(dst,{t:"host",d:m.d});
   }else if(m.t==="todos"){if(m.d?.k!=="fase"||!["lobby","contagem","jogando","fimRodada","fimPartida"].includes(m.d?.fase)){broadcastPrivate.push(m.d?.k??"unknown");return;}for(const k of soc.keys())if(k!=="host")send(k,{t:"host",d:{k:"fase",fase:m.d.fase}})}else if(m.t==="fechar"){for(const k of soc.keys())send(k,{t:"fechada",motivo:"QA"});}
  }else if(m.t==="entrada"){
   if(m.d&&Object.hasOwn(m.d,"latEco")){ecos.push({vaga:vaga[key],seq:m.d.latEco});if(key!=="b"||!silenciarB)send("host",{t:"entrada",vaga:vaga[key],d:m.d},key==="b"?85:8)}
   else send("host",{t:"entrada",vaga:vaga[key],d:m.d});
  }
 });
 s.on("close",()=>{if(soc.get(key)===s){soc.delete(key);broadcast()}});
});
await new Promise(r=>server.listen(4192,"127.0.0.1",r));
const br=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],headless:true});
try{
 const ctx=await br.newContext({viewport:{width:1280,height:800}}),errs=[],external=[];
 const make=async(key,viewport)=>{const p=await ctx.newPage();await p.setViewportSize(viewport);p.on("pageerror",e=>errs.push(key+":"+e.message));p.on("request",r=>{if(!["http://127.0.0.1:4192","data:","blob:"].some(x=>r.url().startsWith(x)))external.push(r.url())});
 await p.addInitScript(({u,key})=>{sessionStorage.setItem("@NordTool:sessao",JSON.stringify({token:"qa-"+key,expiraEm:new Date(Date.now()+3600000).toISOString(),sessaoExpiraEm:new Date(Date.now()+3600000).toISOString(),inatividadeMinutos:60,usuario:u}));localStorage.setItem("@NordTool:tutorial_visto:"+u.id,"1");localStorage.setItem("nordtool:exibicao-avatar","2d");localStorage.setItem("nord-bombas-guia-v27","visto");localStorage.setItem("nord-games-guia:truco","visto");Object.defineProperty(window,"RTCPeerConnection",{value:undefined,configurable:true});},{u:users[key],key});return p};
 const h=await make("host",{width:1280,height:800});await h.goto("http://127.0.0.1:4192/gestao/games?aba=biblioteca",{waitUntil:"domcontentloaded"});
 const card=h.getByRole("button",{name:new RegExp(label,"i")}).first(); await card.click({timeout:60000});
 await h.getByRole("button",{name:"Jogar agora",exact:true}).click({timeout:30000});
 await h.getByRole("button",{name:/Voltar à biblioteca/}).click({timeout:30000});
 await h.getByRole("button",{name:"Configurações do emulador"}).first().click({timeout:60000});await h.getByRole("button",{name:/Coop local.*Modo Tela/}).click({timeout:20000});
 await h.getByLabel("Código da sala",{exact:true}).waitFor({timeout:30000});assert.equal(await h.getByLabel("Código da sala",{exact:true}).textContent(),"QAT3");
 const a=await make("a",{width:390,height:844});await a.goto("http://127.0.0.1:4192/gestao/games/controle?sala=QAT3",{waitUntil:"domcontentloaded"});
 const b=await make("b",{width:390,height:844});await b.goto("http://127.0.0.1:4192/gestao/games/controle?sala=QAT3",{waitUntil:"domcontentloaded"});
 await h.bringToFront();await h.getByText(/Rapido/).first().waitFor({timeout:60000});await h.getByText(/Lento/).first().waitFor({timeout:30000});
 await h.screenshot({path:"/tmp/e043-proof/"+game+"-lobby.png"});
 await h.getByRole("button",{name:"Começar",exact:true}).click();
 await h.getByRole("button",{name:"Configurações do jogo"}).first().waitFor({timeout:35000});
 const until=async(pred,ms=30000)=>{let end=Date.now()+ms;while(!pred()&&Date.now()<end)await new Promise(r=>setTimeout(r,100));assert.ok(pred(),"fixture timeout: "+JSON.stringify({frames:frames.length,hands:hands.length,errs}));};
 // Dismiss a first-use guide if shown; this is ordinary game navigation, not engine injection.
 const btn=h.getByRole("button",{name:/Entendi|Começar a jogar|Fechar guia/i}).first();if(await btn.isVisible())await btn.click();

 const hasState=d=>game==="cartas"?Array.isArray(d.s?.jogadores):game==="naval"?Array.isArray(d.s?.frotas):Array.isArray(d.s?.maos);
 await until(()=>["a","b"].every(k=>frames.filter(x=>x.dst===k&&Number.isInteger(x.seat)&&hasState(x.d)).length>=6),45000);
 const privFrames=(from=0)=>frames.slice(from).filter(x=>["a","b"].includes(x.dst)&&Number.isInteger(x.seat)&&hasState(x.d));
 const verifyFrames=lst=>{assert.ok(lst.length>0);for(const {d,seat} of lst){
   if(game==="cartas"){
     assert.ok(d.s.jogadores.every((j,i)=>i===seat||j.mao.every(c=>c==="x")));assert.ok(d.s.monte.every(c=>c==="x"));
     assert.ok(!Object.hasOwn(d.s,"sorteio"));assert.ok(d.s.jogadores[seat]?.mao.some(c=>c!=="x"));
   }else if(game==="naval"){
     assert.equal(d.s.planoBot,null);
     assert.ok(d.s.frotas.every(f=>f.dono===seat||f.navios.every(n=>n.afundado||n.casas.length===0)));
     assert.ok(d.s.frotas.find(f=>f.dono===seat)?.navios.some(n=>n.casas.length>0));
   }else{
     assert.ok(d.s.maos.every((m,i)=>i===seat||m.length===0));assert.ok(d.s.maos[seat].length<=3);
     for(const v of d.s.vazas)for(const j of v.jogadas)if(j.coberta)assert.equal(j.carta,null);
   }
 }};
 const f=privFrames();verifyFrames(f);
 const trucoHands=(from=0)=>hands.slice(from).filter(h=>h.d.tipo==="truco"&&Array.isArray(h.d.c)&&h.d.c.length===3);
 const sameCards=(h,frame)=>h.dst===frame.dst&&h.seat===frame.seat&&h.d.c.length===frame.d.s.maos[h.seat]?.length&&h.d.c.every(c=>frame.d.s.maos[h.seat].some(k=>c==="T:"+k.valor+":"+k.naipe));
 const verifyHand=(h,ff)=>{assert.ok(Number.isInteger(h.seat));assert.ok(h.d.c.length===3&&new Set(h.d.c).size===3);assert.ok(h.d.c.every(c=>typeof c==="string"&&/^T:[^:]+:[^:]+$/.test(c)));assert.ok(ff.some(frame=>sameCards(h,frame)),"private hand does not match recipient frame");};
 if(game==="truco"){await until(()=>["a","b"].every(k=>trucoHands().some(h=>h.dst===k&&privFrames().some(frame=>sameCards(h,frame)))));for(const k of ["a","b"]){const h=trucoHands().find(h=>h.dst===k&&privFrames().some(frame=>sameCards(h,frame)));verifyHand(h,privFrames());}}
 assert.deepEqual(broadcastPrivate,[]);
 await a.bringToFront();await a.screenshot({path:"/tmp/e043-proof/"+game+"-a.png"});
 await b.bringToFront();await b.screenshot({path:"/tmp/e043-proof/"+game+"-b.png"});
 await h.bringToFront();await h.screenshot({path:"/tmp/e043-proof/"+game+"-host.png"});
 const old=soc.get("a"),oldEpoch=epochs.get("a"),oldSeat=indices.get("a"),n=frames.length,nh=hands.length;old.close(1012,"QA reconexao");
 const recovered=()=>privFrames(n).filter(x=>x.dst==="a"&&x.epoch>oldEpoch);
 await until(()=>soc.get("a")&&soc.get("a")!==old&&recovered().length>=3,30000);
 if(game==="truco"){await until(()=>trucoHands(nh).some(h=>h.dst==="a"&&h.epoch>oldEpoch&&recovered().some(frame=>sameCards(h,frame))));const h=trucoHands(nh).find(h=>h.dst==="a"&&h.epoch>oldEpoch&&recovered().some(frame=>sameCards(h,frame)));verifyHand(h,recovered());}
 assert.ok(recovered().every(x=>x.seat===oldSeat));verifyFrames(privFrames());verifyFrames(recovered());assert.deepEqual(broadcastPrivate,[]);
 assert.equal(posts,0);assert.deepEqual(errs,[]);assert.deepEqual(external,[]);
 console.log("PASS relay estrito sem difusão privada, duas vagas, reconexão",JSON.stringify({game,frames:privFrames().length,reconnectFrames:recovered().length,hands:hands.length,reconnectHands:hands.length-nh,broadcastPrivate,posts,errs,external}));
 await ctx.close();
}finally{await br.close();wss.close();server.close()}
