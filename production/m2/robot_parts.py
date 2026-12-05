"""Precision Pixar/WALL-E-caliber luxury ceramic & brushed-gold robot hardware for MOTE M2.

Preserves 100% of M2's silhouette, facial appeal, expressive eyes, cosmic belly, and explorer
costume while replacing organic skin/limbs/fleece with warm pearlescent porcelain-ceramic
plates, dark anodized bronze-gunmetal mechanical joints, champagne-gold trim rings, and warm
luminous cheek, ear-pod, shin, and boot-heel LED accents.
"""
from __future__ import annotations

import math
from math import cos, pi, sin, sqrt
import bpy
from mathutils import Euler, Matrix, Vector

from .anatomy import (
    cranium_at_xz,
    cranium_local,
    get_or_create_collection,
    link_to,
    make_curve_tube,
    make_loft,
    make_mesh,
)


def _cranium_normal_xz(x: float, z: float, eps: float = 0.004) -> Vector:
    """Compute outward surface normal on front cranium at (x, z)."""
    p0 = cranium_at_xz(x, z)
    px = cranium_at_xz(x + eps, z) - p0
    pz = cranium_at_xz(x, z + eps) - p0
    n = pz.cross(px)
    if n.length < 1e-6:
        return Vector((0.0, -1.0, 0.0))
    n.normalize()
    if n.y > 0.0:
        n = -n
    return n


def _add_sphere(
    name: str,
    location: Vector | tuple[float, float, float],
    radius: float | tuple[float, float, float],
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    parent: bpy.types.Object | None = None,
    segments: int = 28,
    rings: int = 16,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=rings, radius=1.0, location=location)
    ob = bpy.context.object
    ob.name = name
    if isinstance(radius, (int, float)):
        ob.scale = (radius, radius, radius)
    else:
        ob.scale = radius
    ob.data.materials.append(mat)
    for p in ob.data.polygons:
        p.use_smooth = True
    link_to(ob, col)
    if parent is not None:
        ob.parent = parent
    return ob


def _add_cylinder(
    name: str,
    location: Vector | tuple[float, float, float],
    radius: float,
    depth: float,
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    rotation: Euler | tuple[float, float, float] = (0.0, 0.0, 0.0),
    parent: bpy.types.Object | None = None,
    vertices: int = 32,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=location)
    ob = bpy.context.object
    ob.name = name
    ob.rotation_euler = Euler(rotation, "XYZ") if not isinstance(rotation, Euler) else rotation
    ob.data.materials.append(mat)
    for p in ob.data.polygons:
        p.use_smooth = True
    link_to(ob, col)
    if parent is not None:
        ob.parent = parent
    return ob


def _add_ring_tube(
    name: str,
    center: Vector | tuple[float, float, float],
    radius_x: float,
    radius_y: float,
    thickness: float,
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    rotation: Euler | tuple[float, float, float] = (0.0, 0.0, 0.0),
    parent: bpy.types.Object | None = None,
    n_seg: int = 36,
) -> bpy.types.Object:
    pts = [
        (radius_x * cos(2.0 * pi * i / n_seg), radius_y * sin(2.0 * pi * i / n_seg), 0.0)
        for i in range(n_seg)
    ]
    ob = make_curve_tube(name, pts, mat, col, thickness=thickness, cyclic=True, bevel_res=4)
    ob.location = Vector(center)
    ob.rotation_euler = Euler(rotation, "XYZ") if not isinstance(rotation, Euler) else rotation
    if parent is not None:
        ob.parent = parent
    return ob


