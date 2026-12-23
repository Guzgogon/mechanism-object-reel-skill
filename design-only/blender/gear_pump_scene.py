"""Miniature gear-pump demo scene for Blender 3.x/4.x/5.x.

Builds a clean, render-ready cutaway scene in a new collection.
It does NOT delete the user's existing objects and does NOT render on run.

Run from Blender's Text Editor, or through an MCP agent using
execute_blender_code. Inspect the viewport and render a test still before
rendering the full animation.

Note: this script has not been executed in Blender in the current
environment. Test on a copy of your file and adjust the camera framing to
your final typography.
"""

import bpy
import math
import os
from mathutils import Vector

# ---------------------------------------------------------------------------
# Settings
# ---------------------------------------------------------------------------

COLLECTION_NAME = "MECH_GEAR_PUMP"
FPS = 24
FRAME_END = 96  # 4-second loop
PREVIEW = True  # 540x960. Set False for 1080x1920.
RENDER_ON_RUN = False

ROOT = os.path.dirname(bpy.data.filepath) if bpy.data.filepath else os.getcwd()
RENDERS_DIR = os.path.join(ROOT, "renders")
os.makedirs(RENDERS_DIR, exist_ok=True)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def reset_collection():
    coll = bpy.data.collections.get(COLLECTION_NAME)
    if coll is None:
        coll = bpy.data.collections.new(COLLECTION_NAME)
        bpy.context.scene.collection.children.link(coll)
    else:
        for obj in list(coll.objects):
            bpy.data.objects.remove(obj, do_unlink=True)
    return coll


COLL = reset_collection()


def move_to_collection(obj):
    for owner in list(obj.users_collection):
        owner.objects.unlink(obj)
    COLL.objects.link(obj)
    return obj


def set_input(node, names, value):
    for name in names:
        socket = node.inputs.get(name)
        if socket is not None:
            socket.default_value = value
            return True
    return False


def make_material(name, color, metallic=0.0, roughness=0.45, alpha=1.0,
                  emission=None, emission_strength=0.0):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (*color, alpha)
    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")
    if bsdf is None:
        return mat
    set_input(bsdf, ["Base Color"], (*color, 1.0))
    set_input(bsdf, ["Metallic"], metallic)
    set_input(bsdf, ["Roughness"], roughness)
    set_input(bsdf, ["Alpha"], alpha)
    if emission is not None:
        set_input(bsdf, ["Emission Color", "Emission"], (*emission, 1.0))
        set_input(bsdf, ["Emission Strength"], emission_strength)
    if alpha < 1.0:
        try:
            mat.blend_method = "BLEND"
        except Exception:
            pass
        try:
            mat.surface_render_method = "DITHERED"
        except Exception:
            pass
    return mat


def add_cube(name, location, dimensions, material, bevel=0.0, segments=3):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    move_to_collection(obj)
    if material is not None:
        obj.data.materials.append(material)
    if bevel > 0.0:
        mod = obj.modifiers.new("Soft edges", "BEVEL")
        mod.width = bevel
        mod.segments = segments
    return obj


def add_cylinder(name, radius, depth, location, material,
                 rotation=(0.0, 0.0, 0.0), vertices=48):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices,
        radius=radius,
        depth=depth,
        end_fill_type="NGON",
        location=location,
        rotation=rotation,
    )
    obj = bpy.context.object
    obj.name = name
    move_to_collection(obj)
    if material is not None:
        obj.data.materials.append(material)
    return obj


