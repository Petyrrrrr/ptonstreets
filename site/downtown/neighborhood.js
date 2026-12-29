// A lightweight, bounded set of neighborhood meshes, rebuilt from the
// checked-in footprint and canopy data as the player changes blocks.
// Street names and footprints are mapped. Unsurveyed elevations, materials,
// porch layouts and leaf positions are visual estimates.
import * as T from '../streets/three.js';
import {spruceTree} from './spruce-review.js';
import {makeLayer,finishLayer,compactAttributes,paintedTexture} from './geometry.js';
import {envelope} from './roof.js';
import {indexGround,landscape,sideDrive} from './landscape.js';
import {frontGarden} from './gardens.js';
import {hawthorneRoof,hawthornePlanting} from './hawthorne.js';
import {stateShelter,stateGround,stateShops,stateLabels,stateTree} from './state-review.js';
import {entrance,frontSteps} from './entrances.js';
import {terhuneBays,terhuneHeight} from './harrison-terhune.js';
import {terhuneRoof} from './terhune-review.js';
import {johnFronts} from './john-fronts.js';
import {stanworthMaterial} from './stanworth-fronts.js';
import {lucasHouse,lucasTree} from './lucas-house.js';
import {courtHouse,courtGarden} from './court-houses.js';
import {richardHouse,richardTree} from './places-review.js';
import {lucasBank,lucasOffice,lucasParking} from './lucas-offices.js';

const {max,min,hypot,ceil,floor,sin,cos,PI}=Math;
const trim=0xfff9eb;
const paint=[0xeee6d0,0xe1dccb,0xd7d6cc,0xe5e0d8,0xeeeae4,0xf4e3bd,
 0xb4c2c1,0x939fa3,0xbeaba1,0xb2babb,0xc6cdbe,0xd6c3a1,0x7e898a,0xbcb0a9];
const shutters=[0x263e34,0x263131,0x41454d,0x573535,0x354952,0x5a625e];
const stone=[0x9e9080,0x928775,0xb2a795,0xc7baa9];
const slates=[0x555657,0x66625d,0x494b4c,0x665952,0x716e6a,0x565350];
const brick=[0xecc4a1,0xe2a888,0xeabda6,0xfff1e2,0xe3b092];
const tau=PI*2;

function random(n){
 let v=(Math.abs(Math.floor(n))%2147483646)+1;
 return ()=>{v=v*16807%2147483647;return v/2147483647}
}

