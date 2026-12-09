# Esqueleto automático no Blender para personagens gerados a partir das ilustrações.
# Uso: blender -b -P rigar.py -- <entrada.glb> <saida.glb>
# Normaliza a altura (1,85 m, pés no chão, centro entre as pernas, frente para +Z do glTF),
# mede as juntas na malha e liga a malha ao esqueleto com pesos heurísticos por região (não heat map).
import bpy, sys, numpy as np
from mathutils import Vector

entrada, saida = sys.argv[sys.argv.index("--") + 1:][:2]
ALTURA = 1.85
M = dict(quadril=.33, virilha=.255, joelho=.157, tornozelo=.045, ombro=.585, cotovelo=.47, pulso=.36, pescoco=.686, topo=1.0)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=entrada)
malhas = [o for o in bpy.context.scene.objects if o.type == "MESH"]
bpy.ops.object.select_all(action="DESELECT")
for o in malhas: o.select_set(True)
bpy.context.view_layer.objects.active = malhas[0]
if len(malhas) > 1: bpy.ops.object.join()
corpo = bpy.context.view_layer.objects.active
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
# Junta vértices duplicados e usa sombreamento suave: arquivo menor e superfície lisa.
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.object.mode_set(mode="OBJECT")
bpy.ops.object.shade_smooth()
# Malhas grandes (Hunyuan: ~110 mil faces) pesam no navegador: reduz para ~60 mil mantendo a forma e a UV.
FACES = 60000
if len(corpo.data.polygons) > FACES:
    dec = corpo.modifiers.new("Reduzir", "DECIMATE"); dec.ratio = FACES / len(corpo.data.polygons)
    dec.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=dec.name)
    print("faces", len(corpo.data.polygons))

# Blender é Z para cima; o glTF importado tem a frente em -Y.
v = np.array([corpo.matrix_world @ p.co for p in corpo.data.vertices])
z0, z1 = v[:, 2].min(), v[:, 2].max()
esc = ALTURA / (z1 - z0)
def blocos(de, ate):
    f = (v[:, 2] - z0) / (z1 - z0)
    pts = v[(f >= de) & (f < ate)][:, :2]
    pts = pts[np.argsort(pts[:, 0])]
    grupos, atual = [], [pts[0]]
    for p in pts[1:]:
        if p[0] - atual[-1][0] < .012 * (z1 - z0): atual.append(p)
        else: grupos.append(np.array(atual)); atual = [p]
    grupos.append(np.array(atual))
    return [g for g in grupos if len(g) > 20]
pernas = blocos(.08, .2)
centro = (pernas[0].mean(0) + pernas[-1].mean(0)) / 2 if len(pernas) >= 2 else v[:, :2].mean(0)
for p in corpo.data.vertices:
    co = corpo.matrix_world @ p.co
    p.co = Vector(((co.x - centro[0]) * esc, (co.y - centro[1]) * esc, (co.z - z0) * esc))
corpo.matrix_world.identity()
v = np.array([p.co[:] for p in corpo.data.vertices]); z0, z1 = 0.0, ALTURA

pernas = blocos(.08, .2)
faixa = blocos(.31, .4)
H = ALTURA
pe = {"E": pernas[0].mean(0), "D": pernas[-1].mean(0)}
mao = {"E": faixa[0].mean(0), "D": faixa[-1].mean(0)} if len(faixa) >= 3 else {"E": np.array([-.13 * H, 0]), "D": np.array([.13 * H, 0])}
pescoco = blocos(M["pescoco"] - .01, M["pescoco"] + .01)
py = pescoco[0][:, 1].mean() if pescoco else 0.0

# Centro de cada perna numa altura: separa pelo maior vão em X perto do meio (as botas são mais largas que as coxas).
def perna_em(fr):
    s = v[(v[:, 2] >= (fr - .01) * H) & (v[:, 2] < (fr + .01) * H)]
    xs = np.sort(s[:, 0]); meio = (xs > -.08 * H) & (xs < .08 * H)
    i = np.argmax(np.where(meio[:-1], np.diff(xs), 0)); corte = (xs[i] + xs[i + 1]) / 2
    e, d = s[s[:, 0] < corte], s[s[:, 0] >= corte]
    c = lambda g: ((g[:, 0].min() + g[:, 0].max()) / 2, (g[:, 1].min() + g[:, 1].max()) / 2)
    return {"E": c(e), "D": c(d)}
for fr in (M["virilha"], M["joelho"], M["tornozelo"] + .03): print("perna", fr, perna_em(fr))
arm = bpy.data.armatures.new("Esqueleto"); rig = bpy.data.objects.new("Esqueleto", arm)
bpy.context.scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")
def osso(nome, cabeca, cauda, pai=None):
    b = arm.edit_bones.new(nome); b.head = Vector(cabeca); b.tail = Vector(cauda)
    if pai: b.parent = arm.edit_bones[pai]; b.use_connect = False
    return b
