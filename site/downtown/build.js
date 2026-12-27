import {greenSouth,greenShops,arhausRoof} from './green-south.js';
import {innTrees} from './inn-trees.js';
import {innStreet} from './inn-street.js';
import {innBridge} from './inn-bridge.js';
import {witherspoonCorner,campusFence,nassauDetails} from './nassau-edge.js';
import {nassauRoad} from './nassau.js';
import {district} from './district.js';
import * as T from '../streets/three.js';
const PI=Math.PI, tau=2*PI,{cos,sin}=Math;
let seed=3872;
function rnd(){seed=seed*16807%2147483647;return seed/2147483647;}
const pick=a=>a[Math.floor(rnd()*a.length)];
export function build(scene,town) {
seed=3872;
const landmarks={};
const loads=new T.LoadingManager(),loader=new T.TextureLoader(loads);
const mats=new Map(),layers=new Map(),solids=[],trunks=[];
function tex(t){t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t}
function material(k){
 if(mats.has(k))return mats.get(k);
 const props={vertexColors:true,side:T.DoubleSide};
 const lib={asphalt:['asphalt_02',2.68,1.12],brickwork:['brown_brick_02',1.86,1.075],redbrick:['red_bricks_04',.936,1.37],stucco:['white_plaster_02',1,1.37],masonry:['brick_pavement_02',.84,1.934],concrete:['asphalt_06',.61,1.279]};
 let m;
 if(lib[k]){
  let [n,r,c]=lib[k];
  const load=(suffix,rgb=false)=>{
   const t=tex(loader.load('materials/'+n+'_'+suffix+'.jpg'));if(!rgb)t.colorSpace=T.NoColorSpace;
   t.repeat.set(r,r);t.anisotropy=4;return t
  };
  let arm=load('arm');
  m=new T.MeshStandardMaterial({...props,color:new T.Color().setScalar(c*c),map:load('Diffuse',true),normalMap:load('nor_gl'),normalScale:new T.Vector2(.61,.61),roughnessMap:arm,roughness:1,aoMap:arm,aoMapIntensity:.53});
 }else{
  if(k!=='base')props.map=tex(loader.load('../streets/surfaces/'+k+'.webp'));
  m=new T.MeshLambertMaterial(props)
 }
 mats.set(k,m);return m
}
function canvas(k,w,h,paint,kind=''){
 if(mats.has(k))return k;
 const c=document.createElement('canvas'); c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
 const map=tex(new T.CanvasTexture(c));
 let m;
 if(kind==='shade')m=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1});
 else m=new T.MeshLambertMaterial({map,vertexColors:true,alphaTest:kind==='leaf'?.42:0,side:T.DoubleSide});
 mats.set(k,m);return k
}
function label(str,bg='#242421',ink='#f8f3e6',font='600',style='sans-serif'){
 const key=str+bg+ink;return canvas(key,768,120,(g,w,h)=>{
  g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=ink;g.font=font+' '+Math.min(82,Math.floor(1170/(str.length||1)))+'px '+style;
  g.textAlign='center';g.textBaseline='middle';g.fillText(str,w/2,h*.54,w*.93);
 })
}
canvas('shade',128,128,g=>{let r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#211c18ae');r.addColorStop(.5,'#25212c60');r.addColorStop(1,'#21181800');g.fillStyle=r;g.fillRect(0,0,128,128)},'shade');
for(let c=0;c<4;c++)canvas('leaves'+c,512,512,(g,w,h)=>{
 for(let b=0;b<55;b++){
  let x=252+(rnd()-.5)*300,y=233+(rnd()-.5)*285;
  for(let i=0;i<64;i++){
   const t=rnd()*tau,r=Math.sqrt(rnd())*95;
   const u=x+r*cos(t),v=y+r*sin(t);
   if(Math.hypot(u-255,v-240)>230+rnd()*12)continue;
   let l=21+rnd()*34+17*(1-v/510);
   g.fillStyle='hsl('+(74+rnd()*28+c*2)+', '+(27+rnd()*23)+'%,'+l+'%)';
   g.beginPath();g.ellipse(u,v,6+rnd()*8,3+rnd()*5,t+rnd(),0,tau);g.fill();
  }
 }
},'leaf');
const row=key=>{let L=layers.get(key);if(!L){L={p:[],uv:[],color:[],i:[]};layers.set(key,L)}return L};
let ox=0,oz=0,C=1,S=0;
function at(x=0,z=0,ang=0){ox=x;oz=z;C=cos(ang);S=sin(ang)}
function xyz(x,y,z){return [ox+C*x+S*z,y,oz-S*x+C*z]}
const colors=new Map();
function col(a){if(!colors.has(a))colors.set(a,new T.Color(a).toArray());return colors.get(a)}
function quad(a,b,c,d,color=0xffffff,k='base',u=1,v=1,ao=1,coords=null){
 let l=row(k),j=l.p.length/3;const cr=col(color);
 l.p.push(...a,...b,...c,...d);
 if(coords)l.uv.push(...coords);else l.uv.push(0,0,u,0,u,v,0,v);
 l.color.push(cr[0]*ao,cr[1]*ao,cr[2]*ao,cr[0]*ao,cr[1]*ao,cr[2]*ao,...cr,...cr);
 l.i.push(j,j+1,j+2,j,j+2,j+3)
}
function wall(x,y,z,w,h,color,k='base',u=1,v=1,ao=1){
 quad(xyz(x-w/2,y,z),xyz(x+w/2,y,z),xyz(x+w/2,y+h,z),xyz(x-w/2,y+h,z),color,k,u,v,ao)
}
function floor(x,y,z,w,d,color,k='base',u=1,v=1){
 quad(xyz(x-w/2,y,z+d/2),xyz(x+w/2,y,z+d/2),xyz(x+w/2,y,z-d/2),xyz(x-w/2,y,z-d/2),color,k,u,v)
}
function shadow(x,y,z,w,d){floor(x,y,z,w,d,0xffffff,'shade')}
function box(x,y,z,w,h,d,color,k='base',scale=1){
 const a=x-w/2,b=x+w/2,f=z+d/2,o=z-d/2,t=y+h;
 let U=w/scale,V=h/scale,W=d/scale;
 quad(xyz(a,y,f),xyz(b,y,f),xyz(b,t,f),xyz(a,t,f),color,k,U,V,.85);
 quad(xyz(b,y,o),xyz(a,y,o),xyz(a,t,o),xyz(b,t,o),color,k,U,V,.85);
 quad(xyz(b,y,f),xyz(b,y,o),xyz(b,t,o),xyz(b,t,f),color,k,W,V,.85);
 quad(xyz(a,y,o),xyz(a,y,f),xyz(a,t,f),xyz(a,t,o),color,k,W,V,.85);
 floor(x,t,z,w,d,color,k,U,W);
 if(y>.3)floor(x,y,z,w,-d,color,k,U,W)
}
function pole(x,y,z,r,h,color,t=r,n=8){
 for(let i=0;i<n;i++){
  let a=i*tau/n,b=(i+1)*tau/n;
  quad(xyz(x+r*cos(b),y,z+r*sin(b)),xyz(x+r*cos(a),y,z+r*sin(a)),xyz(x+t*cos(a),y+h,z+t*sin(a)),xyz(x+t*cos(b),y+h,z+t*sin(b)),color);
 }
}
function block(x,z,w,d,h,tint=0xffeee0,k='brickwork',solid=true){
 at();box(x,0,z,w,h,d,tint,k,k==='brickwork'?2.15:2.6);
 box(x,h-.17,z,w+.32,.24,d+.32,0xccc2aa);box(x,h+.06,z,w+.46,.14,d+.46,0x5b5447);
 if(solid)solids.push([x-w/2,z-d/2,x+w/2,z+d/2]);
}
function roof(x,z,w,d,y,h,color=0x555450){
 const a=x-w/2-.2,b=x+w/2+.2,f=z+d/2+.2,r=z-d/2-.2,g=Math.min(w*.28,d*.35);
 quad(xyz(a,y,f),xyz(b,y,f),xyz(b-g,y+h,z),xyz(a+g,y+h,z),color);
 quad(xyz(b,y,r),xyz(a,y,r),xyz(a+g,y+h,z),xyz(b-g,y+h,z),color);
 for(const s of [-1,1]){
  let t=s>0?b:a;quad(xyz(t,y,r),xyz(t,y,f),xyz(t-g*s,y+h,z),xyz(t-g*s,y+h,z),color)
 }
}
function pic(key,x,y,w,h,z=.04,tint=0xffffff){wall(x,y,z,w,h,tint,key,1,1,.96)}
function title(str,x,y,z,w,h,bg,fg,font,style){pic(label(str,bg,fg,font,style),x,y,w,h,z)}
function windowBay(x,y,w,h,frame=0xe9e1cc,panes=2,shutters=false){
 box(x,y,.068,w+.22,h+.24,.16,frame);wall(x,y+.11,.154,w,h,0xffffff,'window');
 box(x,y-.05,.14,w+.36,.115,.41,0xf2e9d4);
 if(panes>1)box(x,y+.1,.174,.044,h,.065,frame);
 box(x,y+h*.54,.174,w,.049,.066,frame);
 if(shutters)for(let s of [-1,1])box(x+s*(w*.5+.36),y,.1,.44,h+.17,.18,0x434843)
}
function windows(n,y,w,h=1.76,shutters=false){
 for(let i=0;i<n;i++)windowBay(w*((i+.5)/n-.5),y,Math.min(1.38,w/n*.5),h,0xe4decf,2,shutters)
}
function awning(x,y,w,str,color=0x242427,bg='#252627',reach=.93){
 const a=x-w/2,b=x+w/2;
 quad(xyz(a,y+.21,reach),xyz(b,y+.21,reach),xyz(b,y+.82,.02),xyz(a,y+.82,.02),color);
 box(x,y,reach,w,.245,.075,color);
 for(let t of [a,b])quad(xyz(t,y,.05),xyz(t,y+.82,.05),xyz(t,y+.22,reach),xyz(t,y,reach),color);
 if(str)title(str,x,y+.008,reach+.042,Math.min(w-.1,str.length*.108+.37),.214,bg,'#fff5de',500,'Georgia');
}
function retail(w,name,tone=0x343437,txt='#263638',style=0){
 const z=.065;
 box(0,.13,.036,w-.06,3.7,.08,0x3c3e3b);
 box(0,.13,.12,w-.16,.41,.25,tone);
 let n=Math.max(3,Math.round(w/1.62)),ww=(w-.43)/n;
 for(let i=0;i<n;i++){
  let x=ww*(i+.5-n/2),door=i===Math.floor(n/2);
  pic(door?'arShop':(i%2?'arGlass':'shop'),x,door?.17:.52,ww-.045,door?2.7:2.33,.142,pick([0xe7edfc,0xc0c3ce,0xfff1e4]));
  box(x-ww/2,.15,.174,.075,2.79,.13,tone);
  if(door){box(x+.28,.95,.269,.044,.5,.044,0xe0c78d);box(x,.152,.21,ww,.097,.22,0x928574)}
  box(x,2.5,.188,ww,.055,.13,tone);
 }
 for(let s of [-1,1])box(s*(w/2-.14),.12,.165,.28,3.68,.36,tone);
 box(0,2.85,.17,w-.08,.86,.32,tone);box(0,3.71,.18,w,.15,.52,0xe2d8c3);
 if(name)title(name,0,3.023,.338,Math.min(w-.38,name.length*.38+.78),.51,txt,'#f9edd8',500,style?'Georgia':'sans-serif');
 if(style)awning(0,2.59,w*.92,'',tone,txt,.7)
}
function lamp(x,z,banner=false){
 at();shadow(x,.17,z,1.55,1.55);const iron=0x242b28;
 for(const [h,r,l,t] of [[.14,.24,.16,.24],[.29,.21,.11,.16],[.4,.14,.49,.125],[.88,.15,.13,.083],[1,.076,2.64,.049],[3.64,.118,.12,.15],[3.76,.15,.46,.22],[4.22,.28,.065,.28],[4.28,.29,.24,.054],[4.48,.055,.13,.023]])
 pole(x,h,z,r,l,h===3.76?0xffead1:iron,t);
 for(const s of [-1,1])for(const a of [-1,1])box(x+.14*s,3.76,z+.14*a,.019,.47,.02,iron);
 if(banner){
  box(x+.36,3.43,z,.79,.035,.035,iron);
  for(let a of [0,PI]){at(x+.42,z,a);pic('lamp',0,1.9,.6,1.53,.014)}
 }
 trunks.push([x,z,.23]);at()
}
// Ground and street cross sections. X runs along Nassau, negative Z runs into Palmer Square.
at();floor(-80,-.08,-55,850,690,0xffffff,'grass',112,92);
for(const [w,p,name,kind] of town.roads){
 if(kind==='steps'||!p.length)continue;
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[u,v]=p[i],dx=u-x,dz=v-z,l=Math.hypot(dx,dz),a=(x+u)/2,b=(z+v)/2;
  if(a<-390||a>100||b<-240||b>122||l<.1)continue;
  at(a,b,-Math.atan2(dz,dx));const foot=kind==='footway'||kind==='path';
  floor(0,foot?-.037:-.055,0,l+.32,w,foot?0xf3ede0:0xa6a4a3,foot?'concrete':'asphalt',l/3,w/3)
 }
}
at();
function road(x,z,w,d,step=0){floor(x,.002+step,z,w,d,z===0?0xcccac5:0xb2b2b3,'asphalt',w/11,d/11)}
function curb(x,z,w,d){
 box(x,0,z,w,.14,d,0xc9c3b7);
 floor(x,.145,z,w,d,0xf7efe3,'concrete',Math.max(1,Math.round(w/1.72)),Math.max(1,Math.round(d/1.72)))
}
road(-100,0,526,17);
road(-95,-33,8.75,66,.002);road(-121,-33,8.4,66,.002);road(-101.82,-66.5,84.36,8.1,.003);
// Cut the deck at each change in shade. Keep one continuous UV field.
for(const [a,b] of [[-181.5,-120],[-120,-115],[-115,-112.4],[-112.4,-106.4],[-106.4,-100.4],[-100.4,-98],[-98,-93],[-93,-64.5]]){
 const p=(s,z)=>[-64+s*4.363,.006,z],u=z=>(-64.5-z)/11;
 const j=row('asphalt').color.length;
 quad(p(-1,b),p(1,b),p(1,a),p(-1,a),0xc3c0ba,'asphalt',1,1,1,[0,u(b),.79,u(b),.79,u(a),0,u(a)]);
 for(let k=0;k<12;k++){
  const edge=Math.abs((k<6?b:a)+106.4);
  row('asphalt').color[j+k]*=Math.min(1,.5+.044*edge+.09*Math.max(0,edge-6))
 }
}road(-101,-180,183,9.1,.003);road(-144,-121,8.8,118,.004);
for(const [x,w] of [[0,10.6],[-243.65,9.5],[112,7]])road(x,-83,w,154,.004);
for(let [a,b] of [[-350,-140.73],[-135.95,-82.61],[-77.86,130]])curb((a+b)/2,12.3,b-a,7.6);
road(-138.34,16.24,4.78,15.48,.006);road(-80.23,29.2,4.76,41.4,.005);
road(-177.49,-35,4.5,53,.004);
for(let [a,b] of [[-350,-248.4],[-238.9,-179.74],[-175.24,-125.2],[-116.8,-99.375],[-90.625,-5.3],[5.3,108.49]])curb((a+b)/2,-15,b-a,13);
// Shared edge coordinates, including the tighter right curb at J.Crew.
// Existing road extends beneath the raised sidewalk at the change of width.
function greenWalk(west,east,north,south){curb((west+east)/2,(north+south)/2,east-west,south-north)}
greenWalk(-129.4,-125.2,-62.45,-21.5);
greenWalk(-116.8,-99.375,-53.212,-21.5);
greenWalk(-92.47,-90.5,-58.58,-21.5);
greenWalk(-92.47,-59.652,-62.45,-58.58);
greenWalk(-59.652,-55.89,-95.2,-58.58);
curb(-57.78,(-116.5-175.375)/2,3.78,175.375-116.5);
greenWalk(-135,-72.945,-75,-70.55);
greenWalk(-72.945,-71.048,-73.25,-70.55);
greenWalk(-68.355,-68.348,-95.2,-73.25);
// Join the district curb at the Arhaus turn (B1508) and the park's
// southeasterly drive. Keep shared UVs along each curved edge.
for(let [x,z,r,d,sign] of [[-71.048,-73.25,2.7,2.7,1],[-135,-75,6.42,4.45,-1]]){
 road(x+sign*r/2,z+d/2,r+.015,d+.015,.0093);
 for(let i=0;i<24;i++){
  let a=i*PI/48,b=(i+1)*PI/48;
  const p=(t,v=0,h=.145)=>[x+sign*(r-v)*cos(t),h,z+(d-v)*sin(t)];
  const uv=t=>[r*cos(t)/1.78,d*sin(t)/1.78];
  quad(p(a,0,0),p(b,0,0),p(b),p(a),0xc7bfaf);
  quad([x,.145,z],p(a),p(b),[x,.145,z],0xf7efe3,'concrete',1,1,1,[0,0,...uv(a),...uv(b),0,0]);
  quad(p(a,0,.15),p(b,0,.15),p(b,.187,.15),p(a,.187,.15),i%3===0?0xcdc9b9:0xdcd5c7);
  quad(p(a,.187,.15),p(b,.187,.15),p(b,.207,.15),p(a,.207,.15),0x998f7d)
 }
}
// Share the exact kerb line and end the stem where the main deck starts.
// This avoids both exposed grass slivers and coplanar corner overlap.
for(const [a,b,z] of [[-9.55,-5.3,-110],[5.3,10.2,-110],[-238.9,-235.85,-83],[-251.55,-248.4,-99]]){
 curb((a+b)/2,(z-21.5)/2,b-a,-21.5-z);
}
const white=0xf0ede0,yellow=0xf1b436;
function line(x,z,w,d,color=white,y=.019){floor(x,y,z,w,d,color)}

function zebra(x,z,w,n,a=0){
 at(x,z,a);
 for(let i=0;i<n;i++)line(0,(i-(n-1)/2)*w/n,3,.39);
 at();
}

zebra(-64,-173,8,7,PI/2);

for(let z=-22.827;z>-58;z-=6.551)line(-93.55,z,2.087,.078);
at();
// Nassau Street row. Elevations are assembled in metres. The shop planes and window bays are sourced from photographed surfaces.
const brown=0x302c2b,limestone=0xe3d5bf,tan=0xf1e2d1;
const cream=0xe7dac1,oak=0x302b26,iron=0x222724;

function glazing(k,path,roughness,metalness){
 let mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness});
 if(path)mat.map=tex(loader.load('../streets/surfaces/'+path+'.webp'));
 mats.set(k,mat)
}
glazing('inset',null,.96,0);glazing('lite',null,.18,.43);glazing('glazing','arGlass',.205,.33);glazing('display','shop',.24,.29);glazing('brass',null,.27,.67);


