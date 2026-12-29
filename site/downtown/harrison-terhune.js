// June 2026 views from 377 and 398 North Harrison. This corner was
// wooded in the 2021 picture, so the old 2015 grid cannot fix the roof.
// Retain the mapped plan, entrance and grade in neighborhood.js.
import {frontGarden} from './gardens.js';

const ivory=0xf2efe5,ash=0x45484c,steel=0x262931,ochre=0xb77936;
export const terhuneHeight=15.8;

// Only the two raised patios have black pickets. The four small trees
// sit in the lawn. The tree grid already has the larger corner tree.
function garden({p,plane,beam,quad,grade,near,len}){
 const soil=(u,d,h=0)=>{
  const [x,,z]=p(u,0,d);
  return [x,grade(x,z)+h,z];
 };
 const plants=[];
 for(const [u,r,h] of [[-10.6,1.04,3.87],[-4.1,.86,3.42],[2.5,.94,3.72],[9.1,.88,3.56]]){
  const [x,,z]=soil(u,12.78);
  plants.push([x,z,r,h,2]);
 }
 if(near)for(let i=-12;i<=12;i++){
  const d=2.24+.19*Math.cos(i);
  const [x,,z]=soil(i,d);
  plants.push([x,z,.53+.08*Math.sin(i),.72+.15*Math.cos(2*i),0]);
  quad(soil(i-.5,1.37,.027),soil(i+.5,1.37,.027),soil(i+.5,3.08,.027),soil(i-.5,3.08,.027),0x4e392f);
  for(const edge of [1.37,3.08]){
   quad(soil(i-.5,edge,-.12),soil(i+.5,edge,-.12),soil(i+.5,edge,.027),soil(i-.5,edge,.027),0x433328);
  }
  if(Math.abs(i)===12){
   const end=i+Math.sign(i)*.5;
   quad(soil(end,1.37,-.12),soil(end,3.08,-.12),soil(end,3.08,.027),soil(end,1.37,.027),0x433328);
  }
  // Low tufts behind the walk. The planting stops short of the drive.
  if(i%3===1)continue;
  for(let k=-1;k<=1;k++){
   const u=i+.11*k,d=13.73+.14*Math.sin(i*3);
   quad(soil(u-.14,d,-.12),soil(u+.14,d,-.12),soil(u+.48+.22*k,d+.17*k,.43),
    soil(u-.48+.22*k,d-.17*k,.43),0xd3ae55,'leaves1');
  }
 }
 frontGarden({quad,grade},plants,near,1442056595);
 for(const dir of [-1,1]){
  const w=4.2,u=dir*(len-w)/2;
  beam(u,-.16,.013,w,.98,1.54,0x968372);
  beam(u,.82,.013,w+.08,.094,1.59,0xccc0a8);
  beam(u,1.845,1.407,w,.061,.09,steel);
  beam(u,.98,1.412,w,.049,.084,steel);
  const count=near?24:4;
  for(let j=0;j<=count;j++)plane(u+(j/count-.5)*(w-.05),.911,1.461,.033,.942,steel);
  for(const side of [-1,1]){
   const x=u+side*(w-.057)/2;
   for(const y of [.98,1.845])quad(p(x,y,.026),p(x,y,1.454),p(x,y+.055,1.454),p(x,y+.055,.026),steel);
   if(near)for(let j=1;j<9;j++){
    const r=.163*j;
    quad(p(x,.91,r),p(x,.91,r+.03),p(x,1.85,r+.03),p(x,1.85,r),steel);
   }
  }
 }
}

// The short end faces Harrison. Local u increases from the Terhune
// corner toward the bank. Return true only when replacing a whole face.
export function terhuneBays({quad,grade,i,p,plane,beam,near,len,n,story}){
 const top=terhuneHeight;
 const slab=(u,y,d,w,b,r,color)=>{
  beam(u,y,d,w,b,r,color);
  const a=u-w/2,e=u+w/2;
  quad(p(a,y,d),p(e,y,d),p(e,y,d+r),p(a,y,d+r),0x99968c);
 };
 plane(0,.05,.008,len,story-.05,ash);
 if(i===0||i===3){
  // A low stone edge turns the north corner, clear of the main entry.
  if(i===0){
   beam(len/2-6.4,-.2,1.11,12.8,.99,.4,0x968372);
   beam(len/2-6.4,.79,1.07,12.8,.107,.49,0xc8bca5);
   if(near)for(let j=1;j<16;j++)plane(len/2-.8*j,.013,1.519,.017,.778,0x5d5147);
  }
  // Alternate stacked panels at the ends of the two visible returns.
  // Keep the middle entry on Terhune and the ordinary window rhythm
  // beyond the visible bays. The distant repeats are approximate.
  const sign=i===0?1:-1,w=len/n;
  for(let j=0;j<5;j++){
   const u=sign*(len/2-(j*4+1.5)*w);
   plane(u,story,.014,3*w,top-story-.18,j%2?ash:ochre);
   if(!near)continue;
   for(let k=1;k<=3;k++)slab(u,k*story,.027,3*w,.125,.24,steel);
  }
  return false;
 }
 if(i!==4)return false;
 garden({p,plane,beam,quad,grade,near,len});
 function glazing(u,y,d,w,h){
  plane(u,y,d,w,h,steel);
  plane(u,y+.104,d+.017,w-.19,h-.21,0x637079);
  if(near){
   plane(u,y+.087,d+.036,.079,h-.174,steel);
   plane(u,y+h*.73,d+.036,w-.18,.063,steel);
  }
 }
 const axis=-1.24;
 beam(axis,.046,.012,5.16,top-.04,.485,ash);
 for(let k=0;k<4;k++){
  const y=k*story;
  glazing(axis,y+.57,.526,1.57,2.437);
  for(const [u,w] of [[-8.1,1.49],[-5.61,1.49],[5.32,3.38]])glazing(u,y+.63,.033,w,2.29);
  for(const dir of [-1,1]){
   const w=4.2,u=dir*(len-w)/2;
   plane(u,y+.03,.017,w,story-.03,ash);
   glazing(u,y+.24,.052,3.37,2.58);
   if(!k)continue;
   slab(u,y-.08,.046,w,.274,1.239,ochre);
   beam(u,y+1.203,1.147,w,.073,.115,steel);
   const steps=near?14:3;
   for(let j=0;j<=steps;j++){
    const post=u+(j/steps-.5)*(w-.063);
    plane(post,y+.163,1.217,.043,1.085,steel);
   }
   for(const side of [-1,1]){
    const a=u+side*(w-.049)/2;
    quad(p(a,y+1.198,.033),p(a,y+1.198,1.223),p(a,y+1.271,1.223),p(a,y+1.271,.033),steel);
   }
  }
 }
 for(const dir of [-1,1])slab(dir*(len-4.2)/2,top-.377,.03,4.34,.521,1.39,ochre);
 // Broad white cap over the darker stair volume. Its depth is estimated.
 slab(axis,top-.023,.017,8.1,1.214,1.34,ivory);
 quad(p(axis-4.05,top,.017),p(axis-4.05,top+1.191,.017),
  p(axis+4.05,top+1.191,.017),p(axis+4.05,top,.017),ivory);
 return true;
}
