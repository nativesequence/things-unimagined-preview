"""Authoritative Phase 2 costume, cosmic appendages, and explorer accessories for MOTE M2.

All garments and accessories are independently editable Blender objects organized into
named studio collections so artists can inspect, sculpt, rig or export any component cleanly.
"""
from __future__ import annotations

import math
from math import cos, pi, sin, sqrt
import random
import bpy
from mathutils import Euler, Vector
from mathutils.bvhtree import BVHTree

from .anatomy import (
    HEAD_CENTER,
    get_or_create_collection,
    link_to,
    make_curve_tube,
    make_loft,
    make_mesh,
)


def _catmull_rom_closed(pts: list[tuple[float, float]], subs: int = 5) -> list[Vector]:
    n = len(pts)
    out: list[Vector] = []
    for i in range(n):
        p0 = Vector(pts[(i - 1) % n])
        p1 = Vector(pts[i % n])
        p2 = Vector(pts[(i + 1) % n])
        p3 = Vector(pts[(i + 2) % n])
        for s in range(subs):
            u = s / subs
            u2 = u * u
            u3 = u2 * u
            pt = 0.5 * (
                2.0 * p1
                + (-p0 + p2) * u
                + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * u2
                + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * u3
            )
            out.append(pt)
    return out


def _add_buckle(
    name: str,
    location: Vector,
    rotation: Euler,
    width: float,
    height: float,
    thickness: float,
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    parent: bpy.types.Object | None = None,
) -> bpy.types.Object:
    """Create a chunky rounded-rectangle antique-gold explorer buckle with center prong."""
    hw, hh = width * 0.5, height * 0.5
    c_rad = min(hw, hh) * 0.25
    pts = [
        (-hw + c_rad, 0, hh), (hw - c_rad, 0, hh),
        (hw, 0, hh - c_rad), (hw, 0, -hh + c_rad),
        (hw - c_rad, 0, -hh), (-hw + c_rad, 0, -hh),
        (-hw, 0, -hh + c_rad), (-hw, 0, hh - c_rad),
    ]
    frame = make_curve_tube(name, pts, mat, col, thickness=thickness, cyclic=True, bevel_res=3)
    frame.location = location
    frame.rotation_euler = rotation
    if parent is not None:
        frame.parent = parent

    pin = make_curve_tube(
        f"{name}_Pin",
        [(-hw * 0.15, -thickness * 0.15, hh * 0.85), (-hw * 0.15, -thickness * 0.15, -hh * 0.85)],
        mat,
        col,
        thickness=thickness * 0.55,
    )
    pin.parent = frame
    prong = make_curve_tube(
        f"{name}_Prong",
        [(-hw * 0.15, -thickness * 0.4, 0.0), (hw * 0.82, -thickness * 0.55, 0.0)],
        mat,
        col,
        thickness=thickness * 0.48,
    )
    prong.parent = frame
    return frame