def build_robot_head_hardware(
    mats: dict[str, bpy.types.Material],
    head_root: bpy.types.Object,
) -> list[bpy.types.Object]:
    """Attach precision porcelain faceplate seams, glowing warm cheek LED bars,
    and circular glowing gold/amber robot ear-pods cleanly inside the hood opening."""
    col = get_or_create_collection("01_Anatomy")
    created: list[bpy.types.Object] = []

    # 1. Delicate Center Forehead Hairline Panel Seam (starts cleanly above brow bridge to hairline!)
    fh_pts = [
        cranium_local(0.0, v) + Vector((0.0, -0.0008, 0.0))
        for v in [0.56 + 0.72 * (k / 12.0) for k in range(13)]
    ]
    fh_seam = make_curve_tube(
        "M2_Robot_Forehead_Seam",
        fh_pts,
        mats["robot_joint_dark"],
        col,
        thickness=0.0017,
        radii=[0.45 if k in (0, 12) else 1.0 for k in range(13)],
        bevel_res=3,
    )
    fh_seam.parent = head_root
    created.append(fh_seam)

    # 2. Delicate Outer Faceplate Perimeter Seam (curves cleanly OUTSIDE brows & eyes down to ear-pods!)
    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        arc_uv = [
            (0.04, 1.02),
            (0.22, 0.98),
            (0.42, 0.90),
            (0.62, 0.78),
            (0.79, 0.62),
            (0.92, 0.42),
            (1.01, 0.18),
            (1.08, -0.08),
            (1.12, -0.24),
        ]
        arc_pts: list[Vector] = []
        for u_raw, v_a in arc_uv:
            p = cranium_local(side * u_raw, v_a)
            n_dir = Vector((p.x, p.y, p.z)).normalized()
            arc_pts.append(p + n_dir * 0.0008)
        arc_ob = make_curve_tube(
            f"M2_Robot_Faceplate_UpperSeam_{lbl}",
            arc_pts,
            mats["robot_joint_dark"],
            col,
            thickness=0.0018,
            bevel_res=3,
        )
        arc_ob.parent = head_root
        created.append(arc_ob)

    # Lower cheek-to-chin continuous brushed champagne-gold collar seam hugging the jawline
    jaw_pts: list[Vector] = []
    jaw_dark_pts: list[Vector] = []
    n_jaw = 29
    for k in range(n_jaw):
        s_t = -1.0 + 2.0 * (k / (n_jaw - 1))  # -1 (R ear) .. 0 (chin) .. +1 (L ear)
        u_j = s_t * 1.12
        v_j = -0.86 + 0.56 * (s_t * s_t)
        p = cranium_local(u_j, v_j)
        n_dir = Vector((p.x, p.y, p.z)).normalized()
        jaw_pts.append(p + n_dir * 0.0016)
        jaw_dark_pts.append(p + n_dir * 0.0008 + Vector((0.0, -0.0025, 0.0035)))

    jaw_gold = make_curve_tube(
        "M2_Robot_Jaw_GoldTrim",
        jaw_pts,
        mats["robot_gold_trim"],
        col,
        thickness=0.0046,
        bevel_res=4,
    )
    jaw_gold.parent = head_root
    created.append(jaw_gold)

    jaw_seam = make_curve_tube(
        "M2_Robot_Jaw_Seam",
        jaw_dark_pts,
        mats["robot_joint_dark"],
        col,
        thickness=0.0020,
        bevel_res=3,
    )
    jaw_seam.parent = head_root
    created.append(jaw_seam)

    # 3. Glowing Warm Peach-Amber Cheek LED Indicator Bars (proud & bright, bezel recessed neatly behind!)
    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        bez_pts: list[Vector] = []
        led_pts: list[Vector] = []
        n_led = 9
        for k in range(n_led):
            t = k / (n_led - 1)
            # Sleek glowing capsule bar centered neatly on plump lower cheek below outer eye
            cx = side * (0.205 + 0.092 * t)
            cz = -0.100 + 0.015 * t + 0.004 * sin(t * pi)
            p_surf = cranium_at_xz(cx, cz)
            nrm = _cranium_normal_xz(cx, cz)
            # Slim bezel recessed behind the LED lens so glowing peach bar is 100% hero from front!
            bez_pts.append(p_surf - nrm * 0.0025)
            led_pts.append(p_surf + nrm * 0.0052)

        bezel = make_curve_tube(
            f"M2_Robot_Cheek_Bezel_{lbl}",
            bez_pts,
            mats["robot_gold_trim"],
            col,
            thickness=0.0108,
            radii=[0.80 if k in (0, n_led - 1) else 1.0 for k in range(n_led)],
            bevel_res=4,
        )
        bezel.parent = head_root
        created.append(bezel)

        led_bar = make_curve_tube(
            f"M2_Robot_Cheek_LED_{lbl}",
            led_pts,
            mats["robot_led_cheek"],
            col,
            thickness=0.0098,
            radii=[0.78 if k in (0, n_led - 1) else 1.0 for k in range(n_led)],
            bevel_res=4,
        )
        led_bar.parent = head_root
        created.append(led_bar)

    # 4. Circular Glowing Robot Ear-Pods (clearly visible in Front & 3/4 Front tucked inside hood!)
    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        ear_root = bpy.data.objects.new(f"M2_Robot_EarPod_Root_{lbl}", None)
        # Seated flush on lower cheek-temple well inside hood opening (hood opens to X ~ +-0.55)
        out_dir = Vector((side * 0.84, -0.52, -0.12)).normalized()
        ear_surf = cranium_local(side * 1.16, -0.32)
        ear_root.location = ear_surf + out_dir * 0.012
        ear_root.rotation_euler = out_dir.to_track_quat("Z", "Y").to_euler()
        col.objects.link(ear_root)
        ear_root.parent = head_root
        created.append(ear_root)

        # Outer pearlescent ceramic pod housing collar
        _add_cylinder(
            f"M2_Robot_EarPod_Housing_{lbl}",
            (0.0, 0.0, -0.012),
            radius=0.088,
            depth=0.052,
            mat=mats["robot_ceramic_body"],
            col=col,
            parent=ear_root,
        )
        # Brushed champagne-gold outer bezel ring
        _add_ring_tube(
            f"M2_Robot_EarPod_GoldBezel_{lbl}",
            (0.0, 0.0, 0.015),
            0.078,
            0.078,
            0.0135,
            mats["robot_gold_trim"],
            col,
            parent=ear_root,
        )
        # Dark anodized bronze-gunmetal recessed audio chamber
        _add_cylinder(
            f"M2_Robot_EarPod_Core_{lbl}",
            (0.0, 0.0, 0.011),
            radius=0.068,
            depth=0.016,
            mat=mats["robot_joint_dark"],
            col=col,
            parent=ear_root,
        )
        # Radiant warm golden-amber circular LED ring
        _add_ring_tube(
            f"M2_Robot_EarPod_LEDRing_{lbl}",
            (0.0, 0.0, 0.020),
            0.054,
            0.054,
            0.0085,
            mats["robot_led_amber"],
            col,
            parent=ear_root,
        )
        # Inner satin champagne-bronze central hub cap
        _add_cylinder(
            f"M2_Robot_EarPod_Hub_{lbl}",
            (0.0, 0.0, 0.018),
            radius=0.036,
            depth=0.014,
            mat=mats["robot_ceramic_accent"],
            col=col,
            parent=ear_root,
        )

    return created


