"""Phase 4 Production Pipeline for MOTE M2 — The Explorer (Revision 010-robot).

Builds:
1. Authoritative editable rigged Blender master:
     assets/mote/source/M2-master-010-robot-rigged.blend
   - Complete 24-bone hierarchical skeleton (M2_Armature) aligned to every mechanical joint
   - 7 real sculpted facial morph targets (Shape Keys) on M2_Head_Sculpt + synchronized
     morph targets on upper lashes, upper tooth arc, and tongue:
       blink_L, blink_R, squint_L, squint_R, mouth_close, mouth_o, smile_wide
   - 3 loopable NLA animation clips: Idle_Explorer, Discovery_Wonder, Joy_Celebrate
2. Real-time optimized & rigged runtime GLB:
     assets/mote/exports/M2-master-010-robot-runtime.glb
     public/models/mote-m2.glb
   - Target real-time budget (~55K-90K tris, clean draw calls, glTF-ready PBR + alpha)
   - Preserves all 24 bones, all 7 facial morph targets, and all 3 embedded animation clips
3. Cycles Blender validation renders:
   - assets/mote/renders/010-robot-expressions-sheet.png (all 7 canonical expressions!)
   - assets/mote/renders/010-robot-rig-pose-test.png (arm raise, head tilt, lantern & appendage sway)
"""
from __future__ import annotations

import argparse
import math
from math import cos, exp, pi, sin, sqrt
from pathlib import Path
import shutil
import sys
import bpy
from mathutils import Euler, Matrix, Vector

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from production.m2.anatomy import (
    EYE_RX,
    EYE_RY,
    EYE_RZ,
    EYE_X,
    EYE_Y,
    EYE_Z,
    HEAD_CENTER,
    ORBITAL_YAW,
    cranium_at_xz,
    get_or_create_collection,
    link_to,
)
from production.m2.build_master import build_scene


# ---------------------------------------------------------------------------
# 1. Sculpted Facial Morph Targets (Shape Keys) — Smooth & Zero Eye Clipping!
# ---------------------------------------------------------------------------
def _to_orbit_local(side: int, p: Vector) -> Vector:
    """Transform head-local point into eye-orbital local space."""
    rel = p - Vector((side * EYE_X, EYE_Y, EYE_Z))
    c, s = cos(ORBITAL_YAW), -side * sin(ORBITAL_YAW)
    return Vector((c * rel.x - s * rel.y, s * rel.x + c * rel.y, rel.z))


def _from_orbit_local(side: int, o: Vector) -> Vector:
    """Transform eye-orbital local point back to head-local space."""
    c, s = cos(ORBITAL_YAW), side * sin(ORBITAL_YAW)
    rel = Vector((c * o.x - s * o.y, s * o.x + c * o.y, o.z))
    return Vector((side * EYE_X, EYE_Y, EYE_Z)) + rel


def _push_outside_cornea(side: int, p: Vector, clearance: float = 1.09) -> Vector:
    """Guarantee a deformed eyelid vertex glides smoothly OUTSIDE the curved eyeball/cornea dome."""
    o = _to_orbit_local(side, p)
    rx = EYE_RX * clearance
    ry = EYE_RY * (clearance + 0.04)
    rz = EYE_RZ * clearance
    r2 = (o.x / rx) ** 2 + (o.y / ry) ** 2 + (o.z / rz) ** 2
    if o.y < 0.0 and r2 < 1.0:
        # Project forward along -Y onto the safe outer corneal shell
        rem = max(0.01, 1.0 - (o.x / rx) ** 2 - (o.z / rz) ** 2)
        o.y = -ry * sqrt(rem)
        return _from_orbit_local(side, o)
    return p


def _deform_eyelid_blink(side: int, p: Vector, squint: bool = False, is_lash: bool = False) -> Vector:
    """Compute smooth Pixar eyelid displacement for blink (or happy squint arch)."""
    o = _to_orbit_local(side, p)
    if o.y > 0.025:
        return p
    nx = o.x / 0.148
    nz = o.z / 0.138
    r_ell = sqrt(nx * nx + nz * nz)
    max_r = 1.56 if squint else 1.46
    if r_ell > max_r:
        return p

    # Wide silky falloff so porcelain cheeks never pinch or crease during happy squints or blinks!
    w = max(0.0, min(1.0, (max_r - r_ell) / (max_r - 0.94)))
    w = w * w * (3.0 - 2.0 * w)

    if squint:
        # Happy smiling squint arch: gentle lower-lid smile lift + soft upper-lid curve
        arch_z = 0.012 + 0.024 * max(0.0, 1.0 - nx * nx)
        if o.z < arch_z:
            target_z = o.z + (arch_z - o.z) * 0.72 * w
        else:
            target_z = o.z - (o.z - arch_z) * 0.28 * w
    else:
        # Clean downward-curving closed blink crescent
        seam_z = -0.022 - 0.016 * (1.0 - min(1.0, nx * nx))
        if o.z >= seam_z:
            target_z = o.z + (seam_z - o.z) * 0.92 * w
        else:
            target_z = o.z + (seam_z - o.z) * 0.34 * w

    o_new = Vector((o.x, o.y, target_z))
    p_new = _from_orbit_local(side, o_new)
    out = _push_outside_cornea(side, p_new, clearance=1.11 if is_lash else 1.085)
    if is_lash:
        # Keep dark lash ribbon cleanly visible proud of the closed/squinted porcelain lid!
        out += Vector((0.0, -0.0055 * w, 0.0))
    return out


def _bake_smooth_modifier_into_basis(head: bpy.types.Object) -> None:
    """Bake SmoothMouthBlend into Basis & existing shape keys, and drop Subsurf so glTF exports ALL morph targets."""
    # Remove Subsurf first (head already has dense 112x72 smooth quad grid = ~17K tris!)
    for mod in list(head.modifiers):
        if mod.type == "SUBSURF":
            head.modifiers.remove(mod)

    sm = head.modifiers.get("SmoothMouthBlend")
    if sm is not None:
        # Capture smoothed Basis vertex coordinates via evaluated mesh, apply to Basis & delta-preserve shape keys
        sk_data = head.data.shape_keys
        orig_basis = [Vector(v.co) for v in head.data.vertices]
        orig_keys: dict[str, list[Vector]] = {}
        if sk_data:
            for kb in sk_data.key_blocks[1:]:
                orig_keys[kb.name] = [Vector(kb.data[i].co) - orig_basis[i] for i in range(len(orig_basis))]
                kb.value = 0.0

        deps = bpy.context.evaluated_depsgraph_get()
        eval_ob = head.evaluated_get(deps)
        eval_mesh = eval_ob.to_mesh()
        smoothed_basis = [Vector(v.co) for v in eval_mesh.vertices]
        eval_ob.to_mesh_clear()

        head.modifiers.remove(sm)
        for i, co in enumerate(smoothed_basis):
            head.data.vertices[i].co = co
        if sk_data:
            for i, co in enumerate(smoothed_basis):
                sk_data.key_blocks[0].data[i].co = co
            for name, deltas in orig_keys.items():
                kb = sk_data.key_blocks[name]
                for i, d in enumerate(deltas):
                    kb.data[i].co = smoothed_basis[i] + d