def build_hood_and_goggles(
    mats: dict[str, bpy.types.Material],
    head_root: bpy.types.Object,
    head_mesh: bpy.types.Object,
) -> dict[str, bpy.types.Object]:
    """Build the oversized embroidered violet hood with gold piping & BVH-seated explorer goggles."""
    col = get_or_create_collection("04_Hood_and_Goggles")

    deps = bpy.context.evaluated_depsgraph_get()
    head_bvh = BVHTree.FromObject(head_mesh, deps)

    # Signature face opening silhouette (head-local XZ):
    # Clean gothic-rounded arch over forehead, wide cheek framing around lilac locks,
    # tucked cleanly above the scarf/clasp at z = -0.320!
    ctrl_half = [
        (0.000, 0.365),
        (0.185, 0.342),
        (0.355, 0.258),
        (0.490, 0.105),
        (0.558, -0.060),
        (0.542, -0.195),
        (0.435, -0.285),
        (0.255, -0.312),
        (0.095, -0.322),
        (0.000, -0.326),
    ]
    ctrl = ctrl_half + [(-x, z) for x, z in reversed(ctrl_half[1:-1])]
    rail = _catmull_rom_closed(ctrl, subs=4)
    n_rail = len(rail)

    # Loft rings from front face opening (V=0) back over crown into draped rear cowl (V=1)
    hood_stations = [
        (-0.315, 0.99, 0.99, 0.000, 0.000),
        (-0.285, 1.03, 1.03, 0.016, 0.004),
        (-0.195, 1.08, 1.12, 0.058, 0.010),
        (-0.045, 1.11, 1.19, 0.092, 0.016),
        (0.130, 1.10, 1.21, 0.098, 0.022),
        (0.300, 1.03, 1.14, 0.080, 0.024),
        (0.440, 0.89, 0.98, 0.042, 0.020),
        (0.545, 0.68, 0.76, -0.012, 0.014),
        (0.615, 0.42, 0.46, -0.062, 0.008),
        (0.655, 0.18, 0.20, -0.092, 0.003),
        (0.670, 0.03, 0.03, -0.102, 0.000),
    ]

    verts_h: list[Vector] = []
    uvs_h: list[tuple[float, float]] = []
    rings_h: list[list[Vector]] = []

    # Shift rail index by half so U=0.0/1.0 seam sits at BOTTOM THROAT (hidden under scarf!)
    # and U=0.50 sits cleanly at the TOP-BACK CROWN -> 100% seamless back spiral embroidery!
    half_shift = n_rail // 2
    rail_uv = rail[half_shift:] + rail[:half_shift]

    for r_i, (depth, xs, zs, z_off, f_amp) in enumerate(hood_stations):
        v_coord = r_i / (len(hood_stations) - 1)
        ring: list[Vector] = []
        for j, xz in enumerate(rail_uv):
            u_coord = j / n_rail
            ang = (u_coord - 0.5) * 2.0 * pi
            drape = f_amp * (0.65 * sin(5.0 * ang + r_i * 0.35) + 0.35 * cos(9.0 * ang - r_i * 0.28))
            px = xz.x * (xs + drape)
            pz = xz.y * zs + z_off + drape * 0.6 * cos(ang)
            py = depth + 0.20 * (abs(xz.x) ** 1.5) * (1.0 - 0.65 * v_coord)
            if cos(ang) < -0.2 and v_coord > 0.25:
                pz -= 0.055 * (-cos(ang)) * sin(v_coord * pi)

            pt = Vector((px, py, pz))
            axis = Vector((0.0, pt.y * 0.45, 0.0))
            radial = pt - axis
            r_len = radial.length
            if r_len > 1e-4:
                hit, _, _, dist = head_bvh.ray_cast(axis, radial / r_len)
                min_clear = dist + (0.068 if r_i > 0 else 0.054)
                if hit is not None and r_len < min_clear:
                    pt = axis + (radial / r_len) * min_clear

            ring.append(pt)
            verts_h.append(pt)
            uvs_h.append((u_coord, 1.0 - v_coord))
        rings_h.append(ring)

    faces_h: list[tuple[int, ...]] = []
    for r_i in range(len(rings_h) - 1):
        for j in range(n_rail):
            jn = (j + 1) % n_rail
            faces_h.append((r_i * n_rail + j, r_i * n_rail + jn, (r_i + 1) * n_rail + jn, (r_i + 1) * n_rail + j))
    last_base = (len(rings_h) - 1) * n_rail
    faces_h.append(tuple(range(last_base, last_base + n_rail)))

    hood = make_mesh("M2_Hood_Velvet", verts_h, faces_h, mats["hood_velvet"], col, subdiv=2, uvs=uvs_h)
    hood.data.materials.append(mats["hood_lining"])
    solid = hood.modifiers.new("FabricThickness", "SOLIDIFY")
    solid.thickness = 0.022
    solid.offset = -1.0
    solid.material_offset = 1
    solid.material_offset_rim = 0
    hood.parent = head_root

    rim_pts = [p + Vector((0.0, -0.008, 0.0)) for p in rings_h[0][::2]]
    piping = make_curve_tube("M2_Hood_Gold_Piping", rim_pts, mats["gold_piping"], col, thickness=0.0170, cyclic=True)
    piping.parent = head_root

    bpy.context.view_layer.update()
    deps_h = bpy.context.evaluated_depsgraph_get()
    hood_bvh = BVHTree.FromObject(hood, deps_h)

    def _project_onto_hood(p_local: Vector, offset: float = 0.018) -> Vector:
        origin = Vector((0.0, 0.05, 0.05))
        d = p_local - origin
        if d.length < 1e-4:
            return p_local
        d_n = d.normalized()
        outer_start = origin + d_n * 1.4
        hit, _, _, _ = hood_bvh.ray_cast(outer_start, -d_n)
        if hit is not None:
            return hit + d_n * offset
        return p_local

    # --- Explorer Goggles seated 100% ON TOP OF the exterior hood crown! ---
    goggle_root = bpy.data.objects.new("M2_Goggles_Root", None)
    goggle_root.location = Vector((0.0, -0.165, 0.492))
    goggle_root.rotation_euler = Euler((math.radians(-42), 0.0, 0.0), "XYZ")
    col.objects.link(goggle_root)
    goggle_root.parent = head_root

    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        gx = side * 0.148
        gy = 0.036
        lens_rot = Euler((0.0, math.radians(-side * 17), math.radians(side * 18)), "XYZ")

        cup = bpy.data.objects.new(f"M2_Goggle_Cup_{lbl}", None)
        cup.location = Vector((gx, gy, 0.0))
        cup.rotation_euler = lens_rot
        col.objects.link(cup)
        cup.parent = goggle_root

        pad_pts = [(0.130 * cos(2 * pi * i / 32), 0.032, 0.130 * sin(2 * pi * i / 32)) for i in range(32)]
        pad = make_curve_tube(f"M2_Goggle_Pad_{lbl}", pad_pts, mats["leather_strap"], col, thickness=0.022, cyclic=True)
        pad.parent = cup

        barrel_secs = [
            (0.030, 0.136), (0.012, 0.140), (-0.015, 0.138),
            (-0.030, 0.130), (-0.032, 0.112), (-0.014, 0.110),
        ]
        b_rings = [
            [(rad * cos(2 * pi * i / 40), y_b, rad * sin(2 * pi * i / 40)) for i in range(40)]
            for y_b, rad in barrel_secs
        ]
        barrel = make_loft(f"M2_Goggle_BrassRim_{lbl}", b_rings, mats["gold_brass"], col, subdiv=1, cap_start=False, cap_end=False)
        barrel.parent = cup

        bezel_pts = [(0.123 * cos(2 * pi * i / 32), -0.028, 0.123 * sin(2 * pi * i / 32)) for i in range(32)]
        bezel = make_curve_tube(f"M2_Goggle_Bezel_{lbl}", bezel_pts, mats["gold_brass"], col, thickness=0.012, cyclic=True)
        bezel.parent = cup

        nu_l, nv_l = 32, 12
        l_verts: list[Vector] = []
        l_uvs: list[tuple[float, float]] = []
        for j in range(nv_l + 1):
            rf = j / nv_l
            for i in range(nu_l):
                th = 2 * pi * i / nu_l
                lx = 0.112 * rf * cos(th)
                lz = 0.112 * rf * sin(th)
                ly = -0.018 - 0.036 * max(0.0, 1.0 - rf * rf)
                l_verts.append(Vector((lx, ly, lz)))
                l_uvs.append((0.5 + 0.48 * rf * cos(th), 0.5 + 0.48 * rf * sin(th)))
        l_faces = [
            (j * nu_l + i, (j + 1) * nu_l + i, (j + 1) * nu_l + (i + 1) % nu_l, j * nu_l + (i + 1) % nu_l)
            for j in range(nv_l)
            for i in range(nu_l)
        ]
        lens = make_mesh(f"M2_Goggle_Lens_{lbl}", l_verts, l_faces, mats["goggle_lens"], col, subdiv=1, uvs=l_uvs)
        lens.parent = cup

    for z_br in (-0.026, 0.026):
        br = make_curve_tube(
            f"M2_Goggle_Bridge_{'T' if z_br > 0 else 'B'}",
            [(-0.045, 0.005, z_br), (0.0, -0.024, z_br + 0.008), (0.045, 0.005, z_br)],
            mats["gold_brass"],
            col,
            thickness=0.010,
        )
        br.parent = goggle_root
    bpy.ops.mesh.primitive_cube_add(size=0.044, location=(0.0, -0.014, 0.004))
    plate = bpy.context.object
    plate.name = "M2_Goggle_BridgePlate"
    plate.scale = (0.9, 0.35, 1.1)
    plate.data.materials.append(mats["gold_brass"])
    link_to(plate, col)
    plate.parent = goggle_root

    # Temple-anchored leather goggle straps terminating cleanly at the hood side seam (matches side.png & back.png — leaves back golden spiral 100% unobstructed!)
    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        raw_strap = [
            Vector((side * 0.275, -0.145, 0.445)),
            Vector((side * 0.385, -0.125, 0.365)),
            Vector((side * 0.485, -0.085, 0.245)),
            Vector((side * 0.545, -0.045, 0.135)),
        ]
        strap_pts = [_project_onto_hood(p, offset=0.012) for p in raw_strap]
        strap = make_curve_tube(f"M2_Goggle_Strap_{lbl}", strap_pts, mats["leather_strap"], col, thickness=0.020)
        strap.parent = head_root

        buckle_pos = _project_onto_hood(Vector((side * 0.405, -0.115, 0.345)), offset=0.022)
        _add_buckle(
            f"M2_Goggle_Buckle_{lbl}",
            buckle_pos,
            Euler((math.radians(-22), math.radians(-side * 36), math.radians(side * 64)), "XYZ"),
            width=0.072,
            height=0.052,
            thickness=0.0095,
            mat=mats["gold_brass"],
            col=col,
            parent=head_root,
        )

    return {"hood": hood, "goggle_root": goggle_root}


