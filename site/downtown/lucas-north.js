// The last three Mount Lucas stations. Distances in metres from Valley.
// Street furniture and drive limits are visual estimates from the paired
// and side views at 222, 256 and 301. Preserve the mapped street edges.
import {overhead} from './approaches.js';
import {needles} from './bayard-gatehouse.js';
import {lucasAxis,lucasWalk} from './lucas-middle.js';

const {PI,sin,cos,atan2,hypot}=Math;

// A line of white paint separates each bicycle lane. Only the western
// stripe survives as far as the grate visible from 294. The symbol and
// its arrow near 248 belong to the lane heading back toward Valley.
function bicycleLane(g,p,mark,{at,span,yaw}){
 for(const [u,end] of [[3.065,1106.55],[-3.065,1136.68]]){
  span(790,end,(a,b)=>mark(at(a,u),at(b,u),.109))
 }
 const bike=p.plate('Lucas bicycle',336,344,c=>{
  c.strokeStyle='#fffdf4';c.lineCap='round';c.lineJoin='round';c.lineWidth=14;
  for(const x of [72,264]){
   c.beginPath();c.arc(x,227,55,0,2*PI);c.stroke()
  }
  for(const row of [[[72,227],[154,227],[227,128],[126,128],[72,227]],
                    [[154,227],[111,90]],[[86,90],[135,90]],[[264,227],[212,73],[256,73]]]){
   c.beginPath();for(const point of row)c.lineTo(...point);
   c.stroke()
  }
 },true);
 const arrow=p.plate('Lucas cycle arrow',192,416,c=>{
  c.fillStyle='#fffdf4';c.beginPath();
  for(const q of [[96,4],[187,179],[121,136],[121,412],[71,412],[71,136],[5,179]])c.lineTo(...q);
  c.fill()
 },true);
 for(const [m,key,w,h] of [[947.87,bike,.83,1.94],[945.31,arrow,.735,1.903]]){
  g.at(...at(m,-3.71),yaw(m)+PI);
  g.floor(0,.028,0,w,h,0xe5e2d9,key)
 }
 g.at()
}

function signs(g,p,{at,yaw}){
 const paper='#fffdf4',ink='#252727',red='#af392e';
 const border=(c,w,h,color)=>{
  c.fillStyle=paper;c.fillRect(0,0,w,h);c.lineWidth=6;c.strokeStyle=color;
  c.strokeRect(9,9,w-18,h-18)
 };
 const speed=p.plate('Lucas 30',308,390,(c,w,h)=>{
  border(c,w,h,ink);
  for(const [word,v,size] of [['SPEED',65,75],['LIMIT',143,76],['30',273,184]])
   p.print(c,word,w/2,v,260,size,ink)
 });
 for(const [m,d] of [[847.65,4.784],[850.48,-4.829],[946.25,-4.752],[966.12,4.751]]){
  p.standard(...at(m,d),yaw(m)+(d<0?PI:0),speed,.57,.722,1.986)
 }
 const bike=p.plate('Lucas bike lane',248,352,(c,w,h)=>{
  border(c,w,h,red);p.print(c,'P',124,106,112,129,ink);
  c.strokeStyle=red;c.lineWidth=14;c.beginPath();c.arc(124,104,79,0,2*PI);c.stroke();
  c.beginPath();c.moveTo(67,47);c.lineTo(181,161);c.stroke();
  p.print(c,'BIKE',124,229,184,63,red);p.print(c,'LANE',124,301,184,64,red)
 });
 p.standard(...at(969.34,-4.772),yaw(969.34)+PI,bike,.324,.462,1.948);
 g.streetAsset('hydrant',...at(956.3,4.788),yaw(956.3)-PI/2,.235);
 // The zoomed 222 view shows the red octagon and arrow without a
 // second text panel. A metal diamond hides the back of the print.
 const warning=p.plate('Lucas stop ahead',256,256,c=>{
  c.fillStyle='#ecb13e';c.strokeStyle=ink;c.lineWidth=4;c.beginPath();
  for(const point of [[128,5],[251,128],[128,251],[5,128]])c.lineTo(...point);
  c.closePath();c.fill();c.stroke();
  c.beginPath();c.fillStyle='#bb312b';
  for(let j=0;j<8;j++)c.lineTo(128+56*cos((j+.5)*PI/4),151+56*sin((j+.5)*PI/4));
  c.closePath();c.fill();c.strokeStyle=paper;c.lineWidth=3;c.stroke();
  c.fillStyle=ink;c.fillRect(119,56,18,27);c.beginPath();
  c.moveTo(93,62);c.lineTo(128,28);c.lineTo(163,62);c.fill()
 },true);
 const [x,z]=at(815.15,-4.806);
 g.at(x,z,yaw(815.15)+PI);
 g.pole(0,.12,0,.034,2.621,0x787f76,.03,7);
 const back=(u,v)=>g.xyz(u,2.435+v,.045);
 g.quad(back(-.521,0),back(0,.521),back(.521,0),back(0,-.521),0x919594);
 g.wall(0,1.901,.062,1.068,1.068,0xffffff,warning);
 g.trunks.push([x,z,.069]);g.at()
}

