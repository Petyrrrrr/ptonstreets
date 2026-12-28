import {curbAt,junctions} from './nassau-corridor.js';
import {nassauFurniture} from './nassau-furniture.js';
import {approaches} from './approaches.js';

const {PI,abs,round,ceil,hypot,cos,sin}=Math;
const dark=0x272d30,iron=0x383d3c,silver=0x979995;
const sides=[-1,1];

// The island positions, changes in lane count and setback of the stop
// lines are visual estimates. Station values are metres in the walk.
export const nassauCrossings=[-413.66,-313.01,-294.49,226.35,247.64,377.93,484.35,
 525.39,652.8,695.96,813.93,905.13,1290.91,1308];
const markerStations=[108.7,377.93,484.35,525.39,813.93,905.13];
const lanes=(g,p)=>{
 const {at,floor}=g;
 const {double,curve,strip,trace,sharrow,turn,white,yellow}=p;
 const line=(a,b,z,w=.122,c=white)=>strip([a,z],[b,z],w,c);
 const dash=(a,b,z)=>{for(let x=a;x<b;x+=8.53)line(x,Math.min(b,x+3.544),z)};
 at();
 double([[-410.9,1.54],[-380.3,1.54],...curve(-380.3,1.54,-368,-.14),[-354,0]]);
 line(-410.9,-379,-1.892);
 turn(-393,-.245,-1,true);
 turn(-326.75,-1.491,-1);
 line(-351,-315,-3.15);
 double([...curve(111.5,.07,140.01,-1.87),[179,-1.87],[223.45,-1.87]]);
 dash(118,191,2.264);
 line(191,223.45,2.264,.145);
 turn(212,.741,1,true);
 turn(198,.741);
 // The broad hatched median east of Washington closes as the carriageway narrows.
 const lower=[...curve(250.06,1.57,292.3,1.09),...curve(292.3,1.09,324.1,0)];
 const upper=[...curve(250.06,-1.75,292.3,-1.09),...curve(292.3,-1.09,324.1,0)];
 double(lower);
 trace(upper.slice(0,9),.141);
 double(upper.slice(8));
 turn(264,-.361,-1,true);
 for(let j=10;j<33;j+=2){
  const [x,z]=upper[j];
  strip([x,z+.122],[lower[j+1][0],lower[j+1][1]-.128],.245,yellow,.026)
 }
 for(const [a,b] of [[324.1,376.14],[379.67,482.72],[485.95,523.67],[527.09,650.17],
                      [654.61,693.91],[698,812.13],[815.73,903.31],[906.95,1233.17],[1370.18,1594]]){
  double([[a,0],[b,0]])
 }
 double(curve(1233.17,0,1255.57,-1.65).concat([[1288.19,-1.65]]));
 line(1252.52,1288.19,1.73,.142);turn(1275.9,.312,1,true);
 // The short left-turn pocket visible from Jugtown is westbound.
 const lens=curve(1334.17,1.83,1370.18,0),edge=curve(1334.17,1.83,1370.18,0);
 double([[1314.7,1.83],...lens]);
 for(const pt of edge)pt[1]-=2.89*(1-(pt[0]-1334.17)/36.01);
 double(edge);
 for(let j=1;j<17;j+=2){
  strip([lens[j][0],lens[j][1]-.18],[edge[j+1][0],edge[j+1][1]+.18],.212,yellow,.026)
 }
 line(1314.7,1330,-1.37,.154);dash(1330,1354,-1.37);
 turn(1324.58,.108,-1,true);
 for(const x of [81.5,164,214,287,369,435,489,552,635,726,784,882,968,1028,1093,1163,1223,1278]){
  const z=curbAt(x)-(x<227?3.73:x>904?2.37:3.417);
  sharrow(x,-z,-1)
 }
 for(const x of [78,142,192,260,307,361,440,508,568,616,707,768,836,928,991,1051,1125,1206,1257]){
  sharrow(x,curbAt(x)-(x<227?3.824:x>904?2.66:3.436),1)
 }
 for(const [x,z] of [[-410.9,1.54],[-315.91,0],[-291.56,-1.58],[223.42,-1.87],
                       [250.04,1.57],[650.17,0],[698.42,0],[1288.19,-1.65],[1314.7,1.83]]){
  strip([x,z],[x,(x===-410.9||x===-291.56||x===250.04||x===698.42||x===1314.7?-1:1)*(curbAt(x)-.39)],.418,white,.027)
 }
 for(const x of nassauCrossings){
  const c=curbAt(x),n=round(c*2/1.278),step=(2*c-.267)/n;
  for(let j=0;j<n;j++){
   const z=(j-(n-1)/2)*step;
   line(x-1.396,x+1.396,z,.59)
  }
  for(const d of sides){
   at(x,d*(c+.571));
   floor(0,.154,0,1.98,.768,x<0?0xc49a6c:0x9d6552);
   for(let i=-8;i<=8;i++)for(let j=-2;j<=2;j++){
    floor(.108*i,.157,.14*j,.045,.045,x<0?0xd3a470:0xc08368)
   }
  }
 }
 const brick=0x9a6658;
 for(const [x,n,s] of junctions)for(const side of sides){
  const span=side<0?n:s;
  if(!span||x===-338.21||x===100.32||x===492.10||x===1055.86&&side<0)continue;
  const z=side*(curbAt(x)+1.87);
  const paver=side<0&&(x===806.94||x===683.67);
  at();
  if(paver){
   floor(x,.022,z,span,2.216,brick,'masonry',3.6,1.164);
   for(const k of sides)line(x-span/2,x+span/2,z+k*1.151,.151)
  }else{
   const n=Math.max(3,round(span/1.19));
   for(let j=0;j<n;j++){
    const a=x+span*((j+.5)/n-.5);
    strip([a,z-1.108],[a,z+1.108],.525,white,.027)
   }
  }
  if(x===-354.66||x===-370.12||x===112||x===-299.67&&side<0)continue;
  const chestnut=x===683.67,y=z+side*(chestnut?3.514:1.816);
  line(x+side*(span/2-.285),x,y,chestnut?.453:.344)
 }
 for(const [x0,x1,z1] of [[683.67,685.57,-25.76],[237.74,237.74,-27],[1297.39,1288.46,-45.64]]){
  const z0=x0===683.67?-11.384:-curbAt(x0)-3.89;
  for(const d of sides)strip([x0+d*.118,z0],[x1+d*.118,z1],.106,yellow)
 }
 sharrow(685.974,-17.576,1,-.133);
 at()
};

