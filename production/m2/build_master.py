"""Authoritative master builder and render suite for MOTE M2 — The Explorer.

Usage:
  blender -b -t 2 --python-exit-code 1 -P production/m2/build_master.py -- \
      --revision 007 --mode neutral --samples 48 --res 640
"""
from __future__ import annotations

import argparse
import math
from pathlib import Path
import sys
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from production.m2.anatomy import HEAD_CENTER, build_body_and_cosmic_torso, build_head_and_face
from production.m2.visor_head import build_visor_head_and_face
from production.m2.costume import (
    build_backpack_scrolls_and_lantern,
    build_boots,
    build_cosmic_appendages,
    build_hero_discovery_orb,
    build_hood_and_goggles,
    build_scarf_clasp_and_cloak,
)
from production.m2.materials import build_materials
from production.m2.studio import build_studio


def _parse_args() -> argparse.Namespace:
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    p = argparse.ArgumentParser()
    p.add_argument("--revision", default="007")
    p.add_argument("--variant", choices=["organic", "robot", "robot_visor"], default="organic")
    p.add_argument("--visor-expr", default="joy")
    p.add_argument("--mode", choices=["neutral", "hero_cinematic", "anatomy_only"], default="neutral")
    p.add_argument("--samples", type=int, default=48)
    p.add_argument("--res", type=int, default=640)
    p.add_argument("--cameras", default="Cam_Front,Cam_ThreeQuarter,Cam_Side,Cam_Back,Cam_ThreeQuarterBack,Cam_FaceClose")
    p.add_argument("--save-blend", action="store_true")
    p.add_argument("--export-glb", default="")
    return p.parse_args(argv)


def build_scene(mode: str = "neutral", variant: str = "organic", visor_expr: str = "joy") -> dict[str, object]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version = 0

    mats = build_materials()

    is_hero = mode == "hero_cinematic"
    is_robot = variant in ("robot", "robot_visor")
    is_visor = variant == "robot_visor"
    # Gaze target & gentle expressive head tilt
    if is_hero:
        # Natural Pixar wonder gaze (~16 deg up, ~18 deg viewer-right toward orb!) — keeps full dark soulful irises visible!
        gaze_target = Vector((0.88, -3.45, 2.22))
        head_rot = (math.radians(10.0), math.radians(-4.0), math.radians(10.0))
        closed_smile = 0.0
    else:
        gaze_target = Vector((0.0, -4.8, 1.70))
        head_rot = (math.radians(2.0), 0.0, 0.0)
        closed_smile = 0.0

    if is_visor:
        head_info = build_visor_head_and_face(
            mats,
            head_rot_euler=head_rot,
            expression=visor_expr,
        )
    else:
        head_info = build_head_and_face(
            mats,
            gaze_target_world=gaze_target,
            head_rot_euler=head_rot,
            closed_smile_weight=closed_smile,
            robot=is_robot,
        )
    body_info = build_body_and_cosmic_torso(mats, hero_pose=is_hero, robot=is_robot)

    if mode != "anatomy_only":
        build_hood_and_goggles(mats, head_info["head_root"], head_info["head"])
        build_cosmic_appendages(mats, head_info["head_root"])
        build_scarf_clasp_and_cloak(mats)
        build_boots(mats, robot=is_robot)
        build_backpack_scrolls_and_lantern(mats)
        orb = build_hero_discovery_orb(mats)
        # Hide Hero Discovery Orb in neutral studio & turnaround renders!
        col_hero_props = bpy.data.collections.get("09_Hero_Props")
        if col_hero_props is not None:
            col_hero_props.hide_render = not is_hero
            col_hero_props.hide_viewport = not is_hero

    cams = build_studio(mode="cinematic" if is_hero else "neutral")
    return {"head": head_info, "body": body_info, "cams": cams}


def main() -> None:
    args = _parse_args()
    build_scene(mode=args.mode, variant=args.variant, visor_expr=args.visor_expr)

    scene = bpy.context.scene
    scene.cycles.samples = args.samples
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"

    var_suffix = "-visor" if args.variant == "robot_visor" else ("-robot" if args.variant == "robot" else "")

    if args.save_blend:
        mode_suffix = "-hero" if args.mode == "hero_cinematic" else ""
        blend_path = ROOT / "assets" / "mote" / "source" / f"M2-master-{args.revision}{var_suffix}{mode_suffix}.blend"
        blend_path.parent.mkdir(parents=True, exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=str(blend_path), compress=True)
        print(f"Saved editable master: {blend_path}")

    if args.export_glb:
        glb_path = (ROOT / args.export_glb).resolve()
        glb_path.parent.mkdir(parents=True, exist_ok=True)
        bpy.ops.object.select_all(action="DESELECT")
        for ob in scene.objects:
            in_studio = any(c.name in {"10_Studio", "09_Hero_Props"} for c in ob.users_collection)
            if not in_studio and ob.type in {"MESH", "CURVE", "EMPTY"}:
                ob.select_set(True)
        bpy.ops.export_scene.gltf(
            filepath=str(glb_path),
            export_format="GLB",
            use_selection=True,
            export_apply=True,
            export_animations=False,
            export_image_format="AUTO",
        )
        print(f"Exported portable GLB: {glb_path} ({glb_path.stat().st_size // 1024} KB)")

    out_dir = ROOT / "assets" / "mote" / "renders"
    out_dir.mkdir(parents=True, exist_ok=True)

    cam_names = [c.strip() for c in args.cameras.split(",") if c.strip()]
    for cname in cam_names:
        cam = bpy.data.objects.get(cname)
        if cam is None:
            print(f"Warning: camera {cname} not found")
            continue
        scene.camera = cam
        if cname == "Cam_Hero":
            scene.render.resolution_x = int(args.res * 0.85)
            scene.render.resolution_y = args.res
        elif cname == "Cam_FaceClose":
            scene.render.resolution_x = args.res
            scene.render.resolution_y = args.res
        else:
            scene.render.resolution_x = int(args.res * 0.82)
            scene.render.resolution_y = args.res

        tag = cname.replace("Cam_", "").lower()
        mode_tag = "cinematic-" if args.mode == "hero_cinematic" else ("anatomy-" if args.mode == "anatomy_only" else "")
        out_path = out_dir / f"{args.revision}{var_suffix}-{mode_tag}{tag}.png"
        scene.render.filepath = str(out_path)
        bpy.ops.render.render(write_still=True)
        print(f"Rendered: {out_path}")


if __name__ == "__main__":
    main()