// The far arm is modeled pavement beyond the walking boundary. Follow
// that road's direction for the paint alone. Its length is never added
// to the station or the walk. The Ewing stop bars are in ewing-street.js.
function ewingJunction(g,p,paint,mark,{at,yaw}){
 const arm=g.town.network.roads.find(r=>r.id===586099002);
 const [[x,z],[u,v]]=arm.path,len=hypot(u-x,v-z);
 const far=(s,d)=>[x+((u-x)*s-(v-z)*d)/len,z+((v-z)*s+(u-x)*d)/len];
 // The crossing from 294 is slightly oblique. Its east end is the
 // nearer one. The view along the far arm resolves eleven stripes.
 for(let k=-5;k<=5;k++){
  const d=k*.803,m=1149.74-.166*d;
  mark(at(m-1.093,d),at(m+1.093,d),.426,p.white,.028);
  mark(far(len-1.06-.093*d,d),far(len+1.06-.093*d,d),.409,p.white,.028)
 }
 mark(at(1147.145,.056),at(1147.145,4.16),.373,p.white,.028);
 mark(far(11.863,-4.185),far(11.644,.12),.382,p.white,.028);
 for(const d of [-.116,.116])mark(far(11.725,d),far(125,d),.107,p.yellow);
 // Cut the existing double yellow at the new near stop bar. Keep
 // the other three arms and both Ewing markings independent.
 const lines=paint.lines.map(row=>{
  const [type,path]=row;
  if(type!=='center'||path.at(-1)[0]!==806.551||path.at(-1)[1]!==-2218.788)return row;
  return [type,[...path.slice(0,-1),at(1147.004)]]
 });
 const crossings=paint.crossings.filter(c=>c[5]!==8949756670);
 // Gray signal cabinet in the grass beyond the light concrete walk.
 g.at(...at(1144.9,-7.27),yaw(1144.9));
 g.box(0,-.124,0,.756,1.495,.594,0x8a9390);
 g.box(0,1.353,0,.806,.061,.641,0xbfc2bc);
 g.box(0,.077,.297,.698,1.224,.028,0xabb0a8);
 g.box(.247,.631,.319,.04,.182,.042,0x595c56);
 g.at();
 // Pairs of gutter bars with the grate set short of the zebra.
 for(const [m,d] of [[1139.84,-4.09],[1145.16,4.09]]){
  g.at(...at(m,d),yaw(m));
  g.floor(0,.026,0,.55,.884,0x564d43);
  for(let i=-5;i<=5;i++)g.box(0,.026,i*.074,.545,.014,.029,0x856852)
 }
 g.at();
 return {...paint,lines,crossings}
}

// Match the two continuous surfaces at 790. In the west walk leave a
// grass strip at the curb, tapering at the four pines. The narrow apron
// of the garage interrupts that strip before the walk widens again.
function footways(g,frame){
 const {at,span}=frame;
 lucasWalk(g,frame,790,1146.77);
 const edge=(m,u,y=.16)=>{
  const [x,z]=at(m,u);return [x,y,z]
 };
 // The default grass strip is continuous even at the drive. Extend
 // the pale west walk toward the curb here, retaining a narrow lip.
 for(const [lo,hi,start,end] of [[966,980,5.23,4.764],[980,998,4.764,4.764],
       [998,999.39,4.764,4.477],[999.39,1002.58,4.477,4.477],
       [1002.58,1004,4.477,4.731],[1004,1018,4.731,5.23]]){
  const curb=m=>-start-(end-start)*(m-lo)/(hi-lo);
  span(lo,hi,(a,b)=>{
   const q=[edge(a,-6.38),edge(a,curb(a)),edge(b,curb(b)),edge(b,-6.38)];
   g.quad(...q,0xf3eee3,'concrete',1,1,1,q.flatMap(([x,,z])=>[x/1.75,-z/1.75]))
  })
 }
 // The asphalt apron at the cream double garage and the smaller
 // opening at the brown house both cross the east path. Keep the dark
 // walk continuous and lower each apron to the lawn behind it.
 for(const [m,w,reach] of [[997.33,5.35,22.65],[1124.92,3.197,19.8]]){
  const row=(d,h)=>[edge(m-w/2,d,h),edge(m+w/2,d,h)];
  let prev=row(6.386,.162);
  // Close both flanks down to the lawn. Keep the long surface level
  // in local coordinates so it splits at the terrain grid diagonals.
  const skirt=(a,b)=>{
   const n=Math.ceil(hypot(a[0]-b[0],a[2]-b[2])/.78);
   const top=i=>a.map((x,k)=>x+(b[k]-x)*i/n);
   const foot=([x,,z])=>[x,-.135,z];
   for(let j=0;j<n;j++){
    const l=top(j),r=top(j+1);
    g.quad(foot(l),foot(r),r,l,0x746d5c)
   }
  };
  for(const [d,h] of [[6.66,.042],[reach,.042]]){
   const next=row(d,h);
   const surface=q=>g.quad(...q,0xa5a4a0,'asphalt',1,1,1,q.flatMap(([x,,z])=>[x/10,-z/10]));
   if(d===6.66&&m===997.33){
    // The short ramp crosses the relief diagonal x-z = 2816.
    const cut=([a,b])=>{
     const t=(2816-a[0]+a[2])/(b[0]-a[0]-b[2]+a[2]);
     return a.map((u,j)=>u+t*(b[j]-u))
    };
    const l=cut(prev),r=cut(next);
    surface([prev[0],next[0],r,l]);surface([l,r,next[1],prev[1]])
   }else surface([prev[0],next[0],next[1],prev[1]]);
   skirt(prev[0],next[0]);skirt(next[1],prev[1]);
   prev=next
  }
  skirt(prev[0],prev[1]);
 }
}