function finishes(mats){
 const materials=new Map(mats);
 function paintMap(name,size,paint){
  const t=paintedTexture(T,size,size,paint);
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
  t.wrapS=t.wrapT=T.RepeatWrapping;
  materials.set(name,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:t}))
 }
 stateLabels(paintMap);
 paintMap('chain mesh',128,(c,w)=>{
  c.strokeStyle='#aaaaaa';c.lineWidth=1.125;
  for(const d of [-1,1])for(let i=-16;i<=32;i++){
   c.beginPath();c.moveTo(i*8,0);c.lineTo(i*8+w*d,w);c.stroke()
  }
 });
 materials.get('chain mesh').alphaTest=.226;
 paintMap('siding',256,(c,w)=>{
  for(let y=0;y<w;y+=32){
   const g=c.createLinearGradient(0,y,0,y+32);
   for(const [t,col]of [[0,'#aaa9a5'],[.07,'#dedcda'],[.3,'#f2f2f1'],[1,'#fdfdfc']])g.addColorStop(t,col);
   c.fillStyle=g;c.fillRect(0,y,w,32)
  }
 });
 paintMap('slates',512,(c,w)=>{
  const rnd=random(87489);
  c.fillStyle='#777777';c.fillRect(0,0,w,w);
  for(let i=0;i<16;i++)for(let j=-1;j<8;j++){
   const l=Math.round(79+21*rnd());
   c.fillStyle='hsl(35 4% '+l+'%)';
   c.fillRect(j*64+i%2*32,i*32,63,30)
  }
 });
 // A single atlas with double-hung sashes, entrance doors and glazed
 // storefronts. Keep a small inset at each edge for filtered textures.
 paintMap('openings',1024,c=>{
  const rnd=random(15652);
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  for(let j=0;j<4;j++)for(let i=0;i<8;i++){
   c.save();c.translate(i*128,j*256);
   const door=j===2,store=j===3;
   const frame=store?'#363734':i<6?'#eee8d8':'#444947';
   rect(0,0,128,256,'#403b31');rect(3,4,122,248,frame);
   const glass=c.createLinearGradient(0,12,0,236);
   glass.addColorStop(0,i%2?'#58646b':'#42535a');
   glass.addColorStop(.43,'#696f71');
   glass.addColorStop(.45,'#3a4141');
   glass.addColorStop(1,'#252d2e');
   rect(11,15,106,224,glass);
   if(door){
    const color=['#354444','#79423a','#293939','#3e555a','#944237','#584338','#404844','#666058'][i];
    rect(13,13,102,228,color);rect(24,24,80,86,'#eeeeea');
    rect(27,27,74,80,glass);rect(62,27,3,80,frame);rect(27,64,74,3,frame);
    for(const x of [24,68])for(const y of [125,179]){
     rect(x,y,36,43,'#281e1a90');rect(x+2,y+3,33,41,color)
    }
    rect(100,128,8,8,'#d3b270')
   }else if(store){
    rect(10,56,109,4,frame);
    for(let k=0;k<24;k++)rect(13+rnd()*84,111+rnd()*105,5+rnd()*21,7+rnd()*13,
      ['#776d5661','#3d322c8a','#ac897a5a','#e2c8a338'][k%4]);
    rect(12,208,105,5,'#282925');
    rect(10,218,109,26,frame)
   }else{
    if(i%3!==1){
     const blinds=12+floor(rnd()*98);
     rect(12,16,104,blinds,i%2?'#c4b9a6':'#979182');
     for(let k=18;k<blinds+15;k+=6)rect(12,k,104,1,'#735c4380')
    }
    if(i%3===1)for(const x of [12,95])rect(x,16,20,221,'#cac1b7a6');
    if(j===0){
     for(const x of [45,80])rect(x,16,3,224,frame);
     for(const y of [70,179])rect(10,y,107,3,frame)
    }else if(i%2)rect(63,15,3,224,frame);
    rect(9,126,111,7,frame);rect(4,237,120,9,'#e8e3d6')
   }
   c.restore()
  }
 });
 return materials
}

// Quads, triangles and clipped polygons share attributes within each tile.
// The same materials and image pixels survive tile disposal.
function painter(grade){
 const groups=new Map(),colors=new Map();
 function draw(key,p,uv,col,shade=1,faces){
  if(!groups.has(key))groups.set(key,makeLayer());
  const l=groups.get(key),k=l.p.length/3;
  if(!colors.has(col))colors.set(col,new T.Color(col).toArray());
  const [r,g,b]=colors.get(col);
  for(let i=0;i<p.length;i++){
   const f=Array.isArray(shade)?shade[i]:shade;
   l.p.push(...p[i]);l.color.push(r*f,g*f,b*f);l.uv.push(uv[2*i],uv[2*i+1]);
   if(!faces&&i>=2)l.i.push(k,k+i-1,k+i)
  }
  if(faces)for(const [a,b,c] of faces)l.i.push(k+a,k+c,k+b)
 }
 function quad(a,b,c,d,color,key='base',w=1,h=1,shade=1){
  draw(key,[a,b,c,d],[0,0,w,0,w,h,0,h],color,shade)
 }
 function strip(x,z,x1,z1,w,y,color,key='base'){
  const l=hypot(x-x1,z-z1);
  if(l<.15)return;
  const u=(z1-z)*w/(2*l),v=(x-x1)*w/(2*l);
  const p=(x,z)=>[x,y+grade(x,z),z];
  quad(p(x+u,z+v),p(x-u,z-v),p(x1-u,z1-v),p(x1+u,z1+v),color,key,w/2,l/2)
 }
 return {groups,draw,quad,strip,grade}
}

