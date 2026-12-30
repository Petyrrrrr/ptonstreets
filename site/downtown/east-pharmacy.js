// Walgreens, 301 North Harrison. The broad white band turns the corner from
// the north shopfront onto the west pickup lane. See evidence/shopping-center.md.
import {anchor,pave} from './east-houses.js';
import {plaster,stone} from './east-finishes.js';
import {needles} from './bayard-gatehouse.js';
import {blockFootprint} from './east-footprint.js';

const {PI,cos,sin}=Math;
const white=0xfffdf7,steel=0x27292b,wood=0xb38e6b;
const width=30,depth=29.9,top=6.65;

// An original botanical pattern suggests the line-art band.
// One strip wraps the northwest corner without mirroring the flowers.
function flowers(h){
 return h.canvas('Pharmacy garden',2048,320,g=>{
  g.strokeStyle='#726d63';
  g.lineWidth=2.4;
  g.lineJoin='round';
  for(const [x,y,r,n] of [[68,238,133,8],[297,48,159,11],[490,245,87,7],
   [732,192,178,13],[988,28,113,9],[1122,259,120,10],[1374,153,169,8],
   [1635,295,122,13],[1792,62,147,11],[2019,213,132,7]]){
   g.save();
   g.translate(x,y);
   for(let j=0;j<n;j++){
    g.rotate(2*PI/n);
    const a=r*(.92+.08*sin(j*3.3+x)),b=r*2.7/n;
    g.beginPath();
    g.moveTo(-b*.26,-r*.18);
    g.bezierCurveTo(-b*.88,-a*.5,-b*1.2,-a,-.06*b,-a);
    g.bezierCurveTo(b*.94,-a,b*.88,-a*.6,b*.26,-r*.18);
    g.moveTo(0,-r*.21);
    g.quadraticCurveTo(-b*.18,-a*.49,b*.08,-a*.74);
    g.stroke();
   }
   for(const k of [.09,.2]){
    g.beginPath();g.arc(0,0,r*k,0,2*PI);g.stroke();
   }
   g.restore();
  }
 },'cutout');
}

function floralBand(h,key,from,to,u,v){
 const p=(x,y)=>h.xyz(x,y,.026);
 h.quad(p(from,.35),p(to,.35),p(to,3.45),p(from,3.45),0xffffff,key,1,1,1,[u,0,v,0,v,1,u,1]);
 const count=Math.ceil((to-from)/4.2),span=(to-from)/count;
 for(let i=0;i<count;i++){
  const x=from+(i+.5)*span;
  h.box(x,3.54,.16,span-.33,.068,.11,steel);
  for(const s of [-1,1])h.box(x+s*span*.34,3.56,.064,.046,.04,.18,steel);
 }
}

function cladding(h,a,b){
 const span=b-a,x=(a+b)/2;
 h.box(x,-.22,.044,span,3.98,.14,wood);
 for(let i=0;i<23;i++){
  const c=[0xb69677,0xb3997c,0xb49270,0xbb9b7a,0xbda083][(i*3)%5];
  h.wall(x,-.18+i*.17,.12,span,.162,c);
 }
 h.box(x,3.74,.28,span+.08,.18,.68,steel);
}

function pickup(h,sc){
 cladding(h,2.4,15);
 // The pickup window is by the north end of the timber return.
 h.box(5.16,1.08,.19,1.84,1.93,.18,steel);
 h.wall(5.16,1.18,.29,1.65,1.72,0x809399,'glazing');
 h.box(5.16,1.41,.37,1.69,.12,.42,0xbab9ad);
 h.box(5.16,1.49,.31,.058,1.43,.06,steel);
 h.box(6.42,1.16,.22,.28,.55,.19,steel);
 h.wall(6.42,1.34,.325,.18,.25,0x8a969b);
 sc.sign('Walgreens',8.72,4.44,.04,5.4,1.05,null,'#202126','italic 700','Georgia');
 // A slim blade faces the approaching driver. Leave the lane open below.
 h.box(2.6,3.32,.83,.11,.39,1.22,steel);
 h.box(2.6,3.67,1.34,.04,.18,.05,steel);
}