// Divide the properties at right angles to the road. From 256 this
// pale fence looks parallel to the curb. The side view at 264 shows it
// end-on, between the asphalt drive and a red gravel one.
function boundaries(g,{at,yaw}){
 const [x,z]=at(1002.56,7.07);
 g.at(x,z,yaw(1002.56));
 for(let k=0;k<6;k++){
  const h=k?.995:.716;
  g.box(k*2.06,-.133,0,.097,h+.233,.107,0xb29879);
  for(const y of [.235,.64])g.box(k*2.06+1.03,y,.063,2.064,.078,.059,0xb69677);
  for(let i=0;i<14;i++){
   const s=2.06*(i+.5)/14;
   const top=k?.95+.041*cos(i*.471):.674+.295*s/2.06;
   g.box(k*2.06+s,.011,-.009,.132,top,.046,i%3?0xdbc29b:0xc7a879)
  }
 }
 g.box(12.36,-.133,0,.093,1.251,.107,0xb29879);
 // The weathered two-rail run ends before the utility pole. Leave
 // the drive to its south and the walk beneath the wires clear.
 for(let k=0;k<9;k++){
  const m=1090.56+k*2.48;
  g.at(...at(m,7.32),yaw(m));
  g.box(0,-.136,0,.142,1.101,.124,0x78684f);
  if(k<8)for(const h of [.348,.764])g.box(0,h,-1.24,.086,.107,2.486,0x685d48)
 }
 // Low grey boundary visible behind the temporary log pile at 301.
 g.at(...at(1131.78,10.9),yaw(1131.78));
 for(let j=0;j<5;j++){
  for(let k=0;k<10;k++)g.box(k*.557,-.096+j*.234,0,.551,.229,.246,
   [0x94928c,0x888883,0x9d9b92][(k+2*j)%3])
 }
 g.box(2.51,1.063,0,5.611,.081,.316,0xaaa59d);
 g.at()
}

function planting(g,p,{at}){
 // Pairs of views distinguish the two trimmed hedges from parked
 // vehicles. Leave the modeled paths to each house unobstructed.
 const hedge=(a,b,u,h,tint)=>{
  for(let m=a;m<b;m+=.708){
   const d=u+.07*g.rnd(),r=.574+.052*g.rnd();
   g.plant(...at(m,d),h+.114*g.rnd(),r,tint,9)
  }
 };
 hedge(829.3,844.86,-7.66,.58,0x8b965e);
 hedge(848.36,851.41,-7.66,.58,0x88985e);
 hedge(848.26,859.87,7.185,.574,0x6e8652);
 hedge(950.41,959.04,7.41,.65,0x738751);
 const pine=needles(g);
 for(const [m,d,h,r,limb] of [[856.32,12.49,13.21,3.88,1.27],
     [982.43,-9.372,11.521,2.88,3.61],[984.56,-9.434,12.759,3.174,3.824],
     [986.71,-9.395,12.232,2.955,3.408],[988.45,-9.513,11.293,3.19,3.744]]){
  const [x,z]=at(m,d);
  pine(x,z,h,r,0x506944,limb);
  // The raised crowns reach 1.027 times the nominal height. Carry
  // the stem through the top branches without widening the trunk.
  g.pole(x,.92*h,z,.005*h,.107*h,0x5d5343,.0026*h,6);
  g.pole(x,-.117,z,h*.013,.18,0x534839,h*.012,6)
 }
 // Timber supports run along the dark path. Approximate the spans
 // between the identifiable poles at the two drives and the corner.
 const row=[805.92,843.52,884.41,925.73,963.04,1002.11,1041.68,1076.34,1111.4,1142.75];
 const supports=row.map(m=>[...at(m,6.171),10.61,m===1111.4?1:0]);
 overhead(g,p,supports);
 g.at()
}

export function lucasNorth(g,p,paint,mark){
 const frame=lucasAxis(g.town.network.roads);
 g.at();
 footways(g,frame);
 bicycleLane(g,p,mark,frame);
 signs(g,p,frame);
 boundaries(g,frame);
 planting(g,p,frame);
 return ewingJunction(g,p,paint,mark,frame)
}
