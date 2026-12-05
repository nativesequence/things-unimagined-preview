"""Authoritative Phase 1 anatomy for MOTE M2 — The Explorer.

Canonical coordinate space:
  - Ground (boot sole plane): Z = 0.0
  - Facing direction: -Y (front), +Y (back)
  - Character left: +X (viewer right in front view), character right: -X (viewer left)
  - Dressed total height: ~2.00 m
"""
from __future__ import annotations

from bisect import bisect_left
from itertools import accumulate
import math
from math import atan2, cos, exp, pi, sin, sqrt
import random
import bpy
from mathutils import Euler, Matrix, Vector

HEAD_CENTER = Vector((0.0, -0.02, 1.38))


def get_or_create_collection(name: str, parent: bpy.types.Collection | None = None) -> bpy.types.Collection:
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        (parent or bpy.context.scene.collection).children.link(col)
    return col


def link_to(ob: bpy.types.Object, col: bpy.types.Collection) -> bpy.types.Object:
    for c in list(ob.users_collection):
        c.objects.unlink(ob)
    col.objects.link(ob)
    return ob


def make_mesh(
    name: str,
    verts: list[Vector | tuple[float, float, float]],
    faces: list[tuple[int, ...] | list[int]],
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    subdiv: int = 0,
    uvs: list[tuple[float, float]] | None = None,
) -> bpy.types.Object:
    data = bpy.data.meshes.new(name)
    data.from_pydata([tuple(v) for v in verts], [], faces)
    data.update()
    if uvs is not None:
        uv_layer = data.uv_layers.new(name="UVMap")
        for poly in data.polygons:
            for li in poly.loop_indices:
                vi = data.loops[li].vertex_index
                uv_layer.data[li].uv = uvs[vi]
    ob = bpy.data.objects.new(name, data)
    col.objects.link(ob)
    ob.data.materials.append(mat)
    for p in data.polygons:
        p.use_smooth = True
    if subdiv > 0:
        mod = ob.modifiers.new("Subsurf", "SUBSURF")
        mod.levels = subdiv
        mod.render_levels = subdiv
    return ob


def make_loft(
    name: str,
    rings: list[list[Vector | tuple[float, float, float]]],
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    subdiv: int = 2,
    cap_start: bool = True,
    cap_end: bool = True,
    uv_wrap: bool = True,
) -> bpy.types.Object:
    n_rings = len(rings)
    n_seg = len(rings[0])
    verts: list[tuple[float, float, float]] = []
    uvs: list[tuple[float, float]] = []
    for r_idx, ring in enumerate(rings):
        v_coord = r_idx / max(1, n_rings - 1)
        for s_idx, pt in enumerate(ring):
            verts.append(tuple(pt))
            uvs.append((s_idx / n_seg, v_coord))
    faces: list[tuple[int, ...]] = []
    for r_idx in range(n_rings - 1):
        for s_idx in range(n_seg):
            s_next = (s_idx + 1) % n_seg if uv_wrap else min(s_idx + 1, n_seg - 1)
            if not uv_wrap and s_idx == n_seg - 1:
                continue
            a = r_idx * n_seg + s_idx
            b = r_idx * n_seg + s_next
            c = (r_idx + 1) * n_seg + s_next
            d = (r_idx + 1) * n_seg + s_idx
            faces.append((a, b, c, d))
    if cap_start and uv_wrap:
        faces.append(tuple(reversed(range(n_seg))))
    if cap_end and uv_wrap:
        faces.append(tuple(range((n_rings - 1) * n_seg, n_rings * n_seg)))
    return make_mesh(name, verts, faces, mat, col, subdiv=subdiv, uvs=uvs)


def make_curve_tube(
    name: str,
    coords: list[Vector | tuple[float, float, float]],
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    thickness: float,
    radii: list[float] | None = None,
    cyclic: bool = False,
    bevel_res: int = 4,
) -> bpy.types.Object:
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.resolution_u = 12
    data.bevel_depth = thickness
    data.bevel_resolution = bevel_res
    data.use_fill_caps = not cyclic
    spline = data.splines.new("BEZIER")
    spline.bezier_points.add(len(coords) - 1)
    for i, (bp, pt) in enumerate(zip(spline.bezier_points, coords)):
        bp.co = pt
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"
        if radii is not None:
            bp.radius = radii[i]
    spline.use_cyclic_u = cyclic
    ob = bpy.data.objects.new(name, data)
    col.objects.link(ob)
    data.materials.append(mat)
    return ob


# ---------------------------------------------------------------------------
# Head & Facial Surface Mathematics (Head-local coordinates centered at origin)
# ---------------------------------------------------------------------------
# Wide, soft, low-cheek mochi-bun silhouette matching face.png & front.png:
#   Width ~ 0.91 (rx=0.455), Height ~ 0.65 (top +0.345, chin -0.305), Depth ~ 0.77.
RX_HEAD = 0.455
RY_HEAD = 0.385
RZ_TOP = 0.345
RZ_BOT = 0.300


def cranium_local(u: float, v: float) -> Vector:
    """Analytic continuous cranium with plump low cheeks, soft forehead, shallow chin & tiny button nose.

    u in [-pi, pi]: u=0 is front (-Y), u=+-pi/2 is sides (+-X), u=+-pi is back (+Y).
    v in [-pi/2, pi/2]: v=+pi/2 is crown (+Z), v=-pi/2 is chin/base (-Z).
    """
    h = sin(v)
    r_cos = max(0.0, cos(v))
    # Fuller horizontal profile low on the cheeks (h ~ -0.25) and gentle taper at forehead
    cheek_widen = 1.0 + 0.085 * exp(-((h + 0.24) / 0.42) ** 2) - 0.105 * max(0.0, h) ** 1.4
    r = (r_cos ** 0.82) * cheek_widen

    x = RX_HEAD * r * sin(u)
    z = (RZ_TOP if h >= 0 else RZ_BOT) * h
    # Tuck the lower chin softly upward so it stays shallow & adorable like M2
    if h < 0:
        z += 0.042 * (h * h)

    front = max(0.0, cos(u))
    y = -RY_HEAD * (r_cos ** 0.84) * cos(u)

    def relief(cx: float, cz: float, sx: float, sz: float) -> float:
        return exp(-((abs(x) - cx) / sx) ** 2 - ((z - cz) / sz) ** 2)

    # Plump baby cheek mounds (broadest below eye center, sweeping softly into muzzle)
    cheek_pad = 0.072 * relief(0.245, -0.078, 0.168, 0.118)
    # Soft rounded muzzle cushion around nose & mouth
    muzzle = 0.048 * relief(0.0, -0.092, 0.180, 0.112)
    # Gentle forehead fullness above eyes
    forehead = 0.022 * relief(0.0, 0.185, 0.25, 0.11)
    # Soft tiny round peach button nose (never pointy in side profile!)
    nose_bridge = 0.012 * relief(0.0, -0.016, 0.068, 0.056)
    nose_tip = 0.025 * relief(0.0, -0.046, 0.058, 0.042)
    # Soft brow ridge cushion
    brow_pad = 0.014 * relief(0.165, 0.165, 0.115, 0.052)
    # Slight orbital recess around eyes so lids sit naturally
    orbit_cup = -0.014 * relief(0.178, 0.025, 0.115, 0.105)

    y -= front * (cheek_pad + muzzle + forehead + nose_bridge + nose_tip + brow_pad + orbit_cup)
    return Vector((x, y, z))


