// Public equipment outside the Nassau frontage. Keep the visual estimates
// (sign size, mast type and wire spacing) separate from OSM positions.
import {overhead} from './approaches.js';
import {valleySignals} from './valley-signals.js';
import {jeffersonApproaches} from './jefferson-review.js';
import {jeffersonNorth} from './jefferson-north.js';
import {meter,parked} from './nassau-furniture.js';
const {PI,sin,cos,hypot,min,max,atan2,ceil,floor,abs}=Math;
const grey=0x8f948e,black=0x303439,cream=0xfaf8ed;
const theta=t=>atan2(-cos(t),-sin(t));
const local=(x,z,t,a,d=0)=>[x+cos(t)*a-sin(t)*d,z+sin(t)*a+cos(t)*d];
const sides=[-1,1];
function clear(g,x,z,r=.29){
 return !g.trunks.some(([a,b,w])=>abs(x-a)<r+w&&abs(z-b)<r+w&&hypot(x-a,z-b)<w+r)
    && !g.solids.some(([a,b,c,d])=>x>a-r&&x<c+r&&z>b-r&&z<d+r)
}
const abbreviate=name=>name.replace(/Street$/,'St').replace(/Road$/,'Rd').replace(/Avenue$/,'Ave')
 .replace(/Lane$/,'Ln').replace(/Place$/,'Pl').replace(/Drive$/,'Dr').replace(/Court$/,'Ct')
 .replace(/^North /,'N ').replace(/^South /,'S ');

// All the wayfinding blades use one texture instead of a material for
// each of the named streets. Render both faces to read from either side.
function bladeMaker(g,p,rows){
 const names=[...new Set([...rows.flatMap(k=>k.slice(4,6)),'Wiggins Street','John Street','Hodge Road','Witherspoon Street','Mercer Street'])].sort();
 const cols=4,rowsHigh=ceil(names.length/cols),height=rowsHigh*56;
 const key=p.plate('street directory',1024,height,(c,w,h)=>{
  c.fillStyle='#195643';c.fillRect(0,0,w,h);c.strokeStyle='#fffce9';c.lineWidth=1.7;
  for(const [i,name] of names.entries()){
   const x=i%cols*256,y=floor(i/cols)*56;
   c.strokeRect(x+4,y+4,248,48);
   p.print(c,abbreviate(name),x+128,y+30,231,36,'#fffef1','Arial')
  }
 });
 return (x,z,angle,name,y,size=1)=>{
  const i=names.indexOf(name),u=(i%cols*256+1)/1024,v=1-(floor(i/cols)*56+1)/height;
  const l=u+254/1024,b=v-54/height;
  const w=min(2.43,max(1.28,.252+abbreviate(name).length*.135))*size,h=.335*size;
  g.at(x,z,-angle);
  // Both faces clear the 38 mm radius of the support at the middle.
  g.box(0,y,0,w,h,.088,grey);
  for(const d of sides){
   g.at(x,z,-angle+(d===1?0:PI));
   const pt=(a,k)=>g.xyz(a*w/2,y+h*k,.049);
   g.quad(pt(-1,0),pt(1,0),pt(1,1),pt(-1,1),cream,key,1,1,1,[u,b,l,b,l,v,u,v])
  }
 }
}

