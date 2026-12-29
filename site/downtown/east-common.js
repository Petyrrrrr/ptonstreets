// Queenston Common. The near row returns toward North Harrison behind
// trees. The Mershon and Gordon fronts face the interior drives. Windows
// use the same sheet as the Tree Streets to keep distant detail inexpensive.
import {eastCommonLots} from './east-common-lots.js';
import {tiles} from './east-finishes.js';
import {palisade} from './east-palisade.js';
const {PI,min,max,round,cos,sin}=Math;
const offWhite=0xe3dfd5,roof=0x555456,brick=0xedc5ae;
const siding=[0xbdb6a9,0xb6bec0,0xb7b5a9,0xacaeaa,0xc6c9c1];

export function eastCommon(h,e,insert){
 for(const row of eastCommonLots)townhouse(h,e,insert,...row);
 // A small, almost level roof alongside Cameron Court, OSM 1021150501.
 h.at(1277.173,-301.472,-1.3703);
 e.mass(13.67,7.376,3.984,0xc2c1b5,e.lap,0,2.573,.18);
 h.floor(0,4.016,-3.681,13.933,7.604,roof);
 for(let i=0;i<4;i++)garageDoor(h,(i-1.5)*3.34,2.901);
 // The rear gardens step down to a continuous fence, interrupted by
 // Mershon Drive on the south side and Cameron Court farther north.
 palisade(h,e,[[1254.282,-304.877],[1246.531,-303.307],[1252.901,-272.253],[1266.049,-206.875],[1276.628,-208.814]],
  {height:1.961,brick:true,green:true,mulch:2.687});
 h.at();
}

function garageDoor(h,x,w){
 h.wall(x,-.119,.035,w+.098,2.809,0x504c43);
 h.wall(x,-.114,.053,w,2.73,0xd2cec0);
 for(const y of [.693,1.343,1.939])h.wall(x,y,.074,w,.031,0x9e998e);
 for(let j=-1;j<=1;j++)h.wall(x+j*w*.303,2.075,.071,w*.268,.244,0x435159);
}

// Shallow front extensions project about six metres into many of the
// interior courts. Their roofs sit below the upper floor windows.
function garage(h,e,tint,w,d){
 e.mass(w,d,3.428,tint,e.lap,0,2.739,.211);
 const a=w*.5+.17;
 for(const s of [-1,1]){
  e.face([-a,3.417,s*.184-(s<0?d:0)],[a,3.417,s*.184-(s<0?d:0)],[a,4.669,-d/2],[-a,4.669,-d/2],roof,tiles,w/3.421,d/3.588);
  e.face([s*w*.5,3.397,0],[s*w*.5,3.397,-d],[s*w*.5,4.658,-d/2],[s*w*.5,4.658,-d/2],tint);
 }
 h.wall(0,3.302,.173,a*2,.117,offWhite);
 if(d<4)return;
 const n=w>6?2:1;
 for(let j=0;j<n;j++)garageDoor(h,(j-(n-1)*.5)*w*.454,min(2.948,w/n*.769));
}

