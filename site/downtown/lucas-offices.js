import {landscape} from './landscape.js';

// The municipal feature f84892092 was rendered as a house. It is inside
// an open parking court in both June photographs. The two rows of stalls
// are estimates. Keep the cars generic and the entrance lane open.
export function lucasParking(g,near){
 const bays=[];
 function row(x,z,angle,n){
  const gap=2.784;
  for(let i=0;i<n;i++)bays.push([x+Math.cos(angle)*gap*i,z+Math.sin(angle)*gap*i,angle,gap,-1])
 }
 row(200.378,-1601.538,-.779,12);
 row(221.752,-1608.986,-.768,5);
 landscape(g,{bays,background:[],plots:[],courts:[],fences:[]},near)
}

// The mapped bank outline includes a narrow wing over the car lane.
// Keep its full span as a canopy, with the gable on the enclosed part.
// Removing vertices 5–8 moves the State-facing edge from index 9 to 5.
export function lucasBank(row){
 const ring=row.plan[0],roof=[...row.roof];
 roof[2]='gable';
 return {...row,roof,plan:[[...ring.slice(0,5),ring[9]]],front:[5,row.front[1]]}
}

function bankEnd({p,quad,draw,beam,plane,h,len,near,grade,site}){
 const ivory=0xf6f3e6,metal=0x4e4842;
 plane(0,-.531,.044,len,h+.539,ivory);
 // The south-facing teller opening and the condenser beside the corner.
 beam(-4.104,1.054,.064,1.717,1.533,.123,metal);
 plane(-4.104,1.164,.195,1.513,1.321,0x273736);
 beam(-4.104,1.051,.08,1.838,.092,.322,0xb1ada4);
 beam(4.575,-.074,.069,1.095,1.167,.997,0x696964);
 if(near){
  for(let k=0;k<9;k++)beam(4.575,.193+k*.093,1.064,.966,.042,.018,0x464746)
 }
 // The edges are the local projections of the four original corners.
 const left=-2.705,right=3.634,depth=9.187,bottom=h-.035,top=h+.917;
 beam((left+right)/2,bottom,0,right-left,top-bottom,depth,ivory);
 plane((left+right)/2,bottom,.053,right-left,top-bottom,ivory);
 quad(p(left,bottom,0),p(right,bottom,0),p(right,bottom,depth),p(left,bottom,depth),0xaca99e);
 const post=(u,d,w,t,top,color)=>{
  const [x,,z]=p(u,0,d),y=grade(x,z)-site-.124;
  beam(u,y,d-t/2,w,top-y,t,color);
  plane(u,y,d-t/2,w,top-y,color)
 };
 for(const u of [.042,3.377]){
  post(u,6.951,.379,.497,bottom+.01,ivory);
  post(u,7.49,.129,.125,1.209,0xe2b438)
 }
 // Restore the blacktop formerly occupied by the modeled end wall.
 const pad=(u,d)=>{
  const [x,,z]=p(u,0,d);
  return [x,grade(x,z)+.033,z]
 };
 for(let j=0;j<7;j++){
  const a=.028+j*1.328,b=a+1.328;
  for(let k=0;k<5;k++){
   const l=-3.837+k*1.56,r=l+1.56;
   const corners=[pad(l,a),pad(l,b),pad(r,b),pad(r,a)];
   draw('asphalt',corners,corners.flatMap(([x,,z])=>[x/11,-z/11]),0xa8a7a3)
  }
 }
}

// West frontage near 67 Mount Lucas. Keep the surveyed footprints and
// eaves. The two bridges rise from the public walk to the entrance decks.
const {hypot,ceil}=Math;