function house(g,row,near){
 if(richardHouse(g,row,near))return;
 if(row.id===312999432||row.id===634878410)return courtHouse(g,row,near);
 if(row.id===635113290)row=courtGarden(row);
 if(johnFronts(g,row,near))return;
 if(row.id===1019678661||row.id===631606250)return lucasHouse(g,row,near);
 if(row.id==='f84892092')return lucasParking(g,near);
 if(row.id===642343230)row=lucasBank(row);
 if(row.id==='f87591483')return stateShelter(g,row,near);
 const {plan,id,type,front}=row;
 const terhune=id===1442056595;
 const roof=terhune?[terhuneHeight,...row.roof.slice(1)]:terhuneRoof(row);
 const {grade,quad,draw}=g;
 const [h,,style,x,z,rotation]=roof;
 const seed=+String(id).replace(/^[rf]/,'');
 const rnd=random(seed);
 const pick=a=>a[floor(a.length*rnd())];
 const approach=entrance(row,grade),{site,hawthorne}=approach;
 if(row.garden){
  const [drive,plants]=row.garden;
  if(drive)sideDrive(g,drive,near);
  if(hawthorne)hawthornePlanting(g,plants,near,seed,canopy,frontGarden);
  else frontGarden(g,plants,near,seed)
 }
 const home=type==='house',shed=type==='shed',shop=type==='shop';
 const hall=type==='hall',red=(!home&&!shed)||rnd()<.19||id===1020084268;
 const pale=id===642343230||id===642343232;
 const stanworth=stanworthMaterial(id);
 const key=stanworth?.key??(pale||terhune?'base':red&&!hawthorne?'brickwork':'siding');
 // Draw both original palette choices so other lots retain their sequence.
 const original=pale?0xeeeae1:terhune?0xf2efe5:hawthorne?0x567772:red?pick(brick):pick(paint);
 const roofColor=pick(slates),shutterColor=pick(shutters);
 const wallColor=stanworth?.color??original,sash=stanworth?.sash??shutterColor;
 const windowRow=floor(rnd()*2),pane=floor(rnd()*6),doorStyle=floor(rnd()*8);
 const casing=red&&rnd()<.41?0xded4bf:trim;
 // June 2026 views of the pale row and the stone side at the turn.
 const lane=id===491801976||id===491801977;
 const hasShutters=home&&rnd()<.6&&!lane;
 const levels=terhune?4:max(1,min(8,Math.round((h-.26)/(home?2.85:3.57))));
 const story=(h-.27)/levels,soffit=shed?.07:.18;
 const cs=cos(rotation),sn=sin(rotation);
 envelope(plan,roof,points=>{
  const uv=[];
  for(const p of points){
   const a=p[0]-x,b=p[2]-z;
   uv.push((cs*a+sn*b)/4.5,(cs*b-sn*a)/3.76);
   p[1]+=site
  }
  draw('slates',points,uv,id===642343230?0x96765d:roofColor)
 },([a,b],[u,v],left,right)=>{
  const length=hypot(u-a,v-b),w=length/(red?2.35:1.76);
  let y0=min(-.2,grade(a,b)-site-.15),y1=min(-.2,grade(u,v)-site-.15);
  // Cross-grid foundations stay below the lawn in a hollow. In the
  // distance the building keeps the same eave and basement levels.
  const cuts=ceil(length/2);
  for(let i=1;i<cuts;i++){
   const t=i/cuts;
   const sag=min(0,grade(a+(u-a)*t,b+(v-b)*t)-site-.119-y0*(1-t)-y1*t);
   y0+=sag;y1+=sag
  }
  const yscale=red?2.35:1.53;
  const clapboard=id===491801976;
  const material=lane?(clapboard?'siding':'Local split stone'):key;
  const tint=lane?(clapboard?0xffe6a2:0xd9bb91):wallColor;
  draw(material,[[u,y1+site,v],[a,y0+site,b],[a,site+left,b],[u,site+right,v]],
   [w,y1/yscale,0,y0/yscale,0,left/yscale,w,right/yscale],tint,[.52,.52,1,1]);
  if(!near)return;
  const dx=(v-b)/length,dz=(a-u)/length;
  const p=(x,y,z,r)=>[x+dx*r,site+y,z+dz*r];
  // Projecting edge and painted cornice follow the profile on a gable.
  const e=style==='flat'?.065:soffit;
  quad(p(u,right-.155,v,e),p(a,left-.155,b,e),p(a,left,b,e),p(u,right,v,e),casing);
  quad(p(a,left,b,0),p(u,right,v,0),p(u,right,v,e),p(a,left,b,e),roofColor);
  quad(p(a,left-.155,b,0),p(u,right-.155,v,0),p(u,right-.155,v,e),p(a,left-.155,b,e),0xada495);
  // Above Cherry Hill the exposed downhill base is itself brick.
  if(id!==642343231)quad(p(u,y1,v,.01),p(a,y0,b,.01),p(a,.32,b,.01),p(u,.32,v,.01),pick(stone))
 });
 if(shed&&!near)return;
 // Orient the door towards the nearest public street, not just the longest
 // edge. OSM exterior loops have positive signed area in the X/Z plane.
 const edge=plan[0];
 for(let i=0;i<edge.length;i++){
  const [x0,z0]=edge[i],[x1,z1]=edge[(i+1)%edge.length];
  const dx=x1-x0,dz=z1-z0,len=hypot(dx,dz),isFront=i===front[0];
  if(len<1.8)continue;
  const C=dx/len,S=dz/len,midX=(x0+x1)*.5,midZ=(z0+z1)*.5;
  const p=(u,y,d)=>[midX-C*u+S*d,y+site,midZ-S*u-C*d];
  function plane(u,y,d,w,b,color,texture=-1){
   const a=u-w/2,e=u+w/2;
   const q=[p(a,y,d),p(e,y,d),p(e,y+b,d),p(a,y+b,d)];
   if(texture<0)return quad(...q,color);
   const l=(texture%8+.022)/8,r=l+.956/8,t=1-(floor(texture/8)+.012)/4,v=t-.976/4;
   draw('openings',q,[l,v,r,v,r,t,l,t],color)
  }
  function beam(u,y,d,w,b,r,color){
   plane(u,y,d+r,w,b,color);
   const a=u-w/2,e=u+w/2;
   quad(p(a,y+b,d),p(a,y+b,d+r),p(e,y+b,d+r),p(e,y+b,d),color);
   for(const l of [a,e])quad(p(l,y,d),p(l,y,d+r),p(l,y+b,d+r),p(l,y+b,d),color)
  }
  if(shop&&lucasOffice({row,i,h,p,quad,draw,beam,plane,len,near,grade,site}))continue;
  if(shop&&stateShops({row,i,h,p,quad,draw,beam,plane,len,near,grade,site}))continue;
  const n=shed?1:isFront?approach.n:max(1,floor(len/(hall?3.07:2.79)+.33));
  if(terhune&&terhuneBays({quad,grade,i,p,plane,beam,near,len,n,story}))continue;
  const bay=len/n,entry=floor((n-1)*.5);
  const windowW=min(bay*.48,home?1.02:1.39),windowH=min(story*.52,home?1.52:1.91);
  if(shed){
   if(isFront)plane(0,.05,.043,min(3.1,len-.59),min(h-.32,2.31),0x837c6d);
   continue
  }
  if(near&&home)for(const s of [-1,1])plane(s*(len/2-.075),.285,.046,.15,h-.41,casing);
  if(hawthorne&&isFront){
   plane(0,.69,.035,len-.28,2.42,0x304942);
   hawthorneRoof(g,{p,beam,plane,h,len,near,roofColor})
  }
  for(let j=0;j<n;j++){
   const u=(j-(n-1)/2)*bay;
   for(let k=0;k<levels;k++){
    const y=.25+story*k;
    if(isFront&&!k&&j===entry){
     const {floorY}=approach,doorHeight=min(2.29,story-floorY-.18);
     plane(u,floorY,.051,min(1.24,bay*.78),doorHeight,0xffffff,hawthorne?18:doorStyle+16);
     if(near)frontSteps(g,approach,{p,beam,plane,doorHeight,casing,wallColor,roofColor,seed});
    }else if(hawthorne&&isFront){
     if(j===entry)continue;
     const t=Math.sign(u)*(k?2.079:2.322),b=k?3.783:1.17;
     for(const side of [-1,1])plane(t+side*.407,b,.062,.809,1.625,0xffffff,8);
     if(near)beam(t,b-.063,.003,1.734,.073,.115,trim)
    }else if(shop&&!k){
     plane(u,.36,.056,bay-.18,min(story-.4,3.27),0xe0e4dc,24+j%8)
    }else{
     const bottom=max(y+.49*(story-windowH),hawthorne&&isFront?1.147:0);
     plane(u,bottom,.047,windowW,windowH,0xffffff,windowRow*8+(pane+i+j+2*k)%6);
     if(!near)continue;
     if(isFront&&hasShutters&&bay>1.96)for(const s of [-1,1])
      plane(u+s*(windowW/2+.216),bottom,.071,.344,windowH,sash);
     if(isFront||hall)beam(u,bottom-.036,.002,windowW+.12,.076,.14,casing)
    }
   }
  }
 }
}

