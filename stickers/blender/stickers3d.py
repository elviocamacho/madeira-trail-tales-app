"""Realistic 3D sticker renders (Blender 5.3 as a Python module, Cycles CPU) for the 15 story chapters.
usage: python3 stickers3d.py [id ...]   (PREVIEW=1 for a fast pass)   -> out/<id>-raw.png (square, opaque)
Same look as the filter props: warm key, cool fill, rim, AgX. Original procedural models, no third-party assets."""
import sys, os, math, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from common import *
import bmesh
from mathutils import Vector, Quaternion
OUT = os.environ.get('STK_OUT', os.path.join(HERE, 'out')); os.makedirs(OUT, exist_ok=True)
PREV = bool(os.environ.get('PREVIEW'))

def S():
    sc = reset((512, 512), transparent=False, samples=24 if PREV else 96)
    w = sc.world.node_tree.nodes['Background']; w.inputs[0].default_value = (0.008, 0.075, 0.062, 1); w.inputs[1].default_value = 1.0
    return sc
def rig(cam=((0, -7.2, 2.4)), tgt=(0, 0, 0.9), lens=62, key=330, fill=85, rim=190):
    camera(cam, tgt, lens)
    light('AREA', (-3.6, -4.6, 5.0), key, (1.0, 0.93, 0.82), 3.5, tgt)
    light('AREA', (4.8, -3.2, 2.4), fill, (0.75, 0.88, 1.0), 4, tgt)
    light('AREA', (1.5, 4.8, 3.6), rim, (1.0, 0.86, 0.7), 3, tgt)