// Street-level shop display windows. These are schematic interiors behind the glass.
const directory=[],models=[];
const palettes=[
 [0x203e35,0x295248,'#ffe5ae'],[0x352929,0x6f3130,'#fff2d9'],[0xe6d7ba,0x293645,'#28201c'],[0x222d38,0x253e56,'#f9e5ba'],[0x373832,0x414639,'#ffedd6'],[0x2c2723,0x292623,'#fff0c8'],[0x733b32,0x86372e,'#fff8de'],[0x414d46,0x495b53,'#fff1c5']
];
function interior(kind,layout){
 let key='interior'+kind+'-'+layout;
 if(mats.has(key))return key;
 canvas(key,384,640,(g,w,h)=>{
  const rect=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H)};
  let grad=g.createLinearGradient(0,0,0,640);grad.addColorStop(0,'#241d19');grad.addColorStop(.65,['#8b6941','#706354','#664f37','#6a6559'][kind]);grad.addColorStop(1,'#36291e');rect(0,0,w,h,grad);
  for(let i=0;i<5;i++){
   let X=rnd()*w,Y=15+rnd()*86,R=115+85*rnd();
   let h=g.createRadialGradient(X,Y,0,X,Y,R);h.addColorStop(0,'#ffdfa395');h.addColorStop(1,'#ffdaa000');
   rect(X-R,Y-R,R*2,R*2,h);rect(X-15,Y,30,6,'#fffbd8')
  }
  const goods=['#e4d9c3','#7c4336','#c5926d','#434a4b','#28383e','#535a40','#c3a671','#bbab97'];
  if(kind===0||kind===2||kind===3){
   for(let y=247;y<570;y+=92){
    for(let x=8;x<376;){
     const h=17+rnd()*43,a=15+rnd()*25;
     rect(x,y-h,a,h,pick(goods));rect(x+3,y-h+4,a-5,6,'#edd8a786');x+=a+4
    }
    rect(0,y,w,13,'#342416');rect(0,y,w,3,'#c69867');
   }
  }else{
   rect(1,235,382,8,'#40372f');
   for(let x=0;x<w;x+=31){
    const a=86+100*rnd();rect(x,251,29,a,pick(goods));rect(x+19,252,9,a,'#0003')
   }
   if(layout===0){
    for(let j=0;j<4;j++){
     rect(9,295+j*63,363,9,'#342721');
     for(let x of [18,139,255])for(let a=0;a<4;a++)rect(x+j,246+j*63+a*12,92+11*rnd(),10,pick(goods))
    }
   }else{
    for(let x of [90,279]){
     let y=layout===1?253:206;
     rect(x-1,121,4,y-100,'#c1a381');
     g.beginPath();for(let [a,b]of [[-34,18],[-79,109],[-58,118],[-39,81],[-47,184],[44,184],[41,77],[59,107],[80,92],[47,11],[17,0],[0,23],[-22,0]])g.lineTo(x+a,y+b);
     g.closePath();g.fillStyle=pick(goods);g.fill();
     rect(x-1,y+27,3,154,'#25232a55')
    }
   }
  }

  rect(0,551,384,89,'#4d3724');rect(0,546,384,5,'#dfb47c');
  for(let X of [0,1]){let x=30+rnd()*320;rect(x,0,3,139,'#2b2119');g.beginPath();g.ellipse(x,143,27,23,0,0,tau);g.fillStyle='#ffe9b6';g.fill()}
  const v=g.createRadialGradient(190,300,80,190,300,390);v.addColorStop(0,'#111b2400');v.addColorStop(1,'#10141be0');rect(0,0,384,640,v)
 });
 const map=mats.get(key).map;
 mats.set(key,new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.195,metalness:.24,emissiveMap:map,emissive:0x745e46,emissiveIntensity:.56}));
 return key
}
function counter(name,side,key){
 const types=['ROJO’S ROASTERY','THOMAS SWEET','the bent spoon','PRINCETON SOUP & SANDWICH CO.','TERESA CAFFÉ','Jammin’ Crepes','SAKRID COFFEE','PLAYA BOWLS','KUNG FU TEA','MTea','HALO PUB','MIYA TABLE & HOME'];
 let slot=types.indexOf(name);
 if(slot<0)return key;
 let style=[0,1,2,3,3,3,0,2,2,0,3,4][slot];
 let id='counter'+style+(side>0?'a':'b');
 if(mats.has(id))return id;
 canvas(id,448,672,(g,w,h)=>{
  function rect(x,y,b,d,c){g.fillStyle=c;g.fillRect(x,y,b,d)}
  function oval(x,y,b,d,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,b,d,0,0,tau);g.fill()}
  let seed=871+style*31+side*43;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const tones=['#986241','#ae804e','#d7c7a7','#886741','#71624b'];
  const back=tones[style],fg=['#30231f','#542b29','#933b32','#1d322d','#293d53'][style];
  rect(0,0,w,h,back);rect(0,0,w,99,'#40302a');
  for(let r=0;r<16;r++)rect(0,101+r*21,w,1,'#271e1938');
  for(let j=0;j<4;j++){
   let x=24+j*107;rect(x,15,9,65,'#291e19');oval(x,77,19,8,'#ffdf9d')
  }
  const b=g.createRadialGradient(216,189,30,216,243,394);b.addColorStop(0,'#ffdfa120');b.addColorStop(1,'#100d11c2');rect(0,20,w,h,b);
  if(side===1&&style!==4){
   rect(41,148,365,157,fg);rect(51,157,345,139,'#232520');
   for(let j=0;j<3;j++)for(let i=0;i<8;i++)rect(63+j*112,175+i*14,41+rand()*42,i===0?5:2,'#ddca9e')
  }else for(let y=213;y<401;y+=65){
   rect(0,y,w,9,'#432e23');
   for(let x=11;x<440;x+=49){
    if(style===4){
     for(let j=0;j<3;j++){oval(x+11,y-7-7*j,21,6,j===1?'#999aa2':'#c8c4b2');oval(x+11,y-10-j*7,20,3,'#405569')}
    }else{
     let h=22+rand()*23;rect(x,y-h,32,h,rand()>.41?fg:'#e0c9a1');rect(x+5,y-h+7,21,10,'#b78c62')
    }
   }
  }
  rect(0,446,w,226,fg);
  for(let i=0;i<w;i+=29)rect(i,449,3,223,'#110e1444');
  rect(0,430,w,21,'#ccb59b');
  if(style===0){
   rect(69,338,248,64,'#44382f');rect(77,350,227,13,'#a7a195');rect(82,399,39,33,'#454142');rect(275,399,32,33,'#454142');
   for(let i=0;i<6;i++){rect(85+34*i,321,24,17,'#eee4cf');oval(96+34*i,320,14,3,'#cbb2a0')}
   rect(349,355,41,76,'#37302c');oval(369,336,29,39,'#4c3225');rect(340,302,59,6,'#261c1a')
  }else if(style===1||style===2){
   rect(7,375,w-14,167,'#524339');rect(13,384,w-26,151,'#ac8d65');
   const colors=style===2?['#e0bb92','#d1a1a6','#ce9771','#ece3bc','#9fbaa0','#75402e']:['#693828','#89503c','#d78b69','#7d4437','#efc484'];
   for(let j=0;j<2;j++)for(let i=0;i<6;i++){
    let x=21+68*i,y=410+68*j;
    rect(x,y-19,62,52,'#462b22');
    for(let k=0;k<6;k++)oval(x+11+k%3*19,y+Math.floor(k/3)*20,10,9,colors[(i+2*j)%colors.length]);
    rect(x+14,y+26,35,12,'#fff0cc')
   }
   rect(9,373,w-18,6,'#ffecba');rect(9,378,w-18,154,'#dfdfca24')
  }else{
   for(let j=0;j<4;j++){rect(j*109+36,409,67,18,'#d1c4ac');oval(j*109+65,406,39,9,style===4?'#334e6e':'#bb9a67')}
  }
  for(let x of side<0?[103,332]:[85]){
   rect(x,0,4,155,'#312919');oval(x,162,29,18,'#ffdf92');
   let halo=g.createRadialGradient(x,164,0,x,164,116);halo.addColorStop(0,'#fff2b1b9');halo.addColorStop(1,'#ffe0a000');rect(x-117,46,234,237,halo)
  }
  rect(0,0,w,h,'#1b232742')
 });
 const map=mats.get(id).map;
 mats.set(id,new T.MeshStandardMaterial({map,vertexColors:true,side:T.DoubleSide,roughness:.17,metalness:.33,emissiveMap:map,emissive:0x96816b,emissiveIntensity:.48}));return id
}