def build_cosmic_appendages(
    mats: dict[str, bpy.types.Material],
    head_root: bpy.types.Object,
) -> list[bpy.types.Object]:
    """Sculpt the 4 iconic translucent glowing cosmic nebula crescent lobes sweeping behind the hood.

    Compact, elegant hooked crescent fins (~85% sweep) with glowing golden-peach Fresnel edges
    and ultra-fine suspended cosmic stardust inside!
    """
    col = get_or_create_collection("06_Cosmic_Appendages_and_Torso")
    lobes: list[bpy.types.Object] = []

    lobe_specs = [
        # Lobe 0 — Top crown crescent
        (
            [
                Vector((-0.05, 0.14, 0.38)),
                Vector((-0.22, 0.34, 0.48)),
                Vector((-0.40, 0.54, 0.45)),
                Vector((-0.49, 0.66, 0.35)),
                Vector((-0.48, 0.68, 0.27)),
            ],
            [0.078, 0.115, 0.095, 0.048, 0.006],
            [0.052, 0.056, 0.044, 0.022, 0.005],
        ),
        # Lobe 1 — Upper-mid bold sweeping crescent
        (
            [
                Vector((-0.12, 0.22, 0.21)),
                Vector((-0.34, 0.42, 0.26)),
                Vector((-0.55, 0.64, 0.20)),
                Vector((-0.66, 0.76, 0.07)),
                Vector((-0.63, 0.77, -0.03)),
            ],
            [0.088, 0.128, 0.108, 0.054, 0.007],
            [0.056, 0.062, 0.048, 0.024, 0.005],
        ),
        # Lobe 2 — Largest signature central cosmic lobe
        (
            [
                Vector((-0.16, 0.26, 0.01)),
                Vector((-0.40, 0.47, 0.02)),
                Vector((-0.64, 0.70, -0.06)),
                Vector((-0.75, 0.84, -0.20)),
                Vector((-0.70, 0.83, -0.31)),
            ],
            [0.095, 0.138, 0.116, 0.058, 0.008],
            [0.062, 0.066, 0.052, 0.026, 0.006],
        ),
        # Lobe 3 — Lower curving cosmic fin behind pack
        (
            [
                Vector((-0.14, 0.26, -0.17)),
                Vector((-0.34, 0.44, -0.22)),
                Vector((-0.52, 0.62, -0.32)),
                Vector((-0.59, 0.70, -0.46)),
                Vector((-0.53, 0.68, -0.55)),
            ],
            [0.080, 0.114, 0.095, 0.048, 0.006],
            [0.052, 0.056, 0.044, 0.022, 0.005],
        ),
    ]

    rng = random.Random(1337)
    star_gold_v: list[Vector] = []
    star_gold_f: list[tuple[int, ...]] = []
    star_cyan_v: list[Vector] = []
    star_cyan_f: list[tuple[int, ...]] = []

    def _interp_spine(pts: list[Vector], vals: list[float], steps: int = 26) -> tuple[list[Vector], list[float]]:
        out_p: list[Vector] = []
        out_v: list[float] = []
        n = len(pts)
        for s in range(steps):
            t_all = s / (steps - 1) * (n - 1)
            idx = min(n - 2, int(t_all))
            u = t_all - idx
            p0 = pts[max(0, idx - 1)]
            p1 = pts[idx]
            p2 = pts[idx + 1]
            p3 = pts[min(n - 1, idx + 2)]
            u2, u3 = u * u, u * u * u
            pt = 0.5 * (
                2.0 * p1
                + (-p0 + p2) * u
                + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * u2
                + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * u3
            )
            val = vals[idx] * (1.0 - u) + vals[idx + 1] * u
            out_p.append(pt)
            out_v.append(val)
        return out_p, out_v

    for idx, (spine_ctrl, w_ctrl, t_ctrl) in enumerate(lobe_specs):
        spine, widths = _interp_spine(spine_ctrl, w_ctrl, steps=26)
        _, thicks = _interp_spine(spine_ctrl, t_ctrl, steps=26)

        rings: list[list[Vector]] = []
        n_ring = 24
        for s_i, (pt, w, th) in enumerate(zip(spine, widths, thicks)):
            if s_i == 0:
                tang = (spine[1] - spine[0]).normalized()
            elif s_i == len(spine) - 1:
                tang = (spine[-1] - spine[-2]).normalized()
            else:
                tang = (spine[s_i + 1] - spine[s_i - 1]).normalized()
            side_n = tang.cross(Vector((0.0, 0.0, 1.0)))
            if side_n.length < 1e-3:
                side_n = Vector((1.0, 0.0, 0.0))
            side_n.normalize()
            up_n = side_n.cross(tang).normalized()

            ring = []
            for k in range(n_ring):
                ang = 2.0 * pi * k / n_ring
                ca, sa = cos(ang), sin(ang)
                r_up = w * sa
                r_side = th * ca * (0.76 + 0.24 * (1.0 - sa * sa))
                ring.append(pt + up_n * r_up + side_n * r_side)
            rings.append(ring)

            # Ultra-fine delicate cosmic stardust pinpoints suspended inside each translucent lobe
            if 2 <= s_i <= len(spine) - 3:
                for _ in range(3):
                    ru = rng.uniform(-0.56, 0.56) * w
                    rs = rng.uniform(-0.45, 0.45) * th
                    sp = pt + up_n * ru + side_n * rs
                    srad = rng.uniform(0.0018, 0.0042)
                    target_v, target_f = (star_gold_v, star_gold_f) if rng.random() < 0.65 else (star_cyan_v, star_cyan_f)
                    bi = len(target_v)
                    target_v.extend([
                        sp + Vector((0, 0, srad)), sp + Vector((0, 0, -srad)),
                        sp + Vector((srad, 0, 0)), sp + Vector((-srad, 0, 0)),
                        sp + Vector((0, srad, 0)), sp + Vector((0, -srad, 0)),
                    ])
                    target_f.extend([
                        (bi, bi + 2, bi + 4), (bi, bi + 4, bi + 3),
                        (bi, bi + 3, bi + 5), (bi, bi + 5, bi + 2),
                        (bi + 1, bi + 4, bi + 2), (bi + 1, bi + 3, bi + 4),
                        (bi + 1, bi + 5, bi + 3), (bi + 1, bi + 2, bi + 5),
                    ])

        lobe_ob = make_loft(f"M2_Cosmic_Appendage_{idx}", rings, mats["cosmic_appendage"], col, subdiv=2)
        lobe_ob.visible_shadow = False
        lobe_ob.parent = head_root
        lobes.append(lobe_ob)

    for s_name, sv, sf, smat in [
        ("M2_Appendage_Stars_Gold", star_gold_v, star_gold_f, mats["star_spark"]),
        ("M2_Appendage_Stars_Cyan", star_cyan_v, star_cyan_f, mats["star_cyan"]),
    ]:
        sob = make_mesh(s_name, sv, sf, smat, col)
        sob.visible_shadow = False
        sob.parent = head_root

    return lobes