def build_facial_morph_targets(head: bpy.types.Object) -> None:
    """Author 7 canonical glTF-ready facial morph targets on M2_Head_Sculpt + synchronized lashes/teeth/tongue."""
    _bake_smooth_modifier_into_basis(head)

    sk = head.data.shape_keys
    if sk is None:
        head.shape_key_add(name="Basis", from_mix=False)
        sk = head.data.shape_keys

    # Rename existing Gentle_Turnaround_Smile -> mouth_close (canonical runtime morph name)
    if "Gentle_Turnaround_Smile" in sk.key_blocks:
        sk.key_blocks["Gentle_Turnaround_Smile"].name = "mouth_close"
        sk.key_blocks["mouth_close"].value = 0.0

    basis = [Vector(v.co) for v in sk.key_blocks["Basis"].data]

    def _add_key(name: str, fn) -> bpy.types.ShapeKey:
        kb = head.shape_key_add(name=name, from_mix=False)
        for i, p in enumerate(basis):
            kb.data[i].co = fn(p)
        kb.value = 0.0
        return kb

    # 1-2. Left & Right Smooth Eyelid Blinks
    _add_key("blink_L", lambda p: _deform_eyelid_blink(1, p, squint=False))
    _add_key("blink_R", lambda p: _deform_eyelid_blink(-1, p, squint=False))

    # 3-4. Left & Right Happy Laughing Squint Arches (Delight & Playful Wink!)
    _add_key("squint_L", lambda p: _deform_eyelid_blink(1, p, squint=True))
    _add_key("squint_R", lambda p: _deform_eyelid_blink(-1, p, squint=True))

    # 5. Cute Round "O" Wonder/Surprise Gasp (mouth_o)
    def _mouth_o(p: Vector) -> Vector:
        if p.y > -0.22:
            return p
        dx = p.x / 0.125
        dz = (p.z + 0.132) / 0.072
        r2 = dx * dx + dz * dz
        if r2 >= 1.5:
            return p
        w = max(0.0, 1.0 - r2 / 1.5)
        w = w * w * (3.0 - 2.0 * w)
        nx = p.x * (1.0 - 0.36 * w)
        nz = -0.132 + (p.z + 0.132) * (1.0 + 0.24 * w)
        # Keep oral opening cleanly seated on cranium contour
        ny = p.y - 0.006 * w * max(0.0, 1.0 - abs(dx))
        return Vector((nx, ny, nz))

    _add_key("mouth_o", _mouth_o)

    # 6. Wide Beaming Joy/Delight Smile (smile_wide)
    def _smile_wide(p: Vector) -> Vector:
        if p.y > -0.20:
            return p
        dx = p.x / 0.21
        dz = (p.z + 0.120) / 0.088
        r2 = dx * dx + dz * dz
        if r2 >= 1.4:
            return p
        w = max(0.0, 1.0 - r2 / 1.4)
        w = w * w * (3.0 - 2.0 * w)
        nx = p.x * (1.0 + 0.15 * w)
        # Lift outer corners & plush lower cheeks into radiant grin
        corner_lift = 0.018 * w * min(1.0, abs(p.x) / 0.09)
        nz = p.z + corner_lift
        return Vector((nx, p.y, nz))

    _add_key("smile_wide", _smile_wide)

    # Synchronize Upper Lashes (convert curves to clean meshes and add matching blink & squint shape keys!)
    for side, s_lbl in [(1, "L"), (-1, "R")]:
        lash = bpy.data.objects.get(f"M2_Upper_Lash_{s_lbl}")
        if lash is not None and lash.type == "CURVE":
            lash.data.resolution_u = 6
            lash.data.bevel_resolution = 2
            bpy.ops.object.select_all(action="DESELECT")
            lash.select_set(True)
            bpy.context.view_layer.objects.active = lash
            bpy.ops.object.convert(target="MESH")
            for p in lash.data.polygons:
                p.use_smooth = True
            lash.shape_key_add(name="Basis", from_mix=False)
            l_basis = [Vector(v.co) for v in lash.data.vertices]
            for k_name, is_sq in [(f"blink_{s_lbl}", False), (f"squint_{s_lbl}", True)]:
                kb = lash.shape_key_add(name=k_name, from_mix=False)
                for i, pt in enumerate(l_basis):
                    kb.data[i].co = _deform_eyelid_blink(side, pt, squint=is_sq, is_lash=True)
                kb.value = 0.0

    # Synchronize Upper Tooth Arc & Tongue so they tuck cleanly inside the oral bowl during mouth_close!
    for oral_name in ("M2_Upper_Tooth_Arc", "M2_Tongue"):
        ob = bpy.data.objects.get(oral_name)
        if ob is not None and ob.type == "MESH":
            ob.shape_key_add(name="Basis", from_mix=False)
            kb = ob.shape_key_add(name="mouth_close", from_mix=False)
            for i, v in enumerate(ob.data.vertices):
                # Shift smoothly deeper along +Y inside oral cavity so zero teeth/tongue poke through closed lips
                kb.data[i].co = Vector((v.co.x * 0.72, v.co.y + 0.042 / max(0.015, ob.scale.y), v.co.z * 0.72))
            kb.value = 0.0


# ---------------------------------------------------------------------------
# 2. Real-Time Geometry Optimization & glTF PBR Material Preparation
# ---------------------------------------------------------------------------
def _optimize_geometry_for_runtime() -> None:
    """Convert curves cleanly at real-time resolution and optimize Subsurf levels (target ~65-95K tris, ZERO silhouette loss!)."""
    # Step 1: Reduce curve tessellation cleanly BEFORE converting to meshes (character collections only!)
    skip_curves = {"M2_Upper_Lash_L", "M2_Upper_Lash_R"}  # Already converted with shape keys!
    curves = [
        ob
        for ob in bpy.data.objects
        if ob.type == "CURVE"
        and ob.name not in skip_curves
        and not any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
    ]
    for ob in curves:
        name = ob.name
        if any(k in name for k in ("Hood_GoldPiping", "Cloak_GoldTrim", "Belly_GoldBezel", "Goggle_Rim", "Clasp_GoldRing")):
            ob.data.resolution_u = 6
            ob.data.bevel_resolution = 2
        elif any(k in name for k in ("Seam", "LED", "Riv", "Trim", "Collar", "Strap", "Cinch", "Bail", "Rib")):
            ob.data.resolution_u = 4
            ob.data.bevel_resolution = 1
        else:
            ob.data.resolution_u = 5
            ob.data.bevel_resolution = 2

    if curves:
        bpy.ops.object.select_all(action="DESELECT")
        for ob in curves:
            ob.select_set(True)
        bpy.context.view_layer.objects.active = curves[0]
        bpy.ops.object.convert(target="MESH")
        for ob in curves:
            if ob.type == "MESH":
                for p in ob.data.polygons:
                    p.use_smooth = True

    # Step 2: Optimize Subsurf & Solidify modifiers on non-morph meshes so total triangle budget stays super crisp
    keep_subdiv_1 = {
        "M2_Hood",
        "M2_Cosmic_Cloak",
        "M2_Scarf_PleatedShawl",
        "M2_Cosmic_Appendage_0",
        "M2_Cosmic_Appendage_1",
        "M2_Cosmic_Appendage_2",
        "M2_Cosmic_Appendage_3",
        "M2_Torso_Robot",
        "M2_Boot_Upper_L",
        "M2_Boot_Upper_R",
        "M2_Backpack_Body",
        "M2_Backpack_Flap",
    }
    for ob in bpy.data.objects:
        if ob.type != "MESH" or ob.data.shape_keys is not None:
            continue
        in_studio = any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
        if in_studio:
            continue
        for mod in list(ob.modifiers):
            if mod.type == "SUBSURF":
                if ob.name in keep_subdiv_1:
                    mod.levels = 1
                    mod.render_levels = 1
                else:
                    ob.modifiers.remove(mod)

    # Step 3: Apply remaining modifiers cleanly on character meshes WITHOUT shape keys,
    # then apply targeted silhouette-preserving Decimate on dense non-morph meshes so runtime hits ~70-95K tris!
    bpy.ops.object.select_all(action="DESELECT")
    for ob in list(bpy.data.objects):
        if ob.type != "MESH" or ob.data.shape_keys is not None:
            continue
        in_studio = any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
        if in_studio:
            continue
        bpy.context.view_layer.objects.active = ob
        for mod in list(ob.modifiers):
            try:
                bpy.ops.object.modifier_apply(modifier=mod.name)
            except RuntimeError:
                pass
        n_polys = len(ob.data.polygons)
        if n_polys > 1400 and not ob.name.startswith(("M2_Eye_", "M2_Visor_")) and ob.name != "M2_Head_Sculpt":
            ratio = 0.42 if ob.name in {"M2_Hood", "M2_Cosmic_Cloak", "M2_Scarf_PleatedShawl"} else 0.30
            dec = ob.modifiers.new("RuntimeDecimate", "DECIMATE")
            dec.decimate_type = "COLLAPSE"
            dec.ratio = ratio
            dec.use_collapse_triangulate = False
            try:
                bpy.ops.object.modifier_apply(modifier=dec.name)
            except RuntimeError:
                pass


