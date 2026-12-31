import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { lerFicha, tabelas } from "./lib.mjs";
const PASTA = "specs/SPEC-41-nordtool-games";
export const ARQUIVO_ACEITES_GAMES = `${PASTA}/aceites.md`;
const DADOS = `${PASTA}/aceites-dados.json`;
const MATRIZ = "features/games/inventario-33-jogos.md";
const TOTAL = 353, TOTAL_JOGOS = 33;
const ler = (root,p) => readFileSync(path.join(root,p),"utf8");
const cel = v => String(v??"-").replace(/\r?\n/g," ").replace(/(?<!\\)\|/g,"\\|");
const normalizar = s => s.replace(/\r\n/g,"\n");
const tabela = (cols,linhas) => [`| ${cols.join(" | ")} |`,`|${cols.map(()=>"---").join("|")}|`,...linhas.map(r=>`| ${r.map(cel).join(" | ")} |`)].join("\n");
const rollbackPrevisto = repos => /\bsql\b/i.test(repos) ? "Previsto: backup/restore e reversão compensatória validados antes de DDL; não executar em produção." : /frontend|backend/i.test(repos) ? "Previsto: flag/revert isolado do PR, preservar saves/dados; testar antes de release." : "Previsto: reverter isoladamente o PR documental, sem apagar histórico.";
function planoPorEtapa(plano){
  const geral=tabelas(plano).find(t=>t.cabecalho[0]==="Etapa"&&t.cabecalho.includes("Depende de"));
  if(!geral)throw new Error("Visão geral do plano SPEC-41 ausente");
  const map=new Map();
  for(const r of geral.linhas){const c=r.celulas,id=/^(E\d{3})\b/.exec(c[0])?.[1];if(!id||map.has(id))throw new Error(`Etapa repetida/inválida no plano: ${c[0]}`);map.set(id,{fase:c[2],jogo:c[3],dep:c[5]});}
  const blocos=plano.split(/^## (E\d{3})\b[^\n]*\n/m);
  for(let i=1;i<blocos.length;i+=2){const id=blocos[i],a=/^\*\*Aceite:\*\*\s*(.+)$/m.exec(blocos[i+1])?.[1]?.trim();if(a&&map.has(id))map.get(id).aceite=a;}
  return map;
}
function idsDaMatriz(matriz){
  const ids=[...matriz.matchAll(/^\| \d+ \| `([^`]+)` \|/gm)].map(m=>m[1]);
  if(ids.length!==TOTAL_JOGOS||new Set(ids).size!==TOTAL_JOGOS)throw new Error("Matriz deve ter 33 IDs estáveis distintos");return ids;
}
function medida(v,prova,rotulo){
  if(v===null||v===undefined)return "Pendente";
  if(!Number.isFinite(v)||v<=0||typeof prova!=="string"||!prova.trim())throw new Error(`Medida inválida ou sem prova: ${rotulo}`);
  return String(v);
}
export function montarPainel({ficha,plano,matriz,dados}){
  const f=lerFicha(ficha),p=planoPorEtapa(plano),ids=idsDaMatriz(matriz);
  if(f.erros.length||f.id!=="SPEC-41"||f.etapas.length!==TOTAL||p.size!==TOTAL||new Set(f.etapas.map(e=>e.id)).size!==TOTAL)throw new Error("Ficha/plano inválidos para painel SPEC-41");
  if(dados.versao!==1||typeof dados.registradoEm!=="string"||!dados.registradoEm.trim())throw new Error("Dados de aceites sem versão/data do registro");
  const etapas=dados.etapas??{},jogos=dados.jogos??{},idEtapas=new Set(f.etapas.map(e=>e.id));
  for(const id of Object.keys(etapas))if(!idEtapas.has(id))throw new Error(`Evidência de etapa inexistente: ${id}`);
  for(const id of Object.keys(jogos))if(!ids.includes(id))throw new Error(`Métrica de jogo desconhecido: ${id}`);
  const concluidas=f.etapas.filter(e=>e.status==="concluida").length,andamento=f.etapas.filter(e=>e.status==="em-andamento").length,descartadas=f.etapas.filter(e=>e.status==="descartada").length;
  const linhas=f.etapas.map(e=>{
    const q=p.get(e.id),m=etapas[e.id]??{};if(!q?.aceite)throw new Error(`Aceite ausente no plano: ${e.id}`);
    if(e.status==="concluida"&&!e.prs.length)throw new Error(`Conclusão sem PR: ${e.id}`);
    const dep=[q.dep&&q.dep!=="-"?q.dep:"Ordem da fase; veja plano",m.dependencia].filter(Boolean).join("; ");
    const prova=[e.prs.length?e.prsBruto:"Sem PR concluído",m.evidencia?`Registro histórico (${m.registradoEm??dados.registradoEm}): ${m.evidencia}`:null].filter(Boolean).join("; ");
    const teste=[`Critério: ${q.aceite}`,m.teste].filter(Boolean).join("; ");
    return [e.id,e.titulo,q.fase,q.jogo,e.status,e.responsavel||"Não reservado",dep,prova,teste,m.rollback||rollbackPrevisto(e.repositorios)];
  });
  const metricas=ids.map(id=>{const m=jogos[id]??{};return [id,medida(m.fpsPC,m.provaPC,`${id}/PC`),medida(m.fpsCelular,m.provaCelular,`${id}/celular`),medida(m.tamanhoBytes,m.provaTamanho,`${id}/bytes`),[m.provaPC,m.provaCelular,m.provaTamanho].filter(Boolean).join("; ")||"Não medido (E009/prova própria)"];});
  return ["# SPEC-41 — Painel de aceites", "", "<!-- Gerado por scripts/specs/games-aceites.mjs a partir da ficha, plano, matriz e aceites-dados.json. Não editar à mão. -->", "", `**${concluidas}/${TOTAL-descartadas} etapas concluídas** · ${andamento} em andamento · ${descartadas} descartadas (${TOTAL} cadastradas).`, "", "A [ficha](README.md) é a única fonte de status e PRs entregues. Registros livres são históricos e datados; o status atual vem da ficha. Evidência parcial não conta como etapa final; PR de reserva, teste simulado ou candidato local não é publicação. Dependências, critérios e rollback previsto não significam rollback executado. A [matriz E007](../../features/games/inventario-33-jogos.md) liga nomes aos IDs estáveis.", "", "## Aceites por etapa", "", tabela(["Etapa","Título","Fase","Jogo","Status","Dono","Dependência","Evidência","Teste/critério","Rollback"],linhas), "", "## Três números por jogo", "", "FPS PC e celular só com prova do aparelho físico; bytes da carga medida com SHA/ambiente e definição (JS/CSS e mídia). Não preencher zero nem simulação como medida real. A evidência precisa acompanhar cada número.", "", tabela(["ID estável","FPS PC","FPS celular","Tamanho (bytes)","Prova e condições"],metricas), "", "Atualize aceites-dados.json com provas reais e rode `node scripts/specs/specs.mjs catalogo` para regenerar; o CI valida a correspondência com a ficha.", ""].join("\n");
}
function conteudo(root){return montarPainel({ficha:ler(root,`${PASTA}/README.md`),plano:ler(root,`${PASTA}/plano.md`),matriz:ler(root,MATRIZ),dados:JSON.parse(ler(root,DADOS))});}
export function gravarPainelGames(root){
  const alvo=path.join(root,ARQUIVO_ACEITES_GAMES),novo=conteudo(root);
  if(existsSync(alvo)&&normalizar(readFileSync(alvo,"utf8"))===novo)return false;
  writeFileSync(alvo,novo,"utf8");return true;
}
export function validarPainelGames(root){
  try{const novo=conteudo(root),atual=ler(root,ARQUIVO_ACEITES_GAMES);return normalizar(atual)===novo?[]:[`${ARQUIVO_ACEITES_GAMES} desatualizado: rode specs.mjs catalogo.`];}
  catch(e){return [`Painel SPEC-41 inválido: ${e.message}`];}
}
