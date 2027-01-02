import {chromium} from 'playwright-core';import c from '@sparticuz/chromium';import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,'--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],headless:true});
const ctx=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'no-preference'}),p=await ctx.newPage();const errors=[],external=[];
p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!/^(http:\/\/127\.0\.0\.1:4190|data:|blob:)/.test(r.url()))external.push(r.url())});
const open=async()=>{await p.getByRole('button',{name:'Configurações do jogo'}).first().click({timeout:60000});await p.getByRole('tab',{name:'Vídeo'}).click()};
try{
await p.goto('http://127.0.0.1:4190/qa-e035.html?game=bombas');await open();await p.getByRole('combobox',{name:'Qualidade gráfica'}).selectOption('alta');await p.getByRole('button',{name:'Voltar ao jogo',exact:true}).click();
await p.locator('canvas[data-flashes]').waitFor({timeout:30000});
await p.waitForFunction(()=>document.querySelector('canvas[data-flashes]')?.dataset.qualidade==='alta',null,{timeout:20000});
await p.evaluate(()=>window.qaFlashes.length=0);
await p.keyboard.press('z');
await p.waitForFunction(()=>window.qaFlashes.some(x=>x>0),null,{timeout:40000});
const before=await p.evaluate(()=>Math.max(...window.qaFlashes));await p.screenshot({path:'/tmp/e035-proof/bombas-flash-antes.png'});
await open();await p.getByRole('checkbox',{name:'Reduzir clarões'}).check();await p.getByRole('button',{name:'Voltar ao jogo',exact:true}).click();
await p.waitForFunction(()=>document.querySelector('canvas[data-flashes]')?.dataset.flashes==='0',null,{timeout:10000});
await p.evaluate(()=>window.qaFlashes.length=0);
await p.keyboard.press('z');await p.waitForTimeout(4500);
const after=await p.evaluate(()=>({max:Math.max(0,...window.qaFlashes),n:window.qaFlashes.length,q:document.querySelector('canvas[data-flashes]')?.dataset.qualidade}));
assert.equal(after.max,0);assert.equal(after.q,'alta');assert.ok(after.n>0);await p.screenshot({path:'/tmp/e035-proof/bombas-flash-depois.png'});
assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS Bombardeio motor real, qualidade alta, flash max antes/depois',before,JSON.stringify(after));
}finally{await b.close()}
