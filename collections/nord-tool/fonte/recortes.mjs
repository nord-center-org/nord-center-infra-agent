// Lista explícita: [operação, status, requerContextoObraFase, seletor de contrato opcional].
// A presença dos cabeçalhos padrão na suíte geral não indica dependência de obra/fase.
export const recortesPorDominio = {
  "03-cadastros.mjs": {
    "cronograma-semanal": [["GET /statusCronogramaSemanal", 200, false]],
  },
  "04-vistoria.mjs": {
    entrega: [
      ["GET /apartamentoVistoria/lista-filtrada", 400, true],
      ["GET /apartamentoVistoria/InfoGeralApartamentoVistoria", 200, true],
      ["GET /apartamentoVistoria/termos-reprova/resumo", 200, true],
    ],
  },
  "05-controle-chaves.mjs": {
    "controle-chaves": [
      ["GET /controleChaves/obras", 200, true],
      ["GET /controleChaves/dashboard", 200, true, "indicadores e recentes"],
      ["GET /controleChaves/ferramentas", 200, true],
    ],
  },
  "07-medicoes-mapeamentos.mjs": {
    cubicagem: [["GET /cubicagens", 200, false, "minhas cubicagens"]],
  },
  "08-escadinha-placas.mjs": {
    escadinha: [["GET /escadinha", 400, false], ["GET /escadinha", 200, true, "torres e modelo"]],
    placas: [["GET /placas", 200, true, "placas da obra"]],
  },
  "09-relatorio-fotografico.mjs": {
    "relatorio-fotografico": [["GET /relatorios-fotograficos/equipes", 200, false], ["GET /relatorios-fotograficos", 200, false, "lista (sem itens)"]],
  },
  "10-caixinha.mjs": {
    caixinha: [["GET /caixinha/lancamentos", 400, false], ["GET /caixinha/responsaveis", 200, false, "procura o"]],
  },
  "13-treinos-bloco-notas.mjs": {
    treinos: [["GET /treinos/sessoes", 200, false, "(limite)"]],
    "bloco-notas": [["GET /blocos-notas", 200, false, "cadernos"]],
  },
  "14-repertorio-games.mjs": {
    repertorio: [["GET /repertorio/uso", 200, false], ["GET /repertorio/musicas", 200, false, "(sem os dados)"]],
    games: [["GET /games/resumo", 400, false], ["GET /games/favoritos", 200, false, "favoritos"]],
  },
  "15-sac-notificacoes-conta.mjs": {
    avatar: [["GET /avatares/porta-voz", 200, false]],
    notificacoes: [["GET /notificacoes/caixa", 200, false, "na caixa"]],
    "meus-dados": [["GET /conta/dados", 200, false, "dados"]],
    "menu-favoritos": [["GET /menu-favoritos", 200, false, "do admin"]],
    sac: [["GET /sac/chamados", 200, false, "meus chamados"]],
  },
  "16-lugia-marketing-sistema.mjs": {
    lugia: [["GET /lugia/conversas", 200, false]],
    marketing: [["GET /marketing/publicacoes", 200, false]],
  },
};

const schema = "https://schema.getpostman.com/json/collection/v2.1.0/collection.json";
const script = (listen, exec) => ({ listen, script: { type: "text/javascript", exec } });
const folhas = (fonte, montada) => fonte.itens.flatMap((r, i) => r.tipo === "pasta"
  ? folhas(r, montada.item[i])
  : [[r, montada.item[i]]]);