function shop(w,name,p=0,kind=1,stripe=false){
 const [c,cloth,ink]=palettes[p], span=w*.361;
 const key=interior(kind,(p+Math.round(w))%3);
 if(name)directory.push({name,x:ox,z:oz,nx:S,nz:C,width:w});
 displayBay(0,w-2*span-.17,c,true,0,'display');
 for(let j of [-1,1]){
  let u=j*(w-span)/2;
  displayBay(u,span-.106,c,false,j,counter(name,j,j>0?key:interior(kind,(p+1+Math.round(w))%3)));
  box(j*(w/2-.096),.155,.193,.183,3.57,.366,c);
  box(j*(w/2-.096),.167,.237,.234,.437,.39,0x574937);
  box(j*(w/2-.096),3.47,.233,.251,.127,.412,c);
  canopy(u,span-.12,cloth,2.224);
  if(stripe){
   let n=Math.round(span/.32);
   for(let i=0;i<n;i+=2){
    let a=u-(span-.12)/2+(span-.12)*i/n,b=a+(span-.12)/n;
    quad(xyz(a,2.46,1.054),xyz(b,2.46,1.054),xyz(b,3.03,.174),xyz(a,3.03,.174),0xe2d6ba);
    wall((a+b)/2,2.224,1.082,b-a,.246,0xe7d9bc)
   }
  }
 }
 box(0,2.82,.167,w,.865,.305,c);box(0,3.674,.211,w+.05,.114,.485,cream);
 for(let i=0;i<2;i++)box(0,2.88+i*.699,.334,w,.021,.045,0xb49a6e,'brass');
 if(name){
  let width=Math.min(w*.855,Math.max(2.32,name.length*.386+.42));
  title(name,0,3.052,.345,width,.48,'#'+c.toString(16),ink,500,p%3===0?'Georgia':'Helvetica');
 }
 if(w>7.1)lantern(-span*.35,2.417)
}
function facade(X,Z,rot,W,H,N,name,p=1,kind=1,shutters=false,ground=shop){
 at(X,Z,rot);ground(W-.052,name,p,kind,kind===0&&p!==5);
 const floors=Math.max(1,Math.floor((H-3.6)/3)),level=(H-3.9)/floors;
 for(let j=0;j<floors;j++)for(let i=0;i<N;i++){
  let t=((i+.5)/N-.5)*W;
  bay(t,4.46+j*level,Math.min(1.36,W/N*.47),Math.min(2.32,level*.64),shutters&&W/N>2.6);
  if(j===0&&p%2===0)box(t,4.44+Math.min(2.32,level*.64)+.25,.122,1.7,.105,.43,0xb8a38b)
 }
 cornice(W,3.77);cornice(W,H-.357);
 for(let u of [-1,1])box(u*(W*.5-.12),3.97,.051,.214,H-4.18,.23,0xbba78c);
 if(p%2===0)for(let i=0;i<W-.15;i+=.56)box(i+.2-W*.5,H-.48,.168,.115,.216,.254,cream)
}
function parcel(a,b,z,h,shops,wallKey='brickwork',shade=0xf7edda,depth=17){
 let x=(a+b)/2,w=b-a;
 block(x,z-depth/2,w,depth,h,shade,wallKey);at();roof(x,z-depth/2,w+.16,depth+.24,h+.175,2.78,0x524f49);
 let total=shops.reduce((sum,t)=>sum+t[0],0),pos=a;
 for(const [len,n,p,k]of shops){
  const width=len/total*w;
  facade(pos+width*.5,z,0,width,h,Math.max(2,Math.round(width/3.05)),n,p,k,a!==-287&&(p===0||p===3));
  pos+=width
 }
}
// West Nassau and the hotel block
parcel(-304,-287,-13.7,11.82,[[1,'',0,1],[1,'',6,0]]);
parcel(-287,-248.8,-13.7,16.2,[[10,'Jammin’ Crepes',1,0],[7,'MORNING GLORY',7,2],[5,'NASSAU BARBERS',3,3],[6,'MILK & COOKIES',0,0],[10,'SAKRID COFFEE',5,0]],'redbrick',0xfff7eb,32.56);
// The coffee shop wraps the first 12 m of Chambers. Keep the Graduate
// entrance on its own axis, then continue the hotel bays to the north.
facade(-248.8,-28.3,PI/2,28.8,16.2,9,'GRADUATE PRINCETON',5,3,false,(w,name,p,kind)=>{
 shop(5.2,name,p,kind);
 for(let j=0;j<5;j++){
  const x=2.6+(j+.5)*2.35;
  displayBay(x,2.216,oak,false,j,'glazing');
  box(x,2.919,.148,2.268,.47,.252,oak);
 }
});
at(-250.13,-13.7);box(0,4.18,.687,1.17,8.16,.54,0x24272e);
for(let i=0;i<8;i++)title('GRADUATE'[i],0,11.35-i*.921,.961,.97,.92,'#24272e','#fff0c9',600,'Georgia');
// Pale frames, dark glazed bays and the white John Alley corner (B1410–22).
palettes[8]=[0xede8db,0xdcdad1,'#312c2a'];
palettes[10]=[0xdcd5c7,0xbab3a3,'#34332f'];
parcel(-209,-201.5,-12.3,11.25,[[1,'ZOË',8,1]],'brickwork',0xf5eade);
parcel(-201.5,-189.3,-12.3,12.9,[[1,'lululemon',5,1]],'brickwork');
// The John Street frontages and their return walls are built in john-street.js.