// Keep the ridge level across each house. Some rows drop almost two
// metres between the end units, and the two faces can differ by another
// metre. The ground-storey brick and doors sit at the local entrance
// level, with a lap between the cladding and the projecting brick band.
function townhouse(h,e,insert,id,X,Z,a,w,d,front,back,top,ridge,gap,...wings){
 const {at,box,wall,floor}=h,{face}=e;
 const tint=siding[id%siding.length];
 const point=(x,z)=>[X+x*cos(a)+z*sin(a),Z-x*sin(a)+z*cos(a)];
 const local=(x,z,angle=a)=>at(...point(x,z),angle);
 const count=max(2,round(w/7.229)),pitch=w/count,base=2.523;
 const garden=id===491983372||id===491983373;
 at(X,Z,a);
 // Keep the mapped footprint and the original collision strips.
 e.mass(w,d,1.284,brick,'redbrick',0,2.522,.204);
 for(let i=0;i<count;i++){
  const center=(i-(count-1)/2)*pitch,left=center-pitch/2,right=center+pitch/2;
  const levelPoint=point(center,-ridge);
  const L=left-(i===0?.24:0),R=right+(i===count-1?.24:0);
  h.level(...levelPoint,()=>{
   at(X,Z,a);
   for(const [z,y] of [[.233,front],[-d-.233,back]]){
    face([L,y,z],[R,y,z],[R,top,-ridge],[L,top,-ridge],roof,tiles,(R-L)/3.711,Math.hypot(ridge+z,top-y)/1.877);
    face([L,y-.161,z],[R,y-.161,z],[R,y,z],[L,y,z],offWhite);
   }
   for(const s of [-1,1]){
    const outer=s<0?i===0:i===count-1;
    const x=s<0?left+.002:right-.002;
    // Close the roof step only where it can be seen. Behind the gap
    // between units both walls continue a little below the eaves.
    const low=outer?1.019:Math.min(front,back)-1.381;
    for(const [z,y] of [[0,front],[-d,back]]){
     const end=outer?z:z+(z?-.228:.228);
     face([x,low,end],[x,low,-ridge],[x,top,-ridge],[x,y,end],tint,e.lap,Math.abs(z+ridge)/2.476,(top-low)/2.476);
     if(outer){
      const p=x+s*.244,Z1=z+(z?-.232:.232);
      face([p,y-.127,Z1],[p,y,Z1],[p,top,-ridge],[p,top-.132,-ridge],offWhite);
     }
    }
    if(!outer)continue;
    local(x,-d/2,a+s*PI/2);
    wall(0,-.187,.029,d,base+.187,brick,'redbrick',d/2.522,base/2.522);
    for(const u of [-d*.235,d*.235]){
     insert(3,u,.887,.068,1.107,1.483);
     insert(2,u,3.555,.049,1.085,1.473);
    }
    at(X,Z,a);
   }
   for(const s of [-1,1]){
    const x=s*w*.242;
    if(x<left||x>=right)continue;
    box(x,top-1.261,-ridge+.449,.664,2.131,.852,brick,'redbrick',2.335);
    floor(x,top+.882,-ridge+.45,.794,.954,0xbba584);
   }
  });
  for(const rear of [false,true]){
   const j=rear?count-1-i:i,sign=rear?-1:1;
   const z=rear?-d:0,height=rear?back:front;
   const s=j%2?1:-1,door=s*pitch*.235,bay=-s*pitch*.162;
   const blocked=u=>!rear&&wings.some(([x,,width])=>Math.abs(center+u-x)<width*.5+.644);
   local(center,z,rear?a+PI:a);
   h.level(...levelPoint,()=>{
    wall(0,.973,.008,pitch+.005,height-.973,rear&&garden?0xa9aeb0:tint,e.lap,pitch/2.471,(height-.973)/2.471);
    const levels=height>7.554?3:2;
    for(let k=1;k<levels;k++){
     const y=k*height/levels+.762;
     for(const u of [door,bay]){
      insert((id+j+k)%8,u,y,.061,1.274,min(1.512,height/levels-.989));
      wall(u,y-.054,.094,1.334,.055,offWhite);
     }
    }
    if(j>0)wall(-pitch/2,1.113,.069,.109,height-1.217,offWhite);
   });
   // Both entries follow the same local grade as the top of the
   // approach. Keep paving outside the level section.
   const open=!blocked(door);
   h.level(...point(center+sign*door,z+sign*.519),()=>{
    wall(0,-.173,.034,pitch+.002,base+.173,brick,'redbrick',pitch/2.522,base/2.522);
    wall(0,base-.039,.053,pitch,.079,offWhite);
    if(open){
     insert(8+((id+j)&3),door,.231,.076,1.224,2.212);
     box(door,-.14,.321,1.476,.372,.628,0xcac2b7);
     // Entry canopy hood, coach lantern & stoop handrails on street-facing doors.
     if(!rear){
      box(door,2.46,.32,1.62,.11,.62,offWhite);
      box(door,2.56,.32,1.68,.06,.68,roof);
      e.light(door+s*.82,1.95,.09,0x272c2a);
      for(const rs of [-1,1])h.pole(door+rs*.66,.22,.56,.022,.84,0x272c2a,.022,5);
     }
    }
    if(!blocked(bay))for(const u of [-.627,.627]){
     insert((id+j)%4,bay+u,.651,.079,1.22,1.637);
     wall(bay+u,.59,.096,1.32,.06,offWhite);
    }
   });
   if(!open)continue;
   if(!rear&&gap>.625)e.paving([door-.583,.13,.581],[door+.583,.13,.581],[door+.583,.13,gap+.036],[door-.583,.13,gap+.036],0xd2c9bb,'concrete',.768,gap/1.697);
   if(rear&&garden)floor(door-s*.584,.111,1.668,3.192,3.341,0xe6dacc,'masonry',1.623,1.675);
  }
 }
 for(const [x,z,width,depth,walk] of wings){
  local(x,z);
  h.level(...point(x,z),()=>garage(h,e,tint,width,depth));
  const k=.413*width;
  if(depth>=4&&walk>.425)e.paving([-k,.112,walk+.04],[k,.112,walk+.04],[k,.112,.014],[-k,.112,.014],0x9c9791,'asphalt',width/9.847,walk/9.847);
 }
}
