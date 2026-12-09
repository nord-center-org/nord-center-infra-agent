"""Teste técnico, sem material pessoal. Não produz um avatar aprovado."""
import sys
from pathlib import Path

import bpy

out = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
out.mkdir(parents=True, exist_ok=True)
bpy.ops.preferences.addon_enable(module="bl_ext.user_default.mpfb")
bpy.ops.preferences.addon_enable(module="rigify")
assert bpy.ops.object.armature_human_metarig_add() == {"FINISHED"}
assert bpy.ops.pose.rigify_generate() == {"FINISHED"}
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

from bl_ext.user_default.mpfb.services.humanservice import HumanService

body = HumanService.create_human()
rig = HumanService.add_builtin_rig(body, "game_engine")
assert any(mod.type == "ARMATURE" and mod.object == rig for mod in body.modifiers)
assert len(body.vertex_groups) > 10
bpy.context.scene.render.fps = 30
bpy.context.scene.frame_end = 31
bone = rig.pose.bones["lowerarm_l"]
bone.rotation_mode = "XYZ"
for frame, angle in [(1, 0.0), (16, 0.45), (31, 0.0)]:
    bone.rotation_euler.z = angle
    bone.keyframe_insert(data_path="rotation_euler", frame=frame)
rig.animation_data.action.name = "Ensaio de articulacao"
bpy.context.scene.frame_set(1)
bpy.ops.object.select_all(action="DESELECT")
body.select_set(True)
rig.select_set(True)
bpy.context.view_layer.objects.active = body
bpy.ops.wm.save_as_mainfile(filepath=str(out / "ensaio.blend"))
assert bpy.ops.export_scene.gltf(filepath=str(out / "ensaio.glb"),
                                export_format="GLB", use_selection=True) == {"FINISHED"}
