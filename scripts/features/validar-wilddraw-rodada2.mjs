import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";

/** Verificação de contagem e dependências do questionário; não substitui CI,
 * revisão humana, QA de aparelho físico ou verificação do deploy. */
export function verificarRodadaWilddraw(texto) {
  const prefixos=/^(Implementado(?:\/validado| localmente)|Verificad[oa](?: localmente| local| no jogo| -)|Validado(?: local| em QA| no jogo)|Integral local|Concluido local|J[aá] existente e com regress[aã]o verde|Escopo verificado:|Decis[aã]o verificada,)/u;
  const linhas=texto.split(/\r?\n/);
  const header=linhas.filter(l=>/120\/120 respostas registradas\. \d+\/120 itens verificados[.,]/u.test(l));
  if(header.length!==1)throw Error("Cabeçalho de aceite ausente ou ambíguo.");
  const declarado=Number(header[0].match(/(\d+)\/120 itens verificados/u)[1]);
  const mapa=new Map();
  for(const l of linhas){
    const m=l.match(/^\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/u);
    if(!m)continue;
    const n=Number(m[1]);
    if(n<1||n>120||mapa.has(n))throw Error("Pergunta fora da faixa ou duplicada: "+n);
    const estado=m[3].trim();
    const aceita=prefixos.test(estado)&&estado.length>=35;
    mapa.set(n,{n,pergunta:m[2].trim(),estado,aceita});
  }
  if(mapa.size!==120)throw Error("Esperava exatamente 120 perguntas; encontrei "+mapa.size);
  const itens=[...mapa.values()].sort((a,b)=>a.n-b.n);
  const faltam=itens.filter(x=>!x.aceita);
  const total=120-faltam.length;
  if(total!==declarado)throw Error("O cabeçalho declara "+declarado+", mas somente "+total+" linhas têm estado explícito de aceite.");
  // A monetização foi deliberadamente adiada; não transformar essa decisão em cobrança.
  if(!mapa.get(58).estado.startsWith("Decisão verificada,")||!mapa.get(58).estado.toLowerCase().includes("adiada"))throw Error("Q58 deve preservar a decisão de monetização adiada.");
  return {total,faltam:faltam.map(x=>({q:x.n,pergunta:x.pergunta,estado:x.estado})),prontoLocal:total===120};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  try{
    const f=new URL("../../features/games/rodada2-implantacao.md",import.meta.url);
    const r=verificarRodadaWilddraw(readFileSync(f,"utf8"));
    console.log(JSON.stringify(r,null,2));
    if(process.argv.includes("--entrega")&&!r.prontoLocal)process.exitCode=2;
  }catch(e){console.error(e.message);process.exitCode=1;}
}