def build_scarf_clasp_and_cloak(
    mats: dict[str, bpy.types.Material],
) -> dict[str, bpy.types.Object]:
    """Build the sculpted pleated terracotta scarf, circular 8-point celestial compass clasp,
    and split embroidered flared cosmic cloak draping smoothly over the shoulders."""
    col = get_or_create_collection("05_Cloak_and_Scarf")

    n_sc_u = 64
    n_sc_v = 14
    sc_verts: list[Vector] = []
    for j in range(n_sc_v):
        v = j / (n_sc_v - 1)
        for i in range(n_sc_u):
            th = 2.0 * pi * i / n_sc_u
            st, ct = sin(th), cos(th)
            front_pinch = max(0.0, ct) ** 2.6
            height_span = 0.165 * (1.0 - 0.54 * front_pinch)
            z_top = 1.072 - 0.042 * front_pinch
            pleat = 0.015 * sin(v * 3.0 * pi + abs(st) * 2.4) * (1.0 - 0.35 * front_pinch)
            pz = z_top - v * height_span - 0.032 * abs(st) * v

            rx = 0.295 + 0.135 * (v ** 0.85) + pleat
            ry_f = 0.295 + 0.055 * sin(v * pi) + pleat * 0.8
            ry_b = 0.275 + 0.095 * (v ** 0.9) + pleat
            ry = ry_f if ct >= 0 else ry_b

            px = rx * st
            py = 0.015 - ry * ct
            sc_verts.append(Vector((px, py, pz)))

    sc_faces = [
        (j * n_sc_u + i, (j + 1) * n_sc_u + i, (j + 1) * n_sc_u + (i + 1) % n_sc_u, j * n_sc_u + (i + 1) % n_sc_u)
        for j in range(n_sc_v - 1)
        for i in range(n_sc_u)
    ]
    scarf = make_mesh("M2_Scarf_PleatedShawl", sc_verts, sc_faces, mats["scarf_rust"], col, subdiv=2)
    sol_sc = scarf.modifiers.new("ScarfThickness", "SOLIDIFY")
    sol_sc.thickness = 0.024
    sol_sc.offset = -1.0

    clasp_loc = Vector((0.0, -0.358, 0.992))
    clasp_rot = Euler((math.radians(82), 0.0, 0.0), "XYZ")
    clasp_root = bpy.data.objects.new("M2_Compass_Clasp_Root", None)
    clasp_root.location = clasp_loc
    clasp_root.rotation_euler = clasp_rot
    col.objects.link(clasp_root)

    r_clasp = 0.074
    ring_pts = [(r_clasp * cos(2 * pi * i / 36), r_clasp * sin(2 * pi * i / 36), 0.0) for i in range(36)]
    clasp_ring = make_curve_tube("M2_Clasp_GoldRing", ring_pts, mats["gold_brass"], col, thickness=0.0145, cyclic=True)
    clasp_ring.parent = clasp_root

    bpy.ops.mesh.primitive_cylinder_add(vertices=36, radius=r_clasp * 0.92, depth=0.014, location=(0.0, 0.0, -0.004))
    disc = bpy.context.object
    disc.name = "M2_Clasp_Disc"
    disc.data.materials.append(mats["clasp_enamel"])
    for p in disc.data.polygons:
        p.use_smooth = True
    link_to(disc, col)
    disc.parent = clasp_root

    star_v = [Vector((0.0, 0.0, 0.022))]
    star_f: list[tuple[int, ...]] = []
    n_pts_s = 16
    for k in range(n_pts_s):
        ang = k * 2.0 * pi / n_pts_s
        if k % 4 == 0:
            rad_s = r_clasp * 0.88
        elif k % 2 == 0:
            rad_s = r_clasp * 0.62
        else:
            rad_s = r_clasp * 0.22
        star_v.append(Vector((rad_s * cos(ang), rad_s * sin(ang), 0.004)))
    for k in range(n_pts_s):
        kn = (k + 1) % n_pts_s
        star_f.append((0, 1 + k, 1 + kn))
    star_ob = make_mesh("M2_Clasp_CompassStar", star_v, star_f, mats["gold_brass"], col)
    star_ob.parent = clasp_root

    # --- Split Flared Embroidered Cosmic Cloak (wide shoulders draping over upper arms!) ---
    n_u = 64
    n_v = 18
    verts_c: list[Vector] = []
    uvs_c: list[tuple[float, float]] = []
    grid_c: list[list[Vector]] = []

    for j in range(n_v):
        v = j / (n_v - 1)
        z_base = 0.955 - v * 0.685
        # Slightly wider inverted-V around belly & hands while covering shoulders cleanly!
        open_half_ang = math.radians(10.0 + 48.0 * (v ** 0.78))
        rx_c = 0.355 + 0.285 * (v ** 1.15)
        ry_f = 0.285 + 0.165 * (v ** 1.15)
        ry_b = 0.270 + 0.245 * (v ** 1.18)

        row_c: list[Vector] = []
        for i in range(n_u):
            u = i / (n_u - 1)
            theta = open_half_ang + u * (2.0 * pi - 2.0 * open_half_ang)
            st, ct = sin(theta), cos(theta)

            wave = (0.036 * sin(5.0 * theta) + 0.020 * cos(8.0 * theta + 0.5)) * (v ** 1.6)
            z_lift = 0.052 * max(0.0, ct) * (v ** 1.4) + 0.018 * sin(6.0 * theta) * (v ** 1.8)

            rx_eff = rx_c + wave
            ry_eff = (ry_f if ct >= 0 else ry_b) + wave
            px = rx_eff * st
            py = 0.015 - ry_eff * ct
            pz = z_base + z_lift

            edge_dist = min(u, 1.0 - u)
            if edge_dist < 0.14:
                curl = (1.0 - edge_dist / 0.14) ** 2
                px += (0.044 if u < 0.5 else -0.044) * curl * (v ** 1.3)
                py -= 0.024 * curl * (v ** 1.4)

            pt = Vector((px, py, pz))
            row_c.append(pt)
            verts_c.append(pt)
            uvs_c.append((u, 1.0 - v))
        grid_c.append(row_c)

    faces_c = [
        (j * n_u + i, (j + 1) * n_u + i, (j + 1) * n_u + i + 1, j * n_u + i + 1)
        for j in range(n_v - 1)
        for i in range(n_u - 1)
    ]
    cloak = make_mesh("M2_Cosmic_Cloak", verts_c, faces_c, mats["cloak_velvet"], col, subdiv=2, uvs=uvs_c)
    cloak.data.materials.append(mats["cloak_lining"])
    sol_c = cloak.modifiers.new("CloakThickness", "SOLIDIFY")
    sol_c.thickness = 0.018
    sol_c.offset = -1.0
    sol_c.material_offset = 1
    sol_c.material_offset_rim = 0

    trim_pts = (
        [grid_c[j][0] for j in range(n_v)]
        + [grid_c[-1][i] for i in range(1, n_u - 1)]
        + [grid_c[j][-1] for j in range(n_v - 1, -1, -1)]
    )
    make_curve_tube("M2_Cloak_GoldTrim", trim_pts[::2], mats["gold_piping"], col, thickness=0.0145)

    return {"scarf": scarf, "clasp_root": clasp_root, "cloak": cloak}