def build_robot_torso_bezel_and_seams(
    mats: dict[str, bpy.types.Material],
) -> list[bpy.types.Object]:
    """Build the precision metallic viewport bezel around the cosmic belly and torso chassis seams."""
    col = get_or_create_collection("06_Cosmic_Appendages_and_Torso")
    created: list[bpy.types.Object] = []

    # 1. Precision Stepped Circular Cosmic Core Viewport Bezel (tightened with clean upper lapel clearance!)
    n_b = 56
    outer_pts: list[Vector] = []
    inner_pts: list[Vector] = []
    for i in range(n_b):
        th = 2.0 * pi * i / n_b
        ct, st = cos(th), sin(th)
        rx_o, rz_o = 0.234, 0.228
        px = rx_o * ct
        pz = 0.70 + rz_o * st
        # Follow torso curvature and pull top arc gently back so cloak lapel clears with >1.5 cm room!
        top_tuck = 0.014 * max(0.0, st) ** 1.6
        py_edge = -0.228 - 0.010 * (1.0 - abs(ct)) + top_tuck
        outer_pts.append(Vector((px, py_edge - 0.005, pz)))
        inner_pts.append(Vector((px * 0.945, py_edge - 0.011, 0.70 + (pz - 0.70) * 0.945)))

    bezel_gold = make_curve_tube(
        "M2_Robot_Belly_GoldBezel",
        outer_pts,
        mats["robot_gold_trim"],
        col,
        thickness=0.0138,
        cyclic=True,
        bevel_res=4,
    )
    created.append(bezel_gold)

    bezel_dark = make_curve_tube(
        "M2_Robot_Belly_DarkCollar",
        inner_pts,
        mats["robot_joint_dark"],
        col,
        thickness=0.0095,
        cyclic=True,
        bevel_res=3,
    )
    created.append(bezel_dark)

    # Subtle pinpoint micro-fastener rivets around the golden cosmic viewport bezel
    for k in range(12):
        th = 2.0 * pi * k / 12.0
        ct, st = cos(th), sin(th)
        px = 0.236 * ct
        pz = 0.70 + 0.230 * st
        top_tuck = 0.014 * max(0.0, st) ** 1.6
        py = -0.233 - 0.010 * (1.0 - abs(ct)) + top_tuck
        riv = _add_sphere(
            f"M2_Robot_Belly_Rivet_{k:02d}",
            (px, py - 0.012, pz),
            0.0062,
            mats["robot_joint_dark"],
            col,
            segments=14,
            rings=10,
        )
        created.append(riv)

    # 2. Pelvic Chassis Waist Seam & Hip Mechanical Trim Collar
    col_anat = get_or_create_collection("01_Anatomy")
    waist_pts = [
        Vector((0.285 * sin(2 * pi * i / 44), 0.010 - 0.245 * cos(2 * pi * i / 44), 0.480))
        for i in range(44)
    ]
    waist_seam = make_curve_tube(
        "M2_Robot_Pelvis_Seam",
        waist_pts,
        mats["robot_joint_dark"],
        col_anat,
        thickness=0.0055,
        cyclic=True,
        bevel_res=3,
    )
    created.append(waist_seam)

    # Warm gold lower pelvic trim arch
    pelvis_arc = [
        Vector((0.155 * sin(th), -0.195 * cos(th) - 0.02, 0.445 + 0.025 * (cos(th) ** 2)))
        for th in [-1.1 + 2.2 * (k / 16.0) for k in range(17)]
    ]
    pelvis_gold = make_curve_tube(
        "M2_Robot_Pelvis_GoldRim",
        pelvis_arc,
        mats["robot_gold_trim"],
        col_anat,
        thickness=0.0085,
        bevel_res=3,
    )
    created.append(pelvis_gold)

    return created


