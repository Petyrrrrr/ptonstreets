// Joinery and garden details shared by the older houses above Maple Street.
// Window counts, setbacks, porch layouts and roof silhouettes are set in the
// three street modules. Dimensions of individual moldings are illustrative.
import {stone} from './east-details.js';
import {tiles,shutterSlats} from './east-finishes.js';
const {PI,cos,sin}=Math;
export const ivory=0xefe9dd,slate=0x525457,shutter=0x343d3c;

// A street-facing frame for lots with multiple wings. Coordinates passed
// to point() remain in the original lot frame after move() changes the
// active surface. Use the resulting world points for trees and street props.
export function anchor(h,X,Z,a){
 const point=(x,z)=>[X+x*cos(a)+z*sin(a),Z+z*cos(a)-x*sin(a)];
 const move=(x=0,z=0,b=0)=>h.at(...point(x,z),a+b);
 move();
 return {move,point};
}

// Pave a rectangle in the active frame. Long pavements are divided in
// east-details so that they follow the same relief as the road.
export function pave(e,l,r,n,s,y=.109,tint=0xa7a49f,key='asphalt'){
 const scale=key==='asphalt'?10.284:1.919;
 e.paving([l,y,s],[r,y,s],[r,y,n],[l,y,n],tint,key,(r-l)/scale,(s-n)/scale);
}

// Preserve the bearings of the individual houses. The walks and drives
// meet the shared sidewalk at its own bearing. The gap is measured
// along local +Z from the main front and slope is the change per metre.
export function streetLot(h,e,insert,X,Z,a,gap,slope){
 const white=0xeeeae0,paving=0xdbd0c1;
 const {move,point}=anchor(h,X,Z,a);
 const edge=x=>gap+slope*x;
 function strip(x,w,n,drive=false){
  move();
  const l=x-w/2,r=x+w/2,y=drive?.111:.131,k=drive?'asphalt':'concrete';
  const scale=drive?10.213:1.927;
  e.paving([l,y,n],[r,y,n],[r,y,edge(r)+.094],[l,y,edge(l)+.094],drive?0xaea7a1:paving,k,w/scale,(edge(x)-n)/scale);
 }
 function lights(x,y,w,t,c=2,shutter=0,z=.071){
  insert(c,x,y,z,w,t);
  if(shutter)for(const s of [-1,1]){
   h.wall(x+s*(w*.5+.213),y+.017,z-.014,.383,t-.033,shutter,shutterSlats,1,2.271);
  }
  h.wall(x,y-.079,z+.026,w+.129,.087,ivory);
 }
 function sides(x,z,w,depth,levels,n=3){
  for(const s of [-1,1]){
   move(x+w/2*s,z-depth/2,s*PI/2);
   for(let i=0;i<n;i++){
    const u=depth*((i+.5)/n-.5);
    for(const y of levels)insert(i%4,u,y,.063,1.041,1.473);
   }
  }
  move(x,z-depth,PI);
  for(const u of [-.321,0,.321])for(const y of levels)insert(4,w*u,y,.079,1.083,1.548);
  move(x,z);
 }
 function bed(l,r,z,n,radius=.733){
  for(let j=0;j<n;j++){
   const [u,v]=point(l+(r-l)*(j+.5)/n,z+.173*cos(j*5.667));
   h.plant(u,v,radius*.746,radius*(1.024+.158*sin(j*2.189)),j%2?0x9aa95e:0x899f61,8);
   h.plant(u,v,radius*.327,radius*.664,0x78924f,4);
  }
 }
 function picks(l,r,z,height=1.054){
  const n=Math.ceil((r-l)/2.946);
  e.balusters(l,r,.026,z,white,height,true);
  for(let i=0;i<=n;i++){
   const x=l+(r-l)*i/n;
   h.box(x,-.123,z-.053,.126,height+.247,.127,white);
   h.box(x,height+.098,z-.053,.16,.071,.163,ivory);
  }
 }
 return {move,point,strip,lights,sides,bed,picks};
}