function intersections(g,p,{blades,signals,stops}){
 const {at,box,pole,quad,xyz,wall,trunks}=g;
 const blade=bladeMaker(g,p,[...blades,...signals]);
 // Mercer fork, looking southwest. The small street blade stands east
 // of the curved mast, just clear of the memorial's entrance paving.
 quad([-389.27,.155,13.61],[-378.03,.155,13.61],[-380.19,.155,11.32],
  [-388.32,.155,11.21],0xa6b77e,'grass',2.58,.595);
 at(-379.75,9.093);
 pole(0,.138,0,.038,2.502,grey,.035,6);
 blade(-379.75,9.093,.872,'Mercer Street',2.293,.78);
 trunks.push([-379.75,9.093,.065]);
 for(const [x,z,bearing] of stops){
  if(!clear(g,x,z,.13))continue;
  at(x,z,theta(bearing));pole(0,.115,0,.038,2.691,grey,.035,6);
  const rim=j=>xyz(.383*cos((j+.5)*PI/4),2.379+.383*sin((j+.5)*PI/4),.042);
  for(let j=0;j<8;j+=2)quad(xyz(0,2.379,.042),rim(j),rim(j+1),rim(j+2),grey);
  wall(0,1.988,.051,.782,.782,cream,p.stopChambers);
  trunks.push([x,z,.065])
 }
 for(const [,,t,r,a,b,posts,id] of blades){
  // The two Sylvia Beach Way blades had landed on the sidewalk.
  // Use the curb edge at the library and the metal post visible
  // beyond the timber pole by 21 Wiggins.
  if(id===1612274161){
   blade(115.029,-272.986,t,a,2.517,.717);
   blade(115.029,-272.986,r,b,2.841,.682);
   continue
  }
  // Hilltop and State, west shoulder on the north side of the opening.
  const [x,z]=id===104127612?[52.748,-266.651]:id===440197300?[575.985,-2339.719]:posts[0];
  if(!clear(g,x,z,.13))continue;
  at(x,z);
  pole(0,.134,0,.038,3.16,grey,.035,6);
  if(id===104127612){
   blade(x,z,t,a,2.681,.708);blade(x,z,r,b,2.973,.683)
  }else if(id===104082455){
   blade(x,z,r,b,2.302,.721);blade(x,z,t,a,2.657,.79)
  }else if(id===104082456){
   blade(x,z,t,a,2.521,.55);blade(x,z,r+.397,b,2.931,.56)
  }else{
   blade(x,z,t,a,2.482);blade(x,z,r,b,2.837)
  }
  if(id===104092741){
   at(x,z,.31);
   p.face(p.doNotEnter,0,1.251,.061,.685,.685,.029);
   p.face(p.alleyArrow,0,2.013,.061,1.007,.346,.029)
  }
  trunks.push([x,z,.062])
 }
 // The skew of each crossing controls the position of the mast arms.
 // At split junctions label the two continuations independently.
 for(const [cx,cz,t,r,a,b,posts,id] of signals){
  // Valley crosses both carriageways at one junction. Use its four
  // outside corners once, with short posts on the two median noses.
  if(id===5604208786)continue;
  if(id===104094277){
   const west=signals.find(row=>row[7]===5604208786);
   valleySignals(g,p,blade,west[6],posts);
   continue
  }
  const tint=cz> -387&&cx>-420&&cx<270?black:grey;
  for(const [x,z,s,k] of posts){
   if(!clear(g,x,z,.118))continue;
   at(x,z);
   pole(0,.115,0,.152,7.44,tint,.083,8);
   pole(0,.123,0,.209,.428,tint,.192,8);
   trunks.push([x,z,.19]);
   const first=s===k,ang=first?t:r;
   const dx=x-cx,dz=z-cz;
   const along=cos(ang)*dx+sin(ang)*dz,side=cos(ang)*dz-sin(ang)*dx;
   const face=theta(ang)+(along>0?0:PI);
   const end=min(10.64,max(4.25,abs(side)+1.48));
   const dir=side*along>0?-1:1;
   at(x,z,face);
   p.tube([0,6.92,0],[dir*end,6.92,0],.081,tint,6);
   p.tube([0,7.492,0],[dir*(end-.64),6.92,0],.032,tint,4);
   p.head(dir*(end-.29),5.49,0,first);
   p.head(dir*(end-3.736),5.49,0,first);
   p.face(p.hand,0,2.26,.182,.428,.462,.207,black);
   const m=dir*(end-2.02);
   for(const d of sides)box(m+d*.596,6.668,0,.042,.271,.045,tint);
   const [u,,v]=xyz(m,0,0);
   let label=first?b:a;
   if(id===103994789&&!first&&dx>0)label='Wiggins Street';
   if(id===103994771&&first&&dz<0)label='John Street';
   if(id===103994759&&first&&dx<0)label='Hodge Road';
   if(id===104040325&&first&&dz>0)label='Witherspoon Street';
   blade(u,v,-face,label,6.247,1.392)
  }
 }
 at()
}