osso("tronco", (0, py, M["quadril"] * H), (0, py, M["pescoco"] * H))
osso("cabeca", (0, py, M["pescoco"] * H), (0, py, M["topo"] * H), "tronco")
for lado, s in (("E", -1), ("D", 1)):
    mx, my = mao[lado]
    ombro = (mx - s * .012 * H, my * .5, M["ombro"] * H)
    pulso = (mx, my, M["pulso"] * H)
    t = (M["ombro"] - M["cotovelo"]) / (M["ombro"] - M["pulso"])
    cot = tuple(a + (b - a) * t for a, b in zip(ombro, pulso))
    osso(f"ombro{lado}", ombro, cot, "tronco")
    osso(f"antebraco{lado}", cot, (mx, my, (M["pulso"] - .07) * H), f"ombro{lado}")
    # Centro da coxa logo abaixo da virilha (acima as pernas se juntam).
    qx, qy = perna_em(M["virilha"])[lado]; jx, jy = perna_em(M["joelho"])[lado]; tx, ty = perna_em(M["tornozelo"] + .03)[lado]
    # De perfil a perna fica reta (mesma profundidade nas três juntas): o volume da panturrilha empurra o centro
    # medido para trás e a perna em repouso sairia dobrada.
    qy = jy = ty = (qy + jy + ty) / 3
    osso(f"coxa{lado}", (qx, qy, M["quadril"] * H), (jx, jy, M["joelho"] * H))
    osso(f"canela{lado}", (jx, jy, M["joelho"] * H), (tx, ty, M["tornozelo"] * H), f"coxa{lado}")
    # Pé: do tornozelo para a frente (-Y no Blender); mantém a bota no chão enquanto a canela gira.
    osso(f"pe{lado}", (tx, ty, M["tornozelo"] * H), (tx, ty - .06 * H, M["tornozelo"] * H), f"canela{lado}")
bpy.ops.object.mode_set(mode="OBJECT")