export function houseDetails(h,e){
 const {at,xyz,box,wall,pole,shadow,plant}=h;
 const {face,arc,sash,stair,post,balusters}=e;
 function chimney(x,z,start,top,w=.679,d=.731,tint=0xeec3ac,material='redbrick'){
  box(x,start,z,w,top-start,d,tint,material,2.135);
  box(x,top-.234,z,w+.08,.084,d+.076,tint,material,2.06);
  box(x,top-.073,z,w+.133,.127,d+.143,0xb79a82);
  for(const s of [-1,1])box(x+s*w*.214,top+.031,z,w*.328,.142,d*.476,0xa45b42);
 }
 function cornice(x,y,z,w,trim=ivory,blocks=0){
  box(x,y,z+.039,w,.123,.157,trim);
  box(x,y+.104,z+.081,w+.158,.109,.251,trim);
  box(x,y+.205,z+.126,w+.219,.071,.337,trim);
  for(let i=0;i<blocks;i++){
   const p=x+w*((i+.5)/blocks-.5);
   box(p,y-.087,z+.111,.087,.124,.184,trim);
  }
 }
 // Foundation and quoin boards. The front wall of the house is at z=0.
 function skirt(w,d,height=.764,top=6.332,trim=ivory){
  box(0,-.193,-d/2,w+.094,height+.206,d+.083,0xcbc3b4,stone,2.696);
  box(0,height-.055,.033,w+.156,.121,.182,trim);
  for(const s of [-1,1])box(s*(w/2-.084),height,.032,.164,top-height,.142,trim);
 }
 function pediment(x,y,z,w,rise,trim=ivory,bg=0xe3dbc5){
  const l=x-w/2,r=x+w/2;
  face([l-.105,y-.013,z],[r+.105,y-.013,z],[x,y+rise+.093,z],[x,y+rise+.093,z],bg);
  box(x,y-.121,z-.027,w+.043,.161,.37,trim);
  box(x,y+.014,z+.041,w+.18,.068,.427,trim);
  for(const t of [l-.099,r+.099]){
   face([t,y+.004,z+.219],[t,y+.093,z+.219],[x,y+rise+.146,z+.219],[x,y+rise+.052,z+.219],trim);
   face([t,y+.093,z+.219],[t,y+.093,z-.285],[x,y+rise+.146,z-.285],[x,y+rise+.146,z+.219],0x9c9487);
   face([t,y+.004,z+.219],[t,y+.004,z-.31],[x,y+rise+.044,z-.31],[x,y+rise+.044,z+.219],trim);
  }
 }
 function entry(x,y,{z=.069,w=1.075,height=2.269,leaf=0x483733,trim=ivory,
  lights=0,fan=0,cap=0,glass=false}={}){
  const u=w/2+lights,top=y+height;
  box(x,y,z-.029,u*2+.451,height+.198,.148,trim);
  wall(x,y,z+.058,w+.112,height+.046,0x302b25);
  wall(x,y,z+.079,w,height,leaf);
  for(const side of [-1,1]){
   const c=x+side*w*.229;
   const panels=glass?[[.075,.201]]:[[.075,.221],[.345,.331],[.755,.16]];
   for(const [lo,span] of panels){
    wall(c,y+lo*height,z+.094,w*.383,span*height,leaf,'base',1,1,.415);
    wall(c,y+lo*height+.031,z+.097,w*.339,span*height-.061,leaf,'base',1,1,.793);
   }
   box(x+side*(u+.135),y,z+.08,.146,height+fan,.141,trim);
   box(x+side*(u+.135),top+fan-.077,z+.109,.243,.144,.194,trim);
   if(lights){
    const sx=x+side*(w*.5+lights*.5+.014);
    wall(sx,y+.407,z+.073,lights-.084,height-.531,0x708390,'lite');
    for(const f of [.437,.732])wall(sx,y+height*f,z+.085,lights-.073,.047,trim);
   }
  }
  if(glass){
   wall(x,y+.77,z+.094,w*.819,height-.946,0xc4ced8,'glazing',1,1,.812);
   wall(x,y+.77,z+.101,.036,height-.946,leaf);
   wall(x,y+height*.651,z+.102,w*.819,.037,leaf);
  }
  box(x+.369*w,y+1.022,z+.148,.073,.071,.072,0xc7ad79,'brass');
  wall(x,y+.03,z+.095,w-.08,.12,0xc1a366);
  box(x,y-.03,z+.11,w+.16,.05,.18,0xb8ae9c);
  wall(x,y+.739,z+.104,w*.274,.061,0xc1a366);
  if(fan>0)arc(x,top+.051,z+.08,u+.032,.083,trim,0x617078,12,fan/(u+.032));
  const lintel=top+fan+.146;
  box(x,lintel-.081,z+.081,2*u+.614,.131,.281,trim);
  if(cap>0)pediment(x,lintel+.11,z+.142,2*u+.836,cap,trim);
 }
 function stoop(x,y,w=1.971,landing=.911,n=4,z=0,paint=0xe2dace,step=.302,ground=.139){
  box(x,-.153,z+landing*.5,w,y+.153,landing+.023,paint,'concrete',1.665);
  stair(x,z+landing+step*n,ground,n,w-.156,step,(y-ground)/n,paint);
  box(x,y-.063,z+landing*.5,w+.044,.083,landing+.081,paint);
 }
 // Waist-high wainscot and casements turn around the corners of an enclosed
 // porch. Capture the local facing before drawing each return.
 function bay(x,z,y,w,height,depth,tint,frame=ivory,n=4){
  const p=xyz(x,y,z),q=xyz(x,y,z+1),ang=Math.atan2(q[0]-p[0],q[2]-p[2]);
  const origin=xyz(0,0,0);
  box(x,y,z+depth*.5,w,height,depth,tint,e.lap,2.419);
  box(x,y+height-.12,z+depth*.5,w+.227,.163,depth+.214,frame);
  box(x,y+height+.039,z+depth*.5,w+.309,.086,depth+.245,slate);
  sash(x,y+.662,w-.344,height-.944,frame,z+depth,n,2,0x627678);
  const point=xyz(x,0,z+depth/2);
  for(const side of [-1,1]){
   at(point[0]+cos(ang)*w*.5*side,point[2]-sin(ang)*w*.5*side,ang+side*PI/2);
   sash(0,y+.662,depth-.326,height-.944,frame,.007,Math.max(1,Math.round(depth/.733)),2,0x65757a);
  }
  at(origin[0],origin[2],ang);
 }
 function porch(left,right,y,height,depth,columns,opening,trim=ivory,turned=false){
  const mid=(left+right)/2,width=right-left;
  box(mid,y-.163,depth/2,width,.168,depth,trim);
  box(mid,y+height-.061,depth/2,width+.179,.139,depth+.191,trim);
  box(mid,y+height+.062,depth/2,width+.243,.082,depth+.254,slate);
  for(const x of columns)post(x,y,depth-.098,height,trim,.164,turned);
  if(opening){
   const [a,b]=opening;
   if(a>left+.1)balusters(left,a,y,depth-.097,trim);
   if(b<right-.1)balusters(b,right,y,depth-.097,trim);
  }else balusters(left,right,y,depth-.097,trim);
 }
 function hip(x,z,w,d,eaves,rise,cover=slate){
  const a=w*.5+.222,b=d*.5+.221,q=z-d/2,u=Math.max(a-b,0),v=Math.max(b-a,0);
  const top=eaves+rise;
  for(const s of [-1,1]){
   face([x-a,eaves,q+s*b],[x+a,eaves,q+s*b],[x+u,top,q+s*v],[x-u,top,q+s*v],cover,tiles,w/3.682,Math.hypot(b-v,rise)/2.011);
   face([x+s*a,eaves,q-b],[x+s*a,eaves,q+b],[x+s*u,top,q+v],[x+s*u,top,q-v],cover,tiles,d/3.682,Math.hypot(a-u,rise)/2.011);
  }
  box(x,eaves-.158,q,w+.419,.162,d+.413,ivory);
 }
 function seamRoof(x,z,w,d,eave,rise,body,cover=0x6b7070,key=e.lap){
  e.pitched(x,z,w,d,eave,rise,body,key,cover,ivory,'base');
  const count=Math.ceil(w/.591);
  for(let i=0;i<=count;i++){
   const X=x-w/2+i*w/count;
   const Z=z+.214,Y=eave-.205*rise/(d*.5)+.015;
   face([X,Y,Z],[X+.028,Y,Z],[X+.028,eave+rise+.024,z-d*.5],[X,eave+rise+.024,z-d*.5],0x585b59);
  }
 }
 // Break up long evergreen screens with successive tiers that narrow toward
 // the crown. These garden trees are separate from the curbside tree line.
 function cedar(x,z,height,r,tint=0x688067){
  at();
  pole(x,.045,z,.129,height*.902,0x554933,.037,6);
  // Compress the vertical spacing toward the tip as the branches shorten.
  // Uniform spacing leaves the small top tufts hanging above the stem.
  const n=Math.max(6,Math.round(height/r*2.08));
  for(let j=0;j<n;j++){
   const u=(j+.5)/n,f=u*(1.654-.654*u),w=r*(1-.781*f);
   const a=j*2.379;
   plant(x+.117*w*cos(a),z+.118*w*sin(a),.177+height*f,w,tint,8);
  }
  shadow(x,.097,z,r*2.396,r*1.779);
 }
 function path(x,z,u,v,w=1.244,tint=0xcfc5b9,key='concrete',y=.138){
  const d=Math.hypot(x-u,z-v),s=(z-v)/d*w/2,t=(u-x)/d*w/2;
  at();
  e.paving([x-s,y,z-t],[x+s,y,z+t],[u+s,y,v+t],[u-s,y,v-t],tint,key,w/1.53,d/1.53);
 }
 return {chimney,cornice,skirt,pediment,entry,stoop,bay,porch,hip,seamRoof,cedar,path};
}