parcel(-159.9,-147,-13,12.26,[[1,'WARBY PARKER',3,2]],'stucco');
parcel(-147,-129.4,-13,14.8,[[10,'POLO RALPH LAUREN',0,1],[7.6,'MUSEUM STORE',5,2]],'brickwork',0xf9e4ce,12.5);


// Set-back glass upper storey facing the square.
block(-60.5,-23.9,22.2,19,14.63,0xecd1af);
at(-60.5,-14.4);shop(22.17,'PNC BANK',4,3);
at(-71.6,-23.9,-PI/2);
for(let j=-2;j<=2;j++){
 box(j*3.609,.224,.063,3.33,3.69,.147,0x433f37);
 wall(j*3.609,.583,.153,3.15,3.207,0x656966,'glazing');
 for(let i of [-1,1])box(j*3.609+i*.523,.56,.179,.047,3.263,.128,0x6a685b);
 box(j*3.609,2.914,.177,3.287,.077,.101,0x6b6655)
}
box(0,.146,.035,19,.454,.401,0xafa38b);
for(let [x,z,a,w,n]of [[-60.5,-14.4,0,22.2,7],[-71.6,-23.9,-PI/2,19,6]]){
 at(x,z,a);cornice(w,4.002,0xe2d1b7);
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){
   const u=(i+.5-n/2)*w/n;
   box(u,5.006+3.047*j,.044,1.473,2.006,.122,limestone);
   wall(u,5.114+3.047*j,.115,1.299,1.794,0x414541,'lite');
   box(u,5.025+3.047*j,.139,1.594,.12,.222,cream)
 }
 box(0,14.73,-.206,w,2.665,.258,0x9f997f);
 for(let i=0;i<n*2;i++){
   const u=(i+.5-n)*w/n*.5;
   wall(u,14.915,-.057,w/n*.5-.119,2.295,0x566264,'lite');
   box(u,16.59,-.028,w/n*.5,.064,.089,0xe1d9c4)
 }
 box(0,14.51,.033,w+.044,.427,.467,limestone);box(0,17.183,.221,w+.91,.311,1.13,limestone)
}
at();box(-60.5,14.64,-23.9,18.96,2.75,16.092,0xb19a79);roof(-60.5,-23.9,22.99,19.89,17.434,1.865,0x697d70);
parcel(-49.4,-39.9,-14.4,10.7,[[1,'KUNG FU TEA',1,0]],'stucco');
parcel(-39.9,-30.1,-14.4,11.1,[[1,'PROOF',4,2]],'redbrick');
parcel(-30.1,-24.7,-14.4,10.8,[[1,'MTea',2,0]],'brickwork');
witherspoonCorner({at,xyz,box,wall,quad,pole,block,roof,bay,cornice,shop,interior,windowBay});
parcel(24.2,55,-14.6,12.12,[[1,'',3,1],[1,'',5,0]],'redbrick');

