# Converte skins animadas em arquivos .blend editáveis. uso: python3 src/build/blender.py pasta_glb pasta_saida [render.png]
import bpy,sys,glob,os
ent,sai=sys.argv[1:3];os.makedirs(sai,exist_ok=True)
for f in sorted(glob.glob(ent+'/*.glb')):
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f)
    n=os.path.basename(f)[:-4];ac=[a.name for a in bpy.data.actions]
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'];mal=[o for o in bpy.data.objects if o.type=='MESH' and o.vertex_groups]
    bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f'{sai}/{n}.blend'),compress=True)
    print(n,'acoes',len(ac),ac[:7],'ossos',len(arm[0].data.bones) if arm else 0,'malhas',len(mal),'faces',sum(len(o.data.polygons) for o in mal))
    if len(sys.argv)>3:
        import math
        from mathutils import Vector
        sc=bpy.context.scene;cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);cam.location=(1.6,-6.2,1.9);cam.rotation_euler=(Vector((0,0,1.35))-cam.location).to_track_quat('-Z','Y').to_euler();sc.camera=cam
        l=bpy.data.objects.new('l',bpy.data.lights.new('l','SUN'));l.data.energy=3;l.rotation_euler=(.7,.2,.5);sc.collection.objects.link(l);w=bpy.data.worlds.new('w');sc.world=w;w.color=(.25,.3,.3)
        sc.render.engine='CYCLES';sc.cycles.samples=8;sc.cycles.device='CPU';sc.render.resolution_x=300;sc.render.resolution_y=360
        a=arm[0];
        for t in a.animation_data.nla_tracks: t.mute=not t.name.startswith('poder')
        a.animation_data.action=None;sc.frame_set(int(1.25*sc.render.fps));sc.render.filepath=os.path.abspath(sys.argv[3]).replace('.png',f'{n}.png');bpy.ops.render.render(write_still=True)
