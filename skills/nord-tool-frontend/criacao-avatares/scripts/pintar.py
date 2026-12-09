# Pinta a malha gerada com a própria ilustração, numa textura em alta resolução, dentro do Blender.
# Uso: blender -b -P pintar.py -- <forma.glb> <ilustracao.png RGBA (a mesma da geração)> <saida.glb> [textura=2048] [giro=0] [k a b]
# giro: ângulo (graus) em que a ilustração vê o modelo, dado por alinhar.py (TRELLIS: ~30 nas ilustrações de 3/4).
# Se a malha já tiver textura (TRELLIS), ela cobre o que a ilustração não mostra; senão, cores por vértice.
#
# A malha do Hunyuan3D sai vista pela mesma câmera da imagem de entrada (frente em +Z do glTF, -Y no Blender).
# 1. Descarta fragmentos soltos.
# 2. Cada vértice visível de frente pega a cor do pixel onde cai na projeção ortográfica; os escondidos herdam a
#    cor dos vizinhos ao longo da superfície (cores por vértice, só para o que a ilustração não mostra).
# 3. Desdobra a malha (Smart UV) e "assa" numa textura: onde a ilustração vê a superfície, a própria imagem em
#    resolução cheia (olhos, sobrancelhas, faixas do colete nítidos); no resto, as cores por vértice.
import bpy, bmesh, sys, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index("--") + 1:]
forma, ilustracao, saida = args[:3]
TEX = int(args[3]) if len(args) > 3 else 2048
GIRO = np.radians(float(args[4])) if len(args) > 4 else 0.0
# Mapeamento exato do alinhar.py (k px por unidade, a e b em px); sem ele, usa as caixas da figura e da malha.
MAPA = tuple(float(x) for x in args[5:8]) if len(args) > 7 else None
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=forma)
obj = [o for o in bpy.context.scene.objects if o.type == "MESH"][0]
bpy.context.view_layer.objects.active = obj; obj.select_set(True)
bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
# Textura que já vem na malha (com a UV dela), para cobrir o que a ilustração não vê.
original, uv_original = None, None
for m in obj.data.materials:
    if m and m.use_nodes:
        for no in m.node_tree.nodes:
            if no.type == "TEX_IMAGE" and no.image: original = no.image
if original: uv_original = obj.data.uv_layers.active.name
print("textura original", original.name if original else None, uv_original)
# Malhas do TRELLIS vêm com todos os vértices soltos: junta antes de separar os fragmentos.
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.object.mode_set(mode="OBJECT")

bm = bmesh.new(); bm.from_mesh(obj.data); bm.verts.ensure_lookup_table()
visto, ilhas = set(), []
for v0 in bm.verts:
    if v0.index in visto: continue
    pilha, ilha = [v0], []
    visto.add(v0.index)
    while pilha:
        v = pilha.pop(); ilha.append(v)
        for e in v.link_edges:
            o = e.other_vert(v)
            if o.index not in visto: visto.add(o.index); pilha.append(o)
    ilhas.append(ilha)