// The curved path around the Green, the restaurant corner and the covered passage.
block(-72.35,-48.2,36.3,21.4,16.77,0xfff4de);
block(-59.6,-36.2,19.6,6.2,18.48,0xf5efeb);
greenShops({at,xyz,box,wall,quad,pole,canvas,title,shadow,canopy,lantern,interior,directory,models,plant,tree,solids});
greenWalk(-90.5,-65.835,-37.5,-21.5);greenWalk(-65.835,-55.89,-33.13,-21.5);
at(-59.58,-33.10);windows(6,4.3,19.5);windows(6,7.82,19.5);windows(6,11.3,19.5);windows(6,14.7,19.5);shop(19.36,'',7,2);

// Kiosk on the south end of the square.
block(-86.17,-15.47,5.14,5.6,3.45,0xe7e0c8,'base');// Pitched roof with courses of clay tile, white corner trim and projecting eaves.
at(-86.17,-15.47);
const tile=canvas('kiosk tile',256,256,(c,w,h)=>{
 for(let j=0;j<16;j++){
  const x=j*16,g=c.createLinearGradient(x,0,x+16,0);
  g.addColorStop(0,'#896147');g.addColorStop(.31,'#d49d69');g.addColorStop(1,'#a46a4a');
  c.fillStyle=g;c.fillRect(x,0,16,h)
 }
 for(let i=0;i<14;i++){c.fillStyle='#603d298c';c.fillRect(0,i*18.32,w,2);c.fillStyle='#fde0ad77';c.fillRect(0,i*18.32+2,w,1)}
});
box(0,3.429,0,5.978,.178,6.193,0xd2cfc2);
for(let a of [0,PI/2,PI,-PI/2]){
 const d=a%PI?2.96:3.081,w=a%PI?3.081:2.96;
 at(-86.17,-15.47,a);
 quad(xyz(-w,3.6,d),xyz(w,3.6,d),xyz(.15,5.805,.15),xyz(-.15,5.805,.15),0xfffbea,tile,1,1,1,[0,0,2,0,1.05,1,.95,1]);
 for(let side of [-1,1])box(side*(w-.55),.148,d-.4,.129,3.241,.22,0xf5f4e9)
}
box(0,5.791,0,.339,.119,.339,0x936b47);
for(let a of [0,PI/2,PI,-PI/2]){
 at(-86.17+sin(a)*(a%PI?2.58:2.82),-15.47+cos(a)*(a%PI?2.58:2.82),a);
 pic('kiosk',0,.16,4.86,3.25,.05);title('Palmer Square',0,3.09,.08,4.84,.33,'#25251e','#f3efe3',500,'Georgia');
}

// Palmer Square East and the covered passage
at(-56.7,-101.47,-PI/2);box(0,4.41,.06,74.94,10.13,.18,0xfff2dd,'stucco',2.34);
box(0,4.32,.14,74.94,.18,.39,0xa88f70);
at(-48.8,-64);cornice(15.8,3.813);for(let j=0;j<3;j++)windows(5,5.21+j*3.18,15.31,1.74,j===1);
// Set back the garden stair between the old post office and hotel.
block(-82.52,-84.925,21.23,19.95,7.69,0xe0cebc);
block(-87.2,-100.95,11.875,12.12,7.69,0xe0cebc);
at(-93.14,-90.9,-PI/2);windows(9,1.96,31,2.56);box(0,6.89,.07,32,.28,.44,limestone);box(0,.1,.04,32,.56,.45,0x917e65);
// Nassau Inn bridge, covered arcades and portal lanterns.
innBridge({T,mats,at,xyz,quad,wall,floor,box,pole,canvas,shadow,solids,landmarks});
// Princeton Presbyterian Church, university buildings and the edge of the green
block(-105.8,41,31.8,29,12.6,0xe9e5dc,'base');
at(-105.8,25.95,PI);box(0,0,1.8,19.5,1.1,5.11,0xbcb6a9);
for(let i=0;i<6;i++)box(0,i*.18,5.91-i*.34,18.6,.19,.42,0xcccac3);
for(let x of [-8.2,-4.12,0,4.12,8.2]){
 pole(x,1,3.33,.52,9.78,0xf8f6e6,.44,12);box(x,10.48,3.33,1.34,.56,1.34,0xf1ede2);
}
box(0,10.95,1.8,19.7,1.7,5.28,0xede9df);
quad(xyz(-9.9,12.61,4.48),xyz(9.9,12.61,4.48),xyz(0,15.35,4.48),xyz(0,15.35,4.48),0xe6e4dd);
for(let i of [-1,0,1])box(i*4.21,1,.62,2.6,4,.32,0x9a9082);
for(let x=-275;x<-211;x+=21.6){
 block(x,34,21.54,22,11.6,0xd7d4c3,'masonry');
 roof(x,34,21.53,22,11.6,4.27);
 at(x,23,PI);windows(6,1.51,21,2.9);windows(6,6.8,21,2.9);
 // Place the buttresses between the mullioned bays, not across the outer glazing.
 for(let t of [-10.36,-3.5,3.5]){
   box(t,0,.329,.78,10.82,1.07,0xd4ccb8,'masonry',2.1);
   for(const y of [.7,5.227,10.76])box(t,y,.328,.918,.223,1.14,0xbbb29f)
 }
 for(const y of [1.51,6.8])for(let j=0;j<6;j++){
   const u=(j-2.5)*3.5;
   for(const d of [-1,1])box(u+.351*d,y+.045,.187,.046,2.986,.079,0xd8d0bf);
   box(u,y+3.044,.174,1.936,.177,.39,0xd8d0bf)
 }
}
block(-157.55,29,11.23,12,30.8,0xe0d6cb,'masonry');at(-157.55,23,PI);
for(let x of [-4.9,4.9]){box(x,0,.53,1.45,32.92,1.76,0xb4a996);pole(x,32.9,.53,.8,2.6,limestone,.08,5)}
for(let x of [-2.35,0,2.35]){box(x,21.2,.08,1.5,6.52,.26,0x514c43);box(x,21.24,.23,.15,6.46,.16,limestone)}
for(let y of [5,20.1,28.5,30.7])box(0,y,.33,11.45,.36,1,limestone);
block(-223.7,-38.8,27.9,41,11.7,0xa79889,'masonry');roof(-223.7,-38.8,28.4,41,11.75,7.32);
at(-223.7,-18.27);for(let x of [-9,-5,0,5,9]){box(x,2,.16,2.71,7.78,.5,0x534d45);box(x,2,.42,.19,7.73,.12,limestone)}
block(-234,-26,6.82,15.5,20.82,0x9f9385,'masonry');
at(-234,-18.25);windowBay(0,13.65,3.3,5.2);box(0,.1,.08,3.85,5,.22,brown);
for(let x of [-3,3])box(x,0,.26,.74,22.1,.86,0xafa089);
at(-209,-21.35,-PI/2);cornice(16.92,3.79);cornice(17,10.89);
for(let j=0;j<5;j++)for(let y of [1.12,4.66,7.88])bay(-6.55+3.29*j,y,1.12,2.03,true);
at(-179.74,-21,PI/2);windows(5,4.7,15);windows(5,7.82,15);
at(-248.8,-21,PI/2);cornice(12,12.88);