def _prepare_gltf_compatible_materials() -> None:
    """Upgrade procedural Cycles-only materials into glTF-exportable Principled BSDF materials
    so BOTH raw glTF viewers and Three.js receive crisp transparency, emission, and color."""
    # 0. M2_Visor_Glass & M2_Visor_Screen (Revision 011-visor)
    m_vglass = bpy.data.materials.get("M2_Visor_Glass")
    if m_vglass:
        nt = m_vglass.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bs.inputs["Base Color"].default_value = (0.96, 0.97, 1.0, 1.0)
        bs.inputs["Roughness"].default_value = 0.08
        bs.inputs["IOR"].default_value = 1.48
        bs.inputs["Coat Weight"].default_value = 1.0
        bs.inputs["Coat Roughness"].default_value = 0.06
        bs.inputs["Alpha"].default_value = 0.14
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])
        m_vglass.blend_method = "BLEND"

    m_vscr = bpy.data.materials.get("M2_Visor_Screen")
    if m_vscr:
        v_img = bpy.data.images.get("visor_face_joy.png")
        nt = m_vscr.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        if v_img:
            tex = nt.nodes.new("ShaderNodeTexImage")
            tex.image = v_img
            nt.links.new(tex.outputs["Color"], bs.inputs["Base Color"])
            nt.links.new(tex.outputs["Color"], bs.inputs["Emission Color"])
        bs.inputs["Emission Strength"].default_value = 1.85
        bs.inputs["Roughness"].default_value = 0.18
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])

    # 1. M2_Eye_Cornea: crystal clear glossy glass dome (Principled BSDF with Transmission + low Alpha)
    m_cor = bpy.data.materials.get("M2_Eye_Cornea")
    if m_cor:
        nt = m_cor.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bs.inputs["Base Color"].default_value = (1.0, 0.99, 0.98, 1.0)
        bs.inputs["Roughness"].default_value = 0.02
        bs.inputs["IOR"].default_value = 1.44
        bs.inputs["Specular IOR Level"].default_value = 0.95
        bs.inputs["Coat Weight"].default_value = 1.0
        bs.inputs["Coat Roughness"].default_value = 0.01
        bs.inputs["Alpha"].default_value = 0.08
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])
        m_cor.blend_method = "BLEND"

    # 2. M2_Cosmic_Appendage: rich translucent nebula purple-lavender with bright emission (upgraded further in Three.js!)
    m_app = bpy.data.materials.get("M2_Cosmic_Appendage")
    if m_app:
        nt = m_app.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bs.inputs["Base Color"].default_value = (0.48, 0.22, 0.92, 1.0)
        bs.inputs["Emission Color"].default_value = (0.62, 0.34, 0.98, 1.0)
        bs.inputs["Emission Strength"].default_value = 1.25
        bs.inputs["Roughness"].default_value = 0.22
        bs.inputs["Alpha"].default_value = 0.80
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])
        m_app.blend_method = "BLEND"

    # 3. M2_Galaxy_Veil: translucent emissive galaxy overlay using packed galaxy_torso.png
    m_veil = bpy.data.materials.get("M2_Galaxy_Veil")
    if m_veil:
        gal_img = bpy.data.images.get("galaxy_torso.png")
        nt = m_veil.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        if gal_img:
            tex = nt.nodes.new("ShaderNodeTexImage")
            tex.image = gal_img
            nt.links.new(tex.outputs["Color"], bs.inputs["Base Color"])
            nt.links.new(tex.outputs["Color"], bs.inputs["Emission Color"])
        bs.inputs["Emission Strength"].default_value = 0.85
        bs.inputs["Roughness"].default_value = 0.35
        bs.inputs["Alpha"].default_value = 0.34
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])
        m_veil.blend_method = "BLEND"

    # 4. M2_Torso_Membrane: crystal-clear protective cosmic dome glass
    m_mem = bpy.data.materials.get("M2_Torso_Membrane")
    if m_mem:
        nt = m_mem.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bs.inputs["Base Color"].default_value = (0.94, 0.82, 1.0, 1.0)
        bs.inputs["Roughness"].default_value = 0.08
        bs.inputs["Coat Weight"].default_value = 0.85
        bs.inputs["Coat Roughness"].default_value = 0.04
        bs.inputs["Alpha"].default_value = 0.10
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])
        m_mem.blend_method = "BLEND"

    # 5. M2_Robot_Galaxy_Core: bake contrast directly into Principled BSDF image link for clean glTF export
    m_rgc = bpy.data.materials.get("M2_Robot_Galaxy_Core")
    if m_rgc:
        gal_img = bpy.data.images.get("galaxy_torso.png")
        nt = m_rgc.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
        if gal_img:
            tex = nt.nodes.new("ShaderNodeTexImage")
            tex.image = gal_img
            nt.links.new(tex.outputs["Color"], bs.inputs["Base Color"])
            nt.links.new(tex.outputs["Color"], bs.inputs["Emission Color"])
        bs.inputs["Emission Strength"].default_value = 1.45
        bs.inputs["Roughness"].default_value = 0.35
        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])

    # 6. M2_Lantern_Glass: clean translucent amber lantern glass for glTF
    m_lg = bpy.data.materials.get("M2_Lantern_Glass")
    if m_lg:
        bs = m_lg.node_tree.nodes.get("Principled BSDF")
        if bs:
            bs.inputs["Alpha"].default_value = 0.72
            m_lg.blend_method = "BLEND"

    # 7. M2_Hood_Velvet & M2_Cloak_Velvet: synthesize glTF-native ORM (G=Roughness, B=Metallic) & Gold Emissive maps
    # using Blender's built-in numpy + bpy.data.images (no external PIL required inside Blender!)
    import numpy as np

    tex_dir = ROOT / "assets" / "mote" / "textures"
    for mat_name, prefix in [("M2_Hood_Velvet", "hood"), ("M2_Cloak_Velvet", "cloak")]:
        mat = bpy.data.materials.get(mat_name)
        if not mat:
            continue
        msk_path = tex_dir / f"{prefix}_embroidery_mask.png"
        alb_path = tex_dir / f"{prefix}_embroidery_albedo.png"
        bmp_path = tex_dir / f"{prefix}_embroidery_bump.png"
        if not msk_path.is_file() or not alb_path.is_file():
            continue

        msk_img = bpy.data.images.load(str(msk_path), check_existing=True)
        w, h = msk_img.size[0], msk_img.size[1]
        pix = np.empty(w * h * 4, dtype=np.float32)
        msk_img.pixels.foreach_get(pix)
        msk = pix[0::4]  # grayscale mask in [0, 1]

        # glTF ORM: R=AO (1.0), G=Roughness (0.78 velvet -> 0.22 gold), B=Metallic (0.0 -> 0.90 gold), A=1.0
        orm_pix = np.empty(w * h * 4, dtype=np.float32)
        orm_pix[0::4] = 1.0
        orm_pix[1::4] = np.clip(0.78 * (1.0 - msk) + 0.22 * msk, 0.0, 1.0)
        orm_pix[2::4] = np.clip(0.90 * msk, 0.0, 1.0)
        orm_pix[3::4] = 1.0
        orm_path = tex_dir / f"{prefix}_embroidery_orm.png"
        orm_img = bpy.data.images.new(f"{prefix}_embroidery_orm.png", width=w, height=h, alpha=False)
        orm_img.colorspace_settings.name = "Non-Color"
        orm_img.pixels.foreach_set(orm_pix)
        orm_img.filepath_raw = str(orm_path)
        orm_img.file_format = "PNG"
        orm_img.save()
        orm_img.pack()

        # Warm golden embroidery emissive map (zero on velvet, glowing gold on filigree!)
        em_pix = np.empty(w * h * 4, dtype=np.float32)
        em_pix[0::4] = np.clip(msk * 0.95, 0.0, 1.0)
        em_pix[1::4] = np.clip(msk * 0.62, 0.0, 1.0)
        em_pix[2::4] = np.clip(msk * 0.16, 0.0, 1.0)
        em_pix[3::4] = 1.0
        em_path = tex_dir / f"{prefix}_embroidery_emissive.png"
        em_img = bpy.data.images.new(f"{prefix}_embroidery_emissive.png", width=w, height=h, alpha=False)
        em_img.colorspace_settings.name = "sRGB"
        em_img.pixels.foreach_set(em_pix)
        em_img.filepath_raw = str(em_path)
        em_img.file_format = "PNG"
        em_img.save()
        em_img.pack()

        nt = mat.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bs = nt.nodes.new("ShaderNodeBsdfPrincipled")

        t_alb = nt.nodes.new("ShaderNodeTexImage")
        t_alb.image = bpy.data.images.load(str(alb_path), check_existing=True)
        t_alb.image.colorspace_settings.name = "sRGB"
        t_alb.image.pack()
        nt.links.new(t_alb.outputs["Color"], bs.inputs["Base Color"])

        t_orm = nt.nodes.new("ShaderNodeTexImage")
        t_orm.image = orm_img
        sep = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(t_orm.outputs["Color"], sep.inputs["Color"])
        nt.links.new(sep.outputs["Green"], bs.inputs["Roughness"])
        nt.links.new(sep.outputs["Blue"], bs.inputs["Metallic"])

        t_em = nt.nodes.new("ShaderNodeTexImage")
        t_em.image = em_img
        nt.links.new(t_em.outputs["Color"], bs.inputs["Emission Color"])
        bs.inputs["Emission Strength"].default_value = 0.42

        if bmp_path.is_file():
            t_bmp = nt.nodes.new("ShaderNodeTexImage")
            t_bmp.image = bpy.data.images.load(str(bmp_path), check_existing=True)
            t_bmp.image.colorspace_settings.name = "Non-Color"
            t_bmp.image.pack()
            bmp = nt.nodes.new("ShaderNodeBump")
            bmp.inputs["Strength"].default_value = 0.25
            bmp.inputs["Distance"].default_value = 0.004
            nt.links.new(t_bmp.outputs["Color"], bmp.inputs["Height"])
            nt.links.new(bmp.outputs["Normal"], bs.inputs["Normal"])

        nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])