export function gerarRecortes({ dominios, itens, statusReal, libSandbox, schemas, respostas, frontPorOp, existeSlug, mapa = recortesPorDominio }) {
  const resultado = new Map();
  for (const [arquivo, slugs] of Object.entries(mapa)) {
    const idx = dominios.findIndex(d => d.arquivo === arquivo);
    if (idx === -1) throw new Error("Domínio de recorte ausente: " + arquivo);
    for (const [slug, casos] of Object.entries(slugs)) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !existeSlug(slug) || resultado.has(slug) || !casos.length) {
        throw new Error("Slug do recorte inválido, ausente ou duplicado: " + slug);
      }
      const selecionados = casos.map(([op, status, requerContexto, casoDeContrato]) => {
        if (typeof requerContexto !== "boolean") throw new Error("Contexto não declarado: " + slug + ": " + op);
        const encontrados = folhas(dominios[idx], itens[idx]).filter(([r]) =>
          r.op === op && (r.status ?? statusReal[op] ?? 200) === status &&
          /^GET \/[A-Za-z0-9/_-]+$/.test(op) && [200, 400, 404].includes(status) &&
          !["url","headers","corpo","form","arquivo","se","pre","binario","texto"].some(k => r[k] !== undefined) &&
          !/[{}]/.test(Object.values(r.query ?? {}).join(" ")) &&
          (casoDeContrato
            ? r.nome.includes(casoDeContrato) && [undefined, "usuario"].includes(r.auth) &&
              !/permiss|acesso negado|403|tokenUsuario/i.test(JSON.stringify([r.nome, r.erro]))
            : !["auth","testes","guardar"].some(k => r[k] !== undefined) &&
              !/permiss|usuário comum|acesso negado|admin|tokenUsuario|nord\.variavel/i.test(
                JSON.stringify([r.nome,r.obs,r.regras,r.erro]))
          )
        );
        if (encontrados.length !== 1) throw new Error("Recorte " + slug + ": caso ausente, dependente, restrito ou ambíguo: " + op);
        const [original, item] = encontrados[0];
        const requestComEscopo = requerContexto ? item.request : {
          ...item.request, header: item.request.header.filter(h => !["X-Obra", "X-Fase"].includes(h.key)),
        };
        if (requerContexto && !["X-Obra", "X-Fase"].every(k => item.request.header.some(h => h.key === k))) {
          throw new Error("Caso com contexto sem cabeçalhos: " + slug + ": " + op);
        }
        if (!casoDeContrato) return {...item, request: requestComEscopo};
        // Nunca copia funções de preparação, guardas, observações ou testes da
        // sequência global. Mesmo o caso de "usuario" usa a conta local do runner.
        const { description: _descricao, auth: _auth, ...request } = requestComEscopo;
        return { name: op + " (contrato)", request, event: [
          script("prerequest", ["eval(pm.collectionVariables.get('nordLib'));"]),
          script("test", [
            "eval(pm.collectionVariables.get('nordLib'));",
            "nord.verificar(" + JSON.stringify({op,status,...(original.schema === false ? {schema:false} : {})}) + ");",
          ]),
        ] };
      });
      const ops = new Set(casos.map(([op]) => op));
      if (new Set(selecionados.map(r => r.name)).size !== selecionados.length) throw new Error("Caso repetido: " + slug);
      const filtrar = x => Object.fromEntries(Object.entries(x).filter(([k]) => ops.has(k)));
      const respostasRecorte = filtrar(respostas);
      const schemasRecorte = {};
      function incluir(nome) {
        if (Object.hasOwn(schemasRecorte, nome) || !Object.hasOwn(schemas, nome)) return;
        schemasRecorte[nome] = schemas[nome];
        JSON.stringify(schemas[nome], (key, value) => {
          if (key === "$ref" && typeof value === "string") incluir(value.split("/").at(-1));
          return value;
        });
      }
      Object.values(respostasRecorte).forEach(incluir);
      const comContexto = casos.some(([, , requerContexto]) => requerContexto);
      const itensRecorte = [...selecionados];
      if (comContexto) itensRecorte.unshift(contexto());
      for (const req of selecionados.filter((_, idx) => casos[idx][2])) {
        const pre = req.event.find(e => e.listen === "prerequest");
        const guardado = { ...req, event: [script("prerequest", [
          "if (pm.collectionVariables.get('nordContextoPronto') !== '1') { pm.execution.skipRequest(); }",
          ...pre.script.exec,
        ]), ...req.event.filter(e => e !== pre)] };
        itensRecorte[itensRecorte.indexOf(req)] = guardado;
      }
      const collection = {
        info: { name: "NordTool · " + slug, description: "Recorte gerado da collection geral. Use apenas dados de teste.", schema },
        auth: { type: "bearer", bearer: [{ key:"token", value:"{{token}}", type:"string" }] },
        event: [script("prerequest", [
          "if (!pm.variables.get('token')) {",
          "  if (!pm.variables.get('loginEmail') || !pm.variables.get('loginSenha')) { pm.execution.skipRequest(); throw new Error('Informe credenciais de teste pelas variáveis do runner.'); }",
          "  pm.sendRequest({url: pm.variables.get('baseUrl') + '/api/v1/nord-tool/auth/login', method: 'POST', header: {'Content-Type': 'application/json'}, body: {mode: 'raw', raw: JSON.stringify({email: pm.variables.get('loginEmail'), senha: pm.variables.get('loginSenha')})}}, function (err, res) {",
          "    if (err || res.code !== 200 || !res.json().body || !res.json().body.token) { pm.execution.skipRequest(); throw new Error('Falha no login da conta de teste.'); }",
          "    pm.collectionVariables.set('token', res.json().body.token);",
          "  });",
          "}",
        ])],
        variable: [
          { key: "baseUrl", value: "http://localhost:8081" },
          { key: "nordLib", value: libSandbox },
          { key: "nordContratos", value: JSON.stringify({schemas: schemasRecorte, respostas: respostasRecorte, front: filtrar(frontPorOp)}) },
        ],
        item: itensRecorte,
      };
      resultado.set(slug, collection);
    }
  }
  return resultado;
}

function contexto() {
  return {
    name: "Preparação: selecionar fase da conta de teste",
    request: { method: "GET", url: "{{baseUrl}}/api/v1/nord-tool/contexto/obras" },
    event: [script("prerequest", ["pm.collectionVariables.unset('nordContextoPronto');"]), script("test", [
      "pm.test('Contexto de teste disponível', function () {",
      "  pm.expect(pm.response.code).to.eql(200);",
      "  var obras = pm.response.json().body;",
      "  var pares = [];",
      "  (Array.isArray(obras) ? obras : []).forEach(function (o) { (o.fases || []).forEach(function (f) { if (o.id != null && f.id != null) pares.push([String(o.id), String(f.id)]); }); });",
      "  var obra = pm.variables.get('idObra'); var fase = pm.variables.get('idFase');",
      "  var opcoes = pares.filter(function (p) { return (!obra || p[0] === String(obra)) && (!fase || p[1] === String(fase)); });",
      "  pm.expect(opcoes.length, 'Use conta com uma fase ou selecione idObra/idFase pelo runner').to.eql(1);",
      "  pm.collectionVariables.set('idObra', opcoes[0][0]);",
      "  pm.collectionVariables.set('idFase', opcoes[0][1]);",
      "  pm.collectionVariables.set('nordContextoPronto', '1');",
      "});",
    ])],
  };
}