# Fragmentos soltos: fica a peça principal e o que encosta na caixa dela (cabelo, mãos); o resto (manchas que o
# gerador cria em volta da figura) sai.
principal = max(ilhas, key=len)
pc = np.array([v.co[:] for v in principal]); lo, hi = pc.min(0), pc.max(0)
from mathutils.kdtree import KDTree
kd_corpo = KDTree(len(principal))
for i, vv in enumerate(principal): kd_corpo.insert(vv.co, i)
kd_corpo.balance()
encosta = .01 * (hi[2] - lo[2])
def dentro(ilha):
    """Peça grudada no corpo (a menos de 1% da altura): olhos, cabelo e mãos separados ficam; blobs soltos saem."""
    if len(ilha) < 50: return False
    return min(kd_corpo.find(vv.co)[2] for vv in ilha[:: max(1, len(ilha) // 300)]) < encosta
apagar = [v for ilha in ilhas if ilha is not principal and not dentro(ilha) for v in ilha]
bmesh.ops.delete(bm, geom=apagar, context="VERTS")
bm.to_mesh(obj.data); bm.free()
print("fragmentos removidos", len(apagar), "vertices")

me = obj.data
v = np.array([p.co[:] for p in me.vertices])        # Blender: X direita, Y fundo (-Y frente), Z cima
n = np.array([p.normal[:] for p in me.vertices])
img = bpy.data.images.load(ilustracao)
W, H = img.size
px = np.array(img.pixels[:]).reshape(H, W, 4)[::-1]  # linha 0 no topo
alfa = px[:, :, 3] > .9
ys, xs = np.nonzero(alfa)
# Caixa da figura na imagem e da malha vista de frente (X, Z): mesma escala nos dois eixos.
bx0, bx1, by0, by1 = xs.min(), xs.max(), ys.min(), ys.max()
# Eixo horizontal da tela e direção da câmera, girados por GIRO em torno do eixo vertical.
lado_tela = lambda co: co[:, 0] * np.cos(GIRO) - co[:, 1] * np.sin(GIRO)
vx = lado_tela(v)
mx0, mx1, mz0, mz1 = vx.min(), vx.max(), v[:, 2].min(), v[:, 2].max()
esc = (by1 - by0) / (mz1 - mz0)
cx_img, cx_m = (bx0 + bx1) / 2, (mx0 + mx1) / 2
def projetar(co):
    """Coordenadas (u, w) em pixels da ilustração para pontos (x, y, z) do Blender."""
    co = np.atleast_2d(co)
    if MAPA:
        k, a, b = MAPA
        return a + k * lado_tela(co), b - k * co[:, 2]
    return cx_img + (lado_tela(co) - cx_m) * esc, by0 + (mz1 - co[:, 2]) * esc
uf, wf = projetar(v)
u, w = uf.round().astype(int).clip(0, W - 1), wf.round().astype(int).clip(0, H - 1)

bvh = BVHTree.FromObject(obj, bpy.context.evaluated_depsgraph_get())
frente = Vector((-np.sin(GIRO), -np.cos(GIRO), 0))
visivel = np.zeros(len(v), bool)
for i, co in enumerate(v):
    if n[i] @ np.array(frente) < .05: continue
    hit = bvh.ray_cast(Vector(co) + frente * 1e-3, frente)
    visivel[i] = hit[0] is None and alfa[w[i], u[i]]
alt_rel = (v[:, 2] - v[:, 2].min()) / (v[:, 2].max() - v[:, 2].min())
cx_corpo = (v[:, 0].min() + v[:, 0].max()) / 2
alt_m = v[:, 2].max() - v[:, 2].min()
# Divisa braço x tronco: o vão entre a mão e o quadril, fatia a fatia (onde a mão não encosta); mediana.
# A mesma medida do rigar.py: o que fica dentro é calça/cintura e não pode receber a pele da mão do desenho.
def vao(lado_s):
    out = []
    for fr in np.arange(.24, .45, .01):
        xs = np.sort(lado_s * (v[(alt_rel >= fr) & (alt_rel < fr + .01), 0] - cx_corpo)); xs = xs[xs > 0]
        d = np.diff(xs); i = np.nonzero((d > .006 * alt_m) & (xs[:-1] > .08 * alt_m))[0]
        if len(i): out.append((xs[i[0]] + xs[i[0] + 1]) / 2)
    return float(np.median(out)) if out else .125 * alt_m
div_e, div_d = cx_corpo - vao(-1), cx_corpo + vao(1)
print("divisa braco", round(div_e - cx_corpo, 3), round(div_d - cx_corpo, 3), "de", round(alt_m, 3))
braco = (alt_rel > .25) & (alt_rel < .6) & ((v[:, 0] < div_e) | (v[:, 0] > div_d))
perna_ou_cintura = ~braco & (alt_rel < .5)
# A malha não encaixa perfeitamente no desenho: perto da mão o pixel pode ser de outra peça. Cada região só aceita
# a cor que pode ter (calça/cintura sem pele: a mão do desenho cobre o quadril; antebraço só pele; braço sem colete).
pix = px[w, u, :3]
pele_px = (pix[:, 0] > .65) & (pix[:, 0] > pix[:, 1]) & (pix[:, 1] > pix[:, 2]) & (pix[:, 0] - pix[:, 1] > .1) & (pix[:, 2] > .4 * pix[:, 0])
colete_px = (pix[:, 0] > .55) & (pix[:, 2] < .3) & (pix[:, 0] - pix[:, 2] > .45)
# Calça/cintura: sem pele (a mão não desce abaixo de ~.25). Antebraço: nada azulado (jeans). Braço: sem colete.
errado = (perna_ou_cintura & (alt_rel > .2) & pele_px) | (braco & (alt_rel < .47) & (pix[:, 2] >= pix[:, 0])) | (braco & colete_px)
print("pixels de outra peca", int((visivel & errado).sum()))
visivel &= ~errado
cor = np.zeros((len(v), 3)); cor[visivel] = px[w[visivel], u[visivel], :3]
print("visiveis", int(visivel.sum()), "de", len(v))
# Costas, do pescoço para baixo: a cor da frente da MESMA parte do corpo (colete, camisa e calça são iguais atrás).
# Um raio de dentro, rumo à câmera, sai pela frente da própria coxa/tronco; se essa frente estiver tapada (mão,
# braço na frente), o vértice fica para os vizinhos.
from mathutils.kdtree import KDTree
kd_v = KDTree(len(v))
for i, co in enumerate(v): kd_v.insert(co, i)
kd_v.balance()
tras = np.zeros(len(v), bool)
# Coluna do braço (fora da divisa com o tronco, da cintura ao ombro) x coluna do tronco/pernas: a cor só passa
# entre pontos da mesma coluna (a mão encostada na coxa não pinta a calça).
# Pele vinda da mão não serve para calça/cintura (pernas e quadril, fora da coluna do braço).
def pele(c):
    """Pele: clara, rosada (vermelho bem acima do verde) e com azul. Cáqui e bota têm R~G; colete laranja quase não tem azul."""
    return c[0] > .65 and c[0] > c[1] > c[2] and c[0] - c[1] > .1 and c[2] > .4 * c[0]
def aceita(i, j): return braco[j] == braco[i] and not (perna_ou_cintura[i] and pele(cor[j]))
for i in np.nonzero(~visivel & (alt_rel < .66))[0]:
    hit = bvh.ray_cast(Vector(v[i]) + frente * 2e-3, frente)
    if hit[0] is None: continue
    j = kd_v.find(hit[0])[1]
    if visivel[j] and aceita(i, j): cor[i] = cor[j]; tras[i] = True
# Costas do tronco e das pernas: roupa de trabalho é lisa atrás, com as faixas na mesma altura da frente. Cada
# vértice escondido recebe a mediana do que aparece na mesma altura (tronco: sem camisa branca e sem pele, ou
# seja, o colete; pernas: a mesma perna, sem pele). Fica limpo, sem bolsos e zíper "atravessados" do peito.
branco = (cor.min(1) > .72)
pele_v = np.array([pele(c) for c in cor])
colete_v = (cor[:, 0] > .55) & (cor[:, 2] < .3) & (cor[:, 0] - cor[:, 2] > .45)
esquerda = v[:, 0] < cx_corpo
# Regiões: 0/1 perna de cada lado, 2 tronco, 3/4 braço de cada lado. Faixas de altura finas no tronco (as faixas
# refletivas do colete são estreitas) e largas na calça (faixas finas pegam a sombra das dobras e listram).
regiao = np.where(braco, 3 + esquerda, np.where(alt_rel >= .4, 2, esquerda.astype(int)))
passo_alt = np.where(regiao == 2, .012, np.where(regiao >= 3, .02, .04))
faixa_alt = np.floor(alt_rel / passo_alt).astype(int)
fonte = visivel & ~((regiao <= 2) & pele_v) & ~((regiao == 2) & branco) & ~((regiao >= 3) & colete_v)
medianas = {}
for chave in set(zip(faixa_alt[fonte], regiao[fonte])):
    m = fonte & (faixa_alt == chave[0]) & (regiao == chave[1])
    if m.sum() < 5: continue
    # No tronco, se o colete aparece na faixa, as costas são colete (a camisa só aparece pela abertura da frente).
    if chave[1] == 2 and (m & colete_v).sum() >= .25 * m.sum(): m = m & colete_v
    medianas[chave] = np.median(cor[m], axis=0)
for i in np.nonzero(~visivel & (alt_rel < .66) & (alt_rel > .085))[0]:
    c = medianas.get((faixa_alt[i], regiao[i]))
    if c is not None: cor[i] = c; tras[i] = True
print("costas por faixa", int(tras.sum()))
# Nuca e alto da cabeça escondidos: cor do cabelo (mediana do que aparece no topo da cabeça).
topo = visivel & (alt_rel > .93)
if topo.any():
    cabelo = np.median(cor[topo], axis=0)
    nuca = ~visivel & (alt_rel > .74) & (n @ np.array(frente) < -.1)
    cor[nuca] = cabelo; tras |= nuca
# O que ainda falta (frente tapada pela mão ou pelo braço): a cor do mesmo ponto do outro lado do corpo, se já tem.
ok = visivel | tras
for i in np.nonzero(~ok & (alt_rel < .66))[0]:
    j = kd_v.find((2 * cx_corpo - v[i, 0], v[i, 1], v[i, 2]))[1]
    if ok[j] and aceita(i, j): cor[i] = cor[j]; tras[i] = True
visivel_ou_tras = visivel | tras
print("costas pela frente", int(tras.sum()))

# Espalha as cores para os vértices escondidos pela malha (média dos vizinhos já coloridos).
viz = [[] for _ in range(len(v))]
for e in me.edges:
    a, b = e.vertices; viz[a].append(b); viz[b].append(a)
pronto = visivel_ou_tras.copy()
# Primeiro só entre vizinhos da mesma coluna (braço x tronco/pernas); o que sobrar, de qualquer vizinho.
for mesma_coluna in (True, False):
    for passo in range(600):
        novos = []
        for i in np.nonzero(~pronto)[0]:
            ok = [j for j in viz[i] if pronto[j] and (not mesma_coluna or aceita(i, j))]
            if ok: novos.append((i, cor[ok].mean(0)))
        if not novos: break
        for i, c in novos: cor[i] = c; pronto[i] = True
print("preenchidos em", passo, "passos; sem cor", int((~pronto).sum()))

lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
camada = me.color_attributes.new(name="Cor", type="FLOAT_COLOR", domain="POINT")
for i, c in enumerate(lin(cor)): camada.data[i].color = (*c, 1.0)
# Peso da ilustração por vértice: 1 onde a câmera vê de frente, caindo nas bordas (superfície de lado estica o pixel).
vis = np.where(visivel, np.clip((n @ np.array(frente) - .2) / .3, 0, 1), 0.0)  # de lado o pixel estica (listras)
# Lado que o desenho não mostra: o personagem é quase simétrico, então cada vértice escondido usa a cor do seu
# espelho (x -> -x em torno do centro do corpo), quando o espelho aparece no desenho.
from mathutils.kdtree import KDTree
centro_x = (v[:, 0].min() + v[:, 0].max()) / 2
espelho = v.copy(); espelho[:, 0] = 2 * centro_x - v[:, 0]
kd = KDTree(len(v))
for i, co in enumerate(v): kd.insert(co, i)
kd.balance()
par = np.array([kd.find(co)[1] for co in espelho])
# Espelho só da cabeça ao peito (acima da cintura): rádio, relógio e risca do cabelo não são simétricos... o rosto é.
altura = (v[:, 2] - v[:, 2].min()) / (v[:, 2].max() - v[:, 2].min())
vis_esp = vis[par] * np.clip((altura - .54) / .04, 0, 1)
# Projeção direta perde para o espelho quando o espelho vê a região bem melhor (olho do lado de lá, esticado).
vis = vis * np.clip(vis / np.maximum(vis_esp, 1e-6), 0, 1) ** 2
peso = me.color_attributes.new(name="Vis", type="FLOAT_COLOR", domain="POINT")
for i, x in enumerate(vis): peso.data[i].color = (x, x, x, 1.0)
peso2 = me.color_attributes.new(name="VisEsp", type="FLOAT_COLOR", domain="POINT")
for i, x in enumerate(vis_esp): peso2.data[i].color = (x, x, x, 1.0)
print("espelhados", int((vis_esp > .5).sum()))

# UV da projeção (por canto de face) e UV do atlas final.
proj = me.uv_layers.new(name="Proj")
for loop in me.loops:
    co = v[loop.vertex_index]
    a, b = projetar(co)
    proj.data[loop.index].uv = (a[0] / W, 1 - b[0] / H)
proj2 = me.uv_layers.new(name="ProjEsp")
for loop in me.loops:
    a, b = projetar(espelho[loop.vertex_index])
    proj2.data[loop.index].uv = (a[0] / W, 1 - b[0] / H)
# Atlas: se a malha já tem desdobramento (TRELLIS/xatlas), reaproveita; o Smart UV picota malhas ruidosas em
# milhares de ilhas (resolução desperdiçada e bordas pretas).
if uv_original:
    me.uv_layers[uv_original].name = "Atlas"; uv_original = "Atlas"
    atlas = me.uv_layers["Atlas"]
else:
    atlas = me.uv_layers.new(name="Atlas"); me.uv_layers.active_index = me.uv_layers.find("Atlas")
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.004)
    bpy.ops.object.mode_set(mode="OBJECT")
me.uv_layers.active_index = me.uv_layers.find("Atlas")  # atribuir .active nem sempre pega em segundo plano

# Material de assar: emissão = mistura(cor por vértice, ilustração pela UV de projeção, peso Vis).
mat = bpy.data.materials.new("Assar"); mat.use_nodes = True
nt = mat.node_tree; nt.nodes.clear()
saida_no = nt.nodes.new("ShaderNodeOutputMaterial"); em = nt.nodes.new("ShaderNodeEmission")
uvp = nt.nodes.new("ShaderNodeUVMap"); uvp.uv_map = "Proj"
tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img; tx.interpolation = "Cubic"; tx.extension = "EXTEND"
if original:
    vc = nt.nodes.new("ShaderNodeTexImage"); vc.image = original
    uvo = nt.nodes.new("ShaderNodeUVMap"); uvo.uv_map = uv_original; nt.links.new(uvo.outputs["UV"], vc.inputs["Vector"])
else:
    vc = nt.nodes.new("ShaderNodeVertexColor"); vc.layer_name = "Cor"
vw = nt.nodes.new("ShaderNodeVertexColor"); vw.layer_name = "Vis"
mix = nt.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"
nt.links.new(uvp.outputs["UV"], tx.inputs["Vector"])
# Peso final = visibilidade x transparência do desenho: fora da figura o PNG é preto transparente.
mult = nt.nodes.new("ShaderNodeMath"); mult.operation = "MULTIPLY"
nt.links.new(vw.outputs["Color"], mult.inputs[0]); nt.links.new(tx.outputs["Alpha"], mult.inputs[1])
nt.links.new(mult.outputs[0], mix.inputs["Factor"])
# Antes da projeção direta: o espelho sobre a cor de base.
uv2 = nt.nodes.new("ShaderNodeUVMap"); uv2.uv_map = "ProjEsp"
tx2 = nt.nodes.new("ShaderNodeTexImage"); tx2.image = img; tx2.interpolation = "Cubic"; tx2.extension = "EXTEND"
nt.links.new(uv2.outputs["UV"], tx2.inputs["Vector"])
vw2 = nt.nodes.new("ShaderNodeVertexColor"); vw2.layer_name = "VisEsp"
mult2 = nt.nodes.new("ShaderNodeMath"); mult2.operation = "MULTIPLY"
nt.links.new(vw2.outputs["Color"], mult2.inputs[0]); nt.links.new(tx2.outputs["Alpha"], mult2.inputs[1])
mix2 = nt.nodes.new("ShaderNodeMix"); mix2.data_type = "RGBA"
nt.links.new(mult2.outputs[0], mix2.inputs["Factor"])
nt.links.new(vc.outputs["Color"], mix2.inputs[6]); nt.links.new(tx2.outputs["Color"], mix2.inputs[7])
nt.links.new(mix2.outputs[2], mix.inputs[6]); nt.links.new(tx.outputs["Color"], mix.inputs[7])
nt.links.new(mix.outputs[2], em.inputs["Color"]); nt.links.new(em.outputs["Emission"], saida_no.inputs["Surface"])
textura = bpy.data.images.new("Textura", TEX, TEX)
alvo = nt.nodes.new("ShaderNodeTexImage"); alvo.image = textura; nt.nodes.active = alvo
me.materials.clear(); me.materials.append(mat)

cena = bpy.context.scene
cena.render.engine = "CYCLES"; cena.cycles.samples = 1; cena.cycles.device = "CPU"
cena.render.bake.margin = 16
obj.data.uv_layers.active_index = obj.data.uv_layers.find("Atlas")
bpy.ops.object.bake(type="EMIT", uv_layer="Atlas")
print("textura assada", TEX)

# Material final: textura no atlas.
final = bpy.data.materials.new("Pele"); final.use_nodes = True
nf = final.node_tree; bsdf = nf.nodes["Principled BSDF"]
t2 = nf.nodes.new("ShaderNodeTexImage"); t2.image = textura
nf.links.new(t2.outputs["Color"], bsdf.inputs["Base Color"])
bsdf.inputs["Roughness"].default_value = .75; bsdf.inputs["Metallic"].default_value = 0
me.materials.clear(); me.materials.append(final)
me.uv_layers.remove(me.uv_layers["Proj"]); me.uv_layers.remove(me.uv_layers["ProjEsp"])
me.uv_layers["Atlas"].active_render = True
for nome in ("Vis", "VisEsp", "Cor"):  # a cor já está na textura; COLOR_0 multiplicaria a textura no three
    me.color_attributes.remove(me.color_attributes[nome])
textura.pack()
# Furos na malha mostram o interior escuro (manchas pretas no app). Fecha só os pequenos (as aberturas da roupa
# ficam) e depois de assar: cada remendo usa um único ponto de UV de um vizinho, ou seja, a cor dele.
bm = bmesh.new(); bm.from_mesh(me)
antes = set(bm.faces)
novas = bmesh.ops.holes_fill(bm, edges=bm.edges[:], sides=10)["faces"]
camada = bm.loops.layers.uv["Atlas"]
for f in novas:
    vizinho = next((l for loop in f.loops for l in loop.vert.link_loops if l.face in antes), None)
    if vizinho:
        for loop in f.loops: loop[camada].uv = vizinho[camada].uv
bmesh.ops.recalc_face_normals(bm, faces=novas)
bm.to_mesh(me); bm.free()
print("furos fechados", len(novas))
bpy.ops.object.shade_smooth()
bpy.ops.export_scene.gltf(filepath=saida, export_format="GLB", export_vertex_color="NONE",
                          export_image_format="JPEG", export_jpeg_quality=92)
print("salvo", saida)