def build_robot_leg(
    side: int,
    mats: dict[str, bpy.types.Material],
) -> bpy.types.Object:
    """Build an articulated Pixar-caliber robot leg with dark gunmetal hip/knee joints,
    sculpted pearlescent ceramic thigh & shin shells, gold trim rings, and warm amber shin LED accents."""
    col = get_or_create_collection("01_Anatomy")
    lbl = "L" if side > 0 else "R"

    leg_root = bpy.data.objects.new(f"M2_Robot_Leg_Root_{lbl}", None)
    leg_root.location = Vector((side * 0.174, -0.010, 0.0))
    col.objects.link(leg_root)

    # 1. Dark Gunmetal Recessed Hip Ball Joint (z = 0.55)
    _add_sphere(
        f"M2_Robot_Hip_Ball_{lbl}",
        (0.0, 0.008, 0.555),
        (0.125, 0.122, 0.100),
        mats["robot_joint_dark"],
        col,
        parent=leg_root,
    )
    _add_ring_tube(
        f"M2_Robot_Hip_GoldRing_{lbl}",
        (0.0, 0.005, 0.528),
        0.138,
        0.135,
        0.012,
        mats["robot_gold_trim"],
        col,
        parent=leg_root,
    )

    # 2. Upper Thigh Pearlescent Ceramic Armor Casing (z = 0.455..0.530)
    thigh_secs = [
        (0.452, 0.000, 0.132, 0.128),
        (0.472, 0.000, 0.144, 0.140),
        (0.512, 0.003, 0.146, 0.142),
        (0.530, 0.005, 0.134, 0.130),
    ]
    th_rings = [
        [(rx * cos(2 * pi * i / 32), cy + ry * sin(2 * pi * i / 32), z) for i in range(32)]
        for z, cy, rx, ry in thigh_secs
    ]
    thigh = make_loft(f"M2_Robot_Thigh_Ceramic_{lbl}", th_rings, mats["robot_ceramic_body"], col, subdiv=2)
    thigh.parent = leg_root

    # 3. Articulated Mechanical Knee Joint (z = 0.405..0.458)
    _add_sphere(
        f"M2_Robot_Knee_Ball_{lbl}",
        (0.0, 0.0, 0.432),
        (0.116, 0.118, 0.068),
        mats["robot_joint_dark"],
        col,
        parent=leg_root,
    )
    # Upper & lower brushed gold knee trim rings
    _add_ring_tube(
        f"M2_Robot_Knee_GoldTop_{lbl}",
        (0.0, 0.0, 0.454),
        0.132,
        0.128,
        0.0105,
        mats["robot_gold_trim"],
        col,
        parent=leg_root,
    )
    _add_ring_tube(
        f"M2_Robot_Knee_GoldBot_{lbl}",
        (0.0, 0.0, 0.406),
        0.128,
        0.126,
        0.0105,
        mats["robot_gold_trim"],
        col,
        parent=leg_root,
    )
    # Sculpted rounded front ceramic kneecap pad + subtle outer/inner bronze pivot caps
    _add_sphere(
        f"M2_Robot_Knee_Cap_{lbl}",
        (0.0, -0.110, 0.432),
        (0.072, 0.036, 0.052),
        mats["robot_ceramic_body"],
        col,
        parent=leg_root,
    )
    for k_side in (-1, 1):
        _add_cylinder(
            f"M2_Robot_Knee_Pivot_{lbl}_{'O' if k_side == side else 'I'}",
            (k_side * 0.116, 0.0, 0.432),
            radius=0.030,
            depth=0.022,
            mat=mats["robot_gold_trim"],
            col=col,
            rotation=(0.0, math.radians(90.0), 0.0),
            parent=leg_root,
        )

    # 4. Lower Shin Pearlescent Ceramic Armor Shell (z = 0.285..0.408)
    shin_secs = [
        (0.282, -0.004, 0.122, 0.120),
        (0.312, -0.004, 0.132, 0.130),
        (0.382, -0.002, 0.134, 0.132),
        (0.406, 0.000, 0.122, 0.120),
    ]
    sh_rings = [
        [(rx * cos(2 * pi * i / 32), cy + ry * sin(2 * pi * i / 32), z) for i in range(32)]
        for z, cy, rx, ry in shin_secs
    ]
    shin = make_loft(f"M2_Robot_Shin_Ceramic_{lbl}", sh_rings, mats["robot_ceramic_body"], col, subdiv=2)
    shin.parent = leg_root

    # Vertical front-side recessed dark seam + glowing warm amber tech LED slit on outer shin!
    ang_led = math.radians(side * 38.0)
    sx_l = 0.133 * sin(ang_led)
    sy_l = -0.003 - 0.131 * cos(ang_led)
    shin_led = make_curve_tube(
        f"M2_Robot_Shin_LED_{lbl}",
        [(sx_l, sy_l, 0.318), (sx_l, sy_l, 0.386)],
        mats["robot_led_amber"],
        col,
        thickness=0.0075,
        bevel_res=3,
    )
    shin_led.parent = leg_root

    # Back-of-shin subtle amber tech accent slit (visible in Back & 3/4 Back!)
    shin_back_led = make_curve_tube(
        f"M2_Robot_Shin_BackLED_{lbl}",
        [(0.0, 0.129, 0.322), (0.0, 0.129, 0.378)],
        mats["robot_led_amber"],
        col,
        thickness=0.0068,
        bevel_res=3,
    )
    shin_back_led.parent = leg_root

    return leg_root