function entrance(h,e,sc,threshold){
 const {box,wall}=h;
 // North face, increasing local X toward Harrison Street. Glass is set
 // behind the timber pier and head, with a short return at the jamb.
 box(-3.9,3.76,.27,20.5,.21,.61,steel);
 for(const x of [-14,6.2])box(x,-.64,.18,.18,4.45,.42,steel);
 e.display(-10.29,threshold,.17,7.23,3.77-threshold,steel,[0,1],5,.21);
 e.display(3.29,threshold,.17,5.58,3.77-threshold,steel,[1,0],4,.21);
 box(-.57,-.64,.23,2,4.42,.53,wood);
 for(let i=-4;i<=4;i++)box(-.57+i*.21,-.5,.502,.014,4.26,.025,0x896949);
 const door=-4.13;
 box(door,-.65,.057,5.11,4.46,.1,steel);
 for(const s of [-1,1]){
  e.door(door+s*.755,threshold,.13,1.46,2.55,steel,'glazing',.91);
  wall(door+s*2.02,threshold+.09,.136,.92,2.46,0xbacece,'glazing');
  wall(door+s*.755,threshold+1.16,.164,1.32,.052,0xe8dfc3);
 }
 wall(door,threshold+2.65,.133,4.98,3.72-threshold-2.65,0x8ba5aa,'glazing');
 for(const s of [-1,1])box(door+s*1.5,threshold+2.62,.18,.066,3.75-threshold-2.62,.08,steel);
 sc.sign('Walgreens',door,4.35,.044,7.6,1.51,null,'#1d2124','italic 700','Georgia');
 sc.sign('PHARMACY',-11.44,4.78,.044,4.07,.59,null,'#272c2d','600');
}

// Paired metal hoops beside the short sidewalk link at the pickup exit.
function hoops(h){
 for(const z of [-.52,.52]){
  for(const s of [-1,1])h.pole(.41*s,.14,z,.035,.52,0xa5a7a1);
  for(let i=0;i<12;i++){
   const p=(a,r)=>h.xyz(r*cos(a),.66+r*sin(a),z);
   const a=PI*i/12,b=PI*(i+1)/12;
   h.quad(p(a,.38),p(a,.44),p(b,.44),p(b,.38),0xc5c6ba);
  }
 }
}

export function pharmacy(h,e,sc,X,Z,angle){
 const {box,floor,wall}=h;
 const m=anchor(h,X,Z,angle);
 const center=m.point(0,-depth/2);
 const art=flowers(h);
 const door=m.point(-width/2,-depth/2-4.13);
 const threshold=.142+h.grade(...door)-h.grade(...center);
 blockFootprint(h.solids,[m.point(-15,0),m.point(15,0),m.point(15,-depth),m.point(-15,-depth)]);
 h.level(...center,()=>{
  m.move();
  // Extend the footing below the falling northeast corner.
  box(0,-1.28,-depth/2,width,top+1.28,depth,white,plaster,2.6);
  box(0,top-.07,-depth/2,width+.15,.14,depth+.15,steel);
  floor(0,top+.08,-depth/2,width-.2,depth-.2,0x666660);
  floralBand(h,art,-15,1.84,.246,1);
  pickup(h,sc);
  m.move(-width/2,-depth/2,-PI/2);
  entrance(h,e,sc,threshold);
  floralBand(h,art,9.45,depth/2,0,.246);
  m.move(width/2,-depth/2,PI/2);
  cladding(h,-depth/2,-6.15);
  for(const x of [-7.8,2.4]){
   box(x,.16,.17,1.3,2.57,.19,steel);
   wall(x,.19,.282,1.16,2.44,0xd9d9cd);
   box(x+.43,1.23,.32,.05,.29,.09,steel);
   box(x,4.05,.13,.32,.23,.27,steel);
  }
 });
 m.move();
 // Paving follows the slope. The queue runs north to the sidewalk.
 pave(e,-15.9,15.6,.02,4.32,.062,0x999794,'asphalt');
 pave(e,-16,15.75,4.42,15.5,.084,0xacc789,'grass');
 pave(e,-16.2,-13.4,4.44,16.1,.136,0xe7dfce,'concrete');
 for(let i=0;i<5;i++)floor(-15.92,.086,.59+i*.82,1.62,.39,0xf4f2e2);
 floor(0,.08,4.38,30.8,.095,0xf0edda);
 m.move(-14.65,6.8,PI/2);
 hoops(h);
 h.trunks.push([...m.point(-14.65,6.8),.62]);
 const pine=needles(h);
 pine(...m.point(-7.9,8.4),12.8,4.85,0x607851,4.15);
 pine(...m.point(1.2,9.4),14.9,5.4,0x708458,4.6);
 // The low paired monument is on the pharmacy side of the Avalon drive.
 h.at(1155.7,-945.7,angle+.34);
 box(0,-.21,0,6.52,.89,.83,0xe7d8be,stone,2.3);
 box(0,.66,0,6.71,.12,.94,0xfaf6e9);
 box(0,.84,0,6.09,1.16,.18,steel);
 sc.sign('PRINCETON|SHOPPING CENTER',-1.44,.87,.11,3.12,1.1,'#faf8ef','#373933','600','Georgia');
 sc.sign('AVALON',1.58,.87,.11,2.8,1.1,'#faf8ef','#44483e','600');
 h.solids.push([1153.78,-948.78,1157.62,-942.62]);
 h.at();
 h.directory.push({
  name:'Walgreens',address:'301 N Harrison St',
  x:door[0],z:door[1],nx:-cos(angle),nz:sin(angle),width:depth,
  view:[1173,-985,-2.43,.128]
 });
}