def build_boots(mats: dict[str, bpy.types.Material], robot: bool = False) -> list[bpy.types.Object]:
    """Build chunky grounded brown leather explorer boots with wide treaded soles,
    smooth bulbous stitched toe caps, ankle straps, golden buckles and plush cream fleece cuffs
    (or mechanical ceramic/gold collars & amber heel LEDs in robot mode)."""
    col = get_or_create_collection("07_Boots")
    boots: list[bpy.types.Object] = []

    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        b_root = bpy.data.objects.new(f"M2_Boot_Root_{lbl}", None)
        b_root.location = Vector((side * 0.185, -0.025, 0.0))
        b_root.rotation_euler = Euler((0.0, 0.0, math.radians(-side * 8.0)), "XYZ")
        col.objects.link(b_root)

        def _boot_ring(z: float, cy: float, rx: float, ry_f: float, ry_b: float, n: int = 36, tread: float = 0.0) -> list[Vector]:
            pts = []
            for i in range(n):
                th = 2.0 * pi * i / n
                st, ct = sin(th), cos(th)
                ry = ry_f if ct >= 0 else ry_b
                notch = tread * (1.0 if (i % 3 == 0) else 0.0)
                pts.append(Vector(((rx - notch) * st, cy - (ry - notch) * ct, z)))
            return pts

        # 1. Wide Flat-Bottomed Chunky Treaded Lug Sole (Z = 0.00..0.072, wider than upper -> ZERO pinch!)
        sole_rings = [
            _boot_ring(0.000, -0.025, 0.152, 0.228, 0.168, tread=0.010),
            _boot_ring(0.022, -0.025, 0.158, 0.236, 0.174, tread=0.010),
            _boot_ring(0.045, -0.025, 0.158, 0.236, 0.174, tread=0.000),
            _boot_ring(0.072, -0.024, 0.156, 0.232, 0.170, tread=0.000),
        ]
        sole = make_loft(f"M2_Boot_Sole_{lbl}", sole_rings, mats["leather_sole"], col, subdiv=1)
        sole.parent = b_root

        # 2. Smooth Bulbous Stitched Leather Boot Upper seated cleanly INSIDE the sole welt!
        upper_rings = [
            _boot_ring(0.056, -0.022, 0.144, 0.218, 0.158),
            _boot_ring(0.115, -0.022, 0.148, 0.220, 0.156),
            _boot_ring(0.168, -0.010, 0.142, 0.185, 0.148),
            _boot_ring(0.220, 0.005, 0.136, 0.148, 0.144),
            _boot_ring(0.278, 0.008, 0.140, 0.146, 0.144),
        ]
        upper = make_loft(f"M2_Boot_Upper_{lbl}", upper_rings, mats["leather_boot"], col, subdiv=2)
        upper.parent = b_root

        # 3. Wide Dark Leather Ankle Strap + Chunky Front Golden Buckle (legs-boots.png!)
        strap_rings = [
            _boot_ring(0.188, 0.002, 0.146, 0.164, 0.152),
            _boot_ring(0.214, 0.004, 0.150, 0.168, 0.154),
            _boot_ring(0.250, 0.006, 0.148, 0.164, 0.152),
            _boot_ring(0.264, 0.006, 0.144, 0.158, 0.148),
        ]
        b_strap = make_loft(f"M2_Boot_Strap_{lbl}", strap_rings, mats["leather_strap"], col, subdiv=1, cap_start=False, cap_end=False)
        b_strap.parent = b_root

        _add_buckle(
            f"M2_Boot_Buckle_{lbl}",
            Vector((0.0, -0.168, 0.226)),
            Euler((math.radians(-10), 0.0, 0.0), "XYZ"),
            width=0.108,
            height=0.078,
            thickness=0.0135,
            mat=mats["gold_brass"],
            col=col,
            parent=b_root,
        )

        # 4. Mechanical Ceramic/Gold Ankle Collar + Heel LED (robot) OR Plush Fleece Cuff (organic)
        if robot:
            from .robot_parts import build_robot_boot_hardware

            build_robot_boot_hardware(lbl, side, b_root, mats, col)
        else:
            cuff_pts = [
                (
                    0.144 * sin(2 * pi * i / 32),
                    0.008 - 0.148 * cos(2 * pi * i / 32),
                    0.298 + 0.008 * sin(6 * pi * i / 32),
                )
                for i in range(32)
            ]
            cuff = make_curve_tube(f"M2_Boot_FleeceCuff_{lbl}", cuff_pts, mats["boot_fleece"], col, thickness=0.044, cyclic=True)
            cuff.parent = b_root
        boots.append(b_root)

    return boots