function pedestrian(g,p,x){
 const {at,box,trunks,shadow}=g;
 const z=x===108.7?.09:0;
 for(const d of sides){
  at(x-2.291,z,d*PI/2);p.face(p.ped,0,.116,.025,.411,1.212,.032,0xb6c632)
 }
 box(0,.027,0,.529,.098,.632,dark);shadow(0,.032,0,1.02,1.28);
 trunks.push([x-2.291,z,.252]);at()
}

function blades(g,p,x,z,label,height=2.808){
 const {at,pole,trunks}=g;
 for(const d of sides){
  at(x,z,d*PI/2);p.face(p.nameplate(label),0,height,.056,.315+.144*label.length,.363,.023);
  at(x,z,d>0?0:PI);p.face(p.nameplate('Nassau St'),0,height+.373,.056,1.621,.362,.023)
 }
 pole(0,.139,0,.042,height+.599,silver);
 trunks.push([x,z,.099]);at()
}

// The straight mast, overhead blades and wire slung heads distinguish
// downtown from the approach to Harrison. Distances are estimated from
// the road markings and adjacent buildings. See evidence/nassau-network.md.
function traffic(g,p){
 const {at,pole,box,shadow,trunks}=g;
 const {head,tube,face,hand,nameplate}=p;
 function post(x,z,h=7.81,c=iron){
  at(x,z);
  pole(0,.131,0,.176,h,c,.085,10);
  pole(0,.144,0,.249,.482,c,.224,10);
  shadow(0,.151,0,1.517,1.111);
  trunks.push([x,z,.243])
 }
 function arm(x,z,a,name,go,length,first,c=iron,d=-1){
  at(x,z,a);
  tube([0,6.952,0],[d*length,6.952,0],.091,c,9);
  tube([0,7.816,0],[d*(length-.275),6.952,0],.035,c);
  const last=length-.293;
  for(const u of [first,last]){
   head(u*d,5.545,.108,go);box(u*d,6.884,.038,.205,.183,.175,c)
  }
  const cinema=name==='Vandeventer Ave';
  const t=cinema?2.18:(first+last)/2,w=cinema?2.29:Math.min(last-first-.938,Math.max(2.229,name.length*.218+.702));
  for(const s of sides){
   at(x,z,a+(s<0?PI:0));face(nameplate(name),d*s*t,6.082,.042,w,cinema?.537:.663)
  }
  at(x,z,a);
  for(const j of sides)box(d*t+j*.3*w,6.733,.046,.045,.179,.126,c);
  face(hand,0,2.45,.263,.486,.522,.214,dark)
 }
 function pedPost(x,z,a,b){
  post(x,z,3.45,silver);
  for(const theta of [a,b]){
   at(x,z,theta);
   face(hand,0,2.349,.223,.459,.473,.236,dark);
   box(0,1.15,.181,.148,.242,.083,0xd8b451)
  }
 }
 const plant=[
  [-415.74,9.883,1,'Bayard Ln','Nassau St',silver],
  [-311.27,-9.776,-1,'Bank St','Nassau St',iron],
  [-292.51,9.712,1,'University Pl','Nassau St',iron],
  [223.605,-9.412,-1,'Vandeventer Ave','Nassau St',dark],
  [246.06,9.412,1,'Washington Rd','Nassau St',dark],
  [655.27,-7.145,-1,'Olden St','Nassau St',silver],
  [693.1,7.167,1,'Chestnut St','Nassau St',silver]
 ];
 for(const [x,z,d,name,other,c] of plant){
  post(x,z,7.81,c);
  if(name==='Vandeventer Ave'){
   // The fixture shares the west mast beside the theatre. Lengthen
   // the east arm so the two heads still hang over the traffic lanes.
   tube([0,7.708,0],[.485,7.914,.763],.049,dark);
   box(.521,7.818,.853,.391,.206,.532,dark);
   box(.521,7.791,.853,.357,.039,.49,0xeee4cc);
   arm(x,z,PI/2,name,true,12.43,5.28,c);
   arm(x,z,0,other,false,16.535,9.98,c,1);
   continue
  }
  const wide=abs(z)>8;
  arm(x,z,-d*PI/2,name,true,wide?12.43:10.93,wide?5.28:4.412,c);
  if(x===-415.74){
   arm(x,z,PI,other,false,15.211,8.64,c,1)
  }else if(x===655.27||x===693.1){
   arm(x,z,d>0?PI:0,other,false,x===655.27?8.62:11.293,x===655.27?3.215:5.093,c,1)
  }else{
   arm(x,z,d>0?PI:0,other,false,x===-311.27?14.32:11.87,x===-311.27?7.728:5.315,c,1)
  }
 }
 for(const [x,z] of [[-415.39,-9.537],[-292.71,-9.542],[-310.67,9.506],
                     [228.12,9.487],[246.61,-9.34],[655.17,7.644],[693.26,-7.36]]){
  pedPost(x,z,x<-413?PI/2:-Math.sign(z)*PI/2,z>0?PI:0)
 }
 // Paired wires cross between galvanized poles at Jugtown.
 const L=1289.37,R=1306.54,N=-7.395,S=7.624;
 for(const x of [L,R])for(const z of [N,S]){
  post(x,z,8.794,silver);
  at(x,z,x===L?PI/2:-PI/2);face(hand,0,2.336,.251,.468,.486,.229,dark);
  at(x,z,z===N?0:PI);face(hand,0,2.336,.251,.468,.486,.229,dark)
 }
 function wire(x,z,u,v,rot,name,go){
  const len=hypot(x-u,z-v),y=t=>8.421-4.964*t*(1-t);
  at();
  for(const off of [0,.099])for(let i=0;i<16;i++){
   const pt=t=>[x+(u-x)*t,y(t)+off,z+(v-z)*t];
   tube(pt(i/16),pt((i+1)/16),.022,dark,4)
  }
  for(const t of [.262,.738]){
   at(x+(u-x)*t,z+(v-z)*t,rot);
   box(0,6.918,0,.072,y(t)-6.88,.067,iron);head(0,5.535,0,go)
  }
  at((x+u)/2,(z+v)/2,rot);
  for(const i of sides)box(i*.945,6.799,0,.057,.508,.063,iron);
  face(nameplate(name),0,6.104,.062,Math.min(len*.26,3.38),.699)
 }
 wire(L,N,L,S,PI/2,'N Harrison St',true);
 wire(R,N,R,S,-PI/2,'N Harrison St',true);
 wire(L,N,R,N,0,'Nassau St',false);
 wire(L,S,R,S,PI,'Nassau St',false);
 at()
}