function crossingSigns(g,p,mark){
 // Fluorescent advance markers at Stanworth and the Bayard crossing.
 const silhouette=p.plate('walking symbol',280,280,c=>{
  c.fillStyle='#def242';c.strokeStyle='#162729';c.lineWidth=5;c.lineJoin='round';
  c.beginPath();c.moveTo(140,5);c.lineTo(275,140);c.lineTo(140,275);
  c.lineTo(5,140);c.closePath();c.fill();c.stroke();
  c.beginPath();c.arc(151,67,17,0,2*PI);c.fillStyle='#162729';c.fill();
  c.lineCap='round';c.lineWidth=16;
  for(const chain of [[[83,135],[108,106],[142,93],[172,122],[195,127]],
                        [[141,98],[120,151],[84,204]],[[121,155],[154,177],[171,215]]]){
   c.beginPath();for(const [x,y] of chain)c.lineTo(x,y);c.stroke()
  }
 },true);
 // The advance sign at the high Stanworth steps faces northbound
 // traffic. Fit its post to the modeled grass verge, clear of the walk.
 const advance=p.plate('pedestrian ahead',256,127,c=>{
  c.fillStyle='#def242';c.fillRect(0,0,256,127);c.strokeStyle='#162729';c.lineWidth=6;
  c.strokeRect(5,5,246,117);p.print(c,'AHEAD',128,68,216,56,'#162729')
 });
 const ax=-509.531,az=-637.414,angle=.191;
 g.at(ax,az,angle);
 g.pole(0,.121,0,.034,3.171,grey,.032);
 p.face(advance,0,2.007,.052,.641,.318,.035,grey);
 g.wall(0,2.363,.062,1.079,1.079,cream,silhouette);
 // A plain galvanized back. The walking figure belongs on one face.
 g.at(ax,az,angle+PI);
 const diamond=(x,y)=>g.xyz(x,2.902+y,.052);
 g.quad(diamond(-.527,0),diamond(0,-.527),diamond(.527,0),diamond(0,.527),0x989e9d);
 g.trunks.push([ax,az,.052]);
 g.at()
 const arrow=p.plate('crossing direction',256,127,c=>{
  c.fillStyle='#def242';c.fillRect(0,0,256,127);c.strokeStyle='#162729';c.lineWidth=6;
  c.strokeRect(5,5,246,117);p.print(c,'↙',128,68,216,102,'#162729')
 });
 for(const [x,z,a,solar] of [[-453.132,-526.785,-1.433,false],[-487.79,-517.479,.149,true],
                             [130.831,-274.683,-1.463,false],[132.854,-284.931,1.683,false]]){
  if(!clear(g,x,z,.201))continue;
  g.at(x,z,a);
  g.pole(0,.124,0,.036,solar?3.819:3.02,grey,.033);
  p.face(arrow,0,1.974,.05,.643,.323,.033,grey);
  g.wall(0,2.35,.062,.932,.932,cream,silhouette);
  g.at(x,z,a+PI);g.wall(0,2.35,.036,.932,.932,0x939996,silhouette);
  if(solar){
   g.at(x,z,a);
   g.box(0,3.391,0,.883,.141,.129,black);
   for(const d of sides)g.box(d*.273,3.417,.071,.177,.086,.025,0xffb72e);
   g.box(0,3.937,0,.937,.09,.577,0x354758)
  }
  g.trunks.push([x,z,.067])
 }
 g.at()
 p.standard(-.728,-334.722,PI/2,p.doNotEnter,.682,.682,2.227);
 p.standard(3.081,-323.917,PI/2,p.noParking,.371,.509,2.079);
 if(clear(g,225.161,-135.851,.346))g.streetAsset('hydrant',225.161,-135.851,PI/2,.263);
 // June 2023. The two markers are on opposite verges south of Spruce.
 p.standard(890.599,-238.571,PI-.104,p.speed,.609,.781,2.034);
 g.streetAsset('hydrant',899.144,-244.531,-PI/2,.268);
 // West verge just south of the drive to 248 Witherspoon, June 2026.
 const twenty=p.plate('speed 20',312,384,(c,w,h)=>{
  c.fillStyle='#fffef4';c.fillRect(0,0,w,h);c.lineWidth=6;c.strokeStyle='#252726';
  c.strokeRect(10,10,w-20,h-20);
  for(const [label,y,d] of [['SPEED',63,74],['LIMIT',139,74],['20',267,182]])
   p.print(c,label,156,y,264,d,'#252726')
 });
 p.standard(17.92,-780.287,PI-.114,twenty,.549,.718,2.332);
 // Looking west at Community Park South, June 2026. The school
 // warning precedes the path, the state law reminder is by the steps.
 const school=(key,text)=>p.plate(key,240,text?352:240,c=>{
  c.lineJoin='round';c.lineCap='round';c.lineWidth=6;
  c.strokeStyle='#242927';c.fillStyle='#e1f332';
  c.beginPath();c.moveTo(120,5);c.lineTo(232,103);c.lineTo(232,237);
  c.lineTo(8,237);c.lineTo(8,103);c.closePath();c.fill();c.stroke();
  if(text){
   c.fillRect(28,256,184,88);c.strokeRect(28,256,184,88);
   p.print(c,text,120,301,155,text==='AHEAD'?42:72,'#242927')
  }
  for(const [x,y,t] of [[92,113,.73],[151,89,1]]){
   c.fillStyle='#242927';
   c.beginPath();c.arc(x,y,15*t,0,PI*2);c.fill();
   c.lineWidth=19*t;
   for(const chain of [[[-37,64],[-14,24],[8,30],[31,61]],
                       [[-6,26],[-12,75],[-42,121]],[[-12,73],[5,91],[11,124]]]){
    c.beginPath();for(const [u,v] of chain)c.lineTo(x+u*t,y+v*t);c.stroke()
   }
  }
 },true);
 const ahead=school('school crossing','AHEAD'),turn=school('school arrow','↙');
 jeffersonApproaches(g,p,school);
 g.withSeed(801233,()=>jeffersonNorth(g,p,mark,school,silhouette,arrow));
 for(const [x,z,angle,key] of [[33.313,-1212.979,2.023,ahead],
                              [982.68,-6.799,1.091,ahead],[903.92,-6.72,1.341,turn],
                              [644.573,6.886,-1.96,turn]]){
  if(!clear(g,x,z,.236))continue;
  g.at(x,z,angle);
  g.pole(0,.12,0,.029,2.964,grey,.027);
  g.wall(0,2.262,.057,.888,1.303,cream,key);
  g.trunks.push([x,z,.048]);g.at()
 }
 p.standard(36.12,-1271.04,2.17,p.ped,.518,.712,2.456);
 const outlet=p.plate('no outlet',276,276,c=>{
  c.beginPath();c.moveTo(138,6);c.lineTo(270,138);c.lineTo(138,270);
  c.lineTo(6,138);c.closePath();c.fillStyle='#ecb33b';c.fill();
  c.lineWidth=5;c.strokeStyle='#292621';c.stroke();
  p.print(c,'NO',138,104,102,44,'#292621');
  p.print(c,'OUTLET',138,161,189,41,'#292621')
 },true);
 g.at(1098.123,-10.467,-.173);
 g.pole(0,.006,0,.04,2.639,grey,.036);
 g.wall(0,1.956,.055,.943,.943,cream,outlet);
 g.trunks.push([1098.123,-10.467,.061]);g.at()
 g.at(128.831,-104.955,-PI/2);
 g.pole(0,.015,0,.035,3.079,black,.027);
 g.wall(0,2.417,.052,.941,.941,cream,outlet);
 g.trunks.push([128.831,-104.955,.057]);g.at()
}