def build_backpack_scrolls_and_lantern(
    mats: dict[str, bpy.types.Material],
) -> dict[str, bpy.types.Object]:
    """Build the stitched leather explorer backpack cleanly outside the cloak, rolled star-map,
    plum bedroll, buckled straps, and hanging glowing golden star lantern."""
    col = get_or_create_collection("08_Pack_and_Lantern")

    pack_root = bpy.data.objects.new("M2_Backpack_Root", None)
    # Positioned cleanly outside the back of the cloak with ZERO clipping!
    pack_root.location = Vector((0.0, 0.445, 0.725))
    pack_root.rotation_euler = Euler((math.radians(-14), 0.0, 0.0), "XYZ")
    col.objects.link(pack_root)

    def _rect_oval_ring(z: float, w: float, d: float, cy: float = 0.0, n: int = 36) -> list[Vector]:
        pts = []
        for i in range(n):
            th = 2.0 * pi * i / n
            ct, st = cos(th), sin(th)
            sx = math.copysign(abs(ct) ** 0.72, ct) * w
            sy = cy + math.copysign(abs(st) ** 0.78, st) * d
            pts.append(Vector((sx, sy, z)))
        return pts

    pack_rings = [
        _rect_oval_ring(-0.205, 0.165, 0.095),
        _rect_oval_ring(-0.165, 0.215, 0.132),
        _rect_oval_ring(-0.060, 0.235, 0.148),
        _rect_oval_ring(0.060, 0.228, 0.142),
        _rect_oval_ring(0.155, 0.205, 0.125),
        _rect_oval_ring(0.195, 0.155, 0.090),
    ]
    pack_body = make_loft("M2_Backpack_Body", pack_rings, mats["leather_pack"], col, subdiv=2)
    pack_body.parent = pack_root

    flap_rings = [
        _rect_oval_ring(0.190, 0.195, 0.115, cy=0.015),
        _rect_oval_ring(0.145, 0.235, 0.148, cy=0.028),
        _rect_oval_ring(0.065, 0.242, 0.156, cy=0.036),
        _rect_oval_ring(0.015, 0.228, 0.145, cy=0.032),
    ]
    flap = make_loft("M2_Backpack_Flap", flap_rings, mats["leather_pack"], col, subdiv=2)
    flap.parent = pack_root

    pouch_rings = [
        _rect_oval_ring(-0.14, 0.055, 0.068, cy=0.0),
        _rect_oval_ring(-0.06, 0.068, 0.082, cy=0.0),
        _rect_oval_ring(0.04, 0.064, 0.076, cy=0.0),
        _rect_oval_ring(0.08, 0.048, 0.058, cy=0.0),
    ]
    pouch = make_loft("M2_Backpack_SidePouch", pouch_rings, mats["leather_pack"], col, subdiv=2)
    pouch.location = Vector((0.235, 0.0, -0.02))
    pouch.parent = pack_root

    for sx in (-0.11, 0.11):
        lbl = "L" if sx > 0 else "R"
        s_pts = [
            (sx, 0.08, 0.20),
            (sx, 0.155, 0.16),
            (sx, 0.188, 0.06),
            (sx, 0.172, -0.06),
            (sx, 0.152, -0.165),
        ]
        st_ob = make_curve_tube(f"M2_Backpack_Strap_{lbl}", s_pts, mats["leather_strap"], col, thickness=0.020)
        st_ob.parent = pack_root

        _add_buckle(
            f"M2_Backpack_Buckle_{lbl}",
            Vector((sx, 0.184, -0.025)),
            Euler((math.radians(96), 0.0, math.radians(180)), "XYZ"),
            width=0.062,
            height=0.054,
            thickness=0.0085,
            mat=mats["gold_brass"],
            col=col,
            parent=pack_root,
        )

    for side in (-1, 1):
        lbl = "L" if side > 0 else "R"
        sh_pts = [
            (side * 0.17, 0.02, 0.17),
            (side * 0.26, -0.14, 0.21),
            (side * 0.30, -0.32, 0.20),
            (side * 0.24, -0.40, 0.15),
        ]
        sh = make_curve_tube(f"M2_Backpack_ShoulderStrap_{lbl}", sh_pts, mats["leather_strap"], col, thickness=0.020)
        sh.parent = pack_root

    # Rolled Dark-Plum Bedroll across the top of the pack
    bed_rings = [
        [(0.072 * cos(2 * pi * i / 32), x_b, 0.072 * sin(2 * pi * i / 32)) for i in range(32)]
        for x_b in (-0.21, -0.16, -0.06, 0.06, 0.16, 0.21)
    ]
    bed_rings_x = [[Vector((y_v, x_v, z_v)) for x_v, y_v, z_v in r] for r in bed_rings]
    bedroll = make_loft("M2_Backpack_Bedroll", bed_rings_x, mats["bedroll"], col, subdiv=2)
    bedroll.location = Vector((0.02, 0.03, 0.225))
    bedroll.parent = pack_root

    for bx in (-0.11, 0.11):
        cinch = make_curve_tube(
            f"M2_Bedroll_Cinch_{'L' if bx > 0 else 'R'}",
            [(bx, 0.03 + 0.078 * cos(2 * pi * i / 24), 0.225 + 0.078 * sin(2 * pi * i / 24)) for i in range(24)],
            mats["leather_strap"],
            col,
            thickness=0.011,
            cyclic=True,
        )
        cinch.parent = pack_root

    # Spiral-Rolled Parchment Star-Map sticking diagonally out of the right side (-X)!
    n_sp = 54
    n_len = 12
    p_verts: list[Vector] = []
    p_uvs: list[tuple[float, float]] = []
    for j in range(n_len):
        v_p = j / (n_len - 1)
        z_p = -0.14 + v_p * 0.28
        for i in range(n_sp):
            u_p = i / (n_sp - 1)
            ang = u_p * 2.45 * 2.0 * pi
            rad = 0.022 + 0.040 * u_p
            p_verts.append(Vector((rad * cos(ang), rad * sin(ang), z_p)))
            p_uvs.append((u_p, v_p))
    p_faces = [
        (j * n_sp + i, j * n_sp + i + 1, (j + 1) * n_sp + i + 1, (j + 1) * n_sp + i)
        for j in range(n_len - 1)
        for i in range(n_sp - 1)
    ]
    scroll = make_mesh("M2_Rolled_StarMap", p_verts, p_faces, mats["parchment"], col, subdiv=1, uvs=p_uvs)
    sol_p = scroll.modifiers.new("PaperThickness", "SOLIDIFY")
    sol_p.thickness = 0.0045
    scroll.location = Vector((-0.245, -0.025, 0.225))
    scroll.rotation_euler = Euler((math.radians(-18), math.radians(-38), math.radians(15)), "XYZ")
    scroll.parent = pack_root

    # --- 4. Hanging Glowing Golden Star Lantern (100% OUTSIDE cloak on character's right, -X!) ---
    lan_root = bpy.data.objects.new("M2_Star_Lantern_Root", None)
    lan_root.location = Vector((-0.520, 0.165, 0.560))
    lan_root.rotation_euler = Euler((math.radians(4), math.radians(-10), 0.0), "XYZ")
    col.objects.link(lan_root)

    make_curve_tube(
        "M2_Lantern_HangStrap",
        [(-0.22, 0.42, 0.84), (-0.42, 0.30, 0.78), (-0.51, 0.18, 0.71)],
        mats["leather_strap"],
        col,
        thickness=0.015,
    )

    bail_pts = [(0.044 * cos(2 * pi * i / 28), 0.0, 0.145 + 0.044 * sin(2 * pi * i / 28)) for i in range(28)]
    bail = make_curve_tube("M2_Lantern_BailRing", bail_pts, mats["gold_brass"], col, thickness=0.0085, cyclic=True)
    bail.parent = lan_root

    cap_secs = [
        (0.135, 0.016), (0.125, 0.028), (0.105, 0.032),
        (0.088, 0.068), (0.068, 0.098), (0.054, 0.106), (0.048, 0.092),
    ]
    cap_rings = [[(r * cos(2 * pi * i / 32), r * sin(2 * pi * i / 32), z) for i in range(32)] for z, r in cap_secs]
    cap = make_loft("M2_Lantern_BrassCap", cap_rings, mats["gold_brass"], col, subdiv=1)
    cap.parent = lan_root

    base_secs = [
        (-0.125, 0.056), (-0.118, 0.082), (-0.102, 0.094),
        (-0.084, 0.098), (-0.072, 0.086),
    ]
    base_rings = [[(r * cos(2 * pi * i / 32), r * sin(2 * pi * i / 32), z) for i in range(32)] for z, r in base_secs]
    l_base = make_loft("M2_Lantern_BrassBase", base_rings, mats["gold_brass"], col, subdiv=1)
    l_base.parent = lan_root

    glass_secs = [
        (-0.075, 0.076), (-0.045, 0.095), (-0.010, 0.100),
        (0.025, 0.092), (0.055, 0.074),
    ]
    g_rings = [[(r * cos(2 * pi * i / 32), r * sin(2 * pi * i / 32), z) for i in range(32)] for z, r in glass_secs]
    l_glass = make_loft("M2_Lantern_GlassGlobe", g_rings, mats["lantern_glass"], col, subdiv=1)
    l_glass.visible_shadow = False
    l_glass.parent = lan_root

    for k in range(4):
        ang = k * pi * 0.5 + pi * 0.25
        ca, sa = cos(ang), sin(ang)
        rib_pts = [
            (0.092 * ca, 0.092 * sa, 0.056),
            (0.106 * ca, 0.106 * sa, 0.015),
            (0.108 * ca, 0.108 * sa, -0.025),
            (0.092 * ca, 0.092 * sa, -0.082),
        ]
        rib = make_curve_tube(f"M2_Lantern_CageRib_{k}", rib_pts, mats["gold_brass"], col, thickness=0.008)
        rib.parent = lan_root

    sv = [Vector((0.0, -0.026, -0.010)), Vector((0.0, 0.026, -0.010))]
    sf: list[tuple[int, ...]] = []
    for k in range(10):
        ang = pi * 0.5 + k * 2.0 * pi / 10.0
        rad_st = 0.054 if k % 2 == 0 else 0.022
        sv.append(Vector((rad_st * cos(ang), 0.0, -0.010 + rad_st * sin(ang))))
    for k in range(10):
        kn = (k + 1) % 10
        sf.append((0, 2 + k, 2 + kn))
        sf.append((1, 2 + kn, 2 + k))
    l_star = make_mesh("M2_Lantern_InnerStar", sv, sf, mats["lantern_star"], col)
    l_star.visible_shadow = False
    l_star.parent = lan_root

    pt_data = bpy.data.lights.new("M2_Lantern_Light", "POINT")
    pt_data.energy = 16.0
    pt_data.color = (1.0, 0.68, 0.22)
    pt_data.shadow_soft_size = 0.06
    pt_ob = bpy.data.objects.new("M2_Lantern_Light", pt_data)
    pt_ob.location = Vector((0.0, 0.0, -0.010))
    col.objects.link(pt_ob)
    pt_ob.parent = lan_root

    return {"pack_root": pack_root, "lantern_root": lan_root, "lantern_light": pt_ob}