def build_robot_arm_and_hand(
    name: str,
    side: int,
    mats: dict[str, bpy.types.Material],
    raised_hero: bool = False,
) -> bpy.types.Object:
    """Build an articulated luxury ceramic & brushed-gold robot arm with ball-joint shoulder/elbow/wrist,
    ceramic forearm bracer, gold cuffs, and 4 articulated mechanical fingers + thumb."""
    col = get_or_create_collection("01_Anatomy")

    arm_root = bpy.data.objects.new(name, None)
    col.objects.link(arm_root)

    # Local arm spine descends along -Z with gentle adorable natural curve toward front (-Y)
    # Shoulder at (0, 0, 0) -> Elbow at (side*0.048, -0.052, -0.185) -> Wrist at (side*0.056, -0.140, -0.348)
    # 1. Shoulder Ball Joint (dark gunmetal + gold trim ring)
    _add_sphere(f"{name}_Shoulder_Ball", (0.0, 0.0, 0.0), 0.080, mats["robot_joint_dark"], col, parent=arm_root)
    _add_ring_tube(f"{name}_Shoulder_GoldRing", (side * 0.012, -0.008, -0.036), 0.084, 0.080, 0.010, mats["robot_gold_trim"], col, parent=arm_root)

    # 2. Upper Arm Pearlescent Ceramic Casing (z = -0.035..-0.158)
    ua_secs = [
        (-0.035, side * 0.012, -0.008, 0.082, 0.078),
        (-0.068, side * 0.022, -0.018, 0.085, 0.081),
        (-0.132, side * 0.038, -0.036, 0.076, 0.073),
        (-0.158, side * 0.044, -0.044, 0.068, 0.065),
    ]
    ua_rings = [
        [(cx + rx * cos(2 * pi * i / 28), cy + ry * sin(2 * pi * i / 28), z) for i in range(28)]
        for z, cx, cy, rx, ry in ua_secs
    ]
    ua_ob = make_loft(f"{name}_UpperArm_Ceramic", ua_rings, mats["robot_ceramic_body"], col, subdiv=2)
    ua_ob.parent = arm_root

    # 3. Articulated Mechanical Elbow Ball Joint + Upper/Lower Gold Rings + Side Pivot Caps!
    elbow_c = Vector((side * 0.048, -0.052, -0.184))
    _add_sphere(f"{name}_Elbow_Ball", elbow_c, 0.064, mats["robot_joint_dark"], col, parent=arm_root)
    _add_ring_tube(
        f"{name}_Elbow_GoldTop",
        (side * 0.044, -0.044, -0.158),
        0.070,
        0.067,
        0.0095,
        mats["robot_gold_trim"],
        col,
        rotation=(math.radians(16), 0.0, 0.0),
        parent=arm_root,
    )
    _add_ring_tube(
        f"{name}_Elbow_GoldBot",
        (side * 0.052, -0.066, -0.210),
        0.068,
        0.065,
        0.0095,
        mats["robot_gold_trim"],
        col,
        rotation=(math.radians(24), 0.0, 0.0),
        parent=arm_root,
    )
    # Outer elbow gold circular pivot cap
    _add_cylinder(
        f"{name}_Elbow_PivotOuter",
        elbow_c + Vector((side * 0.060, 0.0, 0.0)),
        radius=0.026,
        depth=0.018,
        mat=mats["robot_gold_trim"],
        col=col,
        rotation=(0.0, math.radians(90.0), 0.0),
        parent=arm_root,
    )

    # 4. Sculpted Pearlescent Ceramic Forearm Bracer (z = -0.212..-0.336)
    fa_secs = [
        (-0.212, side * 0.052, -0.068, 0.066, 0.064),
        (-0.242, side * 0.056, -0.088, 0.074, 0.070),
        (-0.305, side * 0.058, -0.125, 0.066, 0.062),
        (-0.334, side * 0.056, -0.140, 0.056, 0.054),
    ]
    fa_rings = [
        [(cx + rx * cos(2 * pi * i / 28), cy + ry * sin(2 * pi * i / 28), z) for i in range(28)]
        for z, cx, cy, rx, ry in fa_secs
    ]
    fa_ob = make_loft(f"{name}_Forearm_Ceramic", fa_rings, mats["robot_ceramic_body"], col, subdiv=2)
    fa_ob.parent = arm_root

    # Forearm sleek warm amber micro-LED accent bar + brushed gold wrist collar
    fa_led = make_curve_tube(
        f"{name}_Forearm_LED",
        [(side * 0.122, -0.095, -0.252), (side * 0.116, -0.124, -0.306)],
        mats["robot_led_amber"],
        col,
        thickness=0.0055,
        bevel_res=3,
    )
    fa_led.parent = arm_root

    _add_ring_tube(
        f"{name}_Wrist_GoldCollar",
        (side * 0.056, -0.140, -0.334),
        0.058,
        0.055,
        0.0090,
        mats["robot_gold_trim"],
        col,
        rotation=(math.radians(26), 0.0, 0.0),
        parent=arm_root,
    )

    # 5. Dark Gunmetal Wrist Ball Joint
    wrist_c = Vector((side * 0.054, -0.150, -0.354))
    _add_sphere(f"{name}_Wrist_Ball", wrist_c, 0.048, mats["robot_joint_dark"], col, parent=arm_root)

    # 6. Articulated Mechanical 4-Digit Ceramic Hand (Palm + Dorsal Emblem + 3 Fingers + Thumb!)
    palm_secs = [
        (-0.362, side * 0.052, -0.156, 0.058, 0.046),
        (-0.388, side * 0.048, -0.168, 0.076, 0.054),
        (-0.422, side * 0.045, -0.174, 0.070, 0.048),
        (-0.436, side * 0.044, -0.175, 0.052, 0.036),
    ]
    palm_rings = [
        [(cx + rx * cos(2 * pi * i / 24), cy + ry * sin(2 * pi * i / 24), z) for i in range(24)]
        for z, cx, cy, rx, ry in palm_secs
    ]
    palm_ob = make_loft(f"{name}_Palm_Ceramic", palm_rings, mats["robot_ceramic_body"], col, subdiv=2)
    palm_ob.parent = arm_root

    # Circular champagne-gold dorsal hand medallion on back/outer palm!
    _add_ring_tube(
        f"{name}_Palm_DorsalRing",
        (side * 0.088, -0.186, -0.398),
        0.024,
        0.024,
        0.0042,
        mats["robot_gold_trim"],
        col,
        rotation=(math.radians(15), math.radians(side * 65), math.radians(side * -25)),
        parent=arm_root,
    )

    # 3 Articulated Ceramic Fingers (each with dark knuckle ball -> proximal phalanx -> dark mid joint -> fingertip!)
    for f_i in range(3):
        fx = side * 0.046 + (f_i - 1) * 0.038 * side * 0.68
        fy = -0.174 + (f_i - 1) * 0.025
        f_len = 0.078 - 0.010 * abs(f_i - 1)
        z0 = -0.430
        # Base knuckle ball
        _add_sphere(f"{name}_F{f_i}_Knuckle", (fx, fy, z0), 0.0185, mats["robot_joint_dark"], col, parent=arm_root, segments=16, rings=10)
        # Proximal ceramic phalanx
        z_mid = z0 - f_len * 0.48
        _add_cylinder(
            f"{name}_F{f_i}_Prox",
            (fx, fy - 0.004, 0.5 * (z0 + z_mid)),
            radius=0.0205,
            depth=abs(z_mid - z0) * 0.90,
            mat=mats["robot_ceramic_body"],
            col=col,
            rotation=(math.radians(8), 0.0, 0.0),
            parent=arm_root,
            vertices=18,
        )
        # Mid-finger dark joint sphere
        _add_sphere(f"{name}_F{f_i}_MidJoint", (fx, fy - 0.008, z_mid), 0.0165, mats["robot_joint_dark"], col, parent=arm_root, segments=16, rings=10)
        # Distal ceramic fingertip capsule
        z_tip = z0 - f_len
        _add_sphere(
            f"{name}_F{f_i}_Tip",
            (fx, fy - 0.011, 0.5 * (z_mid + z_tip)),
            (0.0195, 0.0195, abs(z_tip - z_mid) * 0.62),
            mats["robot_ceramic_body"],
            col,
            parent=arm_root,
            segments=18,
            rings=12,
        )

    # Articulated Opposable Thumb (dark base joint -> ceramic phalanx -> mid joint -> rounded ceramic tip)
    th_p0 = Vector((side * 0.014, -0.200, -0.386))
    th_p1 = Vector((-side * 0.004, -0.228, -0.418))
    th_p2 = Vector((-side * 0.016, -0.248, -0.448))
    _add_sphere(f"{name}_Thumb_Base", th_p0, 0.020, mats["robot_joint_dark"], col, parent=arm_root, segments=16, rings=10)
    _add_sphere(
        f"{name}_Thumb_Prox",
        th_p0.lerp(th_p1, 0.5),
        (0.021, 0.021, 0.026),
        mats["robot_ceramic_body"],
        col,
        parent=arm_root,
        segments=18,
        rings=12,
    )
    _add_sphere(f"{name}_Thumb_Mid", th_p1, 0.017, mats["robot_joint_dark"], col, parent=arm_root, segments=16, rings=10)
    _add_sphere(
        f"{name}_Thumb_Tip",
        th_p1.lerp(th_p2, 0.55),
        (0.020, 0.020, 0.025),
        mats["robot_ceramic_body"],
        col,
        parent=arm_root,
        segments=18,
        rings=12,
    )

    if raised_hero and side > 0:
        # Iconic Hero Discovery Pose: articulated robot left arm reaches up & forward toward discovery orb!
        arm_root.location = Vector((0.26, -0.05, 0.94))
        arm_root.rotation_euler = Euler((math.radians(-28), math.radians(-132), math.radians(10)), "XYZ")
    else:
        # Shoulder tucked cleanly inside cloak; articulated forearm & mechanical hands clear the golden cosmic bezel!
        arm_root.location = Vector((side * 0.268, 0.012, 0.885))
        arm_root.rotation_euler = Euler((math.radians(-4), math.radians(side * 10), math.radians(-side * 8)), "XYZ")

    return arm_root