function canopy({grade,quad},[x,z,h,r],near){
 const rnd=random((x+1024)*1048576+(z+3000)*32),angle=rnd()*tau;
 const base=grade(x,z),rad=min(.43,max(.068,h*.0131));
 const bark=rnd()<.7?0x54483e:0x736456;
 const tint=[0xb7ba90,0x99a774,0xd0c594,0x94a580,0xbbc094][floor(rnd()*5)];
 const n=near?7:4;
 const p=(j,y,w)=>[x+w*cos(angle+tau*j/n),base+y,z+w*sin(angle+tau*j/n)];
 for(let j=0;j<n;j++)quad(p(j+1,-.14,rad*1.13),p(j,-.14,rad*1.13),
  p(j,h*.72,rad*.23),p(j+1,h*.72,rad*.23),bark);
 if(near){
  for(let j=0;j<5;j++){
   const a=angle+2.4*j,d=r*(.56+rnd()*.21),ux=x+d*cos(a),uz=z+d*sin(a);
   for(const t of [a,a+PI/2]){
    const u=cos(t)*rad*.61,v=sin(t)*rad*.61;
    quad([x-u,base+h*.31,z-v],[x+u,base+h*.31,z+v],
      [ux+u*.23,base+h*.693,uz+v*.23],[ux-u*.23,base+h*.693,uz-v*.23],bark)
   }
  }
  quad([x-r,base-.054,z+r],[x+r,base-.054,z+r],[x+r,base-.054,z-r],[x-r,base-.054,z-r],0xffffff,'shade')
 }
 const count=near?24:10;
 for(let j=0;j<count;j++){
  const a=angle+2.39996*j,b=j*.98+angle,k=near?r*.78:r;
  const d=r*Math.sqrt(rnd())*.73,ux=x+d*cos(b),uz=z+d*sin(b);
  const vy=base+h*(.61+.27*rnd());
  const dy=k*(.64+.47*rnd()),u=cos(a)*k,v=sin(a)*k;
  const lean=(rnd()-.5)*k*.89;
  const q=(s,t)=>[ux+u*s+t*lean*sin(a),vy+t*dy,uz+v*s-t*lean*cos(a)];
  quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1),tint,'leaves'+(j%2),1,1,[.48,.48,1,1])
 }
}