# ---------------------------------------------------------------------------
# 3. 24-Bone Hierarchical Mechanical Skeleton + Clean Rigid/Smooth Skinning
# ---------------------------------------------------------------------------
def build_armature_and_skin() -> bpy.types.Object:
    """Build M2_Armature aligned cleanly to all robot ball joints, eyes, brows, appendages, lantern, and cloak."""
    col_rig = get_or_create_collection("00_Rig")

    arm_data = bpy.data.armatures.new("M2_Armature")
    arm_data.display_type = "OCTAHEDRAL"
    arm_ob = bpy.data.objects.new("M2_Armature", arm_data)
    col_rig.objects.link(arm_ob)

    bpy.context.view_layer.objects.active = arm_ob
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm_data.edit_bones

    def _bone(name: str, head: tuple[float, float, float], tail: tuple[float, float, float], parent_name: str | None = None):
        b = eb.new(name)
        b.head = Vector(head)
        b.tail = Vector(tail)
        if parent_name:
            b.parent = eb[parent_name]
        return b

    # Core body chain
    _bone("Root", (0.0, 0.0, 0.0), (0.0, 0.0, 0.24))
    _bone("Pelvis", (0.0, 0.0, 0.48), (0.0, 0.0, 0.65), "Root")
    _bone("Spine", (0.0, 0.0, 0.65), (0.0, 0.0, 1.05), "Pelvis")
    _bone("Head", (HEAD_CENTER.x, HEAD_CENTER.y, HEAD_CENTER.z), (HEAD_CENTER.x, HEAD_CENTER.y, HEAD_CENTER.z + 0.34), "Spine")

    # Optical & Brow expression bones (aligned to head-world eye centers!)
    head_rot_m = Euler((math.radians(2.0), 0.0, 0.0), "XYZ").to_matrix()
    for side, s_lbl in [(1, "L"), (-1, "R")]:
        ec_w = HEAD_CENTER + head_rot_m @ Vector((side * EYE_X, EYE_Y, EYE_Z))
        _bone(f"Eye_{s_lbl}", tuple(ec_w), tuple(ec_w + Vector((0.0, -0.14, 0.0))), "Head")
        bc_w = HEAD_CENTER + head_rot_m @ Vector((side * 0.175, -0.34, 0.19))
        _bone(f"Brow_{s_lbl}", tuple(bc_w), tuple(bc_w + Vector((0.0, 0.0, 0.10))), "Head")

    # 4 Cosmic Appendage secondary-motion bones
    app_roots = [
        (0.08, 0.18, 1.72, 0.16, 0.56, 1.88),
        (0.16, 0.24, 1.58, 0.28, 0.68, 1.62),
        (0.16, 0.24, 1.38, 0.26, 0.72, 1.34),
        (0.12, 0.20, 1.18, 0.22, 0.62, 1.04),
    ]
    for idx, (hx, hy, hz, tx, ty, tz) in enumerate(app_roots):
        _bone(f"Appendage_{idx}", (hx, hy, hz), (tx, ty, tz), "Head")

    # Articulated Robot Arms (exact shoulder/elbow/wrist ball joint pivots!)
    for side, s_lbl in [(1, "L"), (-1, "R")]:
        sh = Vector((side * 0.268, 0.012, 0.885))
        arm_rot = Euler((math.radians(-4), math.radians(side * 10), math.radians(-side * 8)), "XYZ").to_matrix()
        el = sh + arm_rot @ Vector((side * 0.048, -0.052, -0.184))
        wr = sh + arm_rot @ Vector((side * 0.054, -0.150, -0.354))
        tip = sh + arm_rot @ Vector((side * 0.046, -0.178, -0.495))
        _bone(f"UpperArm_{s_lbl}", tuple(sh), tuple(el), "Spine")
        _bone(f"Forearm_{s_lbl}", tuple(el), tuple(wr), f"UpperArm_{s_lbl}")
        _bone(f"Hand_{s_lbl}", tuple(wr), tuple(tip), f"Forearm_{s_lbl}")

    # Secondary Cloak Skirt & Pendulum Star Lantern bones
    _bone("Cloak_Skirt", (0.0, 0.02, 0.92), (0.0, 0.06, 0.34), "Spine")
    _bone("Lantern_Swing", (-0.31, 0.24, 0.82), (-0.49, 0.08, 0.44), "Spine")

    # Articulated Robot Legs & Explorer Boots (exact hip/knee/ankle joint pivots!)
    for side, s_lbl in [(1, "L"), (-1, "R")]:
        hip = (side * 0.174, -0.010, 0.555)
        knee = (side * 0.174, -0.010, 0.432)
        ankle = (side * 0.180, -0.018, 0.270)
        toe = (side * 0.185, -0.180, 0.040)
        _bone(f"Thigh_{s_lbl}", hip, knee, "Pelvis")
        _bone(f"Shin_{s_lbl}", knee, ankle, f"Thigh_{s_lbl}")
        _bone(f"Boot_{s_lbl}", ankle, toe, f"Shin_{s_lbl}")

    bpy.ops.object.mode_set(mode="OBJECT")

    # Clear parent transforms cleanly onto world space BEFORE skinning to armature (preserves world pose!)
    char_meshes: list[bpy.types.Object] = []
    for ob in list(bpy.data.objects):
        in_studio = any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
        if in_studio or ob.type != "MESH":
            continue
        wm = ob.matrix_world.copy()
        ob.parent = None
        ob.matrix_world = wm
        char_meshes.append(ob)

    # Remove leftover empty root nodes from static build so the glTF hierarchy is cleanly rooted at M2_Armature
    for ob in list(bpy.data.objects):
        in_studio = any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
        if not in_studio and ob.type == "EMPTY":
            bpy.data.objects.remove(ob, do_unlink=True)

    # Classify each character mesh to its exact bone (rigid mechanical parts = 1.0 weight; cloak = smooth gradient!)
    def _classify_bone(name: str) -> str:
        if name.startswith("M2_Eye_Globe_L") or name.startswith("M2_Eye_Cornea_L"):
            return "Eye_L"
        if name.startswith("M2_Eye_Globe_R") or name.startswith("M2_Eye_Cornea_R"):
            return "Eye_R"
        if name == "M2_Eyebrow_L":
            return "Brow_L"
        if name == "M2_Eyebrow_R":
            return "Brow_R"
        for idx in range(4):
            if name == f"M2_Cosmic_Appendage_{idx}":
                return f"Appendage_{idx}"
        if name.startswith("M2_Appendage_Stars"):
            return "Appendage_1"
        if any(
            name.startswith(p)
            for p in (
                "M2_Head", "M2_Visor", "M2_Oral", "M2_Upper_Tooth", "M2_Tongue",
                "M2_Upper_Lash", "M2_Lower_Rim", "M2_Lilac",
                "M2_Robot_Forehead", "M2_Robot_Faceplate", "M2_Robot_Jaw",
                "M2_Robot_Cheek", "M2_Robot_EarPod",
                "M2_Hood", "M2_Goggle",
            )
        ):
            return "Head"
        for s_lbl in ("L", "R"):
            if name.startswith(f"M2_Robot_Arm_{s_lbl}_"):
                if any(k in name for k in ("Shoulder", "UpperArm")):
                    return f"UpperArm_{s_lbl}"
                if any(k in name for k in ("Elbow", "Forearm", "Wrist_Gold")):
                    return f"Forearm_{s_lbl}"
                return f"Hand_{s_lbl}"
            if name.endswith(f"_{s_lbl}") or f"_{s_lbl}_" in name:
                if any(k in name for k in ("Hip", "Thigh")):
                    return f"Thigh_{s_lbl}"
                if any(k in name for k in ("Knee", "Shin")):
                    return f"Shin_{s_lbl}"
                if "Boot" in name:
                    return f"Boot_{s_lbl}"
        if name.startswith("M2_Lantern_"):
            return "Lantern_Swing"
        if name in ("M2_Cosmic_Cloak", "M2_Cloak_GoldTrim"):
            return "CLOAK_GRADIENT"
        if any(k in name for k in ("Pelvis",)):
            return "Pelvis"
        return "Spine"

    # Merge rigid non-morph meshes that share BOTH the exact same bone AND single material -> huge draw call win!
    groups: dict[tuple[str, str], list[bpy.types.Object]] = {}
    passthrough: list[tuple[bpy.types.Object, str]] = []

    for ob in char_meshes:
        bone_name = _classify_bone(ob.name)
        has_sk = ob.data.shape_keys is not None
        single_mat = len(ob.data.materials) == 1 and ob.data.materials[0] is not None
        if has_sk or bone_name == "CLOAK_GRADIENT" or not single_mat:
            passthrough.append((ob, bone_name))
        else:
            key = (bone_name, ob.data.materials[0].name)
            groups.setdefault(key, []).append(ob)

    skinned_meshes: list[tuple[bpy.types.Object, str]] = list(passthrough)
    for (bone_name, mat_name), obs in groups.items():
        if len(obs) == 1:
            skinned_meshes.append((obs[0], bone_name))
            continue
        bpy.ops.object.select_all(action="DESELECT")
        for o in obs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = obs[0]
        bpy.ops.object.join()
        merged = bpy.context.object
        merged.name = f"M2_{bone_name}_{mat_name.replace('M2_', '')}"
        skinned_meshes.append((merged, bone_name))

    # Bind every mesh cleanly to M2_Armature with Vertex Groups + Armature modifier
    for ob, bone_name in skinned_meshes:
        ob.parent = arm_ob
        ob.parent_type = "OBJECT"
        ob.matrix_parent_inverse = arm_ob.matrix_world.inverted()

        arm_mod = ob.modifiers.new("Armature", "ARMATURE")
        arm_mod.object = arm_ob

        n_verts = len(ob.data.vertices)
        all_idx = list(range(n_verts))
        if bone_name == "CLOAK_GRADIENT":
            vg_sp = ob.vertex_groups.new(name="Spine")
            vg_sk = ob.vertex_groups.new(name="Cloak_Skirt")
            wm = ob.matrix_world
            for i, v in enumerate(ob.data.vertices):
                wz = (wm @ v.co).z
                # Smooth blend: 100% Spine at collar (z >= 0.90), 100% Cloak_Skirt at hem (z <= 0.35)
                t_hem = max(0.0, min(1.0, (0.90 - wz) / 0.55))
                t_hem = t_hem * t_hem * (3.0 - 2.0 * t_hem)
                vg_sp.add([i], 1.0 - t_hem, "REPLACE")
                vg_sk.add([i], t_hem, "REPLACE")
        else:
            vg = ob.vertex_groups.new(name=bone_name)
            vg.add(all_idx, 1.0, "REPLACE")

    return arm_ob


