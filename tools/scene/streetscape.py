"""Blender model library and offline Cycles shading. +Y in Blender points towards the north of the scene."""
import bpy,bmesh,os,sys,math,random,json,struct
import numpy as np
from mathutils import Vector
from math import sin,cos,tau,pi
from pathlib import Path
out=Path('../../site/downtown/models')
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES';s.cycles.samples=8;s.render.threads_mode='FIXED';s.render.threads=6
s.world=bpy.data.worlds.new('Summer');s.world.color=(.8,.8,.8)
colors={};library={};data=bytearray()
def rgb(c):return [(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]
def mat(c):
 if c not in colors:
  m=bpy.data.materials.new(c);m.diffuse_color=(*rgb(c[:6]),1)
  m.roughness=.2 if c.endswith('G') else .58;m.metallic=.65 if c.endswith('M') else .07
  colors[c]=m
 return colors[c]
iron='293232M';pale='e7dcc1';bronze='b38e55M';tire='17191b';glass='344654G';chrome='bebdb9M';steel='51585bM'
def start():
 global V,F,C
 V=[];F=[];C=[]
def face(ids,c,smooth=False):
 F.append(ids);C.append((c,smooth))
def rings(rr,c,smooth=False,cap=True):
 base=len(V);n=len(rr[0])
 for i,r in enumerate(rr):
  V.extend(r)
  if i:
   for j in range(n):
    a=base+(i-1)*n+j;b=base+(i-1)*n+(j+1)%n
    face((a,b,b+n,a+n),c[i-1] if isinstance(c,list) else c,smooth)
 if cap:
  face(tuple(range(base+n-1,base-1,-1)),c[0] if isinstance(c,list) else c)
  face(tuple(range(len(V)-n,len(V))),c[-1] if isinstance(c,list) else c)
def tube(a,b,r,c,r2=None,n=10):
 a,b=Vector(a),Vector(b);z=(b-a).normalized()
 u=z.cross(Vector((0,0,1)) if abs(z.z)<.9 else Vector((0,1,0))).normalized();v=z.cross(u)
 rings([[tuple(p+R*(cos(tau*i/n)*u+sin(tau*i/n)*v)) for i in range(n)] for p,R in [(a,r),(b,r if r2 is None else r2)]],c,True)
def ball(x,y,z,a,b,d,c,n=10,h=6):
 rings([[(x+a*cos(t)*cos(tau*j/n),y+b*cos(t)*sin(tau*j/n),z+d*sin(t)) for j in range(n)]for t in [-1.563+i*3.126/h for i in range(h+1)]],c,True)
def box(x,y,z,w,l,h,c,bevel=0):
 def outline(d):
  a=w/2-d;b=l/2-d;q=min(a*.4,b*.4,bevel*.9)
  return [(-a+q,-b),(a-q,-b),(a,-b+q),(a,b-q),(a-q,b),(-a+q,b),(-a,b-q),(-a,-b+q)] if bevel else [(-a,-b),(a,-b),(a,b),(-a,b)]
 q=min(w/4,l/4,h/4,bevel)
 rings([[(x+a,y+b,z+k)for a,b in outline(d)]for d,k in ([(q,-h/2),(0,-h/2+q),(0,h/2-q),(q,h/2)] if q else [(0,-h/2),(0,h/2)])],c)
def finish(name,bake=True):
 m=bpy.data.meshes.new(name);m.from_pydata(V,[],F);m.update()
 obj=bpy.data.objects.new(name,m);s.collection.objects.link(obj)
 palette=list(dict.fromkeys(c for c,_ in C))
 for col in palette:m.materials.append(mat(col))
 for p,(c,b)in zip(m.polygons,C):p.material_index=palette.index(c);p.use_smooth=b
 bm=bmesh.new();bm.from_mesh(m);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(m);bm.free();m.update()
 bpy.ops.object.select_all(action='DESELECT');obj.select_set(True);bpy.context.view_layer.objects.active=obj
 layer=m.color_attributes.new(name='CyclesAO',type='FLOAT_COLOR',domain='CORNER');m.color_attributes.active_color=layer
 if bake:bpy.ops.object.bake(type='AO',target='VERTEX_COLORS',use_clear=True)
 m.calc_loop_triangles()
 raw=[];idx=[];seen={}
 for tri in m.loop_triangles:
  color=palette[tri.material_index]
  for li in tri.loops:
   if li not in seen:
    seen[li]=len(raw);v=m.vertices[m.loops[li].vertex_index]
    x,y,z=v.co;a,b,d=m.corner_normals[li].vector
    light=layer.data[li].color[0] if bake else 1
    raw.append((x,z,-y,a,d,-b,*[k*(.48+.52*light)for k in rgb(color)],float(color.endswith('G')),float(color.endswith('M')),float(color.endswith('P'))))
   idx.append(seen[li])
 library[name]=[len(data),len(raw),len(idx)]
 data.extend(np.array(raw,dtype='<f4').tobytes());data.extend(np.array(idx,dtype='<u4').tobytes())
 obj.location=((len(library)-1)%5*5,(len(library)-1)//5*6,0);obj.hide_render=True
 print(name,len(idx)//3,flush=True)
def vehicle(name,suv=False,van=False):
 start();paint='d2d0ccP';H=1.94 if van else 1.73 if suv else 1.43
 # cross-sections from rear to bonnet
 rear=-2.28 if van else -2.21;front=2.24
 def footprint(z,w,y0,y1,curve):
  return [(w*cos(t), (y0+y1)/2+(y1-y0)/2*sin(t),z)for t in []] or [(x,y,z)for x,y in [(-w+curve,y0),(w-curve,y0),(w-.033,y0+.075),(w,y0+curve),(w,y1-curve),(w-.05,y1+.079-curve),(w-curve,y1),(-w+curve,y1),(-w+.05,y1+.079-curve),(-w,y1-curve),(-w,y0+curve),(-w+.033,y0+.075)]]
 def ring(z,w,y0,y1):return footprint(z,w,y0,y1,.245)
 deck=1.045 if suv else .922
 rings([ring(.225,.793,rear+.19,front-.15),ring(.325,.89,rear+.054,front-.037),ring(.438,.936,rear,front),ring(.625,.947,rear+.008,front-.025),ring(deck-.147,.934,rear+.035,front-.087),ring(deck,.875,rear+.115,front-.34)],[tire,iron,paint,paint,paint],True)
 back=rear+.14 if suv else -1.797;topback=rear+.285 if van else -1.83 if suv else -1.095
 apex=.717 if van else .517
 rings([ring(deck-.014,.877,back,1.393),ring(deck+.038,.866,back+.033,1.35),ring(H-.1,.746,topback,apex),ring(H-.053,.735,topback+.028,apex-.04),ring(H-.005,.65,topback+.136,apex-.136)],[iron,glass,paint,paint],True)
 for j in [-1,1]:
  # Front and rear lights, trim and roof pillars
  box(j*.581,front-.039,deck-.233,.485,.105,.156,'dfebe5G',.032)
  box(j*.613,rear+.022,deck-.233,.482,.116,.155,'ae231cG',.03)
  box(j*.609,rear-.04,deck-.224,.175,.018,.036,'ffdfc1G')
  for i in [-1,1]:
   box(j*.647,(front if i>0 else rear)+i*.005,.43,.238,.032,.047,'c5372e' if i<0 else 'b8c5c7')
  tube((j*.849,1.18,deck),(j*.727,apex-.095,H-.103),.052,paint,.043,8)
  tube((j*.872,-.22,deck),(j*.756,-.22,H-.088),.059,tire,.061,8)
  tube((j*.852,back+.12,deck),(j*.714,topback+.122,H-.085),.102,paint,.078,9)
  tube((j*.866,back+.175,deck),(j*.877,1.21,deck),.016,chrome,n=6)
  if suv:
   tube((j*.852,-1.12,deck),(j*.754,-1.13,H-.08),.043,tire,n=7)
   tube((j*.564,topback+.22,H+.016),(j*.564,apex-.17,H+.016),.026,steel,n=7)
  if van:box(j*.804,-1.196,1.383,.058,1.62,.648,paint,.02)
  ball(j*.987,1.007,deck+.066,.148,.102,.068,paint)
  ball(j*.993,.936,deck+.068,.121,.028,.051,glass)
  for pos in [-1.101,-.015]:
   box(j*.949,pos,deck-.174,.037,.195,.035,chrome)
  box(j*.924,0,.33,.064,2.035,.09,iron)
  box(j*.922,front-.45,deck-.22,.022,.16,.042,'d48f40G')
  for y in [-1.419,1.425]:
   r=.366 if suv else .336
   tube((j*.68,y,r+.02),(j*.89,y,r+.02),r+.068,tire,n=18)
   tube((j*.723,y,r),(j*.983,y,r),r,tire,n=24)
   tube((j*.978,y,r),(j*.99,y,r),r*.705,chrome,n=20)
   tube((j*.991,y,r),(j*.996,y,r),r*.634,steel,n=20)
   for k in range(7):
    t=tau*k/7;tube((j*.998,y,r),(j*.999,y+r*.631*cos(t),r+r*.631*sin(t)),.028,chrome,.015,5)
   tube((j*.998,y,r),(j*1.013,y,r),.064,chrome,n=9)
  box(j*.63,front-.01,.395,.22,.06,.085,iron,.012)
  box(j*.63,front+.018,.395,.14,.02,.052,'dfebe5G')
 box(0,front-.02,deck-.28,.704,.094,.248,iron,.018)
 for j in range(4):box(0,front+.029,deck-.358+j*.055,.694,.013,.009,chrome)
 for y in [rear-.014,front+.026]:box(0,y,.52,.369,.022,.159,'edddae')
 box(0,rear-.011,deck-.211,.704,.038,.021,chrome)
 box(0,front+.008,.36,.962,.047,.088,tire)
 box(0,rear+.02,.31,1.38,.12,.14,tire,.02)
 tube((-.52,rear+.12,.27),(-.52,rear-.035,.27),.036,chrome,n=10)
 for wx in [-.32,.18]:
  tube((wx,1.36,deck+.035),(wx+.42,1.24,deck+.095),.011,tire,n=5)
 if suv:
  tube((0,back+.04,deck+.07),(.28,back+.03,deck+.16),.011,tire,n=5)
 box(0,topback+.32,H+.028,.042,.15,.064,paint,.012)
 finish(name)
def coach():
 start()
 paint='8c9094P'; glazing='53606aG'; rubber='191d22'; silver='afb6b7M'
 # High-deck touring coach, with luggage hatches and three axles.
 box(0,0,1.245,2.516,13.55,1.885,paint,.17)
 box(0,-.065,2.769,2.472,13.303,1.61,glazing,.22)
 box(0,-.092,3.593,2.448,13.139,.256,paint,.126)
 box(0,-.996,3.771,2.064,5.781,.26,steel,.112)
 for i in [-1,1]:
  for z in [.47,1.93,2.071,3.46]:box(i*1.255,0,z,.03,13.087,.024,silver)
  for j in range(9):
   box(i*1.233,-6.36+1.534*j,2.802,.034,.062,1.33,rubber)
  for j in range(5):
   y=-2.518+1.418*j
   box(i*1.263,y,1.015,.014,1.384,1.043,paint)
   box(i*1.279,y,1.375,.024,.172,.037,silver)
  # Split louvers and stainless skirting between the wheel wells.
  for j in range(12):
   box(i*1.271,-1.625,.498+j*.067,.03,1.072,.031,silver)
   box(i*1.271,-5.776,1.691+j*.031,.032,1.165,.013,rubber)
  for y in [-5.26,-2.15,3.443]:
   box(i*1.279,y,.594,.025,.181,.057,'cf913bG')
  for j in range(14):box(i*1.272,-5.84,.581+j*.068,.03,1.265,.035,silver)
  for y in [-4.335,-2.956,4.392]:
   tube((i*1.25,y,.514),(i*1.285,y,.514),.573,rubber,n=36)
   tube((i*1.057,y,.512),(i*1.306,y,.512),.511,tire,n=32)
   tube((i*1.304,y,.512),(i*1.323,y,.512),.348,chrome,n=32)
   tube((i*1.324,y,.512),(i*1.347,y,.512),.18,steel,.124,24)
   for k in range(10):
    a=tau*k/10
    tube((i*1.322,y+.269*cos(a),.512+.269*sin(a)),(i*1.33,y+.269*cos(a),.512+.269*sin(a)),.034,iron,n=7)
  tube((i*1.144,6.33,2.64),(i*1.495,6.84,2.553),.057,steel)
  box(i*1.491,6.78,2.24,.178,.226,.751,rubber,.07)
  box(i*1.081,-6.776,1.14,.215,.031,.891,rubber,.02)
  for j in range(4):box(i*1.081,-6.798,.79+j*.205,.176,.02,.154,'bc3029G' if j<3 else 'dca454G',.019)
  box(i*.908,6.776,.803,.558,.033,.187,'eeeeceG')
  for y in [-6.21,-1.89,2.62,6.08]:box(i*1.274,y,.504,.026,.127,.053,'d48f40G')
 for j in range(14):box(0,-6.724,2.143+.078*j,1.959,.037,.036,steel)
 box(0,-6.748,2.834,.773,.022,.268,rubber)
 box(0,-6.743,3.424,.561,.042,.047,'ce3434G')
 for j in range(9):box(0,-6.779,1.146+j*.078,1.578,.027,.038,rubber)
 for j in range(6):box(0,6.78,.711+j*.059,1.112,.028,.024,silver)
 for i in [-1,1]:box(0,i*6.789,.642,.4,.025,.176,'e8ddbe')
 box(0,6.58,1.724,2.371,.206,.715,glazing,.047)
 box(0,6.624,2.353,.067,.063,2.052,rubber)
 finish('coach')

def bench():
 start()
 for x in [-.752,0,.752]:
  for a in [-1,1]:
   tube((x,a*.285,.012),(x,a*.157,.464),.042 if x else .028,iron,.032 if x else .024)
   if x:
    box(x,a*.285,.028,.125,.165,.046,iron,.01)
  tube((x,-.279,.433),(x,.28,.433),.048 if x else .028,iron)
  tube((x,.224,.417),(x,.378,1.014),.039 if x else .026,iron)
  if x:
   tube((x,.28,.713),(x,-.257,.713),.032,iron)
   tube((x,-.226,.461),(x,-.249,.713),.031,iron)
   # Cast-iron armrest scroll front & side rail brace
   tube((x,-.257,.713),(x,-.308,.655),.024,iron,n=8)
   tube((x,-.21,.22),(x,.21,.22),.022,iron,n=8)
 # Lower horizontal cross-stretcher linking legs
 tube((-.752,0,.22),(.752,0,.22),.022,iron,n=8)
 for i in range(6):
  box(0,-.219+i*.089,.485-.026*sin(i*.63),1.844,.079,.051,'93593a' if i%2 else '895335',.011)
 for i in range(5):
  box(0,.212+i*.026,.589+i*.09,1.844,.043,.078,'996340' if i%2 else '8e5a39',.011)
 finish('bench')
def cycle():
 start()
 for a in [-.553,.553]:
  for i in range(24):
   t=pi*i/12;u=pi*(i+1)/12
   def rim(T):return(.025,a+.341*cos(T),.345+.341*sin(T))
   tube(rim(t),rim(u),.024,tire,n=6)
   if i%2==0:tube((.025,a,.345),rim(t),.003,chrome,n=3)
 A=(0,-.553,.345);B=(0,-.056,.306);C=(0,-.206,.815);D=(0,.409,.81)
 for p,q in [(A,B),(B,C),(A,C),(C,D),(B,D),(D,(.025,.553,.345))]:tube(p,q,.022,'206966M',n=7)
 tube(C,(0,-.238,.934),.024,chrome);ball(0,-.236,.948,.093,.152,.037,tire)
 tube(D,(0,.386,1.057),.018,steel);tube((-.298,.386,1.046),(.298,.386,1.046),.019,iron)
 tube((-.085,-.056,.308),(.062,-.056,.308),.087,steel)
 for x in [-.131,.131]:box(x,-.056,.309+x,.129,.06,.025,tire)
 finish('bike')
def binmodel():
 start()
 # Base pedestal flange & recessed dark inner liner
 tube((0,0,.0),(0,0,.048),.292,iron,.276,20)
 tube((0,0,.044),(0,0,.873),.262,iron,.315,16)
 for i in range(16):
  a=i*pi/8
  tube((.273*cos(a),.273*sin(a),.081),(.333*cos(a),.333*sin(a),.87),.019,steel,n=5)
 for z,r in [(.12,.296),(.48,.318),(.835,.348),(.874,.358),(.928,.256)]:
  tube((0,0,z),(0,0,z+.044),r,iron,n=24)
 tube((0,0,.916),(0,0,.976),.193,'141717',n=18)
 finish('litter')
def cafe():
 start()
 # Weighted 4-foot cast-iron bistro base, fluted column & beveled wood top
 tube((0,0,.008),(0,0,.052),.31,iron,.23,18);tube((0,0,.045),(0,0,.756),.057,iron,.038,12)
 for k in range(4):
  a=k*pi/2+pi/4
  tube((0,0,.075),(.33*cos(a),.33*sin(a),.022),.028,iron,.022,6)
  tube((0,0,.74),(.26*cos(a),.26*sin(a),.755),.016,iron,n=5)
 tube((0,0,.752),(0,0,.778),.438,iron,n=28)
 tube((0,0,.764),(0,0,.816),.433,'baa17b',n=28)
 for i in [-1,1]:
  for a in [-1,1]:
   for b in [-1,1]:
    tube((i*.771+a*.209,b*.19,.01),(i*.771+a*.186,b*.17,.455),.015,iron,n=6)
   tube((i*.771+a*.198,-.175,.18),(i*.771+a*.198,.175,.18),.011,iron,n=5)
   tube((i*.94,a*.182,.421),(i*.986,a*.193,.913),.018,iron,n=6)
  tube((i*.986,-.193,.913),(i*.986,.193,.913),.016,iron,n=6)
  for k in range(5):box(i*.771,-.172+k*.087,.448,.416,.078,.036,'926343',.008)
  for k in range(3):box(i*(.975+.009*k),0,.738+.073*k,.038,.404,.064,'926343',.008)
 finish('cafe')
def hydrant():
 start();red='af3627M'
 for z,r,h,c in [(0,.212,.097,iron),(.09,.151,.495,red),(.557,.192,.064,red),(.602,.124,.12,red)]:
  tube((0,0,z),(0,0,z+h),r,c,n=16)
 ball(0,0,.733,.15,.15,.131,red)
 # Side hose nozzles + bronze caps & front steamer/pumper nozzle
 tube((-.245,0,.462),(.245,0,.462),.088,red,n=12)
 for s in [-1,1]:
  tube((s*.242,0,.462),(s*.272,0,.462),.068,bronze,n=6)
 tube((0,.11,.43),(0,.228,.43),.108,red,n=14)
 tube((0,.224,.43),(0,.256,.43),.082,bronze,n=6)
 # Bonnet flange bolts
 for k in range(8):
  a=k*tau/8
  tube((.174*cos(a),.174*sin(a),.545),(.174*cos(a),.174*sin(a),.63),.014,iron,n=5)
 tube((0,0,.843),(0,0,.905),.042,bronze,n=6)
 finish('hydrant')
if __name__=='__main__':
 vehicle('sedan');vehicle('estate',True);vehicle('delivery',True,True)
 bench();cycle();binmodel();cafe();hydrant();coach()
 (out/'street.bin').write_bytes(data);(out/'street.json').write_text(json.dumps(library))
 for ob in s.objects:ob.hide_render=False
 bpy.ops.wm.save_as_mainfile(filepath=str((Path('../../workbench')/'Street furniture.blend').resolve()),compress=True)
