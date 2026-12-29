// North Harrison at Valley, June 2026. Use the outside footings of the
// divided crossing. Arm profiles, signs and repeater offsets are estimates.
const steel=0x929795,base=0x9d9e96,amber=0xe0a03c,black=0x282b2a;
const {PI}=Math;
export function valleySignals(g,p,blade,west,east){
 const {at,box,pole,level,trunks}=g;
 const noTurn=p.plate('Valley no turn',128,176,(c,w,h)=>{
  c.fillStyle='#fcfaf1';c.fillRect(0,0,w,h);
  c.strokeStyle='#282b29';c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);
  ['NO','TURN','ON','RED'].forEach((word,i)=>p.print(c,word,w/2,29+i*39,109,34,'#232523'))
 });
 const keepRight=p.plate('Valley median',96,128,c=>{
  c.fillStyle='#fcfaf1';c.fillRect(0,0,96,128);
  c.fillStyle='#232522';c.beginPath();
  for(const [x,y] of [[21,116],[21,82],[56,53],[56,39],[40,39],[65,8],[90,39],[74,39],[74,62],[39,91],[39,116]])c.lineTo(x,y);
  c.fill();c.beginPath();c.moveTo(0,7);c.lineTo(30,38);c.lineTo(0,67);c.fill()
 });
 function post(x,z,yaw,top){
  at(x,z,yaw);
  pole(0,.085,0,.235,.49,base,.184);
  pole(0,.49,0,.136,top-.49,steel,.096);
  pole(0,top-.045,0,.118,.071,steel,.095);
  trunks.push([x,z,.225])
 }
 // The head on each outside arm over Valley is visible from both sides.
 // Harrison has two forward heads and a four-lamp repeater in the median.
 function arm([x,z],yaw,harrison){
  const length=harrison?6.32:6.16;
  const arch=t=>5.58+2.89*t-1.73*t*t;
  const point=t=>[-length*t,arch(t),0];
  level(x,z,()=>{
   post(x,z,yaw,5.91);
   for(let i=0;i<8;i++)p.tube(point(i/8),point((i+1)/8),.069,steel,7);
   p.tube([0,4.84,0],point(.81),.052,steel);
   for(const y of [4.84,5.58])pole(0,y-.075,0,.15,.15,steel);
   for(const t of (harrison?[.51,.955]:[.955])){
    const [u,y]=point(t);
    box(u,6.383,0,.077,y-6.383,.078,steel);
    box(u,6.36,0,.165,.072,harrison ? .21 : .511,steel);
    p.head(u,4.98,harrison?0:.197,harrison,amber);
    if(!harrison){
     at(x,z,yaw+PI);
     p.head(-u,4.98,.197,false,amber);
     at(x,z,yaw)
    }
   }
   const sign=-length*.955+.745;
   for(const d of [-.185,.185])box(sign+d,6.295,0,.038,.56,.049,steel);
   p.face(noTurn,sign,5.4,0,.673,.951,.045,steel);
   // Pedestrian heads sit on perpendicular collars, below the signal.
   for(const angle of [yaw,yaw-PI/2]){
    at(x,z,angle);
    box(0,2.472,.159,.108,.088,.198,steel);
    p.face(p.hand,0,2.272,.353,.452,.488,.249,black);
    box(0,2.76,.41,.488,.034,.327,black)
   }
   if(!harrison){
    // Side of the mast opposite the through lanes, facing Harrison.
    box(0,3.46,.174,.128,.135,.27,steel);
    box(0,4.766,.174,.128,.135,.27,steel);
    p.head(0,3.206,.444,true,amber,4)
   }
  })
 }
 const north=.161,south=PI+.151;
 // Pick the outer corners by map x, independently of survey row order.
 const [sw,nw]=west.filter(([x])=>x<1074).sort((a,b)=>b[1]-a[1]);
 const [se,ne]=east.filter(([x])=>x>1087).sort((a,b)=>b[1]-a[1]);
 arm(ne,north,true);arm(sw,south,true);
 arm(nw,PI/2+.067,false);arm(se,-PI/2+.098,false);
 for(const [x,z,yaw] of [[1079.2,-1300.18,north],[1081.5,-1288.35,south]]){
  level(x,z,()=>{
   post(x,z,yaw,4.998);
   p.head(0,3.267,.265,true,amber,4);
   p.face(keepRight,0,1.504,.158,.55,.716,.034,steel)
  })
 }
 // The two green blades stand below the trees at the northwest corner.
 const [x,z]=[1066.82,-1298.35];
 at(x,z);pole(0,.125,0,.04,3.013,steel,.035,6);
 trunks.push([x,z,.064]);
 blade(x,z,-.067,'Valley Road',2.333,.89);
 blade(x,z,1.42,'North Harrison Street',2.682,.89);
 at()
}