# ---------------------------------------------------------------------------
# 4. Author 3 Loopable Production Animation Clips (NLA Tracks -> glTF Animations!)
# ---------------------------------------------------------------------------
def _world_euler_to_bone_local(arm_ob: bpy.types.Object, bone_name: str, deg_xyz: tuple[float, float, float]) -> Euler:
    """Convert a desired world-space XYZ Euler rotation (degrees) into the bone's exact local pose Euler."""
    r_world = Euler(tuple(math.radians(a) for a in deg_xyz), "XYZ").to_matrix()
    r_rest = arm_ob.data.bones[bone_name].matrix_local.to_3x3()
    r_local = r_rest.transposed() @ r_world @ r_rest
    return r_local.to_euler("XYZ")


def _world_vec_to_bone_local(arm_ob: bpy.types.Object, bone_name: str, vec_world: tuple[float, float, float]) -> Vector:
    """Convert a desired world-space translation vector into the bone's exact local pose offset."""
    r_rest = arm_ob.data.bones[bone_name].matrix_local.to_3x3()
    return r_rest.transposed() @ Vector(vec_world)


def build_animations(arm_ob: bpy.types.Object) -> None:
    """Create Idle_Explorer, Discovery_Wonder, and Joy_Celebrate actions stored as NLA tracks for glTF export."""
    arm_ob.animation_data_create()
    pb = arm_ob.pose.bones
    for b in pb:
        b.rotation_mode = "XYZ"

    def _clear_pose() -> None:
        for b in pb:
            b.location = (0.0, 0.0, 0.0)
            b.rotation_euler = (0.0, 0.0, 0.0)
            b.scale = (1.0, 1.0, 1.0)

    def _key_rot(bone_name: str, frame: int, deg_xyz: tuple[float, float, float]) -> None:
        b = pb[bone_name]
        b.rotation_euler = _world_euler_to_bone_local(arm_ob, bone_name, deg_xyz)
        b.keyframe_insert(data_path="rotation_euler", frame=frame)

    def _key_loc(bone_name: str, frame: int, loc_world: tuple[float, float, float]) -> None:
        b = pb[bone_name]
        b.location = _world_vec_to_bone_local(arm_ob, bone_name, loc_world)
        b.keyframe_insert(data_path="location", frame=frame)

    def _stash_action(act_name: str) -> None:
        act = arm_ob.animation_data.action
        act.name = act_name
        for fc in act.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = "BEZIER"
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"
        track = arm_ob.animation_data.nla_tracks.new()
        track.name = act_name
        strip = track.strips.new(act_name, int(act.frame_range[0]), act)
        strip.name = act_name
        arm_ob.animation_data.action = None

    # --- Clip 1: Idle_Explorer (120 frames = 4.0s seamless loop at 30fps) ---
    _clear_pose()
    act1 = bpy.data.actions.new("Idle_Explorer")
    arm_ob.animation_data.action = act1
    for f in (1, 31, 61, 91, 121):
        ph = 2.0 * pi * (f - 1) / 120.0
        _key_loc("Pelvis", f, (0.0, 0.0, 0.012 * sin(ph)))
        _key_rot("Spine", f, (1.5 * sin(ph), 0.0, 2.0 * sin(ph * 0.5)))
        _key_rot("Head", f, (-2.5 * sin(ph), 3.0 * sin(ph), 2.5 * cos(ph)))
        _key_rot("UpperArm_L", f, (-2.0 * sin(ph), -3.5 * sin(ph), 0.0))
        _key_rot("UpperArm_R", f, (-2.0 * sin(ph), 3.5 * sin(ph), 0.0))
        _key_rot("Lantern_Swing", f, (5.0 * sin(ph + 0.6), 4.0 * cos(ph), 0.0))
        _key_rot("Cloak_Skirt", f, (2.2 * sin(ph - 0.5), 0.0, 1.5 * cos(ph)))
        for idx in range(4):
            _key_rot(f"Appendage_{idx}", f, (3.2 * sin(ph + idx * 0.7), 2.5 * cos(ph + idx * 0.5), 0.0))
    _stash_action("Idle_Explorer")

    # --- Clip 2: Discovery_Wonder (108 frames = 3.6s seamless loop — Iconic Raised Left Arm!) ---
    _clear_pose()
    act2 = bpy.data.actions.new("Discovery_Wonder")
    arm_ob.animation_data.action = act2
    for f in (1, 28, 55, 82, 109):
        ph = 2.0 * pi * (f - 1) / 108.0
        _key_loc("Pelvis", f, (0.0, 0.0, 0.016 * sin(ph)))
        _key_rot("Spine", f, (-2.5 + 1.5 * sin(ph), 0.0, 4.5))
        _key_rot("Head", f, (-8.0 + 2.0 * sin(ph), -4.0, 10.0 + 1.8 * cos(ph)))
        # Exact world-space Hero Discovery Pose: left robot arm reaches outward-left, forward & upward!
        _key_rot("UpperArm_L", f, (-24.0 + 2.5 * sin(ph), -118.0 + 4.0 * sin(ph), 8.0))
        _key_rot("Forearm_L", f, (-10.0 + 3.0 * cos(ph), -12.0, 0.0))
        _key_rot("Hand_L", f, (5.0 * sin(ph), 0.0, 6.0 * cos(ph)))
        _key_rot("UpperArm_R", f, (4.0 + 2.0 * sin(ph), 4.0, 0.0))
        _key_rot("Lantern_Swing", f, (6.0 * sin(ph + 0.4), 4.5 * cos(ph), 0.0))
        _key_rot("Cloak_Skirt", f, (3.2 * sin(ph - 0.4), 0.0, 2.0 * cos(ph)))
        for idx in range(4):
            _key_rot(f"Appendage_{idx}", f, (5.5 * sin(ph + idx * 0.65), 3.8 * cos(ph + idx * 0.5), 0.0))
    _stash_action("Discovery_Wonder")

    # --- Clip 3: Joy_Celebrate (48 frames = 1.6s lively hop & friendly wave!) ---
    _clear_pose()
    act3 = bpy.data.actions.new("Joy_Celebrate")
    arm_ob.animation_data.action = act3
    hop_frames = [
        (1, 0.0, 0.0, 0.0, 0.0),
        (10, -0.025, 3.5, -14.0, 14.0),
        (22, 0.145, -4.5, -96.0, 96.0),
        (36, -0.015, 2.5, -20.0, 20.0),
        (49, 0.0, 0.0, 0.0, 0.0),
    ]
    for f, dz, pitch, arm_l_y, arm_r_y in hop_frames:
        _key_loc("Pelvis", f, (0.0, 0.0, dz))
        _key_rot("Spine", f, (pitch, 0.0, 0.0))
        _key_rot("Head", f, (-pitch * 1.4, 0.0, 4.0 * sin(f * 0.25)))
        _key_rot("UpperArm_L", f, (-18.0 if arm_l_y < -20 else 0.0, arm_l_y, 0.0))
        _key_rot("UpperArm_R", f, (-18.0 if arm_r_y > 20 else 0.0, arm_r_y, 0.0))
        _key_rot("Lantern_Swing", f, (12.0 * sin(f * 0.25), 8.0 * cos(f * 0.2), 0.0))
        _key_rot("Cloak_Skirt", f, (-6.0 if dz > 0.05 else 3.0, 0.0, 0.0))
    _stash_action("Joy_Celebrate")

    # --- Clip 4: Greeting_Wave (96 frames = 3.2s warm friendly right-hand wave!) ---
    _clear_pose()
    act4 = bpy.data.actions.new("Greeting_Wave")
    arm_ob.animation_data.action = act4
    wave_frames = [
        (1, 0.0, 0.0, 0.0, 0.0, 0.0),
        (18, 0.015, 112.0, -24.0, 14.0, -16.0),
        (32, 0.022, 116.0, -28.0, -18.0, 18.0),
        (48, 0.018, 114.0, -24.0, 16.0, -18.0),
        (64, 0.022, 116.0, -28.0, -16.0, 16.0),
        (80, 0.012, 106.0, -20.0, 8.0, -8.0),
        (97, 0.0, 0.0, 0.0, 0.0, 0.0),
    ]
    for f, dz, arm_r_y, arm_r_x, fore_r_y, hand_r_z in wave_frames:
        ph = 2.0 * pi * (f - 1) / 96.0
        _key_loc("Pelvis", f, (0.0, 0.0, dz))
        _key_rot("Spine", f, (-2.0 * sin(ph), -3.5 * sin(ph), -5.0 * sin(ph * 0.5)))
        _key_rot("Head", f, (-5.0 * sin(ph * 0.5), 7.5 * sin(ph * 0.5), -6.5 * sin(ph * 0.5)))
        _key_rot("UpperArm_R", f, (arm_r_x, arm_r_y, -8.0 if arm_r_y > 10 else 0.0))
        _key_rot("Forearm_R", f, (-14.0 if arm_r_y > 10 else 0.0, fore_r_y, 0.0))
        _key_rot("Hand_R", f, (0.0, 0.0, hand_r_z))
        _key_rot("UpperArm_L", f, (-4.0 * sin(ph), -6.0 * sin(ph), 0.0))
        _key_rot("Lantern_Swing", f, (6.5 * sin(ph + 0.5), 5.0 * cos(ph), 0.0))
        _key_rot("Cloak_Skirt", f, (3.0 * sin(ph), 0.0, -3.5 * sin(ph * 0.5)))
        for idx in range(4):
            _key_rot(f"Appendage_{idx}", f, (4.5 * sin(ph + idx * 0.6), 3.5 * cos(ph + idx * 0.45), 0.0))
    _stash_action("Greeting_Wave")

    # --- Clip 5: Inspect_Scan (120 frames = 4.0s curious explorer forward scan!) ---
    _clear_pose()
    act5 = bpy.data.actions.new("Inspect_Scan")
    arm_ob.animation_data.action = act5
    scan_frames = [
        (1, 0.0, 0.0, 0.0, 0.0),
        (25, 6.5, 14.0, 6.0, -38.0),
        (61, 8.0, 0.0, -4.0, -48.0),
        (95, 6.5, -14.0, -6.0, -38.0),
        (121, 0.0, 0.0, 0.0, 0.0),
    ]
    for f, spine_x, head_z, head_roll, arm_x in scan_frames:
        ph = 2.0 * pi * (f - 1) / 120.0
        _key_loc("Pelvis", f, (0.0, -0.015 * sin(ph * 0.5), -0.010 * sin(ph * 0.5)))
        _key_rot("Spine", f, (spine_x, 0.0, head_z * 0.25))
        _key_rot("Head", f, (4.5 * sin(ph * 0.5), head_roll, head_z))
        _key_rot("UpperArm_L", f, (arm_x, -26.0 * sin(ph * 0.5), 10.0 * sin(ph * 0.5)))
        _key_rot("UpperArm_R", f, (arm_x, 26.0 * sin(ph * 0.5), -10.0 * sin(ph * 0.5)))
        _key_rot("Forearm_L", f, (-18.0 * sin(ph * 0.5), 14.0 * sin(ph * 0.5), 0.0))
        _key_rot("Forearm_R", f, (-18.0 * sin(ph * 0.5), -14.0 * sin(ph * 0.5), 0.0))
        _key_rot("Lantern_Swing", f, (8.0 * sin(ph * 0.5), 4.0 * cos(ph), 0.0))
        _key_rot("Cloak_Skirt", f, (-4.5 * sin(ph * 0.5), 0.0, head_z * 0.18))
        for idx in range(4):
            _key_rot(f"Appendage_{idx}", f, (5.0 * sin(ph + idx * 0.5), 4.2 * cos(ph + idx * 0.6), 0.0))
    _stash_action("Inspect_Scan")

    # --- Clip 6: Spin_Twirl (96 frames = 3.2s buoyant 360-degree celebratory twirl!) ---
    _clear_pose()
    act6 = bpy.data.actions.new("Spin_Twirl")
    arm_ob.animation_data.action = act6
    twirl_frames = [
        (1, 0.0, 0.0, 0.0, 0.0),
        (25, 90.0, 0.085, -72.0, 72.0),
        (49, 180.0, 0.115, -88.0, 88.0),
        (73, 270.0, 0.085, -72.0, 72.0),
        (97, 360.0, 0.0, 0.0, 0.0),
    ]
    for f, yaw_deg, dz, arm_l_y, arm_r_y in twirl_frames:
        ph = 2.0 * pi * (f - 1) / 96.0
        # Root bone tail is along +Z, so bone-local Y axis == world +Z yaw (exact monotonic 0 -> 360 deg spin!)
        pb["Root"].rotation_euler = Euler((0.0, math.radians(yaw_deg), 0.0), "XYZ")
        pb["Root"].keyframe_insert(data_path="rotation_euler", frame=f)
        _key_loc("Pelvis", f, (0.0, 0.0, dz))
        _key_rot("Spine", f, (-3.5 * sin(ph * 0.5), 0.0, 0.0))
        _key_rot("Head", f, (-6.0 * sin(ph * 0.5), 5.0 * sin(ph), 0.0))
        _key_rot("UpperArm_L", f, (-14.0 * sin(ph * 0.5), arm_l_y, 0.0))
        _key_rot("UpperArm_R", f, (-14.0 * sin(ph * 0.5), arm_r_y, 0.0))
        _key_rot("Cloak_Skirt", f, (-11.0 * sin(ph * 0.5), 0.0, -14.0 * sin(ph * 0.5)))
        _key_rot("Lantern_Swing", f, (12.0 * sin(ph * 0.5), -18.0 * sin(ph * 0.5), 0.0))
        for idx in range(4):
            _key_rot(f"Appendage_{idx}", f, (8.0 * sin(ph * 0.5), -14.0 * sin(ph * 0.5), -10.0 * sin(ph * 0.5)))
    _stash_action("Spin_Twirl")

    _clear_pose()