function transit(g,p,{bus}){
 const {at,pole,box,shadow,trunks,streetAsset}=g;
 const sign=p.plate('neighborhood bus',192,256,(c,w,h)=>{
  c.fillStyle='#245480';c.fillRect(0,0,w,h);c.fillStyle='#fcfaf0';
  c.fillRect(30,21,132,123);c.fillStyle='#215179';c.fillRect(41,37,110,64);
  for(const u of [52,140]){
   c.beginPath();c.arc(u,122,9.5,0,PI*2);c.fill();
   c.fillStyle='#fcfaf0';c.fillRect(u-9,136,18,19);c.fillStyle='#215179'
  }
  p.print(c,'BUS STOP',96,199,165,33);
  c.fillStyle='#ff9b3b';c.fillRect(0,237,w,10);
  c.fillStyle='#af3d6f';c.fillRect(0,247,w,9)
 });
 for(const [x,z,t,covered,id] of bus){
  if(clear(g,x,z,.14))p.standard(x,z,theta(t),sign,.449,.598,2.316);
  // The Franklin Avenue stop has a hand-built shelter on the plaza.
  if(!covered||id===11955641757)continue;
  // Offset the shelter behind the existing through walk. Its side
  // returns, seat and roof are distinct when approached along the street.
  const spruce=id===11952039573;
  const [a,b]=spruce?local(x,z,t,-8.776,3.028):local(x,z,t,-1.187,2.274);
  const rot=-t+PI;
  at(a,b,rot);
  g.floor(0,.144,0,3.968,2.125,0xd1c8b6,'concrete',2,1);
  box(0,-.073,0,3.964,.207,2.12,0xaaa99e);
  const posts=[[-1.675,-.722],[1.675,-.722],[-1.675,.721],[1.675,.721],[0,-.722]];
  for(const [u,v] of posts){
   pole(u,.144,v,.049,2.534,black,.047,6);
   const [X,,Z]=g.xyz(u,0,v);trunks.push([X,Z,.066])
  }
  for(const y of [.389,1.18,2.416]){
   for(const d of sides)box(d*1.674,y,0,.069,.068,1.48,black);
   box(0,y,-.719,3.38,.069,.068,black)
  }
  for(const d of sides){
   box(1.058*d,.141,-.23,.075,.426,.422,black);
   box(1.053*d,.536,-.417,.076,.505,.079,black);
   box(1.684*d,2.573,0,.082,.232,1.834,black)
  }
  for(let i=0;i<6;i++)box(0,.554,-.402+.077*i,2.455,.071,.066,0x756853);
  for(let i=0;i<4;i++)box(0,.668+.113*i,-.435,2.455,.081,.059,0x716651);
  if(spruce){
   // The glass canopy and rail run parallel to the ramp. The stop pole
   // stands on the road verge, the seating beyond the through pavement.
   const top=(u,i)=>g.xyz(u,2.61+.258*cos(i*PI/8),i*.239);
   for(let j=-4;j<4;j++)
    g.quad(top(-1.901,j),top(1.901,j),top(1.901,j+1),top(-1.901,j+1),0x647474);
   for(const s of sides){
    const pt=(z,y)=>g.xyz(s*1.675,y,z);
    g.quad(pt(-.7,.361),pt(.7,.361),pt(.7,2.465),pt(-.7,2.465),0xe0ebeb,'shelter glass');
    box(s*1.817,.054,-.562,.136,.401,1.496,0x8d7666)
   }
   const [r,q]=local(x,z,t,-5.22,1.278);
   at(r,q,rot);
   g.floor(0,.123,-6.658,1.993,13.56,0xe2dad1,'concrete',.959,6.53);
   for(const s of sides)for(let j=0;j<6;j++){
    box(s*.874,.056,-.871-2.139*j,.051,1.033,.051,black);
    if(j<5)for(const y of [.561,1.079])box(s*.874,y,-1.939-2.139*j,.051,.047,2.17,black)
   }
   at(a,b,rot)
  }else{
   box(0,2.512,0,3.79,.135,1.811,black);box(0,2.643,0,3.668,.104,1.713,0x474e4e)
  }
  p.face(p.schedule,1.114,1.282,-.65,.514,.816,.053,black);
  shadow(0,.148,0,4.608,2.398);
  const [u,v]=spruce?local(x,z,t,-11.17,2.137):local(x,z,t,-3.615,1.154);
  if(clear(g,u,v,.42))streetAsset('litter',u,v,rot)
 }
 at()
}