function signs(g,p){
 const {standard,speed,bus,noParking,oneWay,doNotEnter,parkingGuide,mustTurn}=p;
 for(const [x,n,s,name,campus] of junctions){
  if([-427.91,-299.67,237.74,659.78,683.67,1297.39].includes(x))continue;
  const c=curbAt(x)+1.388;
  if(name)blades(g,p,x===112?115.951:x===491.24?497.861:x-n/2-1.526,-c,name);
  if(campus&&x!==-354.66)blades(g,p,x+s/2+1.93,c,campus)
 }
 for(const [x,d,key,w,h] of [
  [96.95,-1,speed,.644,.793],[1230,-1,speed,.644,.793],[735.03,1,speed,.644,.793],
  [195.4,1,mustTurn,.72,.72],[1253,1,mustTurn,.72,.72],[256,-1,mustTurn,.766,.766],
  [90.21,-1,noParking],[211.8,-1,noParking],[219.39,1,noParking],[469.12,-1,noParking],
  [502.09,-1,noParking],[617.53,-1,noParking],[910.93,-1,noParking],[119.7,-1,parkingGuide,.849,.62]
 ]){
  standard(x,d*(curbAt(x)+.726),-d*PI/2,key,w,h)
 }
 standard(116.281,-9.093,PI/2,oneWay,1.014,.364,2.292);
 const noTurn=p.notice('Chestnut turn restriction',['#242525','#242525','#242525','#b32b23'],['NO','TURN','ON RED','●']);
 standard(680.131,-11.787,PI-.123,noTurn,.558,.713,2.143);
 // From Moore, the left arrow is on the far side of the exit by 199.
 // The separate Do Not Enter sign is on the blue building's side.
 standard(494.136,7.112,-2.127,oneWay,1.026,.355,2.211);
 standard(-296.21,-11.84,0,doNotEnter,.711,.711,2.34);
 for(const [x,s] of [[475.98,1],[506.66,1],[503.76,-1],[597.18,-1],[616.49,1],
                        [884.68,-1],[939.79,1],[1072.53,-1],[1087.44,1],[1215.98,1],[1236.36,-1]]){
  standard(x,s*(curbAt(x)+.651),-s*PI/2,bus,.462,.624,2.381)
 }
}

export function nassauStreet(g,p){
 lanes(g,p);
 for(const x of markerStations)pedestrian(g,p,x);
 traffic(g,p);
 signs(g,p);
 nassauFurniture(g,p);
 approaches(g,p);
 g.at()
}
