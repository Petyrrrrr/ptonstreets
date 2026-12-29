// North Stanworth Drive at Bayard Lane, the western end of way 448509235.
// Field note No03, heading b (Dec 2021), looks west from 113 N Stanworth
// Dr and shows a red stop at the right of a white zebra. Heading a of the
// same station looks east, unlike the first two stations.
//
// Mapped: the Bayard end point and the final straight of the road (from
// the network). Visual estimates: the post 10.5 m back from the Bayard
// centreline and 5.24 m north of the axis, outside the walkable band
// (d < 5.06) but still on the 1.8 m verge. Also estimated: a 0.762 m face
// with its lower edge at 2.13 m, clear of pedestrian eye height.
// The second view from Bayard (By02, December 2021) shows the zebra
// across the mouth of this drive. The existing corner blades stay put.
const {PI,cos,sin,atan2,hypot}=Math;
const steel=0x8f948e;
const way=448509235;

// Distances s from the Bayard end along the final straight, d to the north.
// The straight runs about 21.6 m east before the slight kink at -520.77.
function frame(roads){
 const road=roads.find(r=>r.id===way);
 if(!road||road.path.length<2)return null;
 const [x,z]=road.path.at(-1),[u,v]=road.path.at(-2),l=hypot(u-x,v-z);
 const a=(u-x)/l,b=(v-z)/l;
 return {at:(s,d)=>[x+a*s+b*d,z+b*s-a*d],yaw:atan2(a,b)}
}

// A plate for this street only. Shared stop textures have fixed-count tests
// in other sections.
function stopFace(p){
 return p.plate('North Stanworth stop',512,512,c=>{
  const oct=(r,col)=>{
   c.beginPath();
   for(let i=0;i<8;i++)c.lineTo(256+r*cos(PI/8+i*PI/4),256+r*sin(PI/8+i*PI/4));
   c.closePath();c.fillStyle=col;c.fill()
  };
  oct(274,'#b5b7b4');oct(270,'#ba2825');oct(265,'#faf7eb');oct(248,'#ae201f');
  p.print(c,'STOP',256,270,437,165,'#fffdf4','Helvetica','bold')
 },true)
}

// Give the metal back the same depth offset as the decal so the red face
// never reads in reverse from Bayard at a glancing angle.
function back(g,p,y,r){
 const metal=p.plate('North Stanworth metal',4,4,c=>{c.fillStyle='#fff';c.fillRect(0,0,4,4)});
 const edge=(i,z)=>g.xyz(r*cos((i+.5)*PI/4),y+r*sin((i+.5)*PI/4),z);
 for(let i=0;i<8;i++){
  if(i%2===0)g.quad(g.xyz(0,y,.023),edge(i,.023),edge(i+1,.023),edge(i+2,.023),steel,metal);
  g.quad(edge(i,.023),edge(i,.046),edge(i+1,.046),edge(i+1,.023),steel)
 }
}

// The face looks east toward westbound traffic. For that traffic the north
// verge is on the right.
function westStop(g,p,f){
 const [x,z]=f.at(10.5,5.24),bottom=2.13,w=.762;
 g.at(x,z,f.yaw);
 g.pole(0,.12,0,.038,2.76,steel,.035,6);
 back(g,p,bottom+w/2,w/2/cos(PI/8));
 g.wall(0,bottom,.055,w,w,0xfffcf3,stopFace(p));
 g.trunks.push([x,z,.065]);
 g.at()
}

export function northReview(g,p,paint,mark){
 const f=frame(g.town.network.roads);
 if(f){
  westStop(g,p,f);
  // The walk continues across the mouth inside the stop. Don't add
  // another stripe across Bayard, which has its own mapped crossing.
  for(let j=-2.5;j<=2.5;j++)
   mark(f.at(6.7,j*1.117),f.at(9.02,j*1.117),.5,p.white,.027)
 }
 // No01 and No02 look towards each other along the eastern straight.
 // An opening at the zebra separates the court fence and planted screen.
 const run=(x,d)=>[x,-769.91+(x+343.47)*.50/44.9+d];
 for(let j=-2.5;j<=2.5;j++)
  mark(run(-320.6,j*1.117),run(-318.3,j*1.117),.5,p.white,.027);
 for(let i=0;i<34;i++){
  const [x,z]=run(-339+i*.47,-5.71);
  g.at(x,z,-.011);
  g.box(0,-.07,0,.038,1.22,.038,0x232c27);
  if(i<33)for(const y of [.24,1.04])g.box(.235,y,0,.47,.04,.035,0x2d3732)
 }
 for(let i=0;i<10;i++){
  const [x,z]=run(-314+i*1.95,-7.4);
  g.at();
  g.plant(x,z,3.22+g.rnd()*.84,.98,0x385435,9)
 }
 g.at(...run(-327,5.76),-.011);
 g.box(0,-.04,0,.85,.84,.48,0x687357);
 g.box(0,.8,0,.89,.046,.52,0x50614b);
 g.at();
 // Stanworth Lane keeps its own crossing and stops.
 return paint
}
