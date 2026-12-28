// Compact locator and large map use the same street data. No network
// requests or third-party tiles. Only painted paths can be jumped to.
import {onSquare} from './streets.js';
const {hypot,min,max,PI}=Math;
const $=id=>document.getElementById(id);
const clamp=(a,l,h)=>max(l,min(h,a));
const accent='#ffd38f',mint='#7fe2bf',paper='#fffaf0';
const major=['Nassau Street','Witherspoon Street','Bayard Lane','State Road',
 'North Harrison Street','Ewing Street','Hamilton Avenue','Valley Road',
 'Hulfish Street','Chambers Street','Paul Robeson Place','Wiggins Street',
 'Spring Street','Moore Street','Linden Lane','Harrison Street','Stockton Street',
 'Vandeventer Avenue','Guyot Avenue','Jefferson Road','Quarry Street','Green Street'];
const short=name=>name.replace('North ','N ').replace('South ','S ')
 .replace('Street','St').replace('Avenue','Ave').replace('Lane','Ln')
 .replace('Road','Rd').replace('Place','Pl').replace('Palmer Square','Palmer Sq')
 .replace('Court','Ct').replace('Drive','Dr');

function stroke(g,points,color,w){
 g.strokeStyle=color;g.lineWidth=w;
 g.beginPath();for(const [x,z] of points)g.lineTo(x,z);g.stroke()
}
function circle(g,x,z,r,color){
 g.beginPath();g.arc(x,z,r,0,PI*2);g.fillStyle=color;g.fill()
}
function cursor(g,x,z,yaw,k){
 g.save();g.translate(x,z);g.rotate(-yaw);g.scale(k,k);
 g.beginPath();g.moveTo(0,0);g.arc(0,0,24,-2.25,-.89);g.closePath();g.fillStyle='#f8fffb7f';g.fill();
 circle(g,0,0,8,'#153d35');circle(g,0,0,6.7,paper);circle(g,0,0,4.5,'#007458');
 g.restore()
}
function background(town,roads){
 const layers=[];
 // Small reusable paths for the moving map. Submit only tiles inside
 // the current viewport. Keep shapes whole when they cross a tile edge.
 function layer(color,polygons){
  const cells=new Map();
  for(const poly of polygons){
   const [x,z]=poly[0][0];
   const id=Math.floor(x/112)*65536+Math.floor(z/112);
   if(!cells.has(id))cells.set(id,{path:new Path2D(),l:x,r:x,n:z,s:z});
   const cell=cells.get(id);
   for(const ring of poly){
    cell.path.moveTo(...ring[0]);
    for(const [a,b] of ring){
     cell.path.lineTo(a,b);
     cell.l=min(cell.l,a);cell.r=max(cell.r,a);
     cell.n=min(cell.n,b);cell.s=max(cell.s,b)
    }
    cell.path.closePath()
   }
  }
  layers.push([color,Array.from(cells.values())])
 }
 const {landscape,detailed,buildings}=town.neighborhood;
 const bg=landscape.patches;
 layer('#254939',[...bg.park,...bg.wood,...bg.turf,...bg.field,...bg.tennis,...bg.court,
    [[[-113,-56],[-99,-56],[-99,-20],[-113,-20]]],
    [[[-546,-15],[-438,-15],[-445,3],[-543,42]]]]);
 layer('#244b5b',bg.water);
 layer('#314449',bg.lot);
 layer('#354b4d',buildings.map(b=>b.plan));
 layer('#435958',detailed.map(([,p])=>[p]));
 const linework=[...town.network.roads.filter(r=>!r.open),...roads].map(r=>{
  const p=new Path2D();p.moveTo(...r.path[0]);for(const q of r.path)p.lineTo(...q);
  return {...r,p,priority:major.includes(r.name)}
 });
 return function draw(g,x,z,w,h,f,mini=false){
  g.lineCap='round';g.lineJoin='round';
  const l=x-w/(2*f),r=x+w/(2*f),n=z-h/(2*f),s=z+h/(2*f);
  for(const [color,cells] of layers){
   g.fillStyle=color;
   for(const cell of cells){
    if(cell.l<r&&cell.n<s&&cell.r>l&&cell.s>n)g.fill(cell.path,'evenodd')
   }
  }
  for(const row of linework){
   const main=row.name==='Nassau Street';
   g.strokeStyle=!row.open?'#334749':mini?'#768e8a':main?accent:row.priority?'#a2bfb1':'#658986';
   g.lineWidth=max((row.priority?1.85:1.05)/f,row.width*.74);
   g.stroke(row.p)
  }
 }
}