function bridge({p,site,quad,grade,near},center,sill,walk,width,timber){
 const [x,,z]=p(center,sill,.239),[a,b]=walk;
 const dx=x-a,dz=z-b,len=hypot(dx,dz);
 const [u,,v]=p(center-1,sill,.239);
 // The walk and the door are not parallel. Run the end of each rail
 // to the face of the wall, keeping the other end on the curb line.
 const tx=timber?-.7088:-.7037,tz=timber?.7054:.7105;
 const finish=timber?0xa17d52:0xb2a99a,rail=timber?0x846141:0x393631;
 const landing=site+sill;
 function pt(t,d,h){
  const X=a+tx*d,Z=b+tz*d,street=grade(X,Z)+.168;
  return [X+t*(dx+d*(u-x-tx)),street+t*(landing-street)+h,Z+t*(dz+d*(v-z-tz))]
 }
 function slab(t,T,left,right,low,high,color,deck=false){
  const A=pt(t,left,low),B=pt(t,right,low),C=pt(T,right,low),D=pt(T,left,low);
  const E=pt(t,left,high),F=pt(t,right,high),G=pt(T,right,high),H=pt(T,left,high);
  // The positive cross-bridge axis runs southwest here. Wind the top
  // upwards or the shadow bias stripes the sunlit walking surface.
  quad(A,E,F,B,color);quad(D,C,G,H,color);
  quad(A,D,H,E,color);quad(B,F,G,C,color);
  quad(A,B,C,D,color);
  if(deck&&!timber)quad(E,H,G,F,0xe4dbcc,'concrete',len/1.931,width/1.931);
  else quad(E,H,G,F,color)
 }
 const end=width/2;
 slab(0,1,-end,end,-.206,0,finish,true);
 // Solid supports descend into the falling grade, without a continuous
 // wall behind the open sides of the bridge.
 const n=ceil(len/(timber?1.584:2.069));
 for(const side of [-1,1]){
  const d=(end-.053)*side,r=timber?.045:.028;
  slab(0,1,d-.054,d+.054,.937,1.013,rail);
  if(near)slab(0,1,d-r,d+r,.162,.221,rail);
  for(let j=0;j<=n;j++){
   const t=.003+.994*j/n;
   const [X,Y,Z]=pt(t,d,0),foot=grade(X,Z)-Y-.15;
   if(j%3===2&&foot<-.241)slab(t-.117/len,t+.117/len,d-.076,d+.076,foot,-.172,finish);
   slab(t-r/len,t+r/len,d-r,d+r,-.155,.961,rail)
  }
  if(near){
   const count=ceil(len/(timber?.222:.166));
   for(let j=1;j<count;j++){
    const t=j/count,w=timber?.017:.011;
    slab(t-w/len,t+w/len,d-w,d+w,.199,.96,rail)
   }
  }
 }
}

export function lucasOffice(g){
 const {row,i,h,p,plane,quad,beam,len,near}=g;
 const white=0xe8e6d9,bronze=0x45443c,glass=0x36474a;
 const door=(u,y,w,d=0)=>{
  beam(u,y,d+.108,w+.211,2.348,.049,bronze);
  for(const s of [-1,1]){
   plane(u+s*w*.25,y+.099,d+.169,w*.5-.089,2.112,glass);
   if(near)beam(u+s*.107,y+.691,d+.171,.029,.558,.049,white)
  }
  beam(u,y-.108,d+.116,w+.321,.119,.297,white)
 };
 if(row.id===642343230&&i===3){
  // This whole flank was showing a row of retail display windows.
  plane(0,-.451,.045,len,h+.461,0xeeeadd);
  beam(0,h-.18,.052,len,.197,.152,0x4e4842);
  if(near)for(const side of [-1,1]){
   beam(side*(len/2-.126),-.089,.074,.095,h+.078,.086,0xadaba0)
  }
  return true
 }
 if(row.id===642343230&&i===4){
  bankEnd(g);
  return true
 }
 if(row.id===642343231&&i===1){
  // Preserve the exposed brick base and opposite wall facing State.
  // The nearer face has two pairs of windows flanking a brick inset.
  const u=-.626;
  plane(0,-.122,.044,len,h+.13,0xede8da);
  beam(0,h-.203,.049,len+.04,.214,.132,0x444539);
  const point=(v,y)=>p(u+v,y,.081);
  quad(point(-1.85,.078),point(1.85,.078),point(1.85,h-.262),point(-1.85,h-.262),0x985646,'brickwork',1.56,1.94);
  for(const side of [-1,1]){
   const c=side<0?-4.887:4.306;
   beam(c,1.644,.052,3.877,1.832,.047,bronze);
   for(const dx of [-.941,.941])plane(c+dx,1.717,.111,1.798,1.679,glass);
   beam(c,1.693,.078,.094,1.711,.073,0xafa899);
   beam(c,1.563,.071,4.017,.106,.176,white)
  }
  door(u,1.056,1.619);
  bridge(g,u,1.056,row.entry.slice(-2),1.806,true);
  return true
 }
 if(row.id===642343232&&i!==0){
  // Two horizontal window bands above a darker exposed lower storey.
  // Bay widths and the returns behind the oak are estimates.
  const count=i===2?7:3,w=len/count;
  plane(0,-.117,.061,len,h+.117,0x946846);
  for(const y of [.41,3.301,6.498]){
   const tall=y<1?2.136:1.808;
   for(let k=0;k<count;k++){
    const u=(k+.5-count/2)*w;
    plane(u,y,.083,w-.166,tall,glass);
    if(near)for(const d of [-1,0,1])beam(u+w*d/4,y,.084,.047,tall,.024,bronze)
   }
   if(y>1)beam(0,y-.157,.081,len,.151,.158,white)
  }
  for(let j=0;j<=count;j++)beam(-len/2+j*w,.075,.109,.189,h-.076,.157,white);
  beam(0,h-.217,.077,len+.077,.222,.211,0x4e4a42);
  if(i===2){
   // Anchor the street end to the second view, beside the existing
   // tree. The near end no longer uses the synthesized house path.
   const u=0;
   beam(u,1.947,.249,3.21,3.121,.125,0x674d3e);
   door(u,2.394,1.844,.311);
   bridge({...g,p:(x,y,d)=>p(x,y,d+.311)},u,2.394,[197.22,-1572.23],2.108,false)
  }
  return true
 }
 return false
}