// Run the utility cables in order along each named road. Avoid bridging
// an unmapped reach, even if both ends happen to have poles.
function utilities(g,p,{poles}){
 const roads=new Map();
 for(const [x,z,t,side,name] of poles){
  if(!clear(g,x,z,.37))continue;
  if(!roads.has(name))roads.set(name,[]);
  const row=roads.get(name);
  const height=10.671+.451*cos(.007*x+.02*z);
  row.push([x,z,height,row.length%5===1,t,side])
 }
 for(const [name,row] of roads){
  const across=['Paul Robeson Place','Hamilton Avenue','Franklin Avenue','Ewing Street'].includes(name);
  row.sort((a,b)=>across?a[0]-b[0]:b[1]-a[1]);
  let chain=[];
  for(const item of [...row,null]){
   if(!item||chain.length&&hypot(item[0]-chain.at(-1)[0],item[1]-chain.at(-1)[1])>68){
    if(chain.length>1)overhead(g,p,chain);
    chain=[]
   }
   if(!item)continue;
   chain.push(item);
   if(chain.length%3===2){
    const [x,z,h,,angle,side]=item;
    g.at(x,z,-angle);
    p.tube([0,h-2.11,0],[0,h-1.52,-side*1.652],.04,grey,5);
    p.tube([0,h-1.52,-side*1.652],[0,h-1.492,-side*2.268],.042,grey,5);
    g.box(0,h-1.586,-side*2.214,.326,.136,.62,grey);
    g.box(0,h-1.63,-side*2.249,.285,.063,.481,cream)
   }
  }
 }
 g.at()
}

