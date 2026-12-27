import bpy,os,json
import numpy as np
from pathlib import Path
base=Path('../../site/downtown/models')
data=Path('../../workbench/townmesh.bin').read_bytes()
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=5;s.render.threads_mode='FIXED';s.render.threads=5
s.world=bpy.data.worlds.new('Afternoon');s.world.color=(.8,.8,.8)
offset=0;parts=[];faces=[];idx=0;meta=[];group=[]
for key,n,k in json.load(open('../../workbench/objects.json')):
 v=np.frombuffer(data,dtype=np.float32,count=3*n,offset=offset).reshape(-1,3);offset+=n*12
 f=np.frombuffer(data,dtype=np.uint32,count=k,offset=offset).reshape(-1,3);offset+=k*4
 # Each triangle stays on its original facade. Elevation is Z in Blender.
 parts.append(np.stack((v[:,0],-v[:,2],v[:,1]),axis=-1));faces.append(f+idx);idx+=n
 group.append((key,k//3));meta.append([key,n])
V=np.concatenate(parts);F=np.concatenate(faces).astype(np.int32)
m=bpy.data.meshes.new('Princeton streets and buildings')
m.vertices.add(len(V));m.vertices.foreach_set('co',V.ravel())
m.loops.add(F.size);m.loops.foreach_set('vertex_index',F.ravel())
m.polygons.add(len(F));m.polygons.foreach_set('loop_start',np.arange(0,F.size,3,dtype=np.int32))
m.update(calc_edges=True)
obj=bpy.data.objects.new('Princeton · 396 m',m);s.collection.objects.link(obj);obj.select_set(True);bpy.context.view_layer.objects.active=obj
ac=m.color_attributes.new(name='Cycles contact shading',type='FLOAT_COLOR',domain='CORNER');m.color_attributes.active_color=ac
print('Baking',len(V),len(F),flush=True)
bpy.ops.object.bake(type='AO',target='VERTEX_COLORS',use_clear=True)
rgb=np.empty((F.size,4),np.float32);ac.data.foreach_get('color',rgb.ravel())
ao=np.bincount(F.ravel(),weights=rgb[:,0],minlength=len(V))/np.maximum(1,np.bincount(F.ravel(),minlength=len(V)))
print('Shading',np.percentile(ao,[0,10,30,50,80,99]),flush=True)
(base/'map.ao').write_bytes((np.clip(ao,0,1)*255).astype('uint8').tobytes());(base/'map.json').write_text(json.dumps(meta))
for name,n in group:
 mat=bpy.data.materials.new(name);m.materials.append(mat)
matidx=np.repeat(np.arange(len(group),dtype=np.int32),[n for k,n in group])
m.polygons.foreach_set('material_index',matidx)
bpy.ops.wm.save_as_mainfile(filepath=str((Path('../../workbench')/'Downtown Princeton.blend').resolve()),compress=True)