# ---------------------------------------------------------------------------
# 5. Cycles Validation Renders for All 7 Facial Expressions & Rig Deformation
# ---------------------------------------------------------------------------
def render_expression_validation_sheet(arm_ob: bpy.types.Object, samples: int = 24, res: int = 384) -> Path:
    """Render all 7 canonical expressions in Blender Cycles and composite them into a 7-panel proof sheet."""
    import json
    import subprocess

    head = bpy.data.objects["M2_Head_Sculpt"]
    lash_l = bpy.data.objects.get("M2_Upper_Lash_L")
    lash_r = bpy.data.objects.get("M2_Upper_Lash_R")
    tooth = bpy.data.objects.get("M2_Upper_Tooth_Arc")
    tongue = bpy.data.objects.get("M2_Tongue")
    pb = arm_ob.pose.bones

    expr_specs = [
        ("JOY", {"blink_L": 0.0, "blink_R": 0.0, "squint_L": 0.0, "squint_R": 0.0, "mouth_close": 0.0, "mouth_o": 0.0, "smile_wide": 0.35}, (0.0, 0.0, 0.0), (0.0, 0.0), (0.0, 0.0)),
        ("WONDER", {"blink_L": 0.0, "blink_R": 0.0, "squint_L": 0.0, "squint_R": 0.0, "mouth_close": 0.0, "mouth_o": 0.85, "smile_wide": 0.0}, (-6.0, -3.0, 6.0), (0.016, 0.016), (-6.0, 6.0)),
        ("SURPRISE", {"blink_L": 0.0, "blink_R": 0.0, "squint_L": 0.0, "squint_R": 0.0, "mouth_close": 0.0, "mouth_o": 1.0, "smile_wide": 0.0}, (-4.0, 2.0, -3.0), (0.022, 0.022), (-10.0, 10.0)),
        ("CURIOSITY", {"blink_L": 0.0, "blink_R": 0.0, "squint_L": 0.0, "squint_R": 0.0, "mouth_close": 1.0, "mouth_o": 0.0, "smile_wide": 0.0}, (-2.0, 9.0, 4.0), (0.014, -0.004), (-10.0, -8.0)),
        ("DELIGHT", {"blink_L": 0.0, "blink_R": 0.0, "squint_L": 1.0, "squint_R": 1.0, "mouth_close": 0.0, "mouth_o": 0.0, "smile_wide": 0.85}, (-4.0, -5.0, 0.0), (0.012, 0.012), (-4.0, 4.0)),
        ("THINKING", {"blink_L": 0.25, "blink_R": 0.0, "squint_L": 0.0, "squint_R": 0.0, "mouth_close": 1.0, "mouth_o": 0.0, "smile_wide": 0.0}, (-3.0, -8.0, -6.0), (-0.006, 0.012), (10.0, 8.0)),
        ("PLAYFUL WINK", {"blink_L": 0.0, "blink_R": 0.96, "squint_L": 0.16, "squint_R": 0.0, "mouth_close": 0.85, "mouth_o": 0.0, "smile_wide": 0.45}, (-3.0, 7.0, 6.0), (0.012, -0.008), (-6.0, 8.0)),
    ]

    # Mute NLA tracks during manual expression & pose validation so NLA strips do not override pose bones!
    nla_tracks = list(arm_ob.animation_data.nla_tracks) if arm_ob.animation_data else []
    for tr in nla_tracks:
        tr.mute = True

    scene = bpy.context.scene
    scene.camera = bpy.data.objects["Cam_FaceClose"]
    scene.cycles.samples = samples
    scene.render.resolution_x = res
    scene.render.resolution_y = res
    scene.render.resolution_percentage = 100

    tmp_dir = ROOT / "assets" / "mote" / "renders" / "_expr_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    tiles: list[list[str]] = []

    for label, weights, head_deg, brow_dz, brow_roll in expr_specs:
        for kb in head.data.shape_keys.key_blocks[1:]:
            kb.value = weights.get(kb.name, 0.0)
        for l_ob in (lash_l, lash_r):
            if l_ob and l_ob.data.shape_keys:
                for kb in l_ob.data.shape_keys.key_blocks[1:]:
                    kb.value = weights.get(kb.name, 0.0)
        for o_ob in (tooth, tongue):
            if o_ob and o_ob.data.shape_keys:
                o_ob.data.shape_keys.key_blocks["mouth_close"].value = weights.get("mouth_close", 0.0)

        pb["Head"].rotation_euler = _world_euler_to_bone_local(arm_ob, "Head", head_deg)
        pb["Brow_L"].location = _world_vec_to_bone_local(arm_ob, "Brow_L", (0.0, 0.0, brow_dz[0]))
        pb["Brow_R"].location = _world_vec_to_bone_local(arm_ob, "Brow_R", (0.0, 0.0, brow_dz[1]))
        pb["Brow_L"].rotation_euler = _world_euler_to_bone_local(arm_ob, "Brow_L", (0.0, brow_roll[0], 0.0))
        pb["Brow_R"].rotation_euler = _world_euler_to_bone_local(arm_ob, "Brow_R", (0.0, brow_roll[1], 0.0))

        out_p = tmp_dir / f"{label.lower().replace(' ', '_')}.png"
        scene.render.filepath = str(out_p)
        bpy.ops.render.render(write_still=True)
        tiles.append([label, str(out_p)])

    # Reset pose & shape keys back to neutral Basis and unmute NLA tracks
    for kb in head.data.shape_keys.key_blocks[1:]:
        kb.value = 0.0
    for l_ob in (lash_l, lash_r):
        if l_ob and l_ob.data.shape_keys:
            for kb in l_ob.data.shape_keys.key_blocks[1:]:
                kb.value = 0.0
    for o_ob in (tooth, tongue):
        if o_ob and o_ob.data.shape_keys:
            o_ob.data.shape_keys.key_blocks["mouth_close"].value = 0.0
    for b_name in ("Head", "Brow_L", "Brow_R"):
        pb[b_name].location = Vector((0.0, 0.0, 0.0))
        pb[b_name].rotation_euler = Euler((0.0, 0.0, 0.0), "XYZ")
    for tr in nla_tracks:
        tr.mute = False

    sheet_path = ROOT / "assets" / "mote" / "renders" / "010-robot-expressions-sheet.png"
    compose_py = f"""
import json
from PIL import Image, ImageDraw, ImageFont
tiles = json.loads({json.dumps(json.dumps(tiles))})
res = {res}
pad, lbl_h, cols, rows = 12, 30, 4, 2
board = Image.new("RGB", (cols * res + (cols + 1) * pad, rows * (res + lbl_h) + (rows + 1) * pad), "#17141c")
draw = ImageDraw.Draw(board)
font = ImageFont.load_default(size=18)
for idx, (label, p_img) in enumerate(tiles):
    r, c = divmod(idx, cols)
    x = pad + c * (res + pad)
    y = pad + r * (res + lbl_h + pad)
    board.paste(Image.open(p_img).convert("RGB"), (x, y))
    draw.text((x + 8, y + res + 6), f"{{idx + 1}}. {{label}}", font=font, fill="#f6c77a")
x8 = pad + 3 * (res + pad)
y8 = pad + 1 * (res + lbl_h + pad)
draw.text((x8 + 18, y8 + 52), "MOTE M2 | REV 010-ROBOT", font=font, fill="#f6c77a")
draw.text((x8 + 18, y8 + 88), "PHASE 4/5 LIVING MASTER", font=font, fill="#e8e1d8")
draw.text((x8 + 18, y8 + 124), "7 Canonical Expressions", font=font, fill="#c9bfd4")
draw.text((x8 + 18, y8 + 156), "26-Bone Mechanical Rig", font=font, fill="#c9bfd4")
draw.text((x8 + 18, y8 + 188), "6 Loopable NLA Clips", font=font, fill="#c9bfd4")
draw.text((x8 + 18, y8 + 220), "Blender 4.3.2 Cycles + OIDN", font=font, fill="#c9bfd4")
board.save({json.dumps(str(sheet_path))}, optimize=True)
"""
    subprocess.run(["python3", "-c", compose_py], check=True)
    shutil.rmtree(tmp_dir, ignore_errors=True)
    print(f"Saved 7-expression Cycles proof sheet: {sheet_path}")
    return sheet_path