def cranium_at_xz(x: float, z: float) -> Vector:
    """Invert (x, z) onto the front facial surface."""
    if z >= 0.0:
        h = min(0.999, z / RZ_TOP)
    else:
        disc = RZ_BOT * RZ_BOT + 4.0 * 0.042 * z
        h = max(-0.999, (-RZ_BOT + sqrt(max(0.0, disc))) / (2.0 * 0.042))
    v = math.asin(max(-0.999, min(0.999, h)))
    r_cos = max(1e-4, cos(v))
    cheek_widen = 1.0 + 0.085 * exp(-((h + 0.24) / 0.42) ** 2) - 0.105 * max(0.0, h) ** 1.4
    denom = RX_HEAD * (r_cos ** 0.82) * cheek_widen
    u = math.asin(max(-0.995, min(0.995, x / max(1e-4, denom))))
    return cranium_local(u, v)


# Orbital geometry (head-local)
EYE_X = 0.176
EYE_Y = -0.268
EYE_Z = 0.022
EYE_RX = 0.146
EYE_RY = 0.118
EYE_RZ = 0.142
ORBITAL_YAW = math.radians(20.0)


def _orbit_vec(side: int, p: tuple[float, float, float] | Vector) -> Vector:
    c, s = cos(ORBITAL_YAW), side * sin(ORBITAL_YAW)
    return Vector((c * p[0] - s * p[1], s * p[0] + c * p[1], p[2]))


def lid_point_local(side: int, ang: float) -> Vector:
    """Large, round, ultra-appealing Pixar eye opening (H/W ~ 0.88, ZERO angular pinch!)."""
    C, S = cos(ang), sin(ang)
    dx = 0.132 * C
    if S >= 0.0:
        dz = 0.120 * (S ** 0.94) - 0.010 * C * C
    else:
        dz = -0.098 * ((-S) ** 0.96) - 0.008 * C * C
    dz += -0.006 * C * side
    inside = max(0.004, 1.0 - (dx / EYE_RX) ** 2 - (dz / EYE_RZ) ** 2)
    depth = -EYE_RY * sqrt(inside)
    return Vector((side * EYE_X, EYE_Y, EYE_Z)) + _orbit_vec(side, (dx, depth - 0.002, dz))


def _front_of_eye_y(side: int, x: float, z: float) -> float | None:
    c, s = cos(ORBITAL_YAW), side * sin(ORBITAL_YAW)
    X = x - side * EYE_X
    a = (s * s) / (EYE_RX ** 2) + (c * c) / (EYE_RY ** 2)
    b = 2.0 * X * c * s * (1.0 / (EYE_RX ** 2) - 1.0 / (EYE_RY ** 2))
    v = X * X * ((c * c) / (EYE_RX ** 2) + (s * s) / (EYE_RY ** 2)) + ((z - EYE_Z) / EYE_RZ) ** 2 - 1.0
    disc = b * b - 4.0 * a * v
    if disc <= 0.0:
        return None
    return EYE_Y + (-b - sqrt(disc)) / (2.0 * a)


