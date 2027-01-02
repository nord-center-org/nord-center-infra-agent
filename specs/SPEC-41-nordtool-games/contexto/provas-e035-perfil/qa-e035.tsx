import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import './src/react-app/index.css';
import {AuthContext,type AuthContexto} from './src/react-app/hooks/useAuth';
import TanquesAco from './src/react-app/components/games/jogos/tanques/TanquesAco';
import BombasTaticas from './src/react-app/components/games/jogos/bombas/BombasTaticas';
import PainelControles from './src/react-app/components/games/entrada/PainelControles';
import {avatarDaVaga} from './src/react-app/components/games/central/sprites';
import type {VagaJogo} from './src/react-app/components/games/comum/MolduraPartida';
const game=new URLSearchParams(location.search).get('game')??'tank';
const nomes=['Nicolau Costa','Helena','Bento','Tomás','Clara','Rodolfo','Lívia','Aurélio'];
const vagas:VagaJogo[]=nomes.map((nome,i)=>({nome,bot:i===0?null:'medio',avatar:avatarDaVaga(i,null)}));
localStorage.setItem('nord-bombas-guia-v27','visto');localStorage.setItem('nordtool:exibicao-avatar','2d');
const vib:number[][]=[];Object.defineProperty(navigator,'vibrate',{value:(v:number|number[])=>{vib.push(Array.isArray(v)?v:[v]);return true},configurable:true});
Object.assign(window,{qaVib:vib});
const flashes:number[]=[];const obs=new MutationObserver(rs=>{for(const r of rs){if(r.attributeName==='data-flashes'){const n=Number((r.target as HTMLElement).dataset.flashes);if(Number.isFinite(n))flashes.push(n)}}});obs.observe(document.body,{subtree:true,attributes:true,attributeFilter:['data-flashes']});Object.assign(window,{qaFlashes:flashes});
function App(){
 const [conta,setConta]=useState<number|null>(()=>{const n=sessionStorage.getItem('qa-conta');return n==='guest'?null:Number(n??501)});
 Object.assign(window,{qaConta:(id:number|null)=>{sessionStorage.setItem('qa-conta',id===null?'guest':String(id));setConta(id)}});
 const auth={usuario:conta===null?null:{id:conta,nome:'QA perfil fictício',email:'qa@example.invalid',perfil:'QA',permissoes:[]},autenticado:conta!==null,sessaoEncerrada:false,pode:()=>true,entrar:async()=>{},definirSenha:async()=>{},sair:()=>{},atualizarSessao:()=>{},revalidarPermissoes:async()=>{},semInatividade:false,definirSemInatividade:async()=>{}} as AuthContexto;
 const common={vagas,vitoriasParaVencer:3,onSair:()=>{},bpm:0};
 return <AuthContext.Provider value={auth}>{game==='panel'?<PainelControles acoesGerais={<span>QA</span>} onFechar={()=>{}}/>:game==='bombas'?<BombasTaticas {...common} inicioDireto modo="sobrevivencia" bioma="fabrica"/>:<TanquesAco {...common} modo="matamata" arena="deserto"/>}</AuthContext.Provider>;
}
createRoot(document.getElementById('root')!).render(<App/>);
