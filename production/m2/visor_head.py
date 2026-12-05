"""Pixar/WALL-E/EVE-grade curved cosmic optical glass visor head for MOTE M2 — Revision 011-visor.

Replaces the organic/uncanny sculpted facial features (human eyelids, nose, teeth, tongue)
with a sleek rounded cream-porcelain robot helmet housing a recessed curved squircle
obsidian-indigo cosmic glass visor with glowing warm peach-cream LED eyes & smile
(matching `references/variants/M2-Robot-Visor-Concept.jpeg`), while keeping the exact
outer cranium footprint so M2's hood, goggles, cosmic appendages, scarf, clasp, cloak,
galaxy belly, robot limbs, boots, backpack, and star lantern fit 100% identically!
"""
from __future__ import annotations

import math
from math import cos, exp, pi, sin
from pathlib import Path
import bpy
from mathutils import Euler, Vector

from .anatomy import (
    HEAD_CENTER,
    RX_HEAD,
    RY_HEAD,
    RZ_BOT,
    RZ_TOP,
    get_or_create_collection,
    link_to,
    make_curve_tube,
    make_mesh,
)
from .robot_parts import _add_cylinder, _add_ring_tube

ROOT = Path(__file__).resolve().parents[2]
TEX_DIR = ROOT / "assets" / "mote" / "textures"

# Squircle visor proportions centered cleanly inside the hood opening (matches IMG_1133.jpeg!)
VISOR_CX = 0.0
VISOR_CZ = -0.004
VISOR_RX = 0.312
VISOR_RZ = 0.196
VISOR_POWER = 3.15  # Soft luxury superellipse (rounded rectangle / squircle)


def smooth_helmet_cranium(u: float, v: float) -> Vector:
    """Clean, baby-smooth mochi robot helmet silhouette with zero nose bump or eye sockets.

    Matches the exact outer volume of `anatomy.cranium_local` so the oversized violet
    hood, gold piping, and explorer goggles seat with 100% identical clearance!
    """
    h = sin(v)
    r_cos = max(0.0, cos(v))
    cheek_widen = 1.0 + 0.082 * exp(-((h + 0.24) / 0.42) ** 2) - 0.105 * max(0.0, h) ** 1.4
    r = (r_cos ** 0.82) * cheek_widen

    x = RX_HEAD * r * sin(u)
    z = (RZ_TOP if h >= 0 else RZ_BOT) * h
    if h < -0.45:
        z += 0.026 * ((-h - 0.45) / 0.55) ** 1.4

    y_front = RY_HEAD * (1.0 + 0.060 * exp(-((h + 0.06) / 0.50) ** 2))
    y_back = RY_HEAD * 0.94
    y = -(y_front if cos(u) >= 0 else y_back) * r * cos(u)
    return Vector((x, y, z))


def _helmet_front_at_xz(x: float, z: float) -> Vector:
    """Project (x, z) cleanly onto the front surface of the smooth helmet cranium."""
    h = max(-0.98, min(0.98, z / (RZ_TOP if z >= 0 else RZ_BOT)))
    v = math.asin(h)
    r_cos = max(0.02, cos(v))
    cheek_widen = 1.0 + 0.082 * exp(-((h + 0.24) / 0.42) ** 2) - 0.105 * max(0.0, h) ** 1.4
    r = (r_cos ** 0.82) * cheek_widen
    sin_u = max(-0.96, min(0.96, x / max(1e-4, RX_HEAD * r)))
    u = math.asin(sin_u)
    return smooth_helmet_cranium(u, v)


def _squircle_radius(x: float, z: float) -> float:
    """Normalized superellipse distance: < 1.0 inside visor opening, == 1.0 on visor rim."""
    ax = abs(x - VISOR_CX) / VISOR_RX
    az = abs(z - VISOR_CZ) / VISOR_RZ
    return (ax ** VISOR_POWER + az ** VISOR_POWER) ** (1.0 / VISOR_POWER)


def _squircle_ring_point(theta: float, scale: float = 1.0) -> tuple[float, float]:
    """Exact parametric point on the squircle contour at angle theta."""
    ct, st = cos(theta), sin(theta)
    s_x = 1.0 if ct >= 0 else -1.0
    s_z = 1.0 if st >= 0 else -1.0
    p_inv = 2.0 / VISOR_POWER
    x = VISOR_CX + scale * VISOR_RX * s_x * (abs(ct) ** p_inv)
    z = VISOR_CZ + scale * VISOR_RZ * s_z * (abs(st) ** p_inv)
    return x, z