def add_gear(name, teeth, root_radius, tip_radius, width, location, material):
    """Create a gear standing in the XZ plane, extruded along Y."""
    count = teeth * 4
    y_front = -width / 2.0
    y_back = width / 2.0
    vertices = []

    for y in (y_front, y_back):
        for i in range(count):
            angle = (2.0 * math.pi * i) / count
            phase = i % 4
            radius = tip_radius if phase in (1, 2) else root_radius
            vertices.append((radius * math.cos(angle), y, radius * math.sin(angle)))

    faces = []
    faces.append(tuple(reversed(range(count))))
    faces.append(tuple(range(count, count * 2)))
    for i in range(count):
        nxt = (i + 1) % count
        faces.append((i, nxt, count + nxt, count + i))

    mesh = bpy.data.meshes.new(name + "_mesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()

    obj = bpy.data.objects.new(name, mesh)
    COLL.objects.link(obj)
    obj.location = location
    obj.data.materials.append(material)

    for poly in mesh.polygons:
        poly.use_smooth = False

    bevel = obj.modifiers.new("Edge bevel", "BEVEL")
    bevel.width = 0.004
    bevel.segments = 2
    return obj


def add_flow_curve(name, points, material, bevel_depth=0.012):
    curve = bpy.data.curves.new(name + "_curve", "CURVE")
    curve.dimensions = "3D"
    curve.resolution_u = 2
    curve.bevel_depth = bevel_depth
    curve.bevel_resolution = 3

    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for point, co in zip(spline.points, points):
        point.co = (*co, 1.0)

    obj = bpy.data.objects.new(name, curve)
    COLL.objects.link(obj)
    obj.data.materials.append(material)
    return obj


def add_area_light(name, location, target, energy, size, color):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = energy
    data.shape = "DISK"
    data.size = size
    data.color = color
    obj = bpy.data.objects.new(name, data)
    COLL.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
    return obj


def linearize_action(obj):
    if obj.animation_data and obj.animation_data.action:
        for fcurve in obj.animation_data.action.fcurves:
            for key in fcurve.keyframe_points:
                key.interpolation = "LINEAR"


# ---------------------------------------------------------------------------
# Materials
# ---------------------------------------------------------------------------

mat_wall = make_material("Pegboard_Pastel", (0.82, 0.88, 0.85), roughness=0.72)
mat_peg = make_material("Peg_Holes", (0.53, 0.62, 0.60), roughness=0.65)
mat_wood = make_material("Warm_Wood", (0.56, 0.34, 0.17), roughness=0.58)
mat_mat = make_material("Teal_Cutting_Mat", (0.035, 0.36, 0.38), roughness=0.76)
mat_grid = make_material("Mat_Grid", (0.28, 0.72, 0.72), roughness=0.6)
mat_metal = make_material("Brushed_Aluminium", (0.64, 0.72, 0.74),
                          metallic=0.82, roughness=0.28)
mat_metal_dark = make_material("Dark_Machined_Metal", (0.19, 0.28, 0.31),
                               metallic=0.78, roughness=0.24)
mat_axle = make_material("Axle_Dark", (0.035, 0.08, 0.09),
                         metallic=0.65, roughness=0.22)
mat_cyan = make_material("Cyan_Flow", (0.03, 0.55, 0.62),
                         metallic=0.0, roughness=0.35,
                         emission=(0.03, 0.62, 0.68), emission_strength=2.0)
mat_frame = make_material("Cutaway_Frame", (0.73, 0.8, 0.79),
                          metallic=0.18, roughness=0.36)
mat_back = make_material("Frosted_Backplate", (0.54, 0.64, 0.64),
                         metallic=0.1, roughness=0.56, alpha=0.34)
mat_flange = make_material("Pipe_Flange", (0.28, 0.37, 0.39),
                           metallic=0.75, roughness=0.3)


# ---------------------------------------------------------------------------
# Studio set
# ---------------------------------------------------------------------------

add_cube("Wall_Panel", (0.0, 1.55, 1.55), (5.2, 0.12, 3.4),
         mat_wall, bevel=0.04)

# Pegboard dots
for ix in range(-8, 9):
    for iz in range(7):
        add_cylinder(
            f"Peg_{ix}_{iz}",
            0.026,
            0.012,
            (ix * 0.23, 1.48, 0.38 + iz * 0.42),
            mat_peg,
            rotation=(math.radians(90), 0.0, 0.0),
            vertices=12,
        )

add_cube("Wooden_Bench", (0.0, 0.1, -0.08), (6.0, 4.2, 0.16),
         mat_wood, bevel=0.025)
add_cube("Teal_Cutting_Mat", (0.0, 0.12, 0.012), (2.95, 2.05, 0.024),
         mat_mat, bevel=0.015)

# Mat grid
for i in range(-7, 8):
    x = i * 0.19
    add_cube(f"Mat_Grid_X_{i}", (x, 0.12, 0.028), (0.006, 2.02, 0.004),
             mat_grid)
for j in range(-5, 6):
    y = j * 0.19
    add_cube(f"Mat_Grid_Y_{j}", (0.0, 0.12 + y, 0.028), (2.92, 0.006, 0.004),
             mat_grid)


# ---------------------------------------------------------------------------
# Pump assembly
# ---------------------------------------------------------------------------

# Cutaway backplate and frame
add_cube("Pump_Backplate", (0.0, 0.18, 0.66), (2.02, 0.07, 1.12),
         mat_back, bevel=0.13, segments=5)
add_cube("Frame_Top", (0.0, -0.02, 1.25), (2.12, 0.23, 0.12),
         mat_frame, bevel=0.055, segments=4)
add_cube("Frame_Bottom", (0.0, -0.02, 0.06), (2.12, 0.23, 0.12),
         mat_frame, bevel=0.055, segments=4)
add_cube("Frame_Left", (-1.0, -0.02, 0.655), (0.12, 0.23, 1.31),
         mat_frame, bevel=0.055, segments=4)
add_cube("Frame_Right", (1.0, -0.02, 0.655), (0.12, 0.23, 1.31),
         mat_frame, bevel=0.055, segments=4)

# Inlet and outlet pipes
add_cylinder("Inlet_Pipe", 0.175, 0.58, (-1.29, 0.0, 0.66), mat_metal_dark,
             rotation=(0.0, math.radians(90), 0.0))
add_cylinder("Outlet_Pipe", 0.175, 0.58, (1.29, 0.0, 0.66), mat_metal_dark,
             rotation=(0.0, math.radians(90), 0.0))
add_cube("Inlet_Flange", (-1.02, 0.0, 0.66), (0.11, 0.48, 0.5),
         mat_flange, bevel=0.04)
add_cube("Outlet_Flange", (1.02, 0.0, 0.66), (0.11, 0.48, 0.5),
         mat_flange, bevel=0.04)

# Gears
gear_left = add_gear("Gear_Left_12T", 12, 0.38, 0.52, 0.17,
                     (-0.48, 0.0, 0.66), mat_metal)
gear_right = add_gear("Gear_Right_12T", 12, 0.38, 0.52, 0.17,
                      (0.48, 0.0, 0.66), mat_metal_dark)

# Axles
add_cylinder("Axle_Left", 0.105, 0.33, (-0.48, -0.06, 0.66), mat_axle,
             rotation=(math.radians(90), 0.0, 0.0), vertices=32)
add_cylinder("Axle_Right", 0.105, 0.33, (0.48, -0.06, 0.66), mat_axle,
             rotation=(math.radians(90), 0.0, 0.0), vertices=32)
add_cylinder("Axle_Left_Cap", 0.155, 0.055, (-0.48, -0.235, 0.66), mat_metal,
             rotation=(math.radians(90), 0.0, 0.0), vertices=32)
add_cylinder("Axle_Right_Cap", 0.155, 0.055, (0.48, -0.235, 0.66), mat_metal,
             rotation=(math.radians(90), 0.0, 0.0), vertices=32)

# Simplified flow paths (conceptual)
upper_flow = [
    (-1.05, -0.12, 0.66),
    (-0.98, -0.12, 0.94),
    (-0.72, -0.12, 1.15),
    (0.0, -0.12, 1.19),
    (0.72, -0.12, 1.15),
    (0.98, -0.12, 0.94),
    (1.05, -0.12, 0.66),
]
lower_flow = [
    (-1.05, -0.12, 0.66),
    (-0.98, -0.12, 0.39),
    (-0.72, -0.12, 0.18),
    (0.0, -0.12, 0.13),
    (0.72, -0.12, 0.18),
    (0.98, -0.12, 0.39),
    (1.05, -0.12, 0.66),
]
add_flow_curve("Flow_Upper", upper_flow, mat_cyan, 0.014)
add_flow_curve("Flow_Lower", lower_flow, mat_cyan, 0.014)


# ---------------------------------------------------------------------------
# Animation: one seamless cycle
# ---------------------------------------------------------------------------

gear_left.rotation_euler[1] = 0.0
gear_left.keyframe_insert(data_path="rotation_euler", index=1, frame=1)
gear_left.rotation_euler[1] = math.tau
gear_left.keyframe_insert(data_path="rotation_euler", index=1, frame=FRAME_END + 1)
linearize_action(gear_left)

right_start = math.radians(15.0)
gear_right.rotation_euler[1] = right_start
gear_right.keyframe_insert(data_path="rotation_euler", index=1, frame=1)
gear_right.rotation_euler[1] = right_start - math.tau
gear_right.keyframe_insert(data_path="rotation_euler", index=1, frame=FRAME_END + 1)
linearize_action(gear_right)

# Slow camera push-in and return for a subtle loop
cam_data = bpy.data.cameras.new("CAM_Reel_Data")
cam = bpy.data.objects.new("CAM_Reel", cam_data)
COLL.objects.link(cam)
cam.location = (3.2, -7.0, 3.1)
cam_data.lens = 52.0
cam_data.sensor_width = 36.0
target = Vector((0.0, 0.0, 0.95))
cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()

cam.location = (3.2, -7.0, 3.1)
cam.keyframe_insert(data_path="location", frame=1)
cam.location = (2.85, -6.55, 2.9)
cam.keyframe_insert(data_path="location", frame=FRAME_END // 2)
cam.location = (3.2, -7.0, 3.1)
cam.keyframe_insert(data_path="location", frame=FRAME_END)
for fcurve in cam.animation_data.action.fcurves:
    for key in fcurve.keyframe_points:
        key.interpolation = "BEZIER"

bpy.context.scene.camera = cam


# ---------------------------------------------------------------------------
# Lighting and world
# ---------------------------------------------------------------------------

add_area_light("Key_Softbox", (-3.2, -4.2, 5.6), (0.0, 0.0, 0.8),
               850.0, 4.5, (1.0, 0.94, 0.84))
add_area_light("Fill_Softbox", (4.0, -3.0, 3.4), (0.0, 0.0, 0.9),
               420.0, 5.0, (0.72, 0.9, 1.0))
add_area_light("Rim_Softbox", (0.0, 3.5, 4.8), (0.0, 0.0, 1.1),
               650.0, 3.5, (0.62, 0.95, 1.0))

world = bpy.context.scene.world
if world is None:
    world = bpy.data.worlds.new("Mech_World")
    bpy.context.scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
if bg:
    bg.inputs["Color"].default_value = (0.72, 0.82, 0.8, 1.0)
    bg.inputs["Strength"].default_value = 0.55


# ---------------------------------------------------------------------------
# Render settings
# ---------------------------------------------------------------------------

scene = bpy.context.scene
scene.render.fps = FPS
scene.frame_start = 1
scene.frame_end = FRAME_END
scene.render.resolution_x = 540 if PREVIEW else 1080
scene.render.resolution_y = 960 if PREVIEW else 1920
scene.render.resolution_percentage = 100
scene.render.film_transparent = False

try:
    if bpy.app.version >= (4, 2, 0):
        scene.render.engine = "BLENDER_EEVEE_NEXT"
    else:
        scene.render.engine = "BLENDER_EEVEE"
except Exception:
    scene.render.engine = "BLENDER_EEVEE"

try:
    scene.eevee.taa_render_samples = 48
except Exception:
    pass

try:
    scene.view_settings.view_transform = "AgX"
except Exception:
    pass

scene.render.image_settings.file_format = "FFMPEG"
scene.render.ffmpeg.format = "MPEG4"
scene.render.ffmpeg.codec = "H264"
scene.render.ffmpeg.constant_rate_factor = "HIGH"
scene.render.filepath = os.path.join(RENDERS_DIR, "gear_pump_")

print("=" * 72)
print("Gear pump scene created.")
print(f"Collection : {COLLECTION_NAME}")
print(f"Objects    : {len(COLL.objects)}")
print(f"Frames     : 1–{FRAME_END} at {FPS} fps")
print(f"Resolution : {scene.render.resolution_x}x{scene.render.resolution_y}")
print(f"Output     : {scene.render.filepath}")
print("Inspect the viewport and render a test still before animation.")
print("=" * 72)

if RENDER_ON_RUN:
    bpy.ops.render.render(animation=True)
