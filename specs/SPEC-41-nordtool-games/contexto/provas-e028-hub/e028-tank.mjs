import {chromium} from "playwright-core";import c from "@sparticuz/chromium";import assert from "node:assert/strict";
const br=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,"--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"],headless:true});
try{
 const ctx=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await ctx.newPage(),errs=[],ext=[];
 p.on("pageerror",e=>errs.push(e.message));p.on("request",r=>{if(!/^(http:\/\/127\.0\.0\.1:4196|data:|blob:)/.test(r.url()))ext.push(r.url())});
 await p.goto("http://127.0.0.1:4196/qa-e028.html?mode=tank",{waitUntil:"domcontentloaded"});await p.locator("[data-games-vaga]").first().waitFor({timeout:60000});
 assert.equal(await p.locator("[data-games-vaga]").count(),2);await p.locator("canvas:visible").first().waitFor({timeout:15000});
 await p.getByLabel("Tempo restante").first().waitFor({timeout:15000});await p.waitForFunction(()=>{const t=document.querySelector("[aria-label=\"Tempo restante\"]");return t&&t.textContent!=="3:00"},{},{timeout:20000});
 await p.evaluate(()=>window.qa.set([{index:0,id:"QA Azul",axes:[.7,0,0,0]},{index:1,id:"QA Vermelho",axes:[-.7,0,0,0]}]));await p.waitForTimeout(800);await p.evaluate(()=>window.qa.set([{index:0,id:"QA Azul"},{index:1,id:"QA Vermelho"}]));await p.screenshot({path:"/tmp/e028-proof/tank-2-pads.png"});assert.deepEqual(errs,[]);assert.deepEqual(ext,[]);
 console.log("PASS Tank war motor real mobile simulado duas vagas, 0 erros/externas");
}finally{await br.close()}