def tex_mat(name, c1, c2, scale=8, kind='NOISE', rough=0.6, bump=0.25, metal=0.0, sss=0.0, detail=8):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    nt.links.new(tc.outputs['Object'], mp.inputs[0])
    if kind == 'NOISE': t = nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail
    elif kind == 'VORONOI': t = nt.nodes.new('ShaderNodeTexVoronoi'); t.inputs['Scale'].default_value = scale
    elif kind == 'WAVE': t = nt.nodes.new('ShaderNodeTexWave'); t.wave_type = 'RINGS'; t.rings_direction = 'Z'; t.inputs['Scale'].default_value = scale; t.inputs['Distortion'].default_value = 3; t.inputs['Detail'].default_value = 3
    elif kind == 'BRICK': t = nt.nodes.new('ShaderNodeTexBrick'); t.inputs['Scale'].default_value = scale
    nt.links.new(mp.outputs[0], t.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = (*c1, 1); ramp.color_ramp.elements[1].color = (*c2, 1)
    out = t.outputs.get('Fac') or t.outputs[0]
    if kind == 'BRICK':
        nt.links.new(t.outputs['Color'], b.inputs['Base Color']); fac = t.outputs['Fac']
        t.inputs['Color1'].default_value = (*c1, 1); t.inputs['Color2'].default_value = (*c2, 1); t.inputs['Mortar'].default_value = (0.22, 0.2, 0.18, 1)
    else:
        nt.links.new(out, ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color']); fac = out
    bm = nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = bump; bm.inputs['Distance'].default_value = 0.05
    nt.links.new(fac, bm.inputs['Height']); nt.links.new(bm.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Subsurface Weight'].default_value = sss
    return m
def put(o, m=None, loc=None, rot=None, scale=None, bevel=None, smooth=True):
    if loc is not None: o.location = loc
    if rot is not None: o.rotation_euler = rot
    if scale is not None: o.scale = scale
    if m is not None: o.data.materials.clear(); o.data.materials.append(m)
    if bevel:
        md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 4
    if smooth: shade_smooth(o)
    return o
def box(sz, loc, m, rot=(0, 0, 0), bevel=0.02): bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.active_object; return put(o, m, loc, rot, sz, bevel)
def cyl(r, h, loc, m, rot=(0, 0, 0), v=64, bevel=0.0): bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=v); o = bpy.context.active_object; return put(o, m, loc, rot, None, bevel)
def sph(r, loc, m, scale=(1, 1, 1), seg=48): bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=seg, ring_count=seg // 2); o = bpy.context.active_object; return put(o, m, loc, None, scale)
def cone(r1, r2, h, loc, m, v=48, rot=(0, 0, 0)): bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=h, vertices=v); o = bpy.context.active_object; return put(o, m, loc, rot)
def ground(m, r=2.6, z=0.0): return cyl(r, 0.12, (0, 0, z - 0.06), m, v=96, bevel=0.03)
STONE = lambda: tex_mat('stone', (0.05, 0.06, 0.055), (0.18, 0.18, 0.16), 6, 'NOISE', 0.85, 0.6)
GRASS = lambda: tex_mat('moss', (0.05, 0.16, 0.06), (0.14, 0.32, 0.1), 30, 'NOISE', 0.9, 0.5)

def sc_pr22h1():  # laurel wreath
    S(); rig((0, -7.6, 0.6), (0, 0, 0.6), 62)
    leafm = tex_mat('leaf', (0.05, 0.2, 0.07), (0.2, 0.42, 0.13), 12, 'NOISE', 0.35, 0.15, sss=0.3); leaf2 = tex_mat('leaf2', (0.08, 0.26, 0.1), (0.25, 0.5, 0.18), 14, 'NOISE', 0.35, 0.15, sss=0.3)
    berry = mat('berry', (0.04, 0.01, 0.03), 0.25); R = 1.3; random.seed(3)
    for i in range(34):
        a = i / 34 * 2 * math.pi
        for side in (-1, 1):
            r = R + side * 0.1
            p = Vector((r * math.cos(a), 0, 0.6 + r * math.sin(a))); t = Vector((-math.sin(a), 0, math.cos(a)))
            o = sph(0.5, p, leafm if side > 0 else leaf2, (0.3, 0.78, 0.04), 24)
            o.rotation_mode = 'QUATERNION'; q = t.to_track_quat('Y', 'Z') @ Quaternion((0, 0, 1), side * 0.55); o.rotation_quaternion = q @ Quaternion((0, 1, 0), random.uniform(-0.3, 0.3))
    for i in range(9):
        a = i * 0.7 + 0.3; sph(0.07, (R * math.cos(a), -0.05, 0.6 + R * math.sin(a)), berry)
def sc_pr22h2():  # mahogany log section
    S(); rig((0, -7.2, 1.4), (0, 0, 1.0), 62)
    wood = tex_mat('mahog', (0.25, 0.07, 0.025), (0.62, 0.22, 0.08), 3.2, 'WAVE', 0.4, 0.2); bark = tex_mat('bark', (0.07, 0.04, 0.03), (0.22, 0.14, 0.1), 5, 'NOISE', 0.9, 0.9)
    o = cyl(1.15, 0.9, (0, 0, 1.1), None, (math.radians(-90 + 22), 0, 0), 96, 0.02)
    o.data.materials.append(wood); o.data.materials.append(bark)
    for p in o.data.polygons: p.material_index = 0 if abs(p.normal.z) > 0.9 else 1
    ground(STONE(), 2.4)
def sc_pr22h3():  # pilgrims' rest house
    S(); rig((0, -7.2, 2.6), (0, 0, 1.0), 60)
    wall = tex_mat('wall', (0.3, 0.26, 0.2), (0.5, 0.45, 0.36), 10, 'NOISE', 0.9, 0.5); roof = tex_mat('roof', (0.35, 0.09, 0.05), (0.62, 0.2, 0.09), 20, 'NOISE', 0.7, 0.6)
    box((2.0, 1.5, 1.1), (0, 0, 0.55), wall); r = cone(1.5, 0.1, 0.9, (0, 0, 1.55), roof, 4, (0, 0, math.radians(45))); r.scale = (1.3, 0.95, 1)
    box((0.45, 0.06, 0.8), (0, -0.76, 0.4), mat('door', (0.12, 0.06, 0.03), 0.6)); box((0.34, 0.06, 0.3), (0.6, -0.76, 0.62), mat('win', (0.9, 0.75, 0.35), 0.4, emit=(1, 0.7, 0.3), emit_strength=3))
    box((1.4, 0.3, 0.12), (0, -1.1, 0.25), tex_mat('bench', (0.3, 0.17, 0.08), (0.5, 0.3, 0.15), 6, 'WAVE', 0.6, 0.2)); ground(GRASS(), 2.7)
    light('POINT', (0.6, -1.3, 0.62), 60, (1, 0.7, 0.35), 0.3)
def sc_pr22h4():  # lava
    S(); rig((0, -7.2, 2.0), (0, 0, 1.0), 60, key=300)
    m = bpy.data.materials.new('lava'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3.2; n.inputs['Detail'].default_value = 10
    v = nt.nodes.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = 5
    nt.links.new(tc.outputs['Object'], n.inputs['Vector']); nt.links.new(tc.outputs['Object'], v.inputs['Vector'])
    rg = nt.nodes.new('ShaderNodeValToRGB'); rg.color_ramp.elements[0].position = 0.01; rg.color_ramp.elements[1].position = 0.07; rg.color_ramp.elements[0].color = (1, 0.18, 0.01, 1); rg.color_ramp.elements[1].color = (0.01, 0.01, 0.01, 1)
    nt.links.new(v.outputs['Distance'], rg.inputs[0]); nt.links.new(rg.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 2.2
    nt.links.new(rg.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.9
    bm = nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = 0.8; nt.links.new(n.outputs[0], bm.inputs['Height']); nt.links.new(bm.outputs[0], b.inputs['Normal'])
    cone(1.7, 0.35, 1.9, (0, 0, 0.95), m, 96)
    sph(0.34, (0, 0, 1.93), mat('crater', (1, 0.45, 0.1), 0.5, emit=(1, 0.4, 0.05), emit_strength=6), (1, 1, 0.4))
    light('POINT', (0, -0.2, 2.3), 250, (1, 0.45, 0.12), 0.4); ground(STONE(), 2.6)
    smoke = mat('smoke', (0.5, 0.5, 0.5), 1)
    for i, (x, z, r) in enumerate([(0.1, 2.45, 0.3), (0.4, 2.95, 0.42), (0.9, 3.55, 0.55)]): sph(r, (x, 0.2, z), smoke)
def sc_pr22h5():  # espetada
    S(); rig((0, -5.6, 3.4), (0, 0, 0.45), 58)
    cer = mat('plate', (0.28, 0.1, 0.05), 0.3); beef = tex_mat('beef', (0.18, 0.05, 0.02), (0.42, 0.14, 0.05), 25, 'NOISE', 0.35, 0.3, sss=0.15)
    cyl(1.9, 0.1, (0, 0, 0.05), cer, v=96, bevel=0.03); cyl(1.45, 0.04, (0, 0, 0.11), mat('plate2', (0.22, 0.08, 0.04), 0.3), v=96)
    cyl(0.05, 3.6, (0, 0, 0.62), mat('skewer', (0.8, 0.8, 0.82), 0.2, 1.0), (0, math.radians(90), math.radians(8)))
    random.seed(1); x = -1.2
    for i in range(6):
        box((0.4, 0.42, 0.4), (x + i * 0.45, -i * 0.063 + 0.0, 0.62), beef, (random.uniform(-.2, .2), random.uniform(-.2, .2), math.radians(8) + random.uniform(-.2, .2)), 0.06)
        if i < 5:
            l = sph(0.5, (x + i * 0.45 + 0.23, -i * 0.063 - 0.02, 0.62), tex_mat('bay', (0.08, 0.2, 0.06), (0.2, 0.4, 0.12), 12, 'NOISE', 0.4, 0.2), (0.04, 0.36, 0.22), 24)
    for k in range(3): sph(0.5, (random.uniform(-1.1, 1.1), random.uniform(0.4, 0.9), 0.14), tex_mat('bay', (0.08, 0.2, 0.06), (0.2, 0.4, 0.12), 12, 'NOISE', 0.4, 0.2), (0.3, 0.12, 0.02), 24)
def sc_pr15h1():  # witches' crossroads
    S(); rig((0, -9.0, 2.0), (0, 0, 1.8), 66, key=230, fill=50, rim=420)
    wood = tex_mat('post', (0.1, 0.06, 0.035), (0.28, 0.18, 0.1), 9, 'WAVE', 0.8, 0.5)
    cyl(0.14, 3.0, (0, 0, 1.5), wood, v=24); box((1.3, 0.07, 0.38), (0.55, -0.12, 2.35), wood, (0, 0, math.radians(8))); box((1.2, 0.07, 0.36), (-0.5, -0.12, 1.85), wood, (0, 0, math.radians(-6)))
    hat = mat('hat', (0.03, 0.02, 0.04), 0.7); cyl(0.34, 0.04, (0, 0, 3.02), hat); cone(0.24, 0.0, 0.7, (0, 0, 3.4), hat); cyl(0.245, 0.1, (0, 0, 3.12), mat('band', (0.5, 0.3, 0.1), 0.4))
    sph(0.55, (2.2, 4.0, 3.3), mat('moon', (1, 0.96, 0.85), 0.5, emit=(1, 0.95, 0.8), emit_strength=6)); light('POINT', (1.4, 1.5, 3.4), 500, (0.8, 0.88, 1), 0.6)
    for x in (-0.18, 0.18): sph(0.04, (x - 1.2, 2.2, 0.35), mat('eye', (1, 0.1, 0.05), 0.3, emit=(1, 0.1, 0.03), emit_strength=25))
    ground(tex_mat('dirt', (0.04, 0.03, 0.02), (0.15, 0.11, 0.07), 14, 'NOISE', 0.95, 0.6), 2.7)
def sc_larano1():  # cliff over the sea
    S(); rig((0, -9.0, 2.6), (-0.4, 0, 1.1), 68)
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.active_object; o.scale = (2.8, 1.9, 2.4); o.location = (-0.6, 0.4, 1.1)
    sd = o.modifiers.new('s', 'SUBSURF'); sd.subdivision_type = 'SIMPLE'; sd.levels = 6; sd.render_levels = 6
    tx = bpy.data.textures.new('c', 'CLOUDS'); tx.noise_scale = 0.9; dd = o.modifiers.new('d', 'DISPLACE'); dd.texture = tx; dd.strength = 0.9; dd.mid_level = 0.45
    o.data.materials.append(tex_mat('rock', (0.05, 0.045, 0.04), (0.3, 0.24, 0.18), 7, 'NOISE', 0.9, 1.4, detail=12)); shade_smooth(o)
    bpy.ops.mesh.primitive_plane_add(size=14); p = bpy.context.active_object; p.location = (0, 0, 0.02); p.data.materials.append(mat('sea', (0.02, 0.2, 0.24), 0.55, 0.0))
def sc_larano2():  # goatskin wine carrier
    S(); rig((0, -7.0, 1.6), (0, 0, 1.1), 60)
    lea = tex_mat('leather', (0.16, 0.06, 0.02), (0.42, 0.2, 0.08), 6, 'NOISE', 0.5, 0.5, sss=0.1)
    sph(1.0, (0, 0, 1.15), lea, (1.0, 0.68, 1.22), 96); cyl(0.2, 0.55, (0, 0, 2.55), lea, (0, 0, 0), 32); cyl(0.24, 0.12, (0, 0, 2.86), mat('cork', (0.5, 0.35, 0.18), 0.8), v=32)
    for dx, dz in ((0.95, 0.95), (-0.95, 0.95)): sph(0.14, (dx, 0, dz), lea, (1, 0.6, 1), 24)
    bpy.ops.mesh.primitive_torus_add(major_radius=1.35, minor_radius=0.045, major_segments=96, minor_segments=12); t = bpy.context.active_object
    put(t, mat('strap', (0.06, 0.03, 0.015), 0.7), (0, -0.05, 2.1), (math.radians(90), 0, 0), (1, 1.5, 1)); ground(STONE(), 2.5)
    for z in (0.6, 1.0, 1.4): bpy.ops.mesh.primitive_torus_add(major_radius=0.99, minor_radius=0.012, major_segments=64, minor_segments=8); put(bpy.context.active_object, mat('seam', (0.08, 0.03, 0.01), 0.7), (0, 0, z), None, (1.0, 0.7, 0.2))
def sc_larano3():  # steam mill chimney
    S(); rig((0, -11.5, 2.6), (0, 0, 2.2), 70)
    br = tex_mat('brick', (0.38, 0.11, 0.07), (0.6, 0.2, 0.12), 14, 'BRICK', 0.85, 0.5)
    box((1.0, 1.0, 3.2), (0, 0, 1.6), br); box((1.2, 1.2, 0.2), (0, 0, 3.3), br); box((2.6, 1.6, 1.3), (-0.2, -0.8, 0.65), br); box((2.8, 1.8, 0.2), (-0.2, -0.8, 1.35), mat('roof', (0.15, 0.1, 0.08), 0.8))
    box((0.35, 0.06, 0.6), (-0.1, -1.62, 0.4), mat('door', (0.05, 0.03, 0.02), 0.6)); box((0.3, 0.06, 0.34), (-1.0, -1.62, 0.7), mat('win', (1, 0.8, 0.4), 0.3, emit=(1, 0.7, 0.3), emit_strength=3))
    cyl(0.05, 0.5, (0.9, -0.9, 1.65), mat('brass', (0.9, 0.62, 0.2), 0.25, 1.0), v=24)
    sm = mat('steam', (0.9, 0.9, 0.9), 1.0)
    for x, y, z, r in [(0.15, 0, 3.8, 0.34), (0.35, 0.1, 4.3, 0.5), (0.75, 0.2, 4.9, 0.66), (1.3, 0.2, 5.5, 0.5)]: sph(r, (x, y, z), sm)
    ground(STONE(), 3.1)
def sc_larano4():  # sugar cane (glass composited later)
    S(); rig((0, -9.8, 2.2), (0, 0, 1.9), 80)
    cane = tex_mat('cane', (0.22, 0.32, 0.08), (0.6, 0.55, 0.2), 4, 'WAVE', 0.4, 0.15); ring = mat('node', (0.3, 0.24, 0.1), 0.6)
    for x, tilt, h in [(-1.55, -0.08, 3.4), (-1.2, 0.02, 3.7), (-0.85, 0.1, 3.3)]:
        cyl(0.1, h, (x, 0, h / 2), cane, (0, tilt, 0), 24)
        for k in range(1, int(h / 0.55)):
            z = k * 0.55; bpy.ops.mesh.primitive_torus_add(major_radius=0.1, minor_radius=0.025, major_segments=24, minor_segments=8); put(bpy.context.active_object, ring, (x + math.sin(tilt) * z, 0, z))
        for j in range(3): sph(0.5, (x + 0.5 + j * 0.25, 0.05, h - 0.1 - j * 0.15), tex_mat('cl', (0.1, 0.25, 0.06), (0.3, 0.5, 0.15), 10, 'NOISE', 0.4, 0.1), (0.7, 0.03, 0.05), 24)
    ground(STONE(), 3.0)
def sc_ps1():  # castle tower + cannon
    S(); rig((0, -10.0, 2.8), (0.15, 0, 1.7), 68)
    st = tex_mat('castle', (0.3, 0.29, 0.26), (0.45, 0.43, 0.38), 5, 'BRICK', 0.9, 0.7)
    box((1.3, 1.3, 2.8), (-0.9, 0.3, 1.4), st); box((1.6, 1.6, 0.25), (-0.9, 0.3, 2.9), st)
    for x, y in [(-1.6, -0.4), (-0.2, -0.4), (-1.6, 1.0), (-0.2, 1.0), (-0.9, -0.4), (-0.9, 1.0)]: box((0.32, 0.32, 0.36), (x, y, 3.2), st)
    box((0.3, 0.06, 0.8), (-0.9, -0.36, 0.4), mat('door', (0.06, 0.04, 0.03), 0.6)); box((0.14, 0.06, 0.4), (-0.9, -0.36, 1.9), mat('slit', (0.01, 0.01, 0.01), 0.9))
    iron = mat('iron', (0.05, 0.05, 0.055), 0.35, 1.0); wood = tex_mat('carr', (0.15, 0.08, 0.04), (0.4, 0.24, 0.12), 7, 'WAVE', 0.7, 0.3)
    cyl(0.2, 1.7, (1.3, -0.8, 0.8), iron, (math.radians(90), math.radians(-35), 0), 48, 0.01); sph(0.2, (0.63, -0.8, 0.45), iron, seg=32)
    box((1.4, 0.7, 0.2), (1.2, -0.8, 0.32), wood, (0, math.radians(-8), 0))
    for y in (-1.15, -0.45): cyl(0.4, 0.12, (1.0, y, 0.4), wood, (math.radians(90), 0, 0), 48, 0.01)
    ground(tex_mat('ps-ground', (0.2, 0.14, 0.07), (0.42, 0.32, 0.17), 25, 'NOISE', 0.95, 0.4), 3.2)
def sc_ps2():  # planted pines
    S(); rig((0, -8.0, 2.4), (0, 0, 1.4), 62, key=620)
    pine = tex_mat('pine', (0.02, 0.11, 0.05), (0.08, 0.28, 0.11), 40, 'NOISE', 0.85, 0.8); trunk = tex_mat('trunk', (0.1, 0.06, 0.03), (0.25, 0.15, 0.08), 8, 'NOISE', 0.9, 0.8)
    for x, y, s in [(-1.4, 0.2, 0.8), (1.5, 0.1, 0.85), (0, 0.9, 1.15), (-0.5, -0.9, 0.55), (0.8, -1.0, 0.5)]:
        cyl(0.09 * s, 0.7 * s, (x, y, 0.35 * s), trunk, v=16)
        for k, (r, hh, z) in enumerate([(0.85, 1.0, 0.95), (0.65, 0.9, 1.6), (0.42, 0.8, 2.15)]): cone(r * s, 0.0, hh * s * 1.15, (x, y, z * s), pine, 48)
    ground(tex_mat('sand', (0.22, 0.15, 0.07), (0.45, 0.34, 0.18), 30, 'NOISE', 0.95, 0.4), 2.9)
def sc_ps3():  # basalt prisms
    S(); rig((0, -7.4, 3.6), (0, 0, 0.9), 58)
    bm = tex_mat('basalt', (0.035, 0.04, 0.045), (0.16, 0.17, 0.18), 5, 'NOISE', 0.7, 0.4)
    random.seed(5); pts = []
    for row in range(-3, 4):
        for col in range(-3, 4):
            x = col * 0.62 + (0.31 if row % 2 else 0); y = row * 0.54
            d = math.hypot(x, y)
            if d < 1.75: pts.append((x, y, d))
    for x, y, d in pts:
        h = max(0.35, 2.7 - d * 1.15 + random.uniform(-0.3, 0.3)); o = cyl(0.36, h, (x, y, h / 2), bm, (0, 0, math.radians(30)), 6, 0.012)
    ground(tex_mat('sandb', (0.22, 0.15, 0.07), (0.45, 0.34, 0.18), 30, 'NOISE', 0.95, 0.4), 2.6)
def sc_ps4():  # bolo do caco
    S(); rig((0, -6.8, 3.4), (0, 0, 0.3), 60, key=900)
    bread = tex_mat('caco', (0.62, 0.36, 0.14), (0.9, 0.66, 0.34), 7, 'NOISE', 0.7, 0.35, sss=0.2)
    o = cyl(1.75, 0.34, (0, 0, 0.3), bread, v=128, bevel=0.14); o.scale = (1, 0.92, 1)
    sc = tex_mat('burn', (0.32, 0.14, 0.04), (0.8, 0.52, 0.2), 3.5, 'VORONOI', 0.8, 0.2); cyl(1.69, 0.02, (0, 0, 0.482), sc, v=128).scale = (1, 0.92, 1)
    bt = mat('butter', (0.95, 0.8, 0.3), 0.3, sss=0.5); box((0.7, 0.55, 0.22), (0.1, -0.1, 0.58), bt, (0, 0, math.radians(-12)), 0.07)
    for i in range(14): sph(0.06, (random.uniform(-0.6, 0.6) + 0.1, random.uniform(-0.4, 0.3) - 0.1, 0.7), mat('pars', (0.1, 0.3, 0.08), 0.6), (1.3, 0.8, 0.3), 12)
    cyl(2.0, 0.08, (0, 0, -0.01), tex_mat('wb', (0.2, 0.12, 0.06), (0.5, 0.33, 0.18), 8, 'WAVE', 0.6, 0.3), v=96, bevel=0.02)

SCENES = {'pr-22-h1': sc_pr22h1, 'pr-22-h2': sc_pr22h2, 'pr-22-h3': sc_pr22h3, 'pr-22-h4': sc_pr22h4, 'pr-22-h5': sc_pr22h5,
          'pr-15-h1': sc_pr15h1, 'larano-h1': sc_larano1, 'larano-h2': sc_larano2, 'larano-h3': sc_larano3, 'larano-h4': sc_larano4,
          'ps-h1': sc_ps1, 'ps-h2': sc_ps2, 'ps-h3': sc_ps3, 'ps-h4': sc_ps4}
if __name__ == '__main__':
    for id in (sys.argv[1:] or SCENES):
        SCENES[id](); render(os.path.join(OUT, id + '-raw.png')); print('done', id, flush=True)