def build_hero_discovery_orb(mats: dict[str, bpy.types.Material]) -> bpy.types.Object:
    """Build the floating miniature cosmic discovery planetoid for the Cinematic Hero shot."""
    col = get_or_create_collection("09_Hero_Props")
    orb_root = bpy.data.objects.new("M2_Hero_Discovery_Orb_Root", None)
    orb_root.location = Vector((0.76, -0.34, 1.58))
    col.objects.link(orb_root)

    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=0.115, location=(0, 0, 0))
    sphere = bpy.context.object
    sphere.name = "M2_Hero_Orb_Core"
    sphere.data.materials.append(mats["hero_orb_core"])
    for p in sphere.data.polygons:
        p.use_smooth = True
    link_to(sphere, col)
    sphere.parent = orb_root

    for idx, (rx, ry, rot_e) in enumerate([
        (0.24, 0.20, Euler((math.radians(66), math.radians(-22), math.radians(15)), "XYZ")),
        (0.18, 0.16, Euler((math.radians(78), math.radians(32), math.radians(-25)), "XYZ")),
    ]):
        r_pts = [(rx * cos(2 * pi * i / 48), ry * sin(2 * pi * i / 48), 0.0) for i in range(48)]
        ring = make_curve_tube(f"M2_Hero_Orb_Ring_{idx}", r_pts, mats["hero_orb_ring"], col, thickness=0.0055, cyclic=True)
        ring.rotation_euler = rot_e
        ring.parent = orb_root

    rng = random.Random(999)
    sv: list[Vector] = []
    sf: list[tuple[int, ...]] = []
    for _ in range(36):
        th = rng.uniform(0, 2 * pi)
        ph = rng.uniform(-0.8, 0.8)
        rr = rng.uniform(0.15, 0.34)
        p = Vector((rr * cos(th) * cos(ph), rr * sin(th) * cos(ph), rr * sin(ph)))
        sr = rng.uniform(0.004, 0.011)
        bi = len(sv)
        sv.extend([
            p + Vector((0, 0, sr)), p + Vector((0, 0, -sr)),
            p + Vector((sr, 0, 0)), p + Vector((-sr, 0, 0)),
            p + Vector((0, sr, 0)), p + Vector((0, -sr, 0)),
        ])
        sf.extend([
            (bi, bi + 2, bi + 4), (bi, bi + 4, bi + 3),
            (bi, bi + 3, bi + 5), (bi, bi + 5, bi + 2),
            (bi + 1, bi + 4, bi + 2), (bi + 1, bi + 3, bi + 4),
            (bi + 1, bi + 5, bi + 3), (bi + 1, bi + 2, bi + 5),
        ])
    motes = make_mesh("M2_Hero_Orb_Motes", sv, sf, mats["star_spark"], col)
    motes.visible_shadow = False
    motes.parent = orb_root

    lt = bpy.data.lights.new("M2_Hero_Orb_Light", "POINT")
    lt.energy = 65.0
    lt.color = (1.0, 0.74, 0.36)
    lt.shadow_soft_size = 0.14
    lt_ob = bpy.data.objects.new("M2_Hero_Orb_Light", lt)
    col.objects.link(lt_ob)
    lt_ob.parent = orb_root

    return orb_root
