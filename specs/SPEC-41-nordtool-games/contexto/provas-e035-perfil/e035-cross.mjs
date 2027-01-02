import {chromium} from 'playwright-core';import c from '@sparticuz/chromium';import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,'--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],headless:true});
const context=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
const a=await context.newPage(),p=await context.newPage(),errors=[],external=[];
for(const page of [a,p]) {page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!/^(http:\/\/127\.0\.0\.1:4190|data:|blob:)/.test(r.url()))external.push(r.url())})}
const val=async(page,label)=>Number(await page.getByRole('slider',{name:label,exact:true}).inputValue());
try{
await a.goto('http://127.0.0.1:4190/qa-e035.html?game=tank');await a.getByRole('button',{name:'Configurações do jogo'}).first().click({timeout:60000});await a.getByRole('tab',{name:'Áudio'}).click();assert.equal(await val(a,'Volume geral'),100);
await a.evaluate(()=>window.qaConta(502));assert.equal(await val(a,'Volume geral'),100);
await p.goto('http://127.0.0.1:4190/qa-e035.html?game=panel');await p.getByRole('tab',{name:'Áudio'}).click({timeout:60000});const slider=p.getByRole('slider',{name:'Volume geral',exact:true});await slider.press('Home');for(let i=0;i<12;i++)await slider.press('ArrowRight');assert.equal(await val(p,'Volume geral'),60);
await a.evaluate(()=>window.qaConta(501));await a.waitForFunction(()=>document.querySelector('input[aria-label="Volume geral"]')?.value==='60',{},{timeout:10000}).catch(async()=>{assert.equal(await val(a,'Volume geral'),60)});assert.equal(await val(a,'Volume geral'),60);
await p.screenshot({path:'/tmp/e035-proof/painel-cross-tab.png'});assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS painel→arena, cross-tab conta sem subscrição ativa, 60%, zero erros/externos');
}finally{await b.close()}
