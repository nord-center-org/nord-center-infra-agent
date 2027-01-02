import {chromium} from "playwright-core";import c from "@sparticuz/chromium";import assert from "node:assert/strict";
const br=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],headless:true});
try{
 const ctx=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),p=await ctx.newPage(),errs=[],ext=[];
 p.on("pageerror",e=>errs.push(e.message));p.on("request",r=>{if(!/^(http:\/\/127\.0\.0\.1:4193|data:|blob:)/.test(r.url()))ext.push(r.url())});
 await p.goto("http://127.0.0.1:4193/qa-e028.html?mode=ambig");await p.locator(".ng-central-vinculos").waitFor({state:"attached",timeout:60000});
 const ids=await p.evaluate(()=>({a:window.qa.tokenA,b:window.qa.tokenB}));
 await p.evaluate(()=>{window.qa.disconnect(0);window.qa.disconnect(1);window.qa.set([{index:0,id:"QA Igual",press:[0]},{index:1,id:"QA Igual"}]);});
 await p.getByRole("button",{name:"Recuperar vaga 1"}).waitFor();
 await p.getByRole("button",{name:"Recuperar vaga 1"}).click();await p.waitForTimeout(400);
 await p.evaluate(()=>window.qa.set([{index:0,id:"QA Igual"},{index:1,id:"QA Igual"}]));await p.waitForTimeout(300);
 let ps=await p.evaluate(()=>window.qa.pads());assert.ok(ps.every(x=>x.pendente));assert.ok(ps.every(x=>x.token!==ids.a&&x.token!==ids.b));
 await p.evaluate(()=>window.qa.set([{index:0,id:"QA Igual"},{index:1,id:"QA Igual",press:[0]}]));await p.waitForTimeout(300);
 await p.evaluate(()=>window.qa.set([{index:0,id:"QA Igual"},{index:1,id:"QA Igual"}]));await p.waitForTimeout(350);
 ps=await p.evaluate(()=>window.qa.pads());assert.equal(ps.find(x=>x.index===1).token,ids.a);assert.equal(ps.find(x=>x.index===0).pendente,true);
 await p.evaluate(()=>window.qa.set([{index:0,id:"QA Igual",press:[0]},{index:1,id:"QA Igual"}]));await p.waitForTimeout(300);await p.evaluate(()=>window.qa.set([{index:0,id:"QA Igual"},{index:1,id:"QA Igual"}]));await p.waitForTimeout(300);
 ps=await p.evaluate(()=>window.qa.pads());assert.equal(ps.find(x=>x.index===0).token,ids.b);assert.ok(ps.every(x=>!x.pendente));
 assert.deepEqual(errs,[]);assert.deepEqual(ext,[]);console.log("PASS UI VinculosLocais: A retido ao conectar não reivindica; escolha vaga1→índice1, vaga2→índice0; nenhuma troca silenciosa",JSON.stringify(ps));
}finally{await br.close()}