def build_robot_boot_hardware(
    lbl: str,
    side: int,
    b_root: bpy.types.Object,
    mats: dict[str, bpy.types.Material],
    col: bpy.types.Collection,
) -> list[bpy.types.Object]:
    """Build sleek ceramic + brushed-gold mechanical boot ankle collar and bright glowing amber heel/side LED bars."""
    created: list[bpy.types.Object] = []

    # 1. Sleek Ceramic + Champagne-Gold Mechanical Boot Collar (flush with leather boot top!)
    def _collar_ring(z: float, rx: float, ry: float, n: int = 36) -> list[Vector]:
        return [Vector((rx * sin(2 * pi * i / n), 0.008 - ry * cos(2 * pi * i / n), z)) for i in range(n)]

    col_rings = [
        _collar_ring(0.266, 0.141, 0.145),
        _collar_ring(0.278, 0.148, 0.151),
        _collar_ring(0.302, 0.148, 0.151),
        _collar_ring(0.312, 0.140, 0.144),
    ]
    collar = make_loft(f"M2_Boot_RobotCollar_{lbl}", col_rings, mats["robot_ceramic_body"], col, subdiv=2)
    collar.parent = b_root
    created.append(collar)

    # Brushed gold beveled top & bottom mechanical collar rings + crisp inset warm amber glow rim!
    c_top = _add_ring_tube(
        f"M2_Boot_CollarGoldTop_{lbl}",
        (0.0, 0.008, 0.310),
        0.144,
        0.148,
        0.0085,
        mats["robot_gold_trim"],
        col,
        parent=b_root,
    )
    c_bot = _add_ring_tube(
        f"M2_Boot_CollarGoldBot_{lbl}",
        (0.0, 0.008, 0.270),
        0.147,
        0.150,
        0.0080,
        mats["robot_gold_trim"],
        col,
        parent=b_root,
    )
    c_led = _add_ring_tube(
        f"M2_Boot_CollarLED_{lbl}",
        (0.0, 0.008, 0.290),
        0.150,
        0.154,
        0.0052,
        mats["robot_led_amber"],
        col,
        parent=b_root,
    )
    created.extend([c_top, c_bot, c_led])

    # 2. Bright Unbroken Horizontal Glowing Amber Heel LED Light Bar (visible in Back & 3/4 Back!)
    heel_bez: list[Vector] = []
    heel_led: list[Vector] = []
    for k in range(11):
        t = -1.0 + 2.0 * (k / 10.0)
        th = pi + t * math.radians(30.0)  # wraps cleanly across back heel!
        st, ct = sin(th), cos(th)
        px = 0.150 * st
        py = -0.022 - 0.158 * ct
        out_n = Vector((st, -ct, 0.0)).normalized()
        p_base = Vector((px, py, 0.118))
        heel_bez.append(p_base + out_n * 0.003)
        heel_led.append(p_base + out_n * 0.0115)

    h_bez_ob = make_curve_tube(
        f"M2_Boot_HeelLED_Bezel_{lbl}",
        heel_bez,
        mats["robot_joint_dark"],
        col,
        thickness=0.0112,
        bevel_res=3,
    )
    h_bez_ob.parent = b_root
    h_led_ob = make_curve_tube(
        f"M2_Boot_HeelLED_Bar_{lbl}",
        heel_led,
        mats["robot_led_amber"],
        col,
        thickness=0.0082,
        bevel_res=3,
    )
    h_led_ob.parent = b_root
    created.extend([h_bez_ob, h_led_ob])

    # Bright Unbroken Outer-Side Heel LED Accent Bar (visible in Side & 3/4 Front!)
    side_bez: list[Vector] = []
    side_led: list[Vector] = []
    for k in range(7):
        t = k / 6.0
        th = side * math.radians(104.0 + 28.0 * t)
        st, ct = sin(th), cos(th)
        px = 0.150 * st
        py = -0.022 - 0.158 * ct
        out_n = Vector((st, -ct, 0.0)).normalized()
        p_base = Vector((px, py, 0.118))
        side_bez.append(p_base + out_n * 0.003)
        side_led.append(p_base + out_n * 0.0115)

    s_bez_ob = make_curve_tube(
        f"M2_Boot_SideLED_Bezel_{lbl}",
        side_bez,
        mats["robot_joint_dark"],
        col,
        thickness=0.0105,
        bevel_res=3,
    )
    s_bez_ob.parent = b_root
    s_led_ob = make_curve_tube(
        f"M2_Boot_SideLED_Bar_{lbl}",
        side_led,
        mats["robot_led_amber"],
        col,
        thickness=0.0078,
        bevel_res=3,
    )
    s_led_ob.parent = b_root
    created.extend([s_bez_ob, s_led_ob])

    return created
