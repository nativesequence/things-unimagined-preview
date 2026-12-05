"""Unobstructed 360-degree studio, cinematic lighting rigs, and calibrated cameras for MOTE M2."""
from __future__ import annotations

import math
import bpy
from mathutils import Vector

from .anatomy import get_or_create_collection, link_to


def _aim(ob: bpy.types.Object, target: tuple[float, float, float] | Vector) -> None:
    direction = Vector(target) - ob.location
    ob.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def _add_area_light(
    name: str,
    location: tuple[float, float, float],
    target: tuple[float, float, float],
    size: float,
    energy: float,
    color: tuple[float, float, float],
    col: bpy.types.Collection,
    visible_glossy: bool = True,
) -> bpy.types.Object:
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "DISK"
    data.size = size
    data.energy = energy
    data.color = color
    ob = bpy.data.objects.new(name, data)
    ob.location = Vector(location)
    ob.visible_glossy = visible_glossy
    col.objects.link(ob)
    _aim(ob, target)
    return ob


def _add_camera(
    name: str,
    location: tuple[float, float, float],
    target: tuple[float, float, float],
    lens: float,
    col: bpy.types.Collection,
    sensor_width: float = 36.0,
) -> bpy.types.Object:
    cam_data = bpy.data.cameras.new(name)
    cam_data.type = "PERSP"
    cam_data.lens = lens
    cam_data.sensor_width = sensor_width
    cam_data.clip_start = 0.05
    cam_data.clip_end = 100.0
    ob = bpy.data.objects.new(name, cam_data)
    ob.location = Vector(location)
    col.objects.link(ob)
    _aim(ob, target)
    return ob