def build_visor_materials(expression: str = "joy") -> dict[str, bpy.types.Material]:
    """Build Cycles & glTF-ready optical cosmic visor screen + crystal dome glass materials."""
    tex_path = TEX_DIR / f"visor_face_{expression}.png"
    if not tex_path.exists():
        raise FileNotFoundError(f"Missing visor texture {tex_path}; run visor_textures.py first.")

    img = bpy.data.images.load(str(tex_path), check_existing=True)
    img.colorspace_settings.name = "sRGB"
    img.pack()

    # 1. Recessed Glowing Cosmic OLED Face Screen (deep indigo-obsidian glass + warm glowing peach LEDs!)
    m_screen = bpy.data.materials.new("M2_Visor_Screen")
    m_screen.use_nodes = True
    nt = m_screen.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.14
    bsdf.inputs["Specular IOR Level"].default_value = 0.65
    bsdf.inputs["Coat Weight"].default_value = 0.35
    bsdf.inputs["Coat Roughness"].default_value = 0.06
    bsdf.inputs["Emission Strength"].default_value = 2.35

    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    tex.extension = "EXTEND"

    # Keep dark cosmic background velvety deep while glowing peach LEDs pop with warm luminosity!
    dark_base = nt.nodes.new("ShaderNodeMix")
    dark_base.data_type = "RGBA"
    dark_base.inputs["Factor"].default_value = 0.35
    dark_base.inputs[6].default_value = (0.008, 0.007, 0.022, 1.0)
    nt.links.new(tex.outputs["Color"], dark_base.inputs[7])
    nt.links.new(dark_base.outputs[2], bsdf.inputs["Base Color"])
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    # 2. Convex Curved Optical Visor Glass Dome (crystal clear + sharp arched Fresnel studio specular!)
    m_glass = bpy.data.materials.new("M2_Visor_Glass")
    m_glass.use_nodes = True
    nt = m_glass.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    trans = nt.nodes.new("ShaderNodeBsdfTransparent")
    trans.inputs["Color"].default_value = (0.985, 0.985, 1.0, 1.0)

    gloss = nt.nodes.new("ShaderNodeBsdfGlossy")
    gloss.inputs["Color"].default_value = (0.96, 0.96, 1.0, 1.0)
    gloss.inputs["Roughness"].default_value = 0.068

    lw = nt.nodes.new("ShaderNodeLayerWeight")
    lw.inputs["Blend"].default_value = 0.14

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (0.032, 0.032, 0.032, 1.0)
    ramp.color_ramp.elements[1].position = 0.85
    ramp.color_ramp.elements[1].color = (0.42, 0.42, 0.42, 1.0)
    nt.links.new(lw.outputs["Facing"], ramp.inputs["Fac"])

    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(ramp.outputs["Color"], mix.inputs["Fac"])
    nt.links.new(trans.outputs["BSDF"], mix.inputs[1])
    nt.links.new(gloss.outputs["BSDF"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])

    # 3. Inner Deep Obsidian Bezel Shadow Liner
    m_bezel_dark = bpy.data.materials.new("M2_Visor_InnerRim")
    m_bezel_dark.use_nodes = True
    b = m_bezel_dark.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.025, 0.022, 0.032, 1.0)
    b.inputs["Metallic"].default_value = 0.72
    b.inputs["Roughness"].default_value = 0.24

    return {
        "visor_screen": m_screen,
        "visor_glass": m_glass,
        "visor_inner_rim": m_bezel_dark,
    }