// The bars are drawn on the road at the physical ends of the spaces.
// Shared ends only get one post. Pair the meters along each contiguous
// run, leaving the nearest curb ramp and the walking line behind it clear.
function parking(g,p,{curbside},mark){
 const posts=[];
 for(const [x,z,u,v,t,marked,chance] of curbside){
  if(marked){
   g.at();
   for(const [a,b,s] of [[x,z,1],[u,v,-1]]){
    const pt=(l,d)=>local(a,b,t,l,-d);
    if(posts.some(([x,z])=>hypot(x-a,z-b)<.04)){
     mark(pt(0,2.041),pt(.481*s,2.041),.093);
     continue
    }
    mark(pt(0,.163),pt(0,2.041),.092);
    mark(pt(0,2.041),pt(.481*s,2.041),.093);
    posts.push([a,b,t,marked])
   }
  }
  if(g.rnd()>chance)continue;
  // Local –Z is the front of the library car models. Measure setback
  // to the outside sill so the tyres stay off the granite curb.
  const [a,b]=local((x+u)/2,(z+v)/2,t,(g.rnd()-.5)*.366,-1.101);
  if([-1.54,0,1.54].every(s=>clear(g,...local(a,b,t,s),.96))){
   // The approach to the paired church doors at Maclean is clear in
   // June 2026. Preserve the parking choices farther up the street.
   if(a>1155&&a<1212&&b> -373&&b< -362 || // Hamilton turn lanes at Harrison
      a< -170&&a> -177&&b< -300&&b> -306 || // Walk to First Baptist
      a>11&&a<15&&abs(b+553.67)<3 ||
      a>15&&a<21&&abs(b+663.745)<3 || // Camera beside Lytle
      a>16&&a<23&&b< -777&&b> -797 || // Open forecourt at 248
      a>25&&a<34&&b< -992&&b> -1034 || // Sycamores before John
      a>31&&a<40&&b< -1145&&b> -1255 || // Clear west curb at the public parking lot
      a>37&&a<44&&abs(b+1275.427)<4 || // Witherspoon Hall entrance
      b< -281&&b> -312&&(abs(a+132.8)<3.12||abs(a+63.5)<3.12)){
    g.rnd();g.rnd();g.rnd();
    continue
   }
   parked(g,p,a,b,theta(t))
  }
 }
 const paired=[];
 for(const [x,z,t,marked] of posts){
  if(marked===2)continue; // No meter on Oak, separate globe lamps and meters on Robeson.
  // The short row south of Quarry has no room for a paired meter
  // beside the utility pole and the footway to the raised shop aprons.
  if(x>7&&x<10&&z< -429&&z> -455)continue;
  if(paired.some(([a,b])=>hypot(x-a,z-b)<9))continue;
  const [a,b]=local(x,z,t,0,.617);
  if(!clear(g,a,b,.426))continue;
  meter(g,a,b,-t+PI);
  paired.push([x,z]);
  if(paired.length%4===3){
   const [a,b]=local(x,z,t,.867,.55);
   if(clear(g,a,b,.371))p.standard(a,b,theta(t),p.parking,.36,.537)
  }
 }
 g.at()
}