def build_studio(mode: str = "neutral") -> dict[str, bpy.types.Object]:
    """Build an unobstructed 360-degree studio with calibrated turnaround, close-up and hero cameras.

    mode: "neutral" (even photographic inspection studio) or "cinematic" (reference-matched warm/twilight mood).
    """
    scene = bpy.context.scene
    col_studio = get_or_create_collection("10_Studio")

    # Configure Cycles CPU + OpenImageDenoise + AgX Filmic color management
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 6
    scene.cycles.transparent_max_bounces = 8
    scene.cycles.sample_clamp_indirect = 8.0
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except TypeError:
        pass
    scene.view_settings.exposure = -0.30 if mode == "neutral" else -0.22

    # World background (360-degree unobstructed, no back wall occlusion!)
    world = bpy.data.worlds.new(f"M2_World_{mode}")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    bg = nt.nodes["Background"]
    if mode == "cinematic":
        tc = nt.nodes.new("ShaderNodeTexCoord")
        sep = nt.nodes.new("ShaderNodeSeparateXYZ")
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.0
        ramp.color_ramp.elements[0].color = (0.048, 0.020, 0.075, 1.0)
        ramp.color_ramp.elements[1].position = 0.65
        ramp.color_ramp.elements[1].color = (0.012, 0.008, 0.032, 1.0)
        nt.links.new(tc.outputs["Generated"], sep.inputs["Vector"])
        nt.links.new(sep.outputs["Z"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bg.inputs["Color"])
        bg.inputs["Strength"].default_value = 0.36
    else:
        # Clean neutral dark charcoal-plum studio matching the turnaround plate value!
        bg.inputs["Color"].default_value = (0.052, 0.048, 0.062, 1.0)
        bg.inputs["Strength"].default_value = 0.32

    # Unobstructed matte studio floor disc at Z = 0.0
    floor_mat = bpy.data.materials.new(f"M2_Studio_Floor_{mode}")
    floor_mat.use_nodes = True
    fnt = floor_mat.node_tree
    fbs = fnt.nodes["Principled BSDF"]
    if mode == "cinematic":
        fbs.inputs["Base Color"].default_value = (0.042, 0.024, 0.058, 1.0)
        fbs.inputs["Roughness"].default_value = 0.28
        fbs.inputs["Coat Weight"].default_value = 0.28
    else:
        fbs.inputs["Base Color"].default_value = (0.048, 0.044, 0.056, 1.0)
        fbs.inputs["Roughness"].default_value = 0.88

    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=14.0, depth=0.04, location=(0.0, 0.0, -0.02))
    floor = bpy.context.object
    floor.name = "M2_Studio_Floor"
    floor.data.materials.append(floor_mat)
    link_to(floor, col_studio)

    # Lighting Rig
    if mode == "cinematic":
        # Warm golden hero key from upper-right (echoing the floating cosmic discovery orb!)
        _add_area_light("Cine_Key_Warm", (2.4, -3.1, 3.0), (0.0, 0.0, 1.10), 1.4, 210.0, (1.0, 0.80, 0.54), col_studio)
        # Soft cool twilight fill from viewer-left
        _add_area_light("Cine_Fill_Twilight", (-3.4, -2.8, 1.8), (0.0, 0.0, 1.05), 3.0, 72.0, (0.58, 0.62, 1.0), col_studio, visible_glossy=False)
        # Warm golden-rose rim backlight illuminating cosmic appendages & plush cheek fuzz!
        _add_area_light("Cine_Rim_Warm", (-1.8, 3.2, 2.3), (0.0, 0.0, 1.25), 2.0, 290.0, (1.0, 0.72, 0.44), col_studio)
        _add_area_light("Cine_Bounce_Ground", (0.4, -2.0, 0.15), (0.0, 0.0, 1.05), 1.8, 28.0, (1.0, 0.68, 0.40), col_studio, visible_glossy=False)
        # Dedicated crisp eye catchlight softbox
        _add_area_light("Cine_Eye_Catchlight_Main", (1.30, -2.4, 2.50), (0.0, -0.25, 1.42), 0.36, 140.0, (1.0, 0.94, 0.82), col_studio, visible_glossy=True)
        _add_area_light("Cine_Eye_Catchlight_Sub", (-1.65, -2.5, 0.85), (0.0, -0.25, 1.38), 0.20, 34.0, (0.95, 0.80, 1.0), col_studio, visible_glossy=True)
    else:
        # Balanced 360-degree neutral inspection lighting calibrated for rich AgX tonal depth
        _add_area_light("Studio_Key", (-2.6, -3.8, 3.5), (0.0, 0.0, 1.05), 1.8, 185.0, (1.0, 0.92, 0.84), col_studio)
        _add_area_light("Studio_Fill", (3.2, -3.2, 2.0), (0.0, 0.0, 1.05), 3.4, 88.0, (0.86, 0.90, 1.0), col_studio, visible_glossy=False)
        _add_area_light("Studio_Rim_Back", (0.2, 4.2, 2.9), (0.0, 0.0, 1.05), 2.6, 155.0, (1.0, 0.90, 0.80), col_studio)
        _add_area_light("Studio_Back_Fill", (-2.8, 3.6, 1.6), (0.0, 0.0, 0.95), 3.0, 82.0, (0.90, 0.90, 1.0), col_studio, visible_glossy=False)
        _add_area_light("Studio_Bounce", (0.0, -2.6, 0.25), (0.0, 0.0, 1.15), 2.2, 24.0, (1.0, 0.88, 0.78), col_studio, visible_glossy=False)
        # Crisp dual eye catchlights
        _add_area_light("Studio_Eye_Catch_Main", (1.25, -2.5, 2.50), (0.0, -0.25, 1.40), 0.38, 130.0, (1.0, 0.96, 0.90), col_studio, visible_glossy=True)
        _add_area_light("Studio_Eye_Catch_Sub", (-1.55, -2.6, 0.90), (0.0, -0.25, 1.38), 0.20, 32.0, (0.96, 0.88, 1.0), col_studio, visible_glossy=True)

    # Calibrated Cameras for Five-Angle Turnaround + Facial Close-Up + Hero Composition
    cams: dict[str, bpy.types.Object] = {
        "Cam_Front": _add_camera("Cam_Front", (0.0, -5.25, 1.05), (0.0, 0.0, 1.02), 82.0, col_studio),
        "Cam_ThreeQuarter": _add_camera("Cam_ThreeQuarter", (-2.25, -4.75, 1.08), (-0.05, 0.0, 1.02), 82.0, col_studio),
        "Cam_Side": _add_camera("Cam_Side", (-5.25, 0.0, 1.05), (0.0, 0.0, 1.02), 82.0, col_studio),
        "Cam_Back": _add_camera("Cam_Back", (0.35, 5.25, 1.05), (0.0, 0.0, 1.02), 82.0, col_studio),
        "Cam_ThreeQuarterBack": _add_camera("Cam_ThreeQuarterBack", (2.15, 4.80, 1.08), (0.0, 0.0, 1.02), 82.0, col_studio),
        "Cam_FaceClose": _add_camera("Cam_FaceClose", (-0.32, -2.55, 1.40), (0.0, -0.05, 1.39), 92.0, col_studio),
        "Cam_Hero": _add_camera("Cam_Hero", (-1.85, -4.45, 0.96), (0.06, -0.04, 1.08), 76.0, col_studio),
    }

    scene.camera = cams["Cam_Hero"]
    return cams
