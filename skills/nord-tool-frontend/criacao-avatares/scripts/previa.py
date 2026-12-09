# Renderiza um GLB de frente, de lado e de 3/4 (para comparar com a ilustração sem abrir o app).
# Uso: blender -b -P previa.py -- <modelo.glb> <saida.png>
import bpy, sys, math
from mathutils import Vector
modelo, saida = sys.argv[sys.argv.index("--") + 1:][:2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=modelo)
cena = bpy.context.scene
cena.render.engine = "BLENDER_EEVEE_NEXT" if "BLENDER_EEVEE_NEXT" in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items] else "BLENDER_EEVEE"
cena.render.resolution_x, cena.render.resolution_y = 1200, 600
cena.world = bpy.data.worlds.new("Fundo"); cena.world.color = (.85, .82, .78)
pts = [o.matrix_world @ Vector(c) for o in cena.objects if o.type == "MESH" for c in o.bound_box]
lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
centro, alt = (lo + hi) / 2, max(hi.z - lo.z, hi.x - lo.x)
sol = bpy.data.objects.new("Sol", bpy.data.lights.new("Sol", "SUN")); sol.data.energy = 3
sol.rotation_euler = (math.radians(50), 0, math.radians(-30)); cena.collection.objects.link(sol)
import os
base, ext = os.path.splitext(saida)
for nome, ang in (("frente", 0), ("desenho", -30), ("tres-quartos", 35), ("lado", 90)):
    cam = bpy.data.objects.new(nome, bpy.data.cameras.new(nome)); cena.collection.objects.link(cam)
    cam.data.type = "ORTHO"; cam.data.ortho_scale = alt * 1.1
    a = math.radians(ang); d = alt * 3
    cam.location = centro + Vector((math.sin(a) * d, -math.cos(a) * d, 0))
    cam.rotation_euler = (math.radians(90), 0, a)
    cena.camera = cam; cena.render.resolution_x = 600
    cena.render.filepath = f"{base}-{nome}{ext}"; bpy.ops.render.render(write_still=True)
print("salvo", base)