bpy.ops.object.select_all(action="DESELECT")
corpo.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig
bpy.ops.object.parent_set(type="ARMATURE_NAME")
# Pesos por região (o heat map mistura mãos e quadril quando encostam): cabeça, braços, pernas e tronco,
# com divisa medida entre mão e tronco; depois o Blender suaviza as transições.
def suave(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
vs = np.array([p.co[:] for p in corpo.data.vertices]); f = vs[:, 2] / H; x = vs[:, 0]; ax = np.abs(x)
# Divisa braço x tronco: o vão entre a mão e o quadril, medido fatia a fatia (onde a mão não encosta); mediana.
def vaos(lado_s):
    out = []
    for fr in np.arange(.24, .45, .01):
        xs = np.sort(lado_s * vs[(f >= fr) & (f < fr + .01), 0]); xs = xs[xs > 0]
        d = np.diff(xs); i = np.nonzero((d > .006 * H) & (xs[:-1] > .08 * H))[0]
        if len(i): out.append((xs[i[0]] + xs[i[0] + 1]) / 2)
    return float(np.median(out)) if out else .125 * H
divisa = {"E": vaos(-1), "D": vaos(1)}
folga = .006 * H  # estreita: a coxa chega a ~.12 da altura, perto da divisa
lado = np.where(x < 0, "E", "D")
div = np.where(x < 0, divisa["E"], divisa["D"])
cab = suave(M["pescoco"] - .02, M["pescoco"] + .02, f)
# O braço desce abaixo da ponta dos dedos (~.28 da altura); as pernas ficam dentro da divisa.
braco = suave(div - folga, div + folga, ax) * suave(.25, .27, f) * (1 - suave(M["ombro"] - .02, M["ombro"] + .03, f))
ante = 1 - suave(M["cotovelo"] - .025, M["cotovelo"] + .025, f)
# A coxa gira no quadril (entre a virilha e o cinto): o peso dela sobe até ~.35 para a dobra de sentar ficar na
# cintura e não no meio da coxa. Acima da virilha, a costura do meio fica no tronco (a braguilha não rasga ao andar).
virilha = M["virilha"] + .025
perna = (1 - suave(M["quadril"] - .05, M["quadril"] + .02, f)) * (1 - braco)
perna *= np.where(f > virilha, suave(0, .035 * H, ax), 1)
canela = 1 - suave(M["joelho"] - .03, M["joelho"] + .03, f)
pe = 1 - suave(.075, .1, f)  # a bota inteira é rígida; a dobra fica na barra da calça
# A malha gerada costuma grudar a mão no quadril (faces ligando as duas): ao sentar ou andar elas esticam em
# "asas". Corta as faces que cruzam a divisa braço x tronco abaixo do cotovelo.
import bmesh
bm = bmesh.new(); bm.from_mesh(corpo.data); bm.verts.ensure_lookup_table()
eh_braco = braco > .5
# Arestas (não só faces): a suavização dos pesos anda pelas arestas e voltaria a misturar mão e quadril.
ponte = [e for e in bm.edges if eh_braco[e.verts[0].index] != eh_braco[e.verts[1].index]
         and min(f[e.verts[0].index], f[e.verts[1].index]) < M["cotovelo"] + .03]
bmesh.ops.delete(bm, geom=ponte, context="EDGES")
# Depois do corte sobram lascas da ligação (pedaços pequenos soltos): saem, com os vértices que ficaram sem face.
bm.verts.ensure_lookup_table(); visto = np.zeros(len(bm.verts), bool); lascas = []
for v0 in bm.verts:
    if visto[v0.index]: continue
    pilha, ilha = [v0], []; visto[v0.index] = True
    while pilha:
        vv = pilha.pop(); ilha.append(vv)
        for e in vv.link_edges:
            o = e.other_vert(vv)
            if not visto[o.index]: visto[o.index] = True; pilha.append(o)
    if len(ilha) < .004 * len(bm.verts) and min(f[vv.index] for vv in ilha) < M["cotovelo"] + .03: lascas += ilha
for vv in lascas: braco[vv.index] = 0  # some (sem faces) e não pesa em nada
bmesh.ops.delete(bm, geom=[vv for vv in lascas if vv.is_valid] + [vv for vv in bm.verts if not vv.link_faces and vv.is_valid and vv not in set(lascas)], context="VERTS")
print("lascas removidas", len(lascas), "vertices")
bm.to_mesh(corpo.data); bm.free()
# Índices mudaram: refaz as medidas por vértice.
vs = np.array([p.co[:] for p in corpo.data.vertices]); f = vs[:, 2] / H; x = vs[:, 0]; ax = np.abs(x)
lado = np.where(x < 0, "E", "D"); div = np.where(x < 0, divisa["E"], divisa["D"])
cab = suave(M["pescoco"] - .02, M["pescoco"] + .02, f)
braco = suave(div - folga, div + folga, ax) * suave(.25, .27, f) * (1 - suave(M["ombro"] - .02, M["ombro"] + .03, f))
ante = 1 - suave(M["cotovelo"] - .025, M["cotovelo"] + .025, f)
perna = (1 - suave(M["quadril"] - .05, M["quadril"] + .02, f)) * (1 - braco)
perna *= np.where(f > virilha, suave(0, .035 * H, ax), 1)
canela = 1 - suave(M["joelho"] - .03, M["joelho"] + .03, f)
pe = 1 - suave(.075, .1, f)
print("arestas mao-quadril cortadas", len(ponte))
grupos = {n: corpo.vertex_groups.get(n) or corpo.vertex_groups.new(name=n) for n in ["tronco", "cabeca", "ombroE", "antebracoE", "ombroD", "antebracoD", "coxaE", "canelaE", "coxaD", "canelaD", "peE", "peD"]}
for i in range(len(vs)):
    l = lado[i]
    pesos = {"cabeca": cab[i], f"ombro{l}": braco[i] * (1 - ante[i]) * (1 - cab[i]), f"antebraco{l}": braco[i] * ante[i] * (1 - cab[i]),
             f"coxa{l}": perna[i] * (1 - canela[i]), f"canela{l}": perna[i] * canela[i] * (1 - pe[i]), f"pe{l}": perna[i] * canela[i] * pe[i]}
    pesos["tronco"] = max(0.0, 1 - sum(pesos.values()))
    for n, w in pesos.items():
        if w > 1e-3: grupos[n].add([i], float(w), "REPLACE")
print("divisa", {k: round(float(v), 3) for k, v in divisa.items()})
bpy.context.view_layer.objects.active = corpo
bpy.ops.object.mode_set(mode="WEIGHT_PAINT")
bpy.ops.object.vertex_group_smooth(group_select_mode="ALL", factor=.5, repeat=3)
bpy.ops.object.vertex_group_limit_total(group_select_mode="ALL", limit=4)
bpy.ops.object.vertex_group_normalize_all(lock_active=False)
bpy.ops.object.mode_set(mode="OBJECT")
bpy.ops.export_scene.gltf(filepath=saida, export_format="GLB", use_selection=False, export_animations=False, export_skins=True,
                          export_image_format="JPEG", export_jpeg_quality=90, export_vertex_color="ACTIVE")
print("salvo", saida)