// At the middle school the station looks along the street. Use the
// finder's angle on the school entrance for a pedestrian arrival.
export function landmarks(areas,stops,shops){
 const station=id=>areas.find(a=>a.id===id).pose;
 return [
  ['Bayard Lane',[-427.91,2.91,-1.32,.074]],
  ['Palmer Square',stops[5].slice(1,5)],
  ['Garden Theatre',[215.04,3.16,.13,.121]],
  ['St. Paul’s Church',station('st-pauls')],
  ['Jugtown',[1263,2.43,-1.32,.057]],
  ['North Harrison',[1297.39,-1.527,.01,.04]],
  ['State Road · US 206',[541.41,-2267.72,-.58,.028]],
  ['Princeton High School',station('high-school')],
  ['Princeton Middle School',shops.find(row=>row.name==='Princeton Middle School').view]
 ].map(([name,pose])=>({name,pose}))
}

export function atlasPanel(town,atlas,areas,stops,shops,audit,go,start){
 const frame=$('atlas'),canvas=$('atlasMap'),g=canvas.getContext('2d');
 const mini=$('map'),m=mini.getContext('2d');
 const draw=background(town,atlas.roads);
 audit.useBackdrop(draw);
 let miniX,miniZ;
 const local=1.158;
 function locator(x,z,yaw,pitch){
  if(onSquare(x,z)){
   miniX=(mini.width/2-354)/local;miniZ=(mini.height/2-224)/local
  }else{
   miniX=x;miniZ=z
  }
  m.resetTransform();m.clearRect(0,0,mini.width,mini.height);
  m.translate(mini.width/2-local*miniX,mini.height/2-local*miniZ);
  m.scale(local,local);
  draw(m,miniX,miniZ,mini.width,mini.height,local,true);
  audit.draw(m,x,z,yaw,pitch);
  for(const [,a,b] of stops)circle(m,a,b,4.3,paper);
  cursor(m,x,z,yaw,1.32)
 }
 function localPoint(e){
  const b=mini.getBoundingClientRect();
  return [miniX+((e.clientX-b.left)/b.width-.5)*mini.width/local,
     miniZ+((e.clientY-b.top)/b.height-.5)*mini.height/local]
 }
 let cx,cz,f,w,h,user,gesture,hover,preset='all',minScale;
 const entries=landmarks(areas,stops,shops);
 const sections=areas.map(a=>({name:a.name,pose:a.pose||stops[a.stop-1].slice(1,5),tag:a.label,id:a.id}));
 const labels=atlas.streets.slice().sort((a,b)=>{
  const rank=x=>major.includes(x.name)?major.indexOf(x.name):10000-x.meters;
  return rank(a)-rank(b)
 });
 const list=$('atlasList'),find=$('findStreet'),hint=$('atlasHint');
 const instruction='Select a street to walk there';
 function hoverAt(item){
  hover=item;
  hint.textContent=item?.name||instruction;
  show()
 }
 function visit(pose){
  if(!pose){hint.textContent='Choose a point closer to a street';return}
  frame.close();go(pose)
 }
 function index(){
  list.replaceChildren();list.scrollTop=0;
  const clean=v=>v.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
  const query=clean(find.value);
  function group(name,items){
   const matches=items.filter(d=>[d.name,d.id||'',d.tag||'',short(d.name)].some(v=>clean(v).includes(query)));
   if(!matches.length)return;
   const title=document.createElement('h3');title.textContent=name;list.append(title);
   for(const item of matches){
    const b=document.createElement('button');b.textContent=item.name;
    const sub=document.createElement('small');
    if(item.meters)sub.textContent=item.meters>999?(item.meters/1000).toFixed(1)+' km':item.meters+' m';
    const arrow=document.createElement('b');arrow.textContent='↗';arrow.ariaHidden='true';b.append(sub,arrow);
    b.onfocus=b.onmouseenter=()=>hoverAt(item);
    b.onblur=b.onmouseleave=()=>{if(hover===item)hoverAt(null)};
    b.onclick=()=>visit(item.pose);list.append(b)
   }
  }
  if(!query)group('Landmarks',entries);
  group('Streets & paths',atlas.streets);
  if(query)group('Landmarks',entries);
  group('Review areas',sections);
  if(!list.children.length){
   const p=document.createElement('p');p.textContent='No matches. Try a street name or use Shops for storefronts.';list.append(p)
  }
 }
 function at(X,Y){return [cx+(X-w*.5)/f,cz+(Y-h*.5)/f]}
 function xy(x,z){return [(x-cx)*f+w*.5,(z-cz)*f+h*.5]}
 function setup(){
  const b=canvas.getBoundingClientRect(),d=min(2,window.devicePixelRatio);
  if(!b.width||!b.height)return;
  w=b.width;h=b.height;
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  minScale=min((w-47)/1935,(h-114)/2552);
  layout(preset)
 }
 function layout(which){
  preset=which;
  if(which==='here'){
   [cx,cz]=user;f=min(2.95,w/334,h/248)
  }else if(which==='main'){
   cx=409;cz=-184;f=min((w-47)/1880,(h-100)/622)
  }else if(which==='all'){
   cx=376;cz=-1185;f=minScale
  }
  show()
 }
 function zoom(factor,u=w/2,v=h/2){
  const [x,z]=at(u,v);
  f=clamp(f*factor,minScale,5);preset='';
  cx=x-(u-w/2)/f;cz=z-(v-h/2)/f;show()
 }
 function show(){
  if(!frame.open||!w)return;
  cx=clamp(cx,-612,1330);cz=clamp(cz,-2432,83);
  for(const [id,key] of [['atlasAll','all'],['atlasMain','main'],['atlasHere','here']]){
   $(id).setAttribute('aria-pressed',String(key===preset))
  }
  g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  g.clearRect(0,0,w,h);
  g.save();g.translate(w/2-cx*f,h/2-cz*f);g.scale(f,f);
  draw(g,cx,cz,w,h,f);
  if(hover?.parts){
   for(const part of hover.parts){
    const {x,z,dx,dz}=part;stroke(g,[[x,z],[x+dx,z+dz]],mint,max(4/f,part.road.width))
   }
  }
  g.restore();
  const [ux,uz]=xy(...user);
  // Labels are horizontal at overview scale. Text and halo are kept
  // upright even when the walk itself is heading back towards Bayard.
  const taken=[[0,0,255,58],[w-68,0,w,110],[0,h-61,220,h],[w-65,h-121,w,h],
    [w-186,h-26,w,h],...(w>460?[[w/2-4,h-52,w/2+118,h-20]]:[]),
    [ux-14,uz-14,ux+14,uz+14]];
  const placed=new Set();
  function label(name,x,z,color,strong=false){
   const id=short(name).toLowerCase();
   if(placed.has(id))return false;
   const [a,b]=xy(x,z);
   g.font=(strong?'600 13px':'500 11px')+' Arial, sans-serif';
   const l=g.measureText(name).width/2+6;
   if(a-l<3||a+l>w-3||b<11||b>h-16)return false;
   if(taken.some(([p,q,r,s])=>p<a+l&&r>a-l&&q<b+10&&s>b-10))return false;
   taken.push([a-l,b-10,a+l,b+10]);
   placed.add(id);
   g.textAlign='center';g.textBaseline='middle';
   g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#162f32';g.strokeText(name,a,b);
   g.fillStyle=color;g.fillText(name,a,b);return true
  }
  if(hover?.pose){
   const [a,b]=hover.pose;
   const [u,v]=xy(a,b);circle(g,u,v,7,paper);circle(g,u,v,4,'#1b745c');
   label(hover.name,a,b-18/f,mint,true)
  }
  if(f<.46){
   for(const [name,x,z,c] of [['NASSAU ST',425,0,accent],['Palmer Square',-101,-130,paper],
     ['Jugtown',1255,-40,paper],['US 206',272,-1821,paper],['High School',676,-944,mint],
     ['Bayard Ln',-487,-512,paper],['N Harrison St',1140,-765,paper]]){
    label(name,x,z,c,true)
   }
  }
  for(const row of labels){
   if(placed.has(short(row.name).toLowerCase())||!major.includes(row.name)&&f<.31||row.meters*f<66)continue;
   const name=short(row.name);
   for(const {x,z,dx,dz} of row.parts){
    const t=clamp(((cx-x)*dx+(cz-z)*dz)/(dx*dx+dz*dz),.17,.83);
    if(label(name,x+t*dx,z+t*dz,row.name==='Nassau Street'?accent:paper,major.includes(row.name)))break
   }
  }
  cursor(g,ux,uz,user[2],1.11);
  // True north points 20 degrees clockwise from the model's -Z axis.
  g.save();g.translate(w-31,86);g.rotate(PI/9);
  g.fillStyle=paper;g.beginPath();g.moveTo(0,-11);g.lineTo(6,7);g.lineTo(0,4);g.lineTo(-6,7);g.fill();
  g.restore();g.font='bold 10px Arial';g.fillStyle=paper;g.textAlign='center';g.fillText('N',w-24,68);
  const scale=[500,250,100,50,20,10,5].find(l=>l*f<min(112,w*.27));
  if(scale&&w>460){
   const y=h-26;stroke(g,[[w/2,y-4],[w/2,y],[w/2+scale*f,y],[w/2+scale*f,y-4]],paper,1.4);
   g.font='11px Arial';g.fillStyle=paper;g.fillText(scale+' m',w/2+scale*f/2,y-11)
  }
 }
 function point(e){
  const b=canvas.getBoundingClientRect();return [e.clientX-b.x,e.clientY-b.y]
 }
 const pointers=new Map();
 function pinch(){
  const [[a,b],[u,v]]=pointers.values();
  return [(a+u)*.5,(b+v)*.5,max(1,hypot(a-u,b-v))]
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0)return;
  const [a,b]=point(e);
  pointers.set(e.pointerId,[a,b]);canvas.setPointerCapture(e.pointerId);
  gesture=pointers.size>1?{pinch:pinch(),drag:true}:{a,b,cx,cz,drag:false}
 };
 canvas.onpointermove=e=>{
  const [u,v]=point(e);
  if(!gesture||!pointers.has(e.pointerId)){
   const hit=atlas.nearest(...at(u,v),max(7,13/f));
   const name=hit?.lane.road.name;
   if(hover?.name!==name)hoverAt(name?{...atlas.streets.find(s=>s.name===name),pose:null}:null);
   return
  }
  pointers.set(e.pointerId,[u,v]);
  if(gesture.pinch){
   if(pointers.size>1){
    const [a,b,d]=pinch(),[x,y,old]=gesture.pinch;
    cx+=(x-a)/f;cz+=(y-b)/f;
    zoom(d/old,a,b);gesture.pinch=[a,b,d]
   }
   return
  }
  const dx=u-gesture.a,dz=v-gesture.b;
  if(hypot(dx,dz)>4)gesture.drag=true;
  if(gesture.drag){cx=gesture.cx-dx/f;cz=gesture.cz-dz/f;preset='';hover=null;show()}
 };
 canvas.onpointerup=e=>{
  if(!pointers.delete(e.pointerId))return;
  if(!gesture?.drag)visit(atlas.jump(...at(...point(e)),max(15,23/f)));
  if(!pointers.size)gesture=null
 };
 canvas.onpointercancel=()=>{gesture=null;pointers.clear()};
 canvas.onpointerleave=()=>{if(!gesture)hoverAt(null)};
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();zoom(Math.exp(clamp(-e.deltaY*.0018,-.61,.61)),...point(e))
 },{passive:false});
 canvas.onkeydown=e=>{
  const d=65/f;
  if(e.key==='+'||e.key==='=')zoom(1.5);
  else if(e.key==='-')zoom(1/1.5);
  else if(e.key==='ArrowLeft')cx-=d;
  else if(e.key==='ArrowRight')cx+=d;
  else if(e.key==='ArrowUp')cz-=d;
  else if(e.key==='ArrowDown')cz+=d;
  else if(e.key==='Enter')visit(atlas.jump(cx,cz));
  else return;
  e.preventDefault();preset='';show()
 };
 find.oninput=()=>{hoverAt(null);index()};
 find.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click()};
 $('atlasIn').onclick=()=>zoom(1.65);
 $('atlasOut').onclick=()=>zoom(1/1.65);
 $('atlasHere').onclick=()=>layout('here');
 $('atlasMain').onclick=()=>layout('main');
 $('atlasAll').onclick=()=>layout('all');
 $('eastWalk').onclick=()=>{frame.close();start(false)};
 $('westWalk').onclick=()=>{frame.close();start(true)};
 window.addEventListener('resize',()=>{if(frame.open)setup()});
 frame.onclose=()=>{pointers.clear();gesture=null;hover=null};
 return {
  locator,localPoint,
  open(x,z,a){
   user=[x,z,a];preset='all';find.value='';hint.textContent=instruction;
   index();frame.showModal();setup();canvas.focus({preventScroll:true})
  }
 }
}