campusFence({at,box,quad,wall,floor,pole});
const skip=new Set([361,74,132,133,134,151,441,47,51,53,54,70,71,78,79,80,81,123,121,122,120,125,124,135,136,138,139,140,141,142,178,179,180,182,422,440,76,92,145]);
for(const [id,rings,height,name] of town.buildings){
 if(skip.has(id)||[126,127,128,129,130,131].includes(id))continue;
 const pts=rings[0],xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
 const a=Math.min(...xs),b=Math.max(...xs),f=Math.min(...zs),g=Math.max(...zs),x=(a+b)/2,z=(f+g)/2;
 if(x>-340&&x<71&&z>-215&&z<80){
  if(z>-38||x>-119&&x<-37||x<-211&&z>-86||x<-121&&z>-75)continue;
 }
 if(x<-395||x>109||z<-245||z>120)continue;
 const w=b-a,d=g-f;
 if(w<2||d<2)continue;
 block(x,z,w*.95,d*.96,Math.max(4,height),pick([0xdebea2,0xae7762,0xe3d9bf,0xc6adb0]),'brickwork',false);
 for(let [u,v,t,W]of [[x,z+d*.48,0,w],[x,z-d*.48,PI,w],[x+w*.475,z,PI/2,d]]){
  at(u,v,t);pic(pick(['zoe','west','graduate','polo','white']),0,.1,W*.94,Math.max(4,height)-.47,.027);
 }
}
block(-58,47,20.8,20,9.6,0x9b7865);roof(-58,47,20.8,20,9.6,5);
at(-58,37,PI);windows(6,1.23,20,2.15,true);windows(6,5.58,20,2.23,true);
at();
function plant(x,z,h,r,tint=0xffffff,n=13){
 for(let i=0;i<n;i++){
  const a=tau*rnd(),u=cos(a),v=sin(a),R=i===0?0:r*Math.sqrt(rnd())*.69;
  const X=x+R*u,Y=h+r*(rnd()-.48)*.95,Z=z+R*v;
  const ang=2.4*i,dx=cos(ang)*r*.79,dz=sin(ang)*r*.79,dy=r*(.44+.37*rnd()),lean=(rnd()-.5)*r*1.2;
  quad([X-dx,Y-dy,Z-dz],[X+dx,Y-dy,Z+dz],[X+dx-v*lean,Y+dy,Z+dz+u*lean],[X-dx-v*lean,Y+dy,Z-dz+u*lean],tint,'leaves'+(i%4),1,1,.53)
 }
}
function tree(x,z,h,wide=1){
 const r=h*(.283+rnd()*.114)*wide,tint=pick([0xc0a777,0x969f84,0x818b69,0x8c9372,0xb6af92]);
 const rr=.018*h;at();pole(x,0,z,rr,h*.75,0x504436,rr*.37,7);
 if(h>6){
  for(let i=0;i<5;i++){
   let a=i*2.41,U=cos(a),V=sin(a),sx=x+U*r*.76,sz=z+V*r*.76;
   for(let t of [0,PI/2]){
    const dx=cos(t)*rr*.54,dz=sin(t)*rr*.54;
    quad([x-dx,h*.32,z-dz],[x+dx,h*.32,z+dz],[sx+.4*dx,h*.69,sz+.4*dz],[sx-.4*dx,h*.69,sz-.4*dz],0x524236)
   }
  }
 }
 plant(x,z,h*.76,r,tint,19);
 if(x>-305&&x<20&&z<26&&z>-187){
  for(let p=0;p<4;p++){
   let t=p*2.39+h,U=x+.68*r*cos(t),V=z+.68*r*sin(t);
   plant(U,V,h*(.64+.13*rnd()),r*.54,tint,6)
  }
 }
 if(z>-201&&z<36&&x>-325&&x<58){
  trunks.push([x,z,rr]);shadow(x,.161,z,r*1.74,r*1.2);shadow(x,.163,z,1.37,1.37)
 }
}
for(const [x,z,h] of town.trees){
 if(h<4||x<-355||x>82||z<-213||z>100)continue;
 if((z>22||z<-192||z<-39&&x<-155||z<-34&&x>14)&&rnd()>.32)tree(x,z,Math.min(19,h)*.91)
}
for(let i=-320;i<80;i+=12+rnd()*10){
 if(Math.abs(i)>8&&Math.abs(i+80)>4.5&&Math.abs(i+138)>4.1)tree(i,12.1+rnd()*3,10+7*rnd());
}
// Overlapping willow and plane-tree crowns anchor both sides of the long vista.
for(const [x,z,h,r] of [[-105.6,-13,8.27,1.21],[-84,-12.85,7.26,1.16],[-75.1,-11.3,7.37,1.18],[-95,14.02,14.68,1.14],[-92,16.86,18.3,1.05],[-85,11.237,11.44,1.19],[-73,12.1,10.88,1.48],[-61,12.61,11.97,1.22],[-25,13,12.7,1.36],[-11,14.6,14.94,1.55],[-10.98,-11.96,11.21,1.42],[24,-10.2,12.45,1.43],[36,11,17,1.51],[51,-10,18.4,1.48],[67,9.8,18.96,1.44],[84,-10,17.99,1.46],[105,11,18.32,1.36]])tree(x,z,h,r);
for(let i=0;i<10;i++)tree(133+randN(i)*15,-23+i*5,12.4+i%5*2.42,1.19);
function randN(i){return .5+.48*sin(i*22.42)}
for(let x=-92;x<56;x+=4.71)if(Math.abs(x+80)>4&&Math.abs(x)>6){
 for(let i=0;i<3;i++)plant(x+i*1.44,17.31,.963,1.473,0x84a258,9)
}
for(let i of [-282,-272,-260,-229,-215,-202,-188,-167,-151,-135,-64,-44,-28,-15,21,30,47])tree(i,-9.9,7.2+3.72*rnd(),.84);
for(let z of [-21,-37,-51])tree(-102,z,10.4+rnd()*2);
for(let z of [-82,-135,-147.15,-167])tree(-70.26,z,9+rnd()*4);
for(let z of [-85.6,-129.4,-154.7])tree(-58.84,z,8+rnd()*3.4);
for(let [x,z,h]of [[-84.38,-61.71,7.87],[-78.28,-61.71,7.7],[-116,-23,11.7],[-116,-51,12.2],[-111.314,-51.64,10.4],[-92.15,-42.974,10.76],[-79,-80,8],[-124,-71,13],[-93,-84,11],[-64.67,-61.78,7.58]])tree(x,z,h,.85);
at();
for(let z of [-25,-46])lamp(-100.75,z);
lamp(-92.17,-25);
for(let z of [-80.4,-123,-142,-166])lamp(-69.2,z);
for(let z of [-70.88,-120.3,-145.3,-167])lamp(-59.03,z);
for(let x of [-88.6,-81.7])lamp(x,-61.82);

for(let x of [-102,-112])lamp(x,-14);
at();for(const x of [-101.37,-105.81,-109.76,-113.06]){
 box(x,.146,-9.32,2.976,.112,1.204,0x645342);
 for(let j=-2;j<=2;j++)plant(x+j*.52,-9.33,.408,.377,0x91a649,9)
}
at();

at();
for(let a of [-1,1]){
 at(-96.973+a*1.084,-53.61);
 line(0,0,.178,2.9,0xe1dfd6);
 for(let i=0;i<12;i++){
  let t=i*PI/24,v=(i+1)*PI/24;
  const xy=(b,r)=>xyz(a*.75*(.95-r*cos(b)),.023,-1.43-r*sin(b));
  quad(xy(t,.85),xy(t,1.06),xy(v,1.06),xy(v,.85),0xe1dfd6)
 }
 quad(xyz(a*1.132,.022,-2.38),xyz(a*.647,.022,-1.93),xyz(a*.647,.022,-2.86),xyz(a*1.132,.022,-2.38),0xe1dfd6)
}
at();
for(let [x,z] of [[-64.25,-66.52],[-94.74,-45.12],[-98.26,-7],[-123,2.1],[-203,-3],[-65,-126.25],[-73,-65]]){
 pole(x,.022,z,.438,.01,0x4d4941,.437,22);
 for(let i=0;i<24;i++){
  let t=tau*i/24,v=t+tau/24;
  const pos=(b,r)=>[x+cos(b)*r,.031,z+sin(b)*r];
  quad(pos(t,0),pos(t,.435),pos(v,.435),pos(v,0),0x413e39);
  quad(pos(t,.355),pos(t,.388),pos(v,.388),pos(v,.355),0x756e64)
 }
 for(let i=-3;i<=3;i++)line(x,z+i*.088,Math.sqrt(.1-(i*.088)**2)*2,.028,0x57524b,.034)
}