def render_rig_pose_validation(arm_ob: bpy.types.Object, samples: int = 28, res: int = 512, tag_prefix: str = "010-robot") -> Path:
    """Render 4 exported NLA clips (Discovery_Wonder, Greeting_Wave, Inspect_Scan, Spin_Twirl) into a proof sheet."""
    import json
    import subprocess

    nla_tracks = list(arm_ob.animation_data.nla_tracks) if arm_ob.animation_data else []
    scene = bpy.context.scene
    scene.camera = bpy.data.objects["Cam_ThreeQuarter"]
    scene.cycles.samples = samples
    w = int(res * 0.85)
    h = res
    scene.render.resolution_x = w
    scene.render.resolution_y = h
    scene.render.resolution_percentage = 100

    pose_specs = [
        ("Discovery_Wonder", 55, "DISCOVERY WONDER (f55)"),
        ("Greeting_Wave", 32, "GREETING WAVE (f32)"),
        ("Inspect_Scan", 25, "INSPECT SCAN (f25)"),
        ("Spin_Twirl", 25, "SPIN TWIRL (f25 · 90°)"),
    ]
    tmp_dir = ROOT / "assets" / "mote" / "renders" / "_pose_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    tiles: list[list[str]] = []

    for clip_name, frame_no, label in pose_specs:
        for tr in nla_tracks:
            tr.mute = (tr.name != clip_name)
        scene.frame_set(frame_no)
        out_p = tmp_dir / f"{clip_name.lower()}.png"
        scene.render.filepath = str(out_p)
        bpy.ops.render.render(write_still=True)
        tiles.append([label, str(out_p)])
        if clip_name == "Discovery_Wonder":
            shutil.copy2(out_p, ROOT / "assets" / "mote" / "renders" / f"{tag_prefix}-rig-pose-test.png")

    # Unmute all NLA tracks & return to frame 1 before glTF export
    for tr in nla_tracks:
        tr.mute = False
    scene.frame_set(1)

    sheet_path = ROOT / "assets" / "mote" / "renders" / f"{tag_prefix}-poses-sheet.png"
    compose_py = f"""
import json
from PIL import Image, ImageDraw, ImageFont
tiles = json.loads({json.dumps(json.dumps(tiles))})
w, h, pad, lbl_h = {w}, {h}, 14, 34
board = Image.new("RGB", (4 * w + 5 * pad, h + lbl_h + 2 * pad), "#17141c")
draw = ImageDraw.Draw(board)
font = ImageFont.load_default(size=18)
for idx, (label, p_img) in enumerate(tiles):
    x = pad + idx * (w + pad)
    y = pad
    board.paste(Image.open(p_img).convert("RGB"), (x, y))
    draw.text((x + 8, y + h + 6), f"{{idx + 1}}. {{label}}", font=font, fill="#f6c77a")
board.save({json.dumps(str(sheet_path))}, optimize=True)
"""
    subprocess.run(["python3", "-c", compose_py], check=True)
    shutil.rmtree(tmp_dir, ignore_errors=True)
    print(f"Saved 4-pose Cycles proof sheet: {sheet_path}")
    return sheet_path