export function buildTile({houses,trees,land},materials,near,grade){
 const g=painter(grade),group=new T.Group();
 group.name='Neighborhood';
 landscape(g,land,near);
 for(const row of houses)house(g,row,near);
 for(const crown of trees)canopy(g,crown,near);
 for(const [key,column] of g.groups){
  if(!materials.has(key))throw Error('Missing neighborhood finish '+key);
  const mesh=new T.Mesh(compactAttributes(T,finishLayer(T,column)),materials.get(key));
  mesh.name='Neighborhood '+key;
  mesh.castShadow=near&&!['shade','concrete','grass','asphalt','masonry'].includes(key);
  mesh.receiveShadow=true;
  if(key==='shade')mesh.renderOrder=4;
  group.add(mesh)
 }
 return group
}

export function neighborhood(scene,data,mats,grade=()=>0){
 const width=112;
 const materials=finishes(mats),tiles=new Map(),active=new Map();
 function home(x,z){
  const u=floor(x/width),v=floor(z/width),id=u*65536+v;
  if(!tiles.has(id))tiles.set(id,{id,x:(u+.5)*width,z:(v+.5)*width,houses:[],trees:[]});
  return tiles.get(id)
 }
 for(const row of data.buildings)home(row.roof[3],row.roof[4]).houses.push(row);
 for(const row of data.trees)if(stateTree(row)&&lucasTree(row)&&spruceTree(row))home(row[0],row[1]).trees.push(richardTree(row));
 indexGround(stateGround(data.landscape),home);
 function remove(key){
  const group=active.get(key);
  group.removeFromParent();
  for(const item of group.children)item.geometry.dispose();
  active.delete(key)
 }
 let a=Infinity,b=Infinity;
 function move(x,z){
  if(hypot(x-a,z-b)<14)return;
  a=x;b=z;
  for(const [key,group] of active){
   const t=tiles.get(key),d=hypot(x-t.x,z-t.z);
   if(d>548||group.userData.close&&d>246||!group.userData.close&&d<193)remove(key)
  }
  for(const t of tiles.values()){
   const d=hypot(x-t.x,z-t.z);
   if(d>503||active.has(t.id))continue;
   const near=d<216,group=buildTile(t,materials,near,grade);
   group.userData.close=near;
   active.set(t.id,group);scene.add(group)
  }
 }
 return {move,tiles,active}
}