// Two views, one looking across Lincoln Court and another southwest
// from outside the Spring corner. The mounting heights are estimates.
function southTulane(g,p){
 const red='#a32b23';
 const left=p.notice('tulane no parking',[red],['NO','PARKING','←']);
 const stop=p.notice('tulane no stopping',[red],['NO','STOPPING','OR','STANDING']);
 for(const [x,z,yaw] of [[113.111,-113.741,PI/2],[113.641,-130.617,1.012]]){
  g.at(x,z,yaw);
  p.face(left,0,2.095,.092,.36,.592,.022)
 }
 g.at(122.589,-108.486,-PI/2);
 g.pole(0,.134,0,.036,2.822,grey,.029);
 p.face(stop,0,2.356,.046,.44,.633,.021);
 g.trunks.push([122.589,-108.486,.068]);
 for(const [x,z,h] of [[113.192,-121.831,6.56],[113.107,-126.73,5.46]]){
  g.tree(x,z,h,.537);
  g.at(x,z,-.039);
  g.floor(0,.158,0,1.172,2.038,0xbaaa90,'concrete',1.47,2);
  g.trunks.push([x,z,.018*h])
 }
 // A pair of crossarms and transformer cans on the north side of Lincoln.
 overhead(g,p,[[131.02,-105.27,8.625,2],[153.137,-105.88,10.58,true]]);
 g.at()
}

// Wiggins at the east outlet of Sylvia Beach Way. The two poles
// nearest the camera are visible looking in opposite directions.
// Continue the span toward the crossing. Wire heights are estimates.
function wigginsStreet(g,p){
 const {at,pole,trunks}=g;
 overhead(g,p,[[84.21,-269.755,10.864],[107.709,-272.224,10.596],[133.842,-275.012,10.21]]);
 at(84.21,-269.755,-.108);
 for(const s of [-1,1])pole(-.116,.077,s*.211,.063,3.643,0x999c96,.059,6);
 // The advisory marker sits on the opposite curb on the approach
 // to Witherspoon. The exact bends in its arrow are approximate.
 const bend=p.plate('Wiggins advisory',256,368,c=>{
   c.fillStyle='#ecbd39';c.lineJoin='round';c.strokeStyle='#232727';c.lineWidth=5;
   c.beginPath();c.moveTo(128,5);c.lineTo(251,128);c.lineTo(128,251);
   c.lineTo(5,128);c.closePath();c.fill();c.stroke();
   c.fillRect(51,254,154,108);c.strokeRect(51,254,154,108);
   c.lineWidth=19;c.beginPath();c.moveTo(101,192);c.lineTo(101,141);
   c.lineTo(151,108);c.lineTo(151,81);c.stroke();
   c.fillStyle='#232727';c.beginPath();c.moveTo(123,91);
   c.lineTo(151,55);c.lineTo(179,91);c.closePath();c.fill();
   p.print(c,'15',128,293,115,61,'#232727');
   p.print(c,'M.P.H.',128,341,115,26,'#232727')
 },true);
 at(83.612,-279.734,1.673);
 pole(0,.136,0,.036,3.145,grey,.034,6);
 g.wall(0,1.873,.062,.944,1.357,cream,bend);
 at(83.612,-279.734,1.673+PI);
 g.wall(0,1.873,.052,.944,1.357,0x959993,bend);
 trunks.push([83.612,-279.734,.066]);
 const x=104.53,z=-268.258;
 at(x,z,-2.544);
 pole(0,.091,0,.043,3.213,grey,.034,6);
 p.face(p.doNotEnter,0,2.113,.063,.704,.704,.027);
 // Sylvia Beach Way carries vehicles north out to Wiggins here.
 at(x,z,-1.51);
 p.face(p.oneWay,0,2.941,.059,.816,.291,.026);
 at(x,z,PI-1.51);
 p.face(p.alleyArrow,0,2.941,.059,.816,.291,.026);
 trunks.push([x,z,.064]);
 at(115.029,-272.986);
 pole(0,.114,0,.043,3.044,grey,.034,6);
 trunks.push([115.029,-272.986,.067]);
 p.standard(147.47,-276.642,-1.428,p.speed,.558,.728,2.013);
 at()
}

