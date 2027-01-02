import {chromium} from 'playwright-core';import c from '@sparticuz/chromium';import assert from 'node:assert/strict';
const b=await chromium.launch({executablePath:await c.executablePath(),args:[...c.args,'--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],headless:true});
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await ctx.newPage(),errors=[],externals=[];
p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(!/^(http:\/\/127\.0\.0\.1:4190|data:|blob:)/.test(r.url()))externals.push(r.url())});
const open=async()=>{await p.getByRole('button',{name:'Configurações do jogo'}).first().click({timeout:60000});await p.getByRole('tab',{name:'Vídeo'}).click()};
const cd=await ctx.newCDPSession(p);
const drag=async()=>{
 const el=p.locator('.ng-touch-dpad');await el.waitFor();const r=await el.boundingBox();const x=Math.round(r.x+Math.min(45,r.width/3)),y=Math.round(r.y+r.height*.6);
 await p.evaluate(()=>window.qaVib.length=0);
 await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
 await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+70,y,id:1}]});
 await p.waitForTimeout(120);
 await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-20,y,id:1}]});
 await p.waitForTimeout(120);
 await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 return await p.evaluate(()=>window.qaVib.filter(x=>x.length===1&&x[0]===8).length);
};
try{
 await p.goto('http://127.0.0.1:4190/qa-e035.html?game=tank');await open();await p.getByRole('checkbox',{name:'Vibração da conta'}).uncheck();await p.getByRole('button',{name:'Voltar ao jogo',exact:true}).click();
 const a=await drag();assert.equal(a,0);
 await p.evaluate(()=>window.qaConta(502));await open();assert.equal(await p.getByRole('checkbox',{name:'Vibração da conta'}).isChecked(),true);await p.getByRole('button',{name:'Voltar ao jogo',exact:true}).click();
 const on=await drag();assert.ok(on>0);
 await p.evaluate(()=>window.qaConta(501));const a2=await drag();assert.equal(a2,0);
 assert.deepEqual(errors,[]);assert.deepEqual(externals,[]);console.log('PASS toque real CDP, vibrate API simulada A/B/A chamadas de direção',a,on,a2);
}finally{await b.close()}