function sign(x,z,t,txt,color='#235441',w=1.9,y=2.7){
 at(x,z,t);pole(0,0,0,.043,y+.59,0x555751);
 for(let a of [t,t+PI]){at(x,z,a);box(0,y,.015,w,.38,.045,0xdcdcd4);title(txt,0,y+.02,.042,w-.05,.34,color,'#ffffff',600)}
}
sign(-92.02,-60.7,PI/2,'Palmer Sq S');sign(-59.34,-174.11,PI/2,'Hulfish St');
function stop(x,z){
 at(x,z,0);pole(0,0,0,.038,2.51,0x646663);
 for(let k=0;k<8;k++){
  let t=PI/8+k*PI/4,v=t+PI/4;
  quad(xyz(0,2.33,.062),xyz(.46*cos(t),2.33+.46*sin(t),.062),xyz(.46*cos(v),2.33+.46*sin(v),.062),xyz(0,2.33,.062),0xaf2727)
 }
 title('STOP',0,2.22,.067,.7,.226,'#af2727','#ffffff',700)
}
at(-59.07,-172.361,PI);pole(0,.154,0,.038,1.959,0x676965);box(0,2.073,0,.776,.776,.054,0xfff6e3);
let carN=0;
function car(x,z,a,clr){
 const r=(++carN)%10;
 models.push([r===2?'delivery':r%3===0||r===7?'estate':'sedan',x,.01,z,a,r===2?0xe5e2d8:clr]);
 at(x,z,a);shadow(0,.029,0,3.66,7.04);shadow(0,.031,0,2.91,6.4);
 trunks.push([x,z,1.27]);
}
function streetAsset(k,x,z,a=0,r=.31){
 models.push([k,x,.147,z,a,0xffffff]);
 trunks.push([x,z,r]);at(x,z,a);shadow(0,.16,0,k==='bench'?3:1.68,1.48)
}
for(let i of [-244,-195,-182,-137,-68,-24]){
 if(i!==-244)streetAsset('bike',i,-9.14,PI*.48,.59);
 streetAsset('litter',i===-244?-249:i-2.04,-9.47)
}
for(let x of [-103.07,-112.91])streetAsset('bench',x,-20.17,0,.59);
for(let z of [-129,-158])streetAsset('bike',-69.4,z,.08,.53);
for(let [x,z] of [[-92.179,-58.12],[-59.06,-73.48],[-58.68,-124.5],[-125.86,-47.75],[-151.65,-83],[-107,-10.22]])streetAsset('litter',x,z);
for(let [x,z] of [[-273,-9.13],[-204,-9.12],[-128.19,-61.54],[-69.37,-159.5],[-51.97,-9.18]])streetAsset('hydrant',x,z);
for(let [x,z,a] of [[-281,-11.44,0],[-275.71,-11.38,0],[-253.07,-11.46,0],[-55.32,-167.63,PI/2],[-155.045,-83.12,PI/2],[-155.045,-78.8,PI/2]])streetAsset('cafe',x,z,a,.75);
for(let x of [-263,-257,-200,-188,-173,-160,-148,-135,-69,-52,-38,-19])streetPot(x,-11.86);
for(let z of [-126,-133,-141,-161])streetPot(-70.92,z);
for(let z of [-114,-130,-145,-157])streetPot(-57.95,z);
for(let x of [-124,-140,-150,-176,-209,-231,-249,-270,-288])tree(x,18.55,10+rnd()*8,.98);

at();
for(let x of [-253,-218,-171,-147,-75,-47,-22]){
 for(let j=0;j<7;j++)plant(x+j*1.05,17.88,1,.942,0x91aa64,7)
}
// Open lawn along the campus approach, observed from Nassau and John Street.
floor(-255,.019,19.55,89.85,6.88,0xa5bb79,'grass',12,1.3);
const paint=()=>pick([0x253e4e,0x8f3024,0xbcb6a2,0x303133,0xf8f7f4,0x385551,0x788391,0xf2f1ef]);
nassauRoad(town.survey.nassau,{T,mats,at,xyz,quad,box,pole,wall,floor,canvas,shadow,models,solids,trunks,tree,streetAsset,plant});
nassauDetails({at,xyz,box,pole,wall,floor,quad,shadow,streetAsset,trunks,windowBay,canvas});
carN=22;
for(let [z,clr]of [[-26.11,0x425b71],[-32.66,0xced1ce],[-45.77,0x938d7f],[-52.32,0x313536]])car(-93.585,z,0,clr);
models.push(['delivery',-93.585,.01,-39.21,0,0xf5f1eb]);trunks.push([-93.585,-39.21,1.27]);at();shadow(-93.585,.029,-39.21,3.56,6.74);

models.push(['delivery',-66.87,.017,-168.8,0,0xfafaf7]);trunks.push([-66.87,-168.8,1.27]);
// Street-facing modules. Windows, doors, cornices and signs live on separate surfaces.
function cornice(w,y,col=cream){
 for(let [Y,Z,H] of [[0,.08,.15],[.155,.14,.09],[.25,.18,.06]])box(0,y+Y,Z,w+.1,H,2*Z,col);
}
function bay(x,y,w=1.19,h=1.92,shutter=false){
 box(x,y-.045,.026,w+.25,h+.25,.057,0x766453);
 box(x,y,.059,w+.175,h+.129,.082,cream);
 box(x,y+.033,.1,w+.048,h+.036,.029,0x574f42);
 let tone=pick([0x465054,0x505454,0x374449,0x55554c,0x414d4a]);
 wall(x,y+.06,.119,w,h,tone,'lite',1,1,.47);
 const curtains=pick([0,.03,.09,.15,.33,.59,.86]);
 if(curtains>.05)wall(x,y+.06+h*(1-curtains),.121,w,h*curtains,pick([0x989284,0x88877e,0x6e6f69]),'lite');
 for(let s of [-1,1]){
  box(x+s*(w/2+.038),y,.142,.064,h+.12,.072,cream);
  if(shutter){
   let t=x+s*(w/2+.375);
   box(t,y,.091,.47,h+.12,.117,shutter===true?0x34413b:shutter);
   for(let j=0;j<18;j++)box(t,y+.1+j*(h-.125)/18,.155,.37,.045,.036,0x202d2a)
  }
 }
 for(let i=1;i<3;i++)box(x+(i/3-.5)*w,y+.055,.148,.019,h,.034,cream);
 for(let i=1;i<6;i++)box(x,y+.048+h*i/6,.151,w,i===3?.055:.022,i===3?.08:.032,cream);
 box(x,y-.054,.13,w+.35,.097,.34,cream);box(x,y+h+.06,.1,w+.32,.146,.235,cream);
}
function lantern(x,y){
 box(x,y+.2,.287,.12,.33,.105,iron);
 box(x,y+.48,.435,.04,.045,.45,iron);
 box(x,y+.06,.61,.224,.36,.207,0xf3d5a0);
 for(let i of [-1,1])for(let j of [-1,1])box(x+.115*i,y+.043,.61+.11*j,.02,.38,.021,iron);
 box(x,y+.409,.61,.316,.035,.302,iron);
 pole(x,y+.438,.61,.213,.157,iron,.044,4);
 box(x,y+.03,.61,.28,.045,.254,iron)
}
function canopy(x,w,color,y=2.895){
 const reach=1.05;
 for(let i=0;i<10;i++){
  let x0=x-w/2+i*w/10,x1=x0+w/10;
  quad(xyz(x0,y+.235,reach),xyz(x1,y+.235,reach),xyz(x1,y+.8,.17),xyz(x0,y+.8,.17),color);
 }
 box(x,y,reach,w,.245,.056,color);
 box(x,y+.027,reach+.038,w,.014,.014,0xc4ab83);
 for(let t of [x-w/2,x+w/2])quad(xyz(t,y,.13),xyz(t,y+.8,.13),xyz(t,y+.225,reach),xyz(t,y,reach),color);
}
function displayBay(x,w,base=oak,door=false,alt=0,display=null){
 let h=2.78;
 box(x,.14,.06,w,h,.127,0x151a1a);
 const nw=door?2:Math.max(2,Math.round(w/1.49)),len=(w-.18)/nw;
 for(let i=0;i<nw;i++){
  let a=x+(i+.5-nw/2)*len;
  wall(a,door?.42:.54,.14,len-.065,2.29,pick([0xe4dfd2,0xbbb9a9,0xc3ced5,0xffe3bd]),display||((alt+i)%2?'display':'glazing'),i%2?-1:1,1,.61);
  box(a-len/2,.157,.21,.071,h,.138,base);
  box(a,.186,.162,len-.105,door?.18:.313,.09,base);
  if(door){
   let t=x+Math.sign(a-x)*.116;
   box(t,1.09,.331,.033,.43,.024,0xe6ba78,'brass');
   for(let j of [1.105,1.485])box(t,j,.274,.031,.027,.136,0xbda875,'brass');
  }
 }
 for(let j of [-1,1])box(x+(w/2-.044)*j,.15,.182,.125,h,.26,base);
 box(x,2.325,.21,w,.066,.14,base);
 box(x,2.79,.17,w,.125,.21,base);
 if(!door)box(x,.415,.17,w,.092,.285,base);
 box(x,.14,.19,w+.024,.055,.42,door?cream:base)
}

