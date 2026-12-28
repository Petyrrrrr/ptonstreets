import bpy,os,json
import numpy as np
from pathlib import Path
base=Path('../../site/downtown/models')
data=np.memmap('../../workbench/townmesh.bin',mode='r',dtype=np.uint8)
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=5;s.render.threads_mode='FIXED';s.render.threads=5
s.world=bpy.data.worlds.new('Afternoon');s.world.color=(.8,.8,.8)
with open('../../workbench/objects.json',encoding='utf-8') as source:
 catalog=json.load(source)
vertices=sum(n for _,n,_ in catalog)
triangles=sum(k for _,_,k in catalog)//3
V=np.empty((vertices,3),np.float32)
F=np.empty((triangles,3),np.int32)
offset=0;idx=0;tri=0;meta=[];group=[]
for key,n,k in catalog:
 v=np.frombuffer(data,dtype=np.float32,count=3*n,offset=offset).reshape(-1,3);offset+=n*12
 f=np.frombuffer(data,dtype=np.uint32,count=k,offset=offset).reshape(-1,3);offset+=k*4
 # Each triangle stays on its original facade. Elevation is Z in Blender.
 V[idx:idx+n,0]=v[:,0]
 V[idx:idx+n,1]=-v[:,2]
 V[idx:idx+n,2]=v[:,1]
 F[tri:tri+k//3]=f+idx
 idx+=n;tri+=k//3
 group.append((key,k//3));meta.append([key,n])
assert offset==len(data) and idx==vertices and tri==triangles
del v,f,data
m=bpy.data.meshes.new('Princeton streets and buildings')
m.vertices.add(len(V));m.vertices.foreach_set('co',V.ravel())
del V
m.loops.add(F.size);m.loops.foreach_set('vertex_index',F.ravel())
m.polygons.add(len(F));m.polygons.foreach_set('loop_start',np.arange(0,F.size,3,dtype=np.int32))
m.update(calc_edges=True)
obj=bpy.data.objects.new('Princeton · Nassau and northern streets',m);s.collection.objects.link(obj);obj.select_set(True);bpy.context.view_layer.objects.active=obj
ac=m.color_attributes.new(name='Cycles contact shading',type='FLOAT_COLOR',domain='CORNER');m.color_attributes.active_color=ac
print('Baking',vertices,len(F),flush=True)
bpy.ops.object.bake(type='AO',target='VERTEX_COLORS',use_clear=True)
rgb=np.empty((F.size,4),np.float32);ac.data.foreach_get('color',rgb.ravel())
ao=np.bincount(F.ravel(),weights=rgb[:,0],minlength=vertices)
del rgb
ao/=np.maximum(1,np.bincount(F.ravel(),minlength=vertices))
del F
print('Shading',np.percentile(ao,[0,10,30,50,80,99]),flush=True)
(base/'map.ao').write_bytes((np.clip(ao,0,1)*255).astype('uint8').tobytes());(base/'map.json').write_text(json.dumps(meta))
for name,n in group:
 mat=bpy.data.materials.new(name);m.materials.append(mat)
matidx=np.repeat(np.arange(len(group),dtype=np.int32),[n for k,n in group])
m.polygons.foreach_set('material_index',matidx)
if hasattr(bpy.context.preferences.filepaths,'file_preview_type'):
 bpy.context.preferences.filepaths.file_preview_type='NONE'
bpy.ops.wm.save_as_mainfile(filepath=str((Path('../../workbench')/'Downtown Princeton.blend').resolve()),compress=True)