def build_head_and_face(
    mats: dict[str, bpy.types.Material],
    gaze_target_world: Vector,
    head_rot_euler: tuple[float, float, float] = (0.0, 0.0, 0.0),
    closed_smile_weight: float = 0.0,
    robot: bool = False,
) -> dict[str, bpy.types.Object]:
    """Build the complete continuous facial sculpt, eyes, lilac hair locks and velvet fuzz (or robot ceramic faceplate)."""
    col_anat = get_or_create_collection("01_Anatomy")
    col_eyes = get_or_create_collection("02_Eyes")
    col_hair = get_or_create_collection("03_Hair_and_Groom")

    head_root = bpy.data.objects.new("M2_Head_Root", None)
    head_root.empty_display_type = "PLAIN_AXES"
    head_root.empty_display_size = 0.12
    head_root.location = HEAD_CENTER
    head_root.rotation_euler = Euler(head_rot_euler, "XYZ")
    col_anat.objects.link(head_root)

    head_mat_inv = (Matrix.Translation(HEAD_CENTER) @ Euler(head_rot_euler, "XYZ").to_matrix().to_4x4()).inverted()
    gaze_local = head_mat_inv @ gaze_target_world

    # --- 1. Continuous Head Mesh with Projected Round Eye Sockets & Joyful Smile ---
    U, V = 112, 72
    patches = [
        (41, 54, 32, 47, -1),
        (58, 71, 32, 47, 1),
        (50, 62, 18, 28, 0),
    ]
    pts: list[Vector] = []
    faces: list[list[int]] = []
    grid_idx: dict[tuple[int, int], int] = {}

    def put(p: Vector) -> int:
        pts.append(Vector(p))
        return len(pts) - 1

    def uv_vert(i: int, j: int) -> int:
        key = (i % U if j not in (0, V) else 0, j)
        if key not in grid_idx:
            u = (key[0] / U - 0.5) * 2.0 * pi
            v = (j / V - 0.5) * pi
            grid_idx[key] = put(cranium_local(u, v))
        return grid_idx[key]

    for j in range(V):
        for i in range(U):
            if any(a <= i < b and c <= j < d for a, b, c, d, _ in patches):
                continue
            q = [uv_vert(i, j), uv_vert(i + 1, j), uv_vert(i + 1, j + 1), uv_vert(i, j + 1)]
            uniq = list(dict.fromkeys(q))
            if len(uniq) >= 3:
                faces.append(uniq)

    def add_strip(outer: list[int], inner: list[int]) -> None:
        n = len(outer)
        for k in range(n):
            m = (k + 1) % n
            faces.append([outer[k], outer[m], inner[m], inner[k]])

    mouth_loop_indices: list[list[int]] = []
    mouth_targets_open: list[Vector] = []
    mouth_targets_closed: list[Vector] = []

    for a, b, c, d, side in patches:
        bounds = (
            [(i, c) for i in range(a, b)]
            + [(b, j) for j in range(c, d)]
            + [(i, d) for i in range(b, a, -1)]
            + [(a, j) for j in range(d, c, -1)]
        )
        angles = [atan2((2 * j - c - d) / (d - c), (2 * i - a - b) / (b - a)) for i, j in bounds]
        outside = [uv_vert(i, j) for i, j in bounds]
        boundary = [pts[n] for n in outside]

        targets: list[Vector] = []
        for ang in angles:
            C, S = cos(ang), sin(ang)
            if side != 0:
                targets.append(lid_point_local(side, ang))
            else:
                mx = 0.086 * C * (1.0 + 0.08 * S)
                mz = -0.118 + 0.015 * C * C + (0.016 if S > 0 else 0.070) * S
                targets.append(cranium_at_xz(mx, mz))
                cx_m = 0.080 * C
                cz_m = -0.118 + 0.016 * C * C + 0.005 * S
                mouth_targets_closed.append(cranium_at_xz(cx_m, cz_m))
                mouth_targets_open.append(targets[-1])

        prev = outside
        ring_steps = (0.25, 0.52, 0.74, 0.90, 1.0)
        for t in ring_steps:
            row: list[int] = []
            for p, q, ang in zip(boundary, targets, angles):
                loc = p.lerp(q, t)
                surf_y = cranium_at_xz(loc.x, loc.z).y
                loc.y = surf_y
                if side != 0:
                    loc.y += (q.y - cranium_at_xz(q.x, q.z).y) * (t ** 1.8)
                    oc_y = _front_of_eye_y(side, loc.x, loc.z)
                    if oc_y is not None:
                        loc.y = min(loc.y, oc_y - 0.0025)
                    loc.y -= 0.0065 * sin(t * pi)
                else:
                    # Silky seamless lip transition without any horizontal pinch line!
                    loc.y -= 0.0022 * sin(t * pi)
                row.append(put(loc))
            add_strip(prev, row)
            if side == 0:
                mouth_loop_indices.append(row)
            prev = row

        if side != 0:
            inner_lid = [put(q + Vector((0.0, 0.018, 0.0))) for q in targets]
            add_strip(prev, inner_lid)
        else:
            inner = [put(q + Vector((-0.03 * q.x, 0.014, 0.0))) for q in targets]
            add_strip(prev, inner)
            mouth_loop_indices.append(inner)
            border = [pts[i] for i in inner]
            back1 = [Vector((q.x * 0.90, q.y + 0.052, q.z)) for q in targets]
            back2 = [Vector((q.x * 0.55, q.y + 0.072, -0.140 + (q.z + 0.140) * 0.55)) for q in targets]
            back3 = [Vector((q.x * 0.04, q.y + 0.076, -0.140)) for q in targets]
            bowl = make_loft("M2_Oral_Bowl", [border, back1, back2, back3], mats["mouth"], col_anat, subdiv=1, cap_start=False)
            bowl.parent = head_root

    head_mat = mats["robot_ceramic_face"] if robot else mats["skin_face"]
    head = make_mesh("M2_Head_Sculpt", pts, faces, head_mat, col_anat, subdiv=2)
    head.parent = head_root
    vg_mouth = head.vertex_groups.new(name="Mouth_Blend")
    for ring_v in mouth_loop_indices[:3]:
        vg_mouth.add(ring_v, 0.75, "REPLACE")
    sm_m = head.modifiers.new("SmoothMouthBlend", "SMOOTH")
    sm_m.vertex_group = "Mouth_Blend"
    sm_m.factor = 0.45
    sm_m.iterations = 3

    sk_basis = head.shape_key_add(name="Basis", from_mix=False)
    sk_closed = head.shape_key_add(name="Gentle_Turnaround_Smile", from_mix=False)
    for row_verts, t_val in zip(mouth_loop_indices, (0.25, 0.52, 0.74, 0.90, 1.0, 1.0)):
        for vi, p_open, p_cls in zip(row_verts, mouth_targets_open, mouth_targets_closed):
            delta = (p_cls - p_open) * (t_val ** 1.3)
            sk_closed.data[vi].co = sk_basis.data[vi].co + delta
    sk_closed.value = closed_smile_weight

    # Paint Complexion vertex colors: porcelain pearl-ivory (robot) or warm plush peach + blush/freckles (organic)
    vcol = head.data.color_attributes.new(name="Complexion", type="FLOAT_COLOR", domain="POINT")
    if robot:
        for i, co in enumerate(pts):
            x, y, z = co.x, co.y, co.z
            front_fac = max(0.0, min(1.0, -y * 2.8))
            # Creamy warm ivory-blush porcelain chassis tone (matching robot target!)
            r_c, g_c, b_c = 0.80, 0.65, 0.57
            # Soft warm peach LED bounce right around the cheek LED bars
            led_glow = exp(-((abs(x) - 0.250) / 0.105) ** 2 - ((z + 0.092) / 0.052) ** 2) * front_fac
            r_c += 0.08 * led_glow
            g_c -= 0.05 * led_glow
            b_c -= 0.09 * led_glow
            # Delicate recessed shading right inside orbital perimeter so eyes read deeply set
            orb_sh = exp(-((abs(x) - 0.175) / 0.145) ** 2 - ((z - 0.022) / 0.135) ** 2) * front_fac
            r_c -= 0.045 * orb_sh
            g_c -= 0.050 * orb_sh
            b_c -= 0.045 * orb_sh
            # Hairline center forehead seam ambient-occlusion accent (above brow bridge only!)
            if front_fac > 0.3 and z > 0.16:
                seam_f = exp(-(x / 0.0065) ** 2) * min(1.0, (z - 0.16) / 0.04)
                r_c -= 0.12 * seam_f
                g_c -= 0.11 * seam_f
                b_c -= 0.10 * seam_f
            vcol.data[i].color = (max(0.0, min(1.0, r_c)), max(0.0, min(1.0, g_c)), max(0.0, min(1.0, b_c)), 1.0)
    else:
        rng_f = random.Random(42)
        freckles: list[tuple[float, float, float, float]] = []
        for side in (-1, 1):
            for _ in range(18):
                fx = side * rng_f.uniform(0.160, 0.345)
                fz = -0.080 + rng_f.gauss(0.0, 0.024) + 0.028 * (abs(fx) - 0.22)
                fr = rng_f.uniform(0.0075, 0.013)
                fa = rng_f.uniform(0.45, 0.72)
                freckles.append((fx, fz, fr, fa))

        for i, co in enumerate(pts):
            x, y, z = co.x, co.y, co.z
            front_fac = max(0.0, min(1.0, -y * 2.8))
            # Rich warm peach-ivory complexion (linear!)
            r_c, g_c, b_c = 0.78, 0.48, 0.34

            # Juicy warm rose-coral blush across plump cheek pads (face.png!)
            blush = exp(-((abs(x) - 0.245) / 0.125) ** 2 - ((z + 0.086) / 0.068) ** 2) * front_fac
            r_c += 0.07 * blush
            g_c -= 0.27 * blush
            b_c -= 0.18 * blush

            # Warm rosy peach tint on button nose
            nose_tint = exp(-(x / 0.065) ** 2 - ((z + 0.048) / 0.042) ** 2) * front_fac
            r_c += 0.04 * nose_tint
            g_c -= 0.15 * nose_tint
            b_c -= 0.11 * nose_tint

            # Two tiny soft rose-sepia nostril dots on nose tip (face.png!)
            nostril_l = exp(-((x - 0.023) / 0.0095) ** 2 - ((z + 0.052) / 0.0072) ** 2) * front_fac
            nostril_r = exp(-((x + 0.023) / 0.0095) ** 2 - ((z + 0.052) / 0.0072) ** 2) * front_fac
            nost = min(1.0, nostril_l + nostril_r)
            r_c = r_c * (1.0 - 0.52 * nost) + 0.34 * 0.52 * nost
            g_c = g_c * (1.0 - 0.68 * nost) + 0.10 * 0.68 * nost
            b_c = b_c * (1.0 - 0.68 * nost) + 0.07 * 0.68 * nost

            # Soft warm peach orbital depth
            orb_sh = exp(-((abs(x) - 0.175) / 0.15) ** 2 - ((z - 0.022) / 0.14) ** 2) * front_fac
            r_c -= 0.04 * orb_sh
            g_c -= 0.055 * orb_sh
            b_c -= 0.035 * orb_sh

            # Soft diffused cinnamon-rose freckles embedded smoothly into the skin
            if front_fac > 0.2 and -0.18 < z < 0.02:
                f_sum = 0.0
                for fx, fz, fr, fa in freckles:
                    d2 = ((x - fx) / fr) ** 2 + ((z - fz) / (fr * 0.85)) ** 2
                    if d2 < 9.0:
                        f_sum += fa * exp(-d2)
                f_sum = min(0.82, f_sum) * front_fac
                r_c = r_c * (1.0 - f_sum) + 0.44 * f_sum
                g_c = g_c * (1.0 - f_sum) + 0.13 * f_sum
                b_c = b_c * (1.0 - f_sum) + 0.085 * f_sum

            vcol.data[i].color = (max(0.0, min(1.0, r_c)), max(0.0, min(1.0, g_c)), max(0.0, min(1.0, b_c)), 1.0)

    # --- 2. Cute Upper Tooth Bar & Rounded Coral Tongue (cleanly recessed behind lip!) ---
    if closed_smile_weight < 0.6:
        y_lip_top = cranium_at_xz(0.0, -0.105).y
        bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=20, location=(0.0, y_lip_top + 0.036, -0.103))
        teeth = bpy.context.object
        teeth.name = "M2_Upper_Tooth_Arc"
        teeth.scale = (0.054, 0.015, 0.014)
        teeth.data.materials.append(mats["teeth"])
        for p in teeth.data.polygons:
            p.use_smooth = True
        link_to(teeth, col_anat)
        teeth.parent = head_root

        y_lip_bot = cranium_at_xz(0.0, -0.158).y
        bpy.ops.mesh.primitive_uv_sphere_add(segments=36, ring_count=20, location=(0.0, y_lip_bot + 0.036, -0.168))
        tongue = bpy.context.object
        tongue.name = "M2_Tongue"
        tongue.scale = (0.052, 0.020, 0.024)
        tongue.data.materials.append(mats["tongue"])
        for p in tongue.data.polygons:
            p.use_smooth = True
        link_to(tongue, col_anat)
        tongue.parent = head_root

    # --- 3. Lush Thick Dark-Chocolate Upper Eyelash Margins & Soft Velvet Eyebrows ---
    for side in (-1, 1):
        lash_pts = []
        lash_rads = []
        n_lash = 44
        for k in range(n_lash):
            t = k / (n_lash - 1)
            ang = -0.05 * pi + t * 1.10 * pi
            p_lid = lid_point_local(side, ang) + Vector((0.0, -0.006, 0.002))
            lash_pts.append(p_lid)
            arch = max(0.0, sin(t * pi)) ** 0.50
            outer_boost = 1.0 + 0.40 * (cos(ang) * side > 0) * abs(cos(ang))
            lash_rads.append((0.14 + 0.86 * arch) * outer_boost)
        lash_ob = make_curve_tube(
            f"M2_Upper_Lash_{'L' if side > 0 else 'R'}",
            lash_pts,
            mats["lash"],
            col_eyes,
            thickness=0.0150,
            radii=lash_rads,
        )
        lash_ob.parent = head_root

        # Ultra-delicate soft lower crease line (almost invisible, never circles the eye!)
        low_pts = []
        low_rads = []
        for k in range(28):
            t = k / 27.0
            ang = -0.90 * pi + t * 0.80 * pi
            p_lid = lid_point_local(side, ang) + Vector((0.0, 0.002, -0.002))
            low_pts.append(p_lid)
            low_rads.append(0.10 + 0.90 * sin(t * pi))
        low_ob = make_curve_tube(
            f"M2_Lower_Rim_{'L' if side > 0 else 'R'}",
            low_pts,
            mats["lash"],
            col_eyes,
            thickness=0.0018,
            radii=low_rads,
        )
        low_ob.parent = head_root

        # Soft thick rounded velvet eyebrows floating neatly above the eyes
        brow_u = [0.22, 0.32, 0.43, 0.54, 0.63]
        brow_v = [0.57, 0.63, 0.645, 0.60, 0.54]
        brow_pts = [cranium_local(side * u_b, v_b) + Vector((0.0, -0.008, 0.0)) for u_b, v_b in zip(brow_u, brow_v)]
        brow_ob = make_curve_tube(
            f"M2_Eyebrow_{'L' if side > 0 else 'R'}",
            brow_pts,
            mats["robot_brow"] if robot else mats["brow"],
            col_anat,
            thickness=0.0175,
            radii=[0.35, 0.90, 1.0, 0.82, 0.30],
        )
        brow_ob.parent = head_root

    # --- 4. High-Precision Convergent Eyes (Larger Soulful Irises + Fresnel Cornea!) ---
    for side in (-1, 1):
        center = Vector((side * EYE_X, EYE_Y, EYE_Z))
        look_world_local = (gaze_local - center).normalized()
        c_o, s_o = cos(ORBITAL_YAW), -side * sin(ORBITAL_YAW)
        look_orb = Vector((
            c_o * look_world_local.x - s_o * look_world_local.y,
            s_o * look_world_local.x + c_o * look_world_local.y,
            look_world_local.z,
        )).normalized()
        up_ref = Vector((0.0, 0.0, 1.0))
        east = up_ref.cross(look_orb).normalized()
        if east.x < 0:
            east = -east
        north = look_orb.cross(east).normalized()
        if north.z < 0:
            north = -north

        def eye_pt(ang: float, theta: float, radial_off: float = 0.0) -> Vector:
            n_dir = look_orb * cos(ang) + (east * cos(theta) + north * sin(theta)) * sin(ang)
            surf = Vector((EYE_RX * n_dir.x, EYE_RY * n_dir.y, EYE_RZ * n_dir.z)) + look_orb * radial_off
            return center + _orbit_vec(side, surf)

        n_seg = 72
        iris_ang_max = 0.78  # Large soulful Pixar iris filling ~75% of opening height (matches face.png!)
        meridians = [
            0.002, 0.14, 0.28, 0.42, 0.54, 0.64, 0.72, iris_ang_max,
            0.84, 0.98, 1.18, 1.45, 1.75, 2.10, 2.45, 2.80, 3.08,
        ]
        verts_e: list[Vector] = []
        uvs_e: list[tuple[float, float]] = []
        for ang in meridians:
            recess = -0.0075 * max(0.0, 1.0 - (ang / iris_ang_max) ** 2) if ang <= iris_ang_max else 0.0
            r_uv = min(1.0, ang / iris_ang_max) * 0.49
            for i in range(n_seg):
                th = 2.0 * pi * i / n_seg
                verts_e.append(eye_pt(ang, th, recess))
                uvs_e.append((0.5 + r_uv * cos(th), 0.5 + r_uv * sin(th)))

        faces_e = [
            (j * n_seg + i, (j + 1) * n_seg + i, (j + 1) * n_seg + (i + 1) % n_seg, j * n_seg + (i + 1) % n_seg)
            for j in range(len(meridians) - 1)
            for i in range(n_seg)
        ]
        eye_ob = make_mesh(
            f"M2_Eye_Globe_{'L' if side > 0 else 'R'}",
            verts_e,
            faces_e,
            mats["iris"],
            col_eyes,
            subdiv=1,
            uvs=uvs_e,
        )
        eye_ob.data.materials.append(mats["sclera"])
        iris_ring_count = meridians.index(iris_ang_max)
        for poly in eye_ob.data.polygons:
            ring_j = poly.index // n_seg
            if ring_j >= iris_ring_count:
                poly.material_index = 1
        eye_ob.parent = head_root

        # Smooth elevated Fresnel corneal dome
        c_rings = [0.002, 0.16, 0.32, 0.48, 0.64, 0.78, 0.88]
        c_verts = [
            eye_pt(r_a, 2.0 * pi * i / n_seg, 0.002 + 0.010 * max(0.0, 1.0 - (r_a / 0.88) ** 2))
            for r_a in c_rings
            for i in range(n_seg)
        ]
        c_faces = [
            (j * n_seg + i, (j + 1) * n_seg + i, (j + 1) * n_seg + (i + 1) % n_seg, j * n_seg + (i + 1) % n_seg)
            for j in range(len(c_rings) - 1)
            for i in range(n_seg)
        ]
        cornea_ob = make_mesh(
            f"M2_Eye_Cornea_{'L' if side > 0 else 'R'}",
            c_verts,
            c_faces,
            mats["cornea"],
            col_eyes,
            subdiv=1,
        )
        cornea_ob.visible_shadow = False
        cornea_ob.parent = head_root

    # --- 5. Soft Silky Lilac Forehead Hair Parting & Side Locks (tucked cleanly inside hood!) ---
    tuft_specs = [
        ([(0.0, -0.22, 0.345), (-0.045, -0.305, 0.305), (-0.115, -0.325, 0.258)], 0.022, [0.85, 0.90, 0.08]),
        ([(0.0, -0.22, 0.345), (0.045, -0.305, 0.305), (0.115, -0.325, 0.258)], 0.022, [0.85, 0.90, 0.08]),
        ([(0.0, -0.24, 0.345), (-0.012, -0.325, 0.295), (-0.025, -0.345, 0.248)], 0.015, [0.80, 0.85, 0.06]),
    ]
    for idx, (pts_t, th, rads) in enumerate(tuft_specs):
        ob_t = make_curve_tube(f"M2_Lilac_Tuft_{idx}", pts_t, mats["lilac_hair"], col_hair, thickness=th, radii=rads)
        ob_t.parent = head_root

    for side in (-1, 1):
        side_lbl = "L" if side > 0 else "R"
        if robot:
            # Frame the upper temple & tuck neatly behind the glowing circular ear-pod so ear-pods shine unobstructed!
            locks = [
                (
                    [
                        (side * 0.37, -0.06, 0.21),
                        (side * 0.485, -0.08, 0.06),
                        (side * 0.505, -0.05, -0.10),
                        (side * 0.445, -0.08, -0.22),
                        (side * 0.345, -0.12, -0.275),
                    ],
                    0.036,
                    [0.72, 0.96, 0.88, 0.56, 0.08],
                ),
                (
                    [
                        (side * 0.38, 0.02, 0.14),
                        (side * 0.500, -0.01, -0.02),
                        (side * 0.498, -0.04, -0.17),
                        (side * 0.415, -0.08, -0.255),
                    ],
                    0.032,
                    [0.68, 0.94, 0.78, 0.10],
                ),
            ]
        else:
            locks = [
                (
                    [
                        (side * 0.37, -0.06, 0.21),
                        (side * 0.475, -0.11, 0.05),
                        (side * 0.485, -0.16, -0.11),
                        (side * 0.435, -0.18, -0.22),
                        (side * 0.335, -0.18, -0.275),
                    ],
                    0.040,
                    [0.75, 1.02, 0.96, 0.62, 0.08],
                ),
                (
                    [
                        (side * 0.34, -0.12, 0.18),
                        (side * 0.445, -0.17, 0.03),
                        (side * 0.448, -0.20, -0.12),
                        (side * 0.380, -0.21, -0.215),
                    ],
                    0.026,
                    [0.65, 0.92, 0.68, 0.06],
                ),
                (
                    [
                        (side * 0.38, 0.02, 0.14),
                        (side * 0.495, -0.03, -0.02),
                        (side * 0.495, -0.09, -0.17),
                        (side * 0.415, -0.13, -0.255),
                    ],
                    0.034,
                    [0.70, 0.98, 0.82, 0.10],
                ),
            ]
        for l_idx, (l_pts, l_th, l_rads) in enumerate(locks):
            ob_l = make_curve_tube(
                f"M2_Lilac_Lock_{side_lbl}_{l_idx}",
                l_pts,
                mats["lilac_hair"],
                col_hair,
                thickness=l_th,
                radii=l_rads,
            )
            ob_l.parent = head_root

    # --- 6. Robot Head Hardware OR Organic Silhouette Peach Fuzz ---
    fuzz_ob: bpy.types.Object | None = None
    if robot:
        from .robot_parts import build_robot_head_hardware

        build_robot_head_hardware(mats, head_root)
    else:
        rng_g = random.Random(807)
        deps = bpy.context.evaluated_depsgraph_get()
        eval_head = head.evaluated_get(deps)
        mesh_eval = eval_head.to_mesh()
        mesh_eval.calc_loop_triangles()
        tris = [t for t in mesh_eval.loop_triangles if t.center.y < 0.04 and t.area > 0]
        cum_areas = list(accumulate(t.area for t in tris))
        total_area = cum_areas[-1]

        f_coords: list[float] = []
        f_widths: list[float] = []
        for _ in range(22000):
            tri = tris[bisect_left(cum_areas, rng_g.random() * total_area)]
            vs = [mesh_eval.vertices[k] for k in tri.vertices]
            u_r = sqrt(rng_g.random())
            v_r = rng_g.random()
            w0, w1, w2 = 1.0 - u_r, u_r * (1.0 - v_r), u_r * v_r
            pt = vs[0].co * w0 + vs[1].co * w1 + vs[2].co * w2
            nrm = (vs[0].normal * w0 + vs[1].normal * w1 + vs[2].normal * w2).normalized()
            x, y, z = pt.x, pt.y, pt.z
            # Keep eyes, nose, mouth, and front lower cheek apples creamy & baby-smooth!
            if abs(x) < 0.25 and z < 0.06:
                continue
            if (abs(x) - EYE_X) ** 2 + (z - EYE_Z) ** 2 < 0.145 ** 2:
                continue
            flow = Vector((0.45 * (1.0 if x >= 0 else -1.0), 0.32, -0.15 if z < 0.08 else 0.25))
            flow = (flow - nrm * flow.dot(nrm)).normalized()
            length = rng_g.uniform(0.003, 0.008)
            root_p = pt - nrm * 0.0003
            mid_p = root_p + length * (0.30 * nrm + 0.45 * flow)
            tip_p = root_p + length * (0.42 * nrm + 0.88 * flow)
            f_coords.extend([root_p.x, root_p.y, root_p.z, mid_p.x, mid_p.y, mid_p.z, tip_p.x, tip_p.y, tip_p.z])
            rad = rng_g.uniform(0.00010, 0.00022)
            f_widths.extend((rad, rad * 0.65, 0.00002))
        eval_head.to_mesh_clear()

        curves_data = bpy.data.hair_curves.new("M2_Facial_Velvet_Fuzz")
        curves_data.add_curves([3] * (len(f_widths) // 3))
        curves_data.attributes["position"].data.foreach_set("vector", f_coords)
        r_attr = curves_data.attributes.new("radius", "FLOAT", "POINT")
        r_attr.data.foreach_set("value", f_widths)
        fuzz_ob = bpy.data.objects.new("M2_Facial_Velvet_Fuzz", curves_data)
        fuzz_ob.visible_shadow = False  # Feature-film trick: micro peach fuzz never casts dark speckles on skin!
        col_hair.objects.link(fuzz_ob)
        curves_data.materials.append(mats["peach_fuzz"])
        fuzz_ob.parent = head_root

    return {"head_root": head_root, "head": head, "fuzz": fuzz_ob}


def _build_hand_and_arm(
    name: str,
    side: int,
    mat: bpy.types.Material,
    col: bpy.types.Collection,
    raised_hero: bool = False,
) -> bpy.types.Object:
    """Build an adorable chubby plush arm tucked cleanly inside the cloak shoulders,
    with ONLY the cute forearm and 4-digit rounded hand peeking out from beneath the lapels!"""
    arm_sections = [
        (0.00, 0.00, 0.00, 0.095, 0.090),
        (-0.08, side * 0.025, -0.015, 0.090, 0.085),
        (-0.17, side * 0.045, -0.045, 0.082, 0.078),
        (-0.26, side * 0.055, -0.095, 0.076, 0.072),
        (-0.33, side * 0.052, -0.145, 0.068, 0.064),
        (-0.38, side * 0.048, -0.172, 0.084, 0.068),  # plump palm peeking forward!
        (-0.43, side * 0.044, -0.178, 0.070, 0.056),
    ]
    rings = [
        [(cx + rx * cos(i * 2 * pi / 28), cy + ry * sin(i * 2 * pi / 28), z) for i in range(28)]
        for z, cx, cy, rx, ry in arm_sections
    ]
    parts = [make_loft(f"{name}_Limb", rings, mat, col, subdiv=1)]

    for f_i in range(3):
        fx = side * 0.044 + (f_i - 1) * 0.036 * side * 0.65
        fy = -0.178 + (f_i - 1) * 0.026
        fz_tip = -0.502 + 0.012 * abs(f_i - 1)
        f_secs = [
            (-0.41, fx, fy, 0.027, 0.027),
            (-0.45, fx, fy - 0.005, 0.028, 0.028),
            (fz_tip + 0.015, fx, fy - 0.008, 0.024, 0.024),
            (fz_tip, fx, fy - 0.008, 0.010, 0.010),
        ]
        f_rings = [
            [(cx + rx * cos(i * 2 * pi / 18), cy + ry * sin(i * 2 * pi / 18), z) for i in range(18)]
            for z, cx, cy, rx, ry in f_secs
        ]
        parts.append(make_loft(f"{name}_F{f_i}", f_rings, mat, col, subdiv=1))

    th_secs = [
        (-0.38, side * 0.018, -0.205, 0.029, 0.027),
        (-0.41, side * 0.002, -0.232, 0.028, 0.027),
        (-0.44, -side * 0.008, -0.248, 0.024, 0.023),
        (-0.455, -side * 0.012, -0.256, 0.010, 0.010),
    ]
    th_rings = [
        [(cx + rx * cos(i * 2 * pi / 18), cy + ry * sin(i * 2 * pi / 18), z) for i in range(18)]
        for z, cx, cy, rx, ry in th_secs
    ]
    parts.append(make_loft(f"{name}_Thumb", th_rings, mat, col, subdiv=1))

    bpy.ops.object.select_all(action="DESELECT")
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.join()
    ob = bpy.context.object
    ob.name = name
    ob.data.remesh_voxel_size = 0.0085
    bpy.ops.object.voxel_remesh()
    sm = ob.modifiers.new("Smooth", "SMOOTH")
    sm.factor = 0.55
    sm.iterations = 4
    for poly in ob.data.polygons:
        poly.use_smooth = True

    if raised_hero and side > 0:
        # Iconic Hero Discovery Pose: rotate (-Z) forward (-28° X) then up-and-left (-132° Y) toward the floating orb!
        ob.location = Vector((0.25, -0.05, 0.94))
        ob.rotation_euler = Euler((math.radians(-28), math.radians(-132), math.radians(10)), "XYZ")
    else:
        # Shoulder tucked cleanly INSIDE cloak; chubby forearm & hand emerge gracefully beside cosmic belly!
        ob.location = Vector((side * 0.245, 0.010, 0.895))
        ob.rotation_euler = Euler((math.radians(-4), math.radians(side * 6), math.radians(-side * 12)), "XYZ")

    vc = ob.data.color_attributes.new(name="BodyTint", type="FLOAT_COLOR", domain="POINT")
    for i in range(len(ob.data.vertices)):
        vc.data[i].color = (0.76, 0.50, 0.36, 1.0)
    return ob


def build_body_and_cosmic_torso(
    mats: dict[str, bpy.types.Material],
    hero_pose: bool = False,
    robot: bool = False,
) -> dict[str, bpy.types.Object]:
    """Build chunky toddler plush (or pearlescent ceramic robot) torso, legs, 4-digit arms, AND Cosmic Belly."""
    col_anat = get_or_create_collection("01_Anatomy")
    col_cos = get_or_create_collection("06_Cosmic_Appendages_and_Torso")

    torso_profile = [
        (0.42, 0.015, 0.20, 0.18),
        (0.47, 0.010, 0.28, 0.24),
        (0.56, 0.000, 0.335, 0.285),
        (0.68, -0.005, 0.350, 0.300),
        (0.80, 0.000, 0.325, 0.275),
        (0.92, 0.010, 0.280, 0.235),
        (1.01, 0.015, 0.220, 0.195),
        (1.08, 0.015, 0.185, 0.170),
    ]
    n_seg = 48
    rings: list[list[Vector]] = []
    for z, cy, rx, ry in torso_profile:
        ring = []
        for i in range(n_seg):
            ang = 2.0 * pi * i / n_seg
            x = rx * sin(ang)
            y = cy - ry * cos(ang)
            # Wide deep smooth recess so the ENTIRE swirling galaxy belly shines unobstructed!
            belly_d2 = (x / 0.255) ** 2 + ((z - 0.70) / 0.245) ** 2
            if cos(ang) > 0.15 and belly_d2 < 1.0:
                recess = 0.095 * ((1.0 - belly_d2) ** 1.15)
                y += recess
            ring.append(Vector((x, y, z)))
        rings.append(ring)

    torso_mat = mats["robot_ceramic_body"] if robot else mats["body_plush"]
    torso_name = "M2_Torso_Robot" if robot else "M2_Torso_Plush"
    torso = make_loft(torso_name, rings, torso_mat, col_anat, subdiv=2)
    if not robot:
        vc = torso.data.color_attributes.new(name="BodyTint", type="FLOAT_COLOR", domain="POINT")
        for i, v in enumerate(torso.data.vertices):
            x, y, z = v.co.x, v.co.y, v.co.z
            d_belly = sqrt((x / 0.27) ** 2 + ((z - 0.70) / 0.26) ** 2)
            if y < -0.06 and d_belly < 1.28:
                t_b = max(0.0, 1.0 - d_belly / 1.28)
                vc.data[i].color = (
                    0.76 * (1 - t_b) + 0.16 * t_b,
                    0.50 * (1 - t_b) + 0.06 * t_b,
                    0.36 * (1 - t_b) + 0.30 * t_b,
                    1.0,
                )
            else:
                vc.data[i].color = (0.76, 0.50, 0.36, 1.0)

    def _make_belly_dome(name: str, rx_d: float, rz_d: float, depth_y: float, y_base: float, rot_uv: float, mat: bpy.types.Material) -> bpy.types.Object:
        nu, nv = 40, 22
        verts_g: list[Vector] = []
        uvs_g: list[tuple[float, float]] = []
        for j in range(nv + 1):
            r_frac = j / nv
            for i in range(nu):
                th = 2.0 * pi * i / nu
                px = rx_d * r_frac * cos(th)
                pz = 0.70 + rz_d * r_frac * sin(th)
                py = y_base + depth_y * (r_frac ** 1.55)
                verts_g.append(Vector((px, py, pz)))
                u_t = 0.5 + 0.49 * r_frac * cos(th + rot_uv)
                v_t = 0.5 + 0.49 * r_frac * sin(th + rot_uv)
                uvs_g.append((u_t, v_t))
        faces_g = [
            (j * nu + i, (j + 1) * nu + i, (j + 1) * nu + (i + 1) % nu, j * nu + (i + 1) % nu)
            for j in range(nv)
            for i in range(nu)
        ]
        return make_mesh(name, verts_g, faces_g, mat, col_cos, subdiv=1, uvs=uvs_g)

    # Full-width deep 3-layer cosmic spiral galaxy visible edge-to-edge inside the split cloak!
    gal_core_mat = mats["robot_galaxy_core"] if robot else mats["galaxy_core"]
    gal_core = _make_belly_dome("M2_Cosmic_Belly_Core", 0.232 if robot else 0.242, 0.226 if robot else 0.236, 0.088, -0.285, 0.0, gal_core_mat)
    gal_veil = _make_belly_dome("M2_Cosmic_Belly_ParallaxVeil", 0.226 if robot else 0.234, 0.220 if robot else 0.228, 0.082, -0.300, 0.42, mats["galaxy_veil"])
    gal_veil.visible_shadow = False
    gal_mem = _make_belly_dome("M2_Cosmic_Belly_Membrane", 0.234 if robot else 0.244, 0.228 if robot else 0.238, 0.084, -0.312, 0.0, mats["torso_membrane"])
    gal_mem.visible_shadow = False

    rng_st = random.Random(2026)
    st_verts: list[Vector] = []
    st_faces: list[tuple[int, ...]] = []
    for _ in range(95):
        sr = rng_st.uniform(0.015, 0.21)
        sa = rng_st.uniform(0.0, 2.0 * pi)
        if rng_st.random() < 0.74:
            sa = (3.8 * (sr / 0.21) ** 0.7 + (0.0 if rng_st.random() < 0.5 else pi)) + rng_st.gauss(0.0, 0.30)
        sx = sr * cos(sa)
        sz = 0.70 + sr * sin(sa)
        sy = rng_st.uniform(-0.306, -0.286) + 0.072 * ((sr / 0.22) ** 1.55)
        rad = rng_st.uniform(0.0016, 0.0036)
        base_i = len(st_verts)
        st_verts.extend([
            Vector((sx, sy, sz + rad)), Vector((sx, sy, sz - rad)),
            Vector((sx + rad, sy, sz)), Vector((sx - rad, sy, sz)),
            Vector((sx, sy + rad, sz)), Vector((sx, sy - rad, sz)),
        ])
        st_faces.extend([
            (base_i, base_i + 2, base_i + 4), (base_i, base_i + 4, base_i + 3),
            (base_i, base_i + 3, base_i + 5), (base_i, base_i + 5, base_i + 2),
            (base_i + 1, base_i + 4, base_i + 2), (base_i + 1, base_i + 3, base_i + 4),
            (base_i + 1, base_i + 5, base_i + 3), (base_i + 1, base_i + 2, base_i + 5),
        ])
    belly_stars = make_mesh("M2_Cosmic_Belly_3D_Stars", st_verts, st_faces, mats["star_spark"], col_cos)
    belly_stars.visible_shadow = False

    if robot:
        from .robot_parts import (
            build_robot_arm_and_hand,
            build_robot_leg,
            build_robot_torso_bezel_and_seams,
        )

        build_robot_torso_bezel_and_seams(mats)
        for side in (-1, 1):
            build_robot_leg(side, mats)
        arm_r = build_robot_arm_and_hand("M2_Robot_Arm_R", -1, mats, raised_hero=False)
        arm_l = build_robot_arm_and_hand("M2_Robot_Arm_L", 1, mats, raised_hero=hero_pose)
    else:
        for side in (-1, 1):
            lbl = "L" if side > 0 else "R"
            leg_secs = [
                (0.24, side * 0.175, -0.01, 0.125, 0.125),
                (0.32, side * 0.175, -0.01, 0.138, 0.135),
                (0.42, side * 0.172, -0.005, 0.152, 0.148),
                (0.52, side * 0.165, 0.000, 0.158, 0.155),
                (0.60, side * 0.150, 0.005, 0.145, 0.142),
            ]
            l_rings = [
                [(cx + rx * cos(i * 2 * pi / 28), cy + ry * sin(i * 2 * pi / 28), z) for i in range(28)]
                for z, cx, cy, rx, ry in leg_secs
            ]
            leg = make_loft(f"M2_Leg_Plush_{lbl}", l_rings, mats["body_plush"], col_anat, subdiv=2)
            vc_l = leg.data.color_attributes.new(name="BodyTint", type="FLOAT_COLOR", domain="POINT")
            for i in range(len(leg.data.vertices)):
                vc_l.data[i].color = (0.76, 0.50, 0.36, 1.0)

        arm_r = _build_hand_and_arm("M2_Arm_R", -1, mats["body_plush"], col_anat, raised_hero=False)
        arm_l = _build_hand_and_arm("M2_Arm_L", 1, mats["body_plush"], col_anat, raised_hero=hero_pose)

    return {
        "torso": torso,
        "gal_core": gal_core,
        "gal_veil": gal_veil,
        "gal_mem": gal_mem,
        "arm_r": arm_r,
        "arm_l": arm_l,
    }