export function roadside(g,p,paint,mark){
 intersections(g,p,paint);
 // The exit across from Franklin Avenue is one way toward Moore.
 // Opposite arrows direct departures north and south. The lower
 // rectangular plates face away from the camera on the street.
 for(const [x,z,arrow,a] of [[503.753,-708.322,p.oneWay,-.046],[503.674,-700.291,p.alleyArrow,.128]]){
  g.at(x,z,-PI/2+a);
  g.pole(0,.016,0,.036,3.032,grey,.034,7);
  p.face(p.doNotEnter,0,2.311,.051,.772,.772,.027);
  p.face(arrow,0,2.038,.049,.615,.211,.023);
  g.box(0,1.318,-.045,.526,.672,.033,0xa4a695);
  g.box(0,.945,-.046,.534,.37,.036,0xdbdbd2)
 }
 g.at();
 g.streetAsset('hydrant',498.494,-692.924,PI/2,.267);
 g.at();
 g.pole(499.189,.127,-709.974,.138,10.61,0x705740,.104,8);
 g.pole(499.052,.128,-709.907,.055,4.282,grey,.056,6);
 g.trunks.push([499.189,-709.974,.174]);
 crossingSigns(g,p,mark);
 wigginsStreet(g,p);
 southTulane(g,p);
 transit(g,p,paint);
 utilities(g,p,paint);
 // At Albert Way the wires follow the verge in front of the garage.
 // The paired transformers are visible. Other supports are inferred.
 overhead(g,p,[[74.639,-928.411,9.133],[115.127,-927.082,9.414,2],[147.181,-925.55,9.731]]);
 parking(g,p,paint,mark);
 // The ring on Evelyn is grass to its curb, with two small trees set
 // across the center. Keep both trunks inside the planted circle.
 g.tree(1187.66,-87.961,8.79,.657);
 g.tree(1192.06,-88.167,7.91,.589);
 // A young street tree in front of the grilles at 253 Nassau and the
 // larger tree just beside the pedestrian descent at Spring Street.
 g.tree(792.34,9.36,5.74,.894);
 g.tree(101.55,-145.49,9.15,.882);
 g.at();
 g.floor(101.55,.151,-145.49,1.352,.881,0x806852,'concrete',1.14,.78);
 g.trunks.push([792.34,9.36,.104],[101.55,-145.49,.165]);
 p.standard(100.201,-145.48,-PI/2,p.parking,.344,.528);
 // Low shrubs in the curb bed west of the Garden Theatre notice board.
 for(const [dx,dz,w] of [[-.666,.13,.431],[-.277,-.094,.526],[.307,.11,.479],[.749,-.066,.41]]){
  g.plant(217.23+dx,-9.21+dz,.317,w,0x97a25f,6)
 }
 g.at()
}
