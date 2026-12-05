"""Verify portability of a preliminary M2 GLB export by reimporting into a clean Blender scene."""
from __future__ import annotations

import json
from pathlib import Path
import sys
import bpy
from mathutils import Vector

glb_path = Path(sys.argv[sys.argv.index("--") + 1]).resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(glb_path))

meshes = [ob for ob in bpy.context.scene.objects if ob.type == "MESH"]
armatures = [ob for ob in bpy.context.scene.objects if ob.type == "ARMATURE"]
bones = sorted({b.name for a in armatures for b in a.data.bones})
morph_targets = sorted({
    kb.name
    for ob in meshes
    if ob.data.shape_keys
    for kb in ob.data.shape_keys.key_blocks[1:]
})
actions = sorted(a.name for a in bpy.data.actions)

total_verts = sum(len(ob.data.vertices) for ob in meshes)
total_polys = sum(len(ob.data.polygons) for ob in meshes)
materials = sorted({m.name for ob in meshes for m in ob.data.materials if m is not None})

xs, ys, zs = [], [], []
for ob in meshes:
    for corner in ob.bound_box:
        wc = ob.matrix_world @ Vector(corner)
        xs.append(wc.x)
        ys.append(wc.y)
        zs.append(wc.z)

report = {
    "file": str(glb_path.name),
    "size_bytes": glb_path.stat().st_size,
    "mesh_count": len(meshes),
    "material_count": len(materials),
    "total_vertices": total_verts,
    "total_polygons": total_polys,
    "armature_count": len(armatures),
    "bone_count": len(bones),
    "bones": bones,
    "morph_targets": morph_targets,
    "animations": actions,
    "bbox_min": [round(min(xs), 4), round(min(ys), 4), round(min(zs), 4)] if xs else [],
    "bbox_max": [round(max(xs), 4), round(max(ys), 4), round(max(zs), 4)] if xs else [],
    "materials": materials,
}
print(json.dumps(report, indent=2))
if len(meshes) == 0 or total_polys == 0:
    raise SystemExit("GLB verification failed: empty mesh payload")