function westWing(){
 // Finish the visible return of the same block and add the missing street wall.
 at(-135.9,-59.25,PI);
 for(let f=0;f<2;f++)for(let j=-2;j<=2;j++)bay(j*2.55,4.64+f*3.31,1.12,1.94,true);
 cornice(13.12,11.28);cornice(13.1,3.754);
 at(-129.433,-59.275,0);
 pole(0,.15,0,.183,3.58,0x28312b,.161,8);
 at();
 road(-139.26,-66.52,20.68,8.082,.007);
 zebra(-136.85,-66.5,7.35,8);
 at();line(-131.12,-62.63,6.55,.091,0xe1e0cf);
 for(let Z of [-63.15,-69.78])for(let j=-1;j<2;j++)line(-139.95+j*.55,Z,.074,1.3,0xe7e1cd);
 tree(-132.38,-61.34,9.16,.9);
 tree(-153.42,-60.51,7.28,.67);
 lamp(-128.03,-60.7,true);lamp(-137.62,-71.46);
 sign(-138.65,-61.21,PI/2,'Palmer Sq S');
 sign(-150.92,-68.47,PI/2,'Palmer Sq W');
 for(let j=0;j<4;j++)plant(-135.48+j*1.37,-72.16,1.06,.852,0x94a16d);
 for(let i=0;i<3;i++)streetPot(-128.43,-53.31+i*5.85);
 streetPot(-130.6,-60.2);

 at(-135.9,-59.25,PI);
 for(let i of [-1,1])box(i*6.44,.14,.19,.192,3.573,.35,0x293b32);
 at();tree(-157.87,-47.28,10.56);tree(-145.2,-48.67,11.39);

}
function streetPot(X,Z){
 at();pole(X,.15,Z,.256,.49,0x343831,.399,16);
 pole(X,.624,Z,.444,.079,0x444540,.432,16);
 plant(X,Z,.874,.528,0x7a935c,16);
 shadow(X,.16,Z,1.61,1.5);
 for(let i=0;i<26;i++){
  let a=i*2.4;pole(X+.267*cos(a),.934+rnd()*.134,Z+.267*sin(a),.039,.055,pick([0xffdee2,0xb13451,0xd6828a]),.068,6)
 }
}
function arhaus(){
 at(-56.857,-117.3,-PI/2);
 for(let j=0;j<3;j++)for(let i=0;i<35;i++){const u=((i+.5)/35-.5)*106.3;if(i<18&&!j||i>=28||(i<6&&j===2))continue;bay(u,(i<13?5.35:5.21)+j*3.18,1.165,1.7,j===1&&i>=13)}
 box(-1.276,14.41,.17,67.768,.24,.57,0x554e42);
 at(-56.7,-75.1,-PI/2);directory.push({name:'ARHAUS',x:-56.7,z:-72.3,nx:-1,nz:0,width:22});
 // F1482 / R1508. The three western-facing hotel windows over the
 // entrance have paired sashes and narrow ivory shutters on a brick riser.
 box(6.518,4.42,.12,9.153,9.972,.168,0xf2dfc4,'brickwork',2.16);
 for(let j=0;j<3;j++){
  let y=5.335+j*3.191;
  box(6.65,y+.016,.227,2.22,1.85,.135,0xeee4d5);
  wall(6.65,y+.097,.303,2.104,1.697,0x5c5b55,'lite',1,1,.67);
  box(6.65,y+.147,.318,.064,1.661,.063,cream);
  box(6.65,y+.994,.318,2.141,.028,.063,cream);
  for(let side of [-1,1]){
   let u=6.65+side*1.325;
   box(u,y+.039,.244,.405,1.815,.112,0xece0c9);
   box(u,y+.104,.312,.325,1.685,.037,0xc7bdab);
   for(let i=0;i<18;i++)box(u,y+.139+i*.093,.339,.311,.031,.023,0xe5daca)
  }
  box(6.65,y-.672,.231,.961,.438,.131,0x4c4639);
  for(let i=0;i<6;i++)box(6.65,y-.608+i*.06,.302,.901,.022,.021,0x736956)
 }
 // A continuous shell of brick and one sign per frontage.
 for(let u of [-10.61,-7.31,-4.01,-.71]){
  displayBay(u,3.18,0x312d29,false,Math.round(u));
 }
 displayBay(4.81,3.23,0x322d29,true);
 displayBay(8.34,3.62,0x322d29);
 canopy(6.66,7.08,0x252221,2.562);
 canopy(-8.17,8.266,0x262424,2.567);
 canopy(-1.498,4.87,0x262424,2.567);
 for(let i of [-1,1])box(i<0?-12.53:10.45,.16,.12,.27,4.27,.254,0xcdb491,'brickwork',2.15);
 // Sign uses individual letter silhouettes on the brick.
 const textKey=canvas('arhaus-script',1152,160,(ctx,w,h)=>{
  ctx.font='600 111px Helvetica, Arial';ctx.fillStyle='#241f19';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('A R H A U S',w/2,85)
 },'leaf');
 pic(textKey,6.74,3.57,4.04,.684,.137);
 title('A R H A U S    S T U D I O',-8.17,2.581,1.085,3.91,.208,'#262424','#ece5da',500);
 box(2.016,.15,.088,1.612,3.13,.172,0x3d4038);
 box(2.016,.169,.18,1.27,2.75,.034,0x292b25);
 wall(2.016,.54,.207,.974,1.81,0x8f9282,'glazing');
 for(let u of [-1,1])box(2.016+.76*u,.15,.216,.128,3.02,.132,0x414239);
 for(let i=0;i<10;i++){
  const a=i*PI/10,b=a+PI/10;
  const pt=(t,r)=>xyz(2.016+cos(t)*r,2.54+sin(t)*r,.23);
  quad(pt(a,0),pt(a,.487),pt(b,.487),pt(b,0),0x4b5353,'lite');
  quad(pt(a,.49),pt(a,.57),pt(b,.57),pt(b,.49),0x514f42);
  if(i%2===0)quad(pt(a,0),pt(a,.49),pt(a+.048,.49),pt(a,0),0xad9d82);
 }
 for(let i of [-1,1])quad(xyz(2.016+i*.99,3.194,.27),xyz(2.016,3.822,.27),xyz(2.016,3.645,.27),xyz(2.016+i*.99,3.078,.27),0x292923);
 box(2.36,1.05,.251,.031,.33,.051,0xbd9e5c,'brass');
 lantern(1.004,3.25);lantern(10.47,3.26);
 box(6.603,4.28,.26,7.144,.281,.194,cream);

 streetPot(-57.49,-65.13);streetPot(-57.54,-72.01);
 tree(-58.92,-77.91,9.85,.84);
 lamp(-59.25,-82.58,true);
}

westWing();arhaus();
arhausRoof({at,xyz,box,wall,quad,pole,canvas,shadow,windowBay,models,solids,tree,plant,floor});
district(town.survey,{landmarks,mats,T,at,xyz,quad,wall,floor,box,pole,block,roof,pic,title,canvas,shadow,curb,road,line,sign,tree,plant,lamp,streetAsset,lantern,shop,canopy,displayBay,facade,bay,cornice,counter,interior,solids,trunks,directory,models});

directory.push({name:'Winberie’s',x:-74.35,z:-58.9,nx:0,nz:-1,width:24});
for(const d of directory)if(town.survey.addresses[d.name])d.address=town.survey.addresses[d.name];
// Scenery beyond the walkable approaches hides the ends of the traffic paths.
at();
for(const edge of [-1,1]){
 const X=edge>0?153:-360;
 for(let j=0;j<27;j++){
  const z=(j-13)*3.65,h=5.63+randN(j+4)*6.45;
  plant(X+edge*randN(j)*6,z,h*.47,h*.9,0x727d58,15);
  plant(X+edge*1.3,z,1.9,4.87,0x636948,12)
 }
 box(X+edge*12,-3,0,3,8.51,114,0x555b49);
}
for(let i=0;i<23;i++){
 const x=22+i*5.73;
 for(let s of [-1,1]){
  const z=s*(13.4+randN(i+12)*3);
  plant(x,z,1.878,3.48,0x748064,7);
  plant(x,z,5.1,4.194,0x878966,5)
 }
}
at();
innStreet({at,xyz,box,pole,wall,floor,canvas,shadow,quad,trunks,models,streetAsset});
innTrees({T,at,xyz,quad,box,wall,floor,canvas,shadow,trunks,plant});
greenSouth({at,xyz,quad,wall,floor,box,pole,bay,canvas,shadow,roof,tree,plant,lamp,models,solids,trunks});
for(let [key,l]of layers){
 const g=new T.BufferGeometry();
 for(let [a,arr,size]of [['position',l.p,3],['uv',l.uv,2],['color',l.color,3]])g.setAttribute(a,new T.Float32BufferAttribute(arr,size));
 g.setIndex(l.i);g.computeVertexNormals();const m=new T.Mesh(g,material(key));
 m.castShadow=key!=='shade'&&!['asphalt','concrete','grass'].includes(key);m.receiveShadow=true;
 if(key==='shade')m.renderOrder=4;
 if(key.startsWith('Nassau ')){
  // Keep lettering readable at glancing angles and ahead of the metal backing.
  m.material.polygonOffset=true;m.material.polygonOffsetFactor=-1;
  m.material.polygonOffsetUnits=-1;m.castShadow=false;
 }
 m.name=key;scene.add(m)
}
layers.clear();
return {solids,trunks,loads,models,directory,landmarks}
}