def main() -> None:
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument("--variant", choices=["robot", "robot_visor"], default="robot")
    parser.add_argument("--skip-renders", action="store_true")
    parser.add_argument("--skip-expressions", action="store_true")
    parser.add_argument("--samples", type=int, default=24)
    args = parser.parse_args(argv)

    is_visor = args.variant == "robot_visor"
    tag_prefix = "011-visor" if is_visor else "010-robot"

    # 1. Build clean scene in neutral rest pose
    build_scene(mode="neutral", variant=args.variant, visor_expr="joy")

    head = bpy.data.objects["M2_Head_Sculpt"]
    # 2. Author sculpted facial morph targets only for sculpted-face robot (visor uses 60fps live GPU shader!)
    if not is_visor:
        build_facial_morph_targets(head)

    # 3. Optimize curve/subsurf density for real-time 60fps browser budget
    _optimize_geometry_for_runtime()

    # 4. Build 26-bone mechanical armature & rigid/gradient skinning
    arm_ob = build_armature_and_skin()

    # 5. Author 6 loopable glTF NLA animation clips
    build_animations(arm_ob)

    # 6. Save authoritative editable rigged Blender master (with full Cycles materials intact!)
    rig_blend = ROOT / "assets" / "mote" / "source" / f"M2-master-{tag_prefix}-rigged.blend"
    rig_blend.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(rig_blend), compress=True)
    print(f"Saved authoritative rigged master: {rig_blend}")

    # 7. Render Cycles proof sheets before modifying materials for glTF
    if not args.skip_renders:
        if not args.skip_expressions and not is_visor:
            render_expression_validation_sheet(arm_ob, samples=args.samples, res=384)
        render_rig_pose_validation(arm_ob, samples=args.samples + 4, res=512, tag_prefix=tag_prefix)

    # 8. Convert Cycles-only translucent/emission shaders into glTF-clean Principled BSDF & export runtime GLB!
    _prepare_gltf_compatible_materials()

    runtime_glb = ROOT / "assets" / "mote" / "exports" / f"M2-master-{tag_prefix}-runtime.glb"
    runtime_glb.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    for ob in bpy.context.scene.objects:
        in_studio = any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
        if not in_studio and ob.type in {"MESH", "ARMATURE"}:
            ob.select_set(True)

    bpy.ops.export_scene.gltf(
        filepath=str(runtime_glb),
        export_format="GLB",
        use_selection=True,
        export_apply=False,  # Keep Armature & Shape Keys 100% live!
        export_skins=True,
        export_morph=True,
        export_morph_normal=True,
        export_animations=True,
        export_nla_strips=True,
        export_def_bones=False,
        export_image_format="AUTO",
        export_image_quality=88,
    )
    print(f"Exported runtime rigged GLB: {runtime_glb} ({runtime_glb.stat().st_size // 1024} KB)")

    # Deploy runtime GLB into public/models/mote-m2.glb for the live Vite exhibition viewer
    public_glb = ROOT / "public" / "models" / "mote-m2.glb"
    public_glb.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(runtime_glb, public_glb)
    print(f"Deployed live viewer model: {public_glb} ({public_glb.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