def build_visor_head_and_face(
    mats: dict[str, bpy.types.Material],
    head_rot_euler: tuple[float, float, float] = (0.0, 0.0, 0.0),
    expression: str = "joy",
) -> dict[str, bpy.types.Object]:
    """Build smooth porcelain robot helmet + recessed curved cosmic glass visor + ear-pods."""
    col_anat = get_or_create_collection("01_Anatomy")
    col_eyes = get_or_create_collection("02_Eyes")

    visor_mats = build_visor_materials(expression=expression)
    mats.update(visor_mats)

    head_root = bpy.data.objects.new("M2_Head_Root", None)
    head_root.location = HEAD_CENTER
    head_root.rotation_euler = Euler(head_rot_euler, "XYZ")
    col_anat.objects.link(head_root)

    # --- 1. Smooth Warm Cream-Porcelain Helmet Shell with Beveled Recessed Visor Pocket ---
    # High-res UV grid sculpted analytically so the visor pocket recedes cleanly with zero boolean artifacts!
    nu, nv = 128, 84
    verts: list[Vector] = []
    uvs: list[tuple[float, float]] = []
    for j in range(nv + 1):
        v = -0.494 * pi + 0.988 * pi * (j / nv)
        for i in range(nu):
            u = -pi + 2.0 * pi * (i / nu)
            p = smooth_helmet_cranium(u, v)

            # Only recess the front face (p.y < -0.05) inside the squircle visor zone
            if p.y < -0.05:
                sr = _squircle_radius(p.x, p.z)
                # Subtle proud cushion rim just outside the visor opening (0.98..1.16) like IMG_1133's sculpted bezel!
                if 0.97 < sr < 1.18:
                    rim_t = math.sin(pi * (sr - 0.97) / 0.21)
                    p.y -= 0.0085 * (rim_t ** 1.3)
                # Smooth stepped inward recess for the visor pocket (sr < 1.03)
                if sr < 1.03:
                    t_in = max(0.0, min(1.0, (1.03 - sr) / 0.14))
                    t_in = t_in * t_in * (3.0 - 2.0 * t_in)
                    p.y += 0.046 * t_in
            verts.append(p)
            uvs.append((i / nu, j / nv))

    faces = [
        (j * nu + i, (j + 1) * nu + i, (j + 1) * nu + (i + 1) % nu, j * nu + (i + 1) % nu)
        for j in range(nv)
        for i in range(nu)
    ]
    # Close poles cleanly with outward normals
    top_pole = len(verts)
    verts.append(smooth_helmet_cranium(0.0, 0.499 * pi))
    uvs.append((0.5, 1.0))
    bot_pole = len(verts)
    verts.append(smooth_helmet_cranium(0.0, -0.499 * pi))
    uvs.append((0.5, 0.0))
    for i in range(nu):
        inext = (i + 1) % nu
        faces.append((bot_pole, i, inext))
        faces.append((nv * nu + i, top_pole, nv * nu + inext))

    head_ob = make_mesh(
        "M2_Head_Sculpt",
        verts,
        faces,
        mats["robot_ceramic_body"],
        col_anat,
        subdiv=1,
        uvs=uvs,
    )
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(head_ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(head_ob.data)
    bm.free()
    head_ob.data.update()
    head_ob.parent = head_root

    # --- 2. Sleek Molded Porcelain-Framed Visor Bezel (subtle champagne-gold inlay + obsidian recess liner) ---
    n_bez = 72
    outer_bez_pts: list[Vector] = []
    inner_bez_pts: list[Vector] = []
    for k in range(n_bez):
        th = 2.0 * pi * k / n_bez
        ox, oz = _squircle_ring_point(th, scale=1.012)
        op = _helmet_front_at_xz(ox, oz)
        outer_bez_pts.append(Vector((ox, op.y - 0.0020, oz)))

        ix, iz = _squircle_ring_point(th, scale=0.980)
        ip = _helmet_front_at_xz(ix, iz)
        inner_bez_pts.append(Vector((ix, ip.y + 0.0090, iz)))

    bez_gold = make_curve_tube(
        "M2_Visor_GoldBezel",
        outer_bez_pts,
        mats["robot_gold_trim"],
        col_anat,
        thickness=0.0038,
        cyclic=True,
        bevel_res=5,
    )
    bez_gold.parent = head_root

    bez_dark = make_curve_tube(
        "M2_Visor_DarkRim",
        inner_bez_pts,
        mats["visor_inner_rim"],
        col_anat,
        thickness=0.0105,
        cyclic=True,
        bevel_res=4,
    )
    bez_dark.parent = head_root

    # --- 3. Recessed Curved Cosmic OLED Face Screen (`M2_Visor_Screen`) ---
    # Concentric squircle polar grid so the outer boundary matches the bezel with ZERO corner gaps!
    n_ang = 72
    n_rad = 18
    sc_verts: list[Vector] = []
    sc_uvs: list[tuple[float, float]] = []

    # Center vertex (index 0)
    p_c = _helmet_front_at_xz(VISOR_CX, VISOR_CZ)
    sc_verts.append(Vector((VISOR_CX, p_c.y + 0.014, VISOR_CZ)))
    sc_uvs.append((0.5, 0.5))

    for ri in range(1, n_rad + 1):
        frac = (ri / n_rad) ** 0.92
        scale = 0.992 * frac
        for ai in range(n_ang):
            th = 2.0 * pi * ai / n_ang
            vx, vz = _squircle_ring_point(th, scale=scale)
            ps = _helmet_front_at_xz(vx, vz)
            # Gentle ergonomic curved OLED depth (slightly closer in center, tucked behind dark rim at edges!)
            recess_y = 0.013 + 0.010 * (frac ** 2.2)
            sc_verts.append(Vector((vx, ps.y + recess_y, vz)))
            # Clean front planar UV mapping into visor_face_<expr>.png (u: viewer-left=0..viewer-right=1, v: bottom=0..top=1)
            u_tex = 0.5 + ((vx - VISOR_CX) / (2.0 * VISOR_RX * 0.992))
            v_tex = 0.5 + ((vz - VISOR_CZ) / (2.0 * VISOR_RZ * 0.992))
            sc_uvs.append((u_tex, v_tex))

    # Front-facing winding toward -Y (viewer)
    sc_faces: list[tuple[int, ...]] = []
    for ai in range(n_ang):
        a_next = (ai + 1) % n_ang
        sc_faces.append((0, 1 + ai, 1 + a_next))
    for ri in range(n_rad - 1):
        r0 = 1 + ri * n_ang
        r1 = 1 + (ri + 1) * n_ang
        for ai in range(n_ang):
            a_next = (ai + 1) % n_ang
            sc_faces.append((r0 + ai, r1 + ai, r1 + a_next, r0 + a_next))

    screen_ob = make_mesh(
        "M2_Visor_Screen",
        sc_verts,
        sc_faces,
        mats["visor_screen"],
        col_eyes,
        subdiv=1,
        uvs=sc_uvs,
    )
    screen_ob.parent = head_root

    # --- 4. Convex Crystal Optical Glass Visor Dome (`M2_Visor_Glass`) ---
    # Sits smoothly in front of the recessed OLED screen for crisp Pixar curved-glass catchlights!
    gl_verts: list[Vector] = []
    gl_uvs: list[tuple[float, float]] = []
    gl_verts.append(Vector((VISOR_CX, p_c.y - 0.0085, VISOR_CZ)))
    gl_uvs.append((0.5, 0.5))

    for ri in range(1, n_rad + 1):
        frac = (ri / n_rad) ** 0.92
        scale = 0.995 * frac
        for ai in range(n_ang):
            th = 2.0 * pi * ai / n_ang
            vx, vz = _squircle_ring_point(th, scale=scale)
            ps = _helmet_front_at_xz(vx, vz)
            # Smooth convex optical dome: proud -0.0085m at center, meeting inner dark rim cleanly at edge!
            dome_y = -0.0085 * (1.0 - frac ** 2.1) + 0.011 * (frac ** 2.4)
            gl_verts.append(Vector((vx, ps.y + dome_y, vz)))
            u_tex = 0.5 + ((vx - VISOR_CX) / (2.0 * VISOR_RX * 0.995))
            v_tex = 0.5 + ((vz - VISOR_CZ) / (2.0 * VISOR_RZ * 0.995))
            gl_uvs.append((u_tex, v_tex))

    glass_ob = make_mesh(
        "M2_Visor_Glass",
        gl_verts,
        sc_faces,
        mats["visor_glass"],
        col_eyes,
        subdiv=1,
        uvs=gl_uvs,
    )
    glass_ob.parent = head_root

    # --- 5. Delicate Porcelain Helmet Panel Seams & Jawline Gold Trim (matching 010-robot & IMG_1133!) ---
    # Short precision forehead center seam cleanly ABOVE the visor bezel
    fh_pts = [
        smooth_helmet_cranium(0.0, v) + Vector((0.0, -0.0008, 0.0))
        for v in [0.68 + 0.58 * (k / 10.0) for k in range(11)]
    ]
    fh_seam = make_curve_tube(
        "M2_Robot_Forehead_Seam",
        fh_pts,
        mats["robot_joint_dark"],
        col_anat,
        thickness=0.0016,
        radii=[0.45 if k in (0, 10) else 1.0 for k in range(11)],
        bevel_res=3,
    )
    fh_seam.parent = head_root

    # Outer helmet panel seams curving outside the visor down to the glowing ear-pods
    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        arc_uv = [
            (0.05, 1.02),
            (0.24, 0.98),
            (0.45, 0.90),
            (0.66, 0.78),
            (0.84, 0.60),
            (0.98, 0.36),
            (1.06, 0.08),
            (1.12, -0.22),
        ]
        arc_pts = [
            smooth_helmet_cranium(side * u_raw, v_a)
            + smooth_helmet_cranium(side * u_raw, v_a).normalized() * 0.0008
            for u_raw, v_a in arc_uv
        ]
        arc_ob = make_curve_tube(
            f"M2_Robot_Faceplate_UpperSeam_{lbl}",
            arc_pts,
            mats["robot_joint_dark"],
            col_anat,
            thickness=0.0017,
            bevel_res=3,
        )
        arc_ob.parent = head_root

    # Continuous brushed champagne-gold jawline collar trim
    jaw_pts: list[Vector] = []
    jaw_dark_pts: list[Vector] = []
    n_jaw = 29
    for k in range(n_jaw):
        s_t = -1.0 + 2.0 * (k / (n_jaw - 1))
        u_j = s_t * 1.12
        v_j = -0.88 + 0.58 * (s_t * s_t)
        p = smooth_helmet_cranium(u_j, v_j)
        n_dir = p.normalized()
        jaw_pts.append(p + n_dir * 0.0016)
        jaw_dark_pts.append(p + n_dir * 0.0008 + Vector((0.0, -0.0025, 0.0035)))

    jaw_gold = make_curve_tube(
        "M2_Robot_Jaw_GoldTrim",
        jaw_pts,
        mats["robot_gold_trim"],
        col_anat,
        thickness=0.0044,
        bevel_res=4,
    )
    jaw_gold.parent = head_root

    jaw_seam = make_curve_tube(
        "M2_Robot_Jaw_Seam",
        jaw_dark_pts,
        mats["robot_joint_dark"],
        col_anat,
        thickness=0.0019,
        bevel_res=3,
    )
    jaw_seam.parent = head_root

    # --- 6. Circular Glowing Gold/Amber Robot Ear-Pods (matching BOTH 010-robot & IMG_1133.jpeg!) ---
    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        ear_root = bpy.data.objects.new(f"M2_Robot_EarPod_Root_{lbl}", None)
        out_dir = Vector((side * 0.86, -0.49, -0.10)).normalized()
        ear_surf = smooth_helmet_cranium(side * 1.18, -0.26)
        ear_root.location = ear_surf + out_dir * 0.012
        ear_root.rotation_euler = out_dir.to_track_quat("Z", "Y").to_euler()
        col_anat.objects.link(ear_root)
        ear_root.parent = head_root

        _add_cylinder(
            f"M2_Robot_EarPod_Housing_{lbl}",
            (0.0, 0.0, -0.012),
            radius=0.088,
            depth=0.052,
            mat=mats["robot_ceramic_body"],
            col=col_anat,
            parent=ear_root,
        )
        _add_ring_tube(
            f"M2_Robot_EarPod_GoldBezel_{lbl}",
            (0.0, 0.0, 0.015),
            0.078,
            0.078,
            0.0135,
            mats["robot_gold_trim"],
            col_anat,
            parent=ear_root,
        )
        _add_cylinder(
            f"M2_Robot_EarPod_Core_{lbl}",
            (0.0, 0.0, 0.011),
            radius=0.068,
            depth=0.016,
            mat=mats["robot_joint_dark"],
            col=col_anat,
            parent=ear_root,
        )
        _add_ring_tube(
            f"M2_Robot_EarPod_LEDRing_{lbl}",
            (0.0, 0.0, 0.020),
            0.054,
            0.054,
            0.0085,
            mats["robot_led_amber"],
            col_anat,
            parent=ear_root,
        )
        _add_cylinder(
            f"M2_Robot_EarPod_Hub_{lbl}",
            (0.0, 0.0, 0.018),
            radius=0.036,
            depth=0.014,
            mat=mats["robot_ceramic_accent"],
            col=col_anat,
            parent=ear_root,
        )

    return {
        "head_root": head_root,
        "head": head_ob,
        "visor_screen": screen_ob,
        "visor_glass": glass_ob,
    }
