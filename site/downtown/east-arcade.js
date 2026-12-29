// Princeton Shopping Center. See evidence/shopping-center.md for the
// surveyed building heights, the elevation drawings and the current leases.
// +u goes south along the Harrison frontage, +v looks out toward the lot.
import {anchor} from './east-houses.js';
import {plaster} from './east-finishes.js';
import {blockFootprint} from './east-footprint.js';
import {showrooms} from './east-showrooms.js';

const {PI,sin,cos,min,max,round,hypot}=Math;
const white=0xfffefa,iron=0x292c2c,aluminum=0x727a78,walk=0xddd6ca;
const roof=5.18,band=1.778,soffit=roof-band;

// Trace all the return walls, including the short 45-degree cut facing
// LilliPies. Keep the canopy projection out of the pedestrian collisions.
export function block(h,m,l,r,n,s,cut=0){
 m.move();
 const plan=[[l,s],[r,s],[r,n],[l+cut,n]];
 if(cut)plan.push([l,n+cut]);
 blockFootprint(h.solids,plan.map(p=>m.point(...p)));
 const corners=plan.map(([u,v])=>h.xyz(u,roof,v));
 for(let i=0;i<plan.length;i++){
  const j=(i+1)%plan.length,[x,y]=plan[i],[a,b]=plan[j];
  h.quad(h.xyz(x,-.32,y),h.xyz(a,-.32,b),corners[j],corners[i],
   white,plaster,hypot(a-x,b-y)/2.43,(roof+.32)/2.43,.92);
 }
 if(!cut)h.quad(...corners,0x666966);
 else{
  const [a,b,c,d,e]=corners,join=h.xyz(l+cut,roof,s);
  h.quad(a,join,d,e,0x666966);
  h.quad(join,b,c,d,0x666966);
 }
}

// The court fascia is out at the edge of the covered walk. On Harrison
// the lower dark awning projects from below the tall white letter band.
export function shoppingFronts(h,e,sc){
 const {box,wall,xyz,quad,floor}=h;
 const rooms=showrooms(h);
 function fascia(a,b,reach=0,awning=false){
  const u=(a+b)/2,w=b-a,z=awning?.16:reach+.14;
  box(u,soffit,(z-.03)/2,w,band,z+.03,white);
  box(u,roof-.046,z/2,w+.025,.076,z+.09,iron);
  box(u,soffit-.052,z-.035,w,.059,.125,awning?iron:aluminum);
  if(!reach)return;
  const outer=reach+.16,edge=awning?2.87:soffit-.048;
  if(awning){
   const p=(x,v,y)=>xyz(x,y,v);
   quad(p(a,outer,edge),p(b,outer,edge),p(b,.11,soffit),p(a,.11,soffit),iron);
   quad(p(a,.12,soffit-.06),p(b,.12,soffit-.06),p(b,outer,edge-.06),p(a,outer,edge-.06),0x37393a);
   box(u,edge-.196,outer,w,.361,.091,0x24252a);
   box(u,edge-.216,outer,w,.031,.133,iron);
  }else{
   floor(u,soffit-.015,reach/2,w,-reach,0xe1ddd4);
  }
  // Shallow ribs meet the front lip. No row of posts across the sidewalk.
  const count=Math.ceil(w/3.52);
  for(let i=0;i<=count;i++){
   const x=a+w*i/count;
   if(awning){
    for(const dx of [-.029,.029]){
     const q=(v,y)=>xyz(x+dx,y,v);
     quad(q(.1,soffit),q(outer,edge),q(outer,edge-.117),q(.1,soffit-.185),iron);
    }
   }else box(x,soffit-.084,reach/2,.045,.071,reach,0xc1bdb4);
   if(i<count){
    const lamp=x+w/(count*2);
    box(lamp,awning?3.02:soffit-.067,reach*.48,.76,.044,.165,aluminum);
    floor(lamp,awning?3.014:soffit-.073,reach*.48,.69,-.13,0xfff2cb);
   }
  }
 }
 function letters(text,x,z,width,options={}){
  const {ink='#25292b',weight='700',font='Arial',labelWidth,lower=false}=options;
  if(!text)return;
  const size=min(width-.32,labelWidth??max(3.24,text.length*.332));
  const ht=lower?.81:.91;
  sc.sign(text,x,soffit+(band-ht)/2,z+.026,size,ht,null,ink,weight,font);
 }
 function glass(a,b,style,head=3.255,sill=.21,roll=false){
  const width=b-a;
  if(width<.32)return;
  const x=(a+b)/2,y=.15,n=max(1,round(width/(roll?1.78:1.49)));
  const count=max(1,round(n/2.5)),jamb=i=>a+round(i*n/count)*width/n;
  if(typeof style==='string'||typeof style==='function'){
   const display=typeof style==='string'?rooms:style;
   for(let i=0;i<count;i++)display(style,jamb(i),jamb(i+1),y+sill,head);
   box(x,-.2,.093,width,y+sill+.2,.138,iron);
   for(let i=0;i<=n;i++)box(a+i*width/n,y+sill,.14,.056,head-y-sill,.172,iron);
   for(const q of [y+sill,head-.055,2.39])box(x,q,.149,width,.061,.155,iron);
  }else{
   const styles=Array.isArray(style)?style:[style];
   const panels=Array.from({length:count},(_,j)=>styles[j%styles.length]);
   e.display(x,y,.16,width,head-y,iron,panels,n,sill,iron);
  }
  if(roll){
   for(let j=1;j<6;j++)box(x,y+sill+(head-y-sill)*j/6,.226,width,.044,.064,iron);
  }
 }
 function door(x,double,head){
  if(double){
   for(const s of [-1,1]){
    const u=x+.508*s;
    wall(u,.152,.144,1.014,2.252,iron);
    wall(u,.337,.164,.876,1.954,0xbac9ca,'glazing',1,1,.74);
    box(x+s*.16,.936,.206,.033,.566,.07,0xc7c1ac);
   }
   box(x,-.1,.15,2.11,.274,.31,0xbfb7a7);
  }else e.door(x,.155,.137,1.025,2.187,iron,'glazing',.84);
  const width=double?2.09:1.132;
  wall(x,2.4,.145,width,head-2.39,iron);
  wall(x,2.445,.159,width-.067,head-2.493,0x769095,'lite');
  for(const s of [-1,1])box(x+width/2*s,.14,.159,.064,head-.109,.167,iron);
  box(x,head-.053,.161,width,.066,.171,iron);
 }
 // Position is the fraction of a frontage occupied up to its door axis.
 // Pass null for a window-only side of a shop with an entrance on the return.
 function bay(a,b,style,position=.5,opts={}){
  const {head=3.255,sill=.21,roll=false,double=false,margin=.115}=opts;
  const l=a+margin,r=b-margin;
  if(position===null){
   glass(l,r,style,head,sill,roll);
   return;
  }
  const half=double?1.045:.57;
  const x=max(l+half,min(r-half,a+(b-a)*position));
  glass(l,x-half,style,head,sill,roll);
  glass(x+half,r,style,head,sill,roll);
  door(x,double,head);
 }
 function find(m,angle,name,u,v,bearing,width,distance,along=0,pitch=.114){
  const [x,z]=m.point(u,v),yaw=angle+bearing,nx=sin(yaw),nz=cos(yaw);
  const view=[x+nx*distance+nz*along,z+nz*distance-nx*along,yaw+Math.atan2(along,distance),pitch];
  h.directory.push({name,address:'301 N Harrison St',x,z,nx,nz,width,view});
 }
 return {fascia,letters,bay,glass,door,find};
}

// Many units run all the way through the building. A few have a different
// neighbor on the other side or wrap around a corner. Bounds increase from
// north to south on BOTH faces. Keep the glazed doors in that same order.
const front=-2.2,back=-29.6,depth=front-back,mid=4.26;
const fEnd=1.48,eStart=7.04;
const serif={font:'Georgia'},script={font:'Georgia',weight:'italic 600'};
const star=['STARBUCKS',9,{ink:'#193b32',weight:'800'}];
const fit=['ALPHA FIT CLUB','studio',{weight:'600',labelWidth:3.14}];
const bagel=['The Bagel Nook','bakery',serif];
const young=['4EVER YOUNG','reception',{ink:'#466737',weight:'500'}];
const apparel=['Toobydoo','clothes',{weight:'500'}];
const kitchen=['HUDSON TABLE','workshop',{weight:'500'}];
const pasta=['PASTIAMO',[6,10],{labelWidth:2.31}];
const subs=['Capriotti’s',[3,5],{...script,labelWidth:2.34}];
const golf=['BACK NINE','golf',{}];
const spa=['4 Elements|WELLNESS','reception',{labelWidth:2.7}];
const dental=['Dental Care|PRINCETON','reception',{...serif,labelWidth:2.6}];
const smoothie=['Tropical Café',4,{labelWidth:2.29,ink:'#995926'}];
const burgers=['30 BURGERS',[3,11],{labelWidth:2.48}];
const dunkin=['DUNKIN’',9,{weight:'900'}];
const indian=['cross culture',[11,10],{...serif,labelWidth:3.8}];
const tapas=['Mi España',6,{...script,labelWidth:2.32}];
const pastries=['LILLIPIES BAKERY','bakery',{weight:'500',labelWidth:3.32}];
const boutique=['Bella','clothes',{...script,labelWidth:2.83}];
const northern=[
 [-79.5,-70.4,star,.46,.32],
 [-70.4,-59.8,['Image Art','frames',{weight:'500'}],.59,null],
 [-59.8,-47.56,fit,.54,.64],
 [-47.56,-39.33,bagel,.52,.5],
 [-39.33,-32.01,young,.48,.3],
 [-32.01,-16.17,apparel,.58,.91],
 [-16.17,-4.79,kitchen,.13,.76],
 [-4.79,fEnd,pasta,.87,.65]
];
const southern=[
 [19.9,25.69,subs,.13,.79],
 [25.69,35.36,golf,.5,.45],
 [35.36,40.72,spa,.24,.49],
 [40.72,48.9,dental,.58,.54],
 [48.9,53.18,smoothie,.24,.47],
 [53.18,58.07,burgers,.23,.5],
 [58.07,68.83,dunkin,.88,.86],
 [68.83,74.01,indian,.34,.24],
 [74.01,79.5,tapas,.58,null]
];

function longFaces(h,m,shops){
 const {bay,glass,letters,door,fascia}=shops;
 for(const court of [false,true]){
  const signZ=court?4.57:.16,head=court?3.255:2.76;
  m.move(0,court?back:front,court?PI:0);
  for(const [start,end] of [[-79.5,fEnd],[eStart,79.5]]){
   fascia(court?-end:start,court?-start:end,court?4.43:2.63,!court);
  }
  const offset=court?0:.12;
  for(let [l,r,shop,lotDoor,courtDoor] of [...northern,...southern]){
   let t=court?courtDoor:lotDoor;
   if(court){
    // The bridal studio and framer share a depth, unlike the gym next door.
    if(l===-70.4){
     shop=['PRINCETON BRIDAL','gowns',{font:'Georgia',weight:'500'}];t=.7;
    }
    // Smaller parking-lot frontages for 30 Burgers and Cross Culture.
    if(shop===tapas)continue;
    if(shop===indian)r=79.5;
    if(shop===smoothie)r=53.78;
    if(shop===burgers){l=53.78;r=62.32}
    if(shop===dunkin)l=62.32;
   }
   const [text,style,options]=shop;
   const [a,b]=court?[-r,-l]:[l,r];
   // Clear the projecting truss from the approach as well as head-on.
   const center=!court&&shop===pasta?-2.93:(a+b)/2;
   letters(text,center,signZ,b-a,options);
   if(!court&&shop===young){
    door(a+3.52,false,head);
    glass(a+4.74,b-1.06,style,2.16,.59);
    h.wall(a+1.61,.18,.088,2.64,2.36,0xc0c2b5,plaster);
   }else if(!court&&shop===indian){
    door(a+1.42,false,head);
    glass(a+2.53,b-.53,style,2.4,.74);
   }else if(!court&&shop===tapas){
    door(a+3.23,false,head);
    glass(a+1.08,a+1.97,style,2.31,.91);
    glass(a+3.97,b-.16,style,2.45,.66);
   }else if(!court&&shop===dental){
    glass(a+.3,a+2.38,style,head,.59);
    bay(a+2.64,b,style,.43,{head,sill:.52});
   }else{
    const position=court?1-t:t;
    bay(a,b,style,position,{head,roll:shop===dunkin,double:shop===apparel||shop===star&&court||shop===burgers&&court,
     sill:shop===dental?.69:.185+offset});
   }
  }
  // 480 and 490 open off the passage. On the lot side the bakery
  // sign is followed by Bella above the same run of glass (June 2026).
  if(court){
   const x=-(eStart+2.3);
   letters(pastries[0],-12.29,signZ,7.6,pastries[2]);
   letters(boutique[0],-8.33,signZ,3.34,boutique[2]);
   bay(-13.46,x,'bakery',.23,{roll:true});
   glass(-17.47,-15.71,'bakery',2.22,1.24);
   for(let j=0;j<13;j++)h.wall(-16.73,.26+j*.233,.022,6.28,.018,0xaba99e);
  }else{
   letters(pastries[0],11.66,signZ,4.92,pastries[2]);
   letters(boutique[0],15.61,signZ,4.24,boutique[2]);
   glass(eStart+.14,17.69,'clothes',head,.16);
   paintedPanel(h,17.89,19.76,2.66);
   paintedPanel(h,-5.95,-4.85,2.64);
  }
 }
}

// A small original color study marks the mural walls. It carries no text
// or copied imagery. The panel next to Bella shows behind a pair of pots.
function paintedPanel(h,a,b,top){
 const key=h.canvas('Shopping Center color blocks',256,432,c=>{
  c.fillStyle='#b86c5b';c.fillRect(0,0,256,432);
  for(const [x,y,r,col] of [[9,322,204,'#3d6570'],[215,47,126,'#e2b07f'],[218,184,84,'#de9e96'],
    [41,398,98,'#e2d6ae'],[235,387,161,'#567562'],[72,68,45,'#8e4558']]){
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();
  }
  c.strokeStyle='#f6e8c6';c.lineWidth=9;c.beginPath();
  c.moveTo(231,432);c.bezierCurveTo(146,205,-86,195,197,0);c.stroke();
 });
 h.wall((a+b)/2,.224,.283,b-a,top-.224,0xffffff,key);
}

// Return windows are on the wall planes. The north wall of E begins
// after the beveled corner. Its two doors face the glazed Pastiamo return.
function returns(h,m,shops){
 const {bay,glass,letters,door,fascia}=shops;
 m.move(-79.5,back,-PI/2);
 fascia(-4.56,depth+.16);
 door(1.13,false,3.25);
 glass(3.8,6.9,9);
 glass(7.83,22.4,9,3.21,.16,true);
 glass(24.07,27.16,9,2.76);
 m.move(79.5,front,PI/2);
 fascia(-.16,depth+4.56);
 letters(tapas[0],3.44,.14,6.88,tapas[2]);
 letters(indian[0],19.9,.14,12,indian[2]);
 glass(.26,6.35,6,2.61,.62);
 door(6.96,false,2.75);
 glass(8.66,12.12,11,3.11,.235,true);
 door(13.12,false,2.84);
 for(const x of [17.53,23.26])glass(x-1.85,x+1.85,10,2.55,.68);
 m.move(eStart+2.3,back,-3*PI/4);
 glass(.093,Math.SQRT2*2.3-.093,'bakery',3.216);
 m.move(eStart,back+2.3,-PI/2);
 fascia(-2.32,depth-2.16);
 bay(.12,10.35,'bakery',.69);
 door(11.85,false,2.76);
 bay(13.32,depth-2.35,'clothes',.6);
 m.move(fEnd,front,PI/2);
 fascia(-.13,depth+.14);
 bay(.08,depth-.08,[6,10,11],.41);
 // Three illustrations on the last bays facing the lot, as seen in June.
 m.move(0,front);
 const key=h.canvas('Pasta cards',576,192,c=>{
  for(let j=0;j<3;j++){
   c.save();c.translate(j*192+96,96);
   c.fillStyle='#f7efd9';c.fillRect(-96,-96,192,192);
   c.fillStyle='#d8ceb8';c.beginPath();c.arc(0,0,76,0,PI*2);c.fill();
   c.fillStyle='#fffdf2';c.beginPath();c.arc(-2,-3,72,0,PI*2);c.fill();
   for(let k=0;k<48;k++){
    c.rotate(2.4);c.fillStyle=[['#739445','#dcca7f'],['#bf6334','#e09350'],['#ae3c2a','#eaac57']][j][k%2];
    c.beginPath();c.ellipse(44*Math.sqrt(k/48),0,9,5,k*.44,0,2*PI);c.fill();
   }
   c.restore();
  }
 });
 for(let i=0;i<3;i++){
  const x=-3.81+1.54*i,a=i/3+.008,b=(i+1)/3-.008;
  const p=(dx,y)=>h.xyz(x+dx,y,.249);
  h.quad(p(-.49,.95),p(.49,.95),p(.49,1.94),p(-.49,1.94),0xffffff,key,1,1,1,[a,0,b,0,b,1,a,1]);
 }
}

// The peaked white lattice is still visible from Harrison above the
// June 2026 tree crowns. The former large flat sign is not assumed.
function gate(h,m){
 const {box,quad,xyz}=h;
 const reach=4.02,peak=9.12,blossom=flowers(h);
 const diagonals=(u,z)=>{
  const top=peak-.98*Math.abs(u);
  for(const step of [-.06,.06]){
   const a=xyz(u,top-.075,z+step),b=xyz(u,top+.075,z+step);
   const c=xyz(0,peak+.075,z+step),d=xyz(0,peak-.075,z+step);
   quad(a,b,c,d,white);
  }
  for(const step of [-.075,.075]){
   const side=(x,y,d)=>xyz(x,y+step,z+d);
   quad(side(u,top,-.06),side(u,top,.06),side(0,peak,.06),side(0,peak,-.06),white);
  }
 };
 m.move(mid,0);
 for(const side of [-1,1]){
  for(const z of [-.301,.912]){
   for(const du of [0,.58,1.17]){
    const u=side*(reach-du);
    box(u,.087,z,du?.056:.134,peak-.98*Math.abs(u)-.044,du?.056:.134,white);
   }
   for(let y=.5;y<5.11;y+=.593)box(side*(reach-.58),y,z,1.17,.057,.06,white);
   diagonals(side*reach,z);
  }
  for(let j=0;j<=7;j++){
   const u=side*reach*(1-j/7);
   if(j===7&&side<0)continue;
   box(u,peak-.98*Math.abs(u)-.027,.306,.097,.081,1.255,white);
  }
  for(let j=0;j<8;j++)box(side*reach,.477+j*.62,.306,.08,.08,1.278,white);
  // Small sections instead of one collision box across the entrance.
  for(const x of [2.85,3.45,4.02])for(const z of [-.3,.34,.93])
   h.trunks.push([...m.point(mid+x*side,z),.264]);
  // Foliage and little clusters of pale blossoms climbing both uprights.
  const foliage=[0x667650,0x586e52,0x435b48,0x778763];
  for(let j=0;j<31;j++){
   const y=.62+j*.266,t=max(0,y-4.64);
   const x=side*(max(.18,3.14-t*.81)+.165*sin(j*1.32));
   const z=.99+.088*sin(j+side),r=.492-.039*t;
   h.plant(...m.point(mid+x,z),y,r,foliage[j%4],9);
   for(let i=0;i<4;i++){
    const theta=(i-1.5)*.82+.31*cos(j*2.2+i+side);
    const scale=.35+.108*cos(i+j*3.1);
    blossom(x,y+.124*sin(i*2.2+j),z,r*scale,theta,(j+i)%4);
   }
  }
 }
}

// Four original clusters share a cutout sheet. Layer smaller florets
// over the leaves, and rotate each sprig around the upright it grows on.
export function flowers(h){
 const key=h.canvas('Shopping Center blossoms',768,192,c=>{
  let state=51;
  const random=()=>((state=state*16807%2147483647)/2147483647);
  function petal(x,y,w,t,a,tint){
   c.fillStyle=tint;c.beginPath();c.ellipse(x,y,w,t,a,0,2*PI);c.fill();
  }
  for(let j=0;j<4;j++){
   c.save();c.translate(96+j*192,96);
   for(let k=0;k<14;k++){
    c.rotate(2.409);
    petal(37+random()*8,0,35,10+random()*7,.23,k%2?'#5c7751':'#879976');
   }
   const [color,shade]=[['#fff8ea','#e2bea7'],['#ecc5bd','#ab6c76'],
    ['#fbe7c9','#d6b291'],['#d5e4f5','#898fa7']][j];
   for(let k=0;k<13;k++){
    const r=58*Math.sqrt(1-k/12),x=r*cos(k*2.4),y=r*sin(k*2.4);
    const d=7+random()*7;
    for(let i=0;i<6;i++){
     const a=PI*i/3+random()*.27;
     petal(x+cos(a)*d,y+sin(a)*d,d*1.18,d*.79,a,i%3?color:shade);
    }
    petal(x,y,5,5,0,'#cc973e');
   }
   c.restore();
  }
 },'cutout');
 return (x,y,z,r,angle,type)=>{
  const C=cos(angle),S=sin(angle);
  const u=type/4+.001,v=u+.248;
  const point=(a,b,d)=>h.xyz(x+C*a+S*d,y+b,z-S*a+C*d);
  const p=(s,t)=>point(s*r,t*r,r*1.4-t*r*.26);
  const stem=(a,b)=>point(a,b*r*.29,b*r*1.4);
  h.quad(stem(-.012,0),stem(.012,0),stem(.012,1),stem(-.012,1),0x718255);
  h.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),0xffffff,key,1,1,1,[u,0,v,0,v,1,u,1]);
 };
}

// Older architect photos show two bright side soffits, a long row of
// roof lights, suspended signs and shallow planting bowls. Keep daylight
// between the ribs. The roof does not close the passage to the player.
function passage(h,m,sc){
 const {box}=h;
 m.move(mid,0);
 for(const side of [-1,1]){
  box(side*1.87,3.37,-16.16,1.84,.243,32.64,0xe5e0d5);
  box(side*.935,3.357,-16.16,.067,.26,32.72,aluminum);
 }
 for(let i=0;i<=28;i++){
  box(0,3.411,-.13-i*1.133,1.93,.14,.062,0x8b9695);
 }
 for(const z of [.16,-31.91])box(0,3.36,z,5.57,.282,.131,white);
 // A continuous raised edge further inside catches the end of the
 // fascia. No horizontal bar through the center of the open gable.
 box(0,3.612,front,5.59,1.502,.21,white);
 box(0,3.612,front,5.61,.087,.224,aluminum);
 box(0,5.087,front,5.62,.092,.267,iron);
 box(0,3.57,back-2.78,5.58,1.61,.183,white);
 box(0,5.116,back-2.78,5.62,.074,.235,iron);
 // Small directory blades hang over their respective doors.
 for(const [rib,text] of [[6,'Bella'],[11,'PASTIAMO'],[18,'LILLIPIES']]){
  const z=-.13-rib*1.133;
  m.move(mid,z);
  for(const x of [-.71,.71])box(x,2.874,0,.024,.583,.022,iron);
  box(0,2.537,0,1.954,.476,.095,0x292c28);
  for(const a of [0,PI]){
   m.move(mid,z,a);
   sc.sign(text,0,2.554,.064,1.88,.428,'#313932','#fff9e8','600','Georgia');
  }
 }
 // Keep a through lane down the center and clear both pairs of doors.
 for(const [i,z] of [-5.4,-10.34,-16.34,-24.48].entries()){
  const x=(i%2?1:-1)*1.42;
  m.move(mid,z);
  h.pole(x,.15,0,.28,.304,0x716b5c,.648,16);
  h.pole(x,.448,0,.653,.064,0x9d9581,.65,16);
  h.pole(x,.5,0,.568,.025,0x443228,.565,16);
  h.plant(...m.point(mid+x,z),.715,.47,0x8a9f5b,11);
  h.trunks.push([...m.point(mid+x,z),.64]);
 }
}

// The plan shows twin lines of planted openings between the ends of the
// shopping row and the neighboring buildings. Keep both through walks
// and a wider crossing between the pairs of seats.
function endGardens(h,m){
 const {box,floor}=h;
 for(const [side,a,b,vs] of [
  [-1,-89.82,-82.01,[-4.46,-10.4,-17.52,-23.53]],
  [1,86.26,95.56,[-5.03,-11.83,-18.75,-25.54]]
 ]){
  for(const u of [a,b]){
   const inner=u===a?1:-1;
   m.move(u,0);
   floor(0,.155,-14.3,1.85,25.2,0xddcbb1,'concrete',1,13.44);
   for(const x of [-1.02,1.02])floor(x,.157,-14.3,.176,25.2,0x948672);
   for(const [j,v] of vs.entries()){
    m.move(u,v);
    const [x,z]=m.point(u,v);
    floor(0,.172,0,1.443,1.665,0x665747,'concrete');
    for(const s of [-1,1]){
     box(s*.741,.15,0,.078,.095,1.75,0x999384);
     box(0,.15,s*.854,1.47,.095,.08,0x999384);
    }
    for(let k=0;k<5;k++){
     const t=2*PI*k/5;
     h.plant(...m.point(u+.44*cos(t),v+.56*sin(t)),.371,.323,k%2?0x789154:0x607a46,6);
    }
    const ht=side>0?6.19+.45*cos(j*3+u):5.72+.61*sin(j+u);
    h.tree(x,z,ht,.717,j%2?0x91a350:0x658340);
    h.trunks.push([x,z,.661]);
    h.shadow(x,.166,z,3.14,3.07);
   }
   for(const v of [vs[0]-2.76,vs[2]-2.99]){
    const [x,z]=m.point(u+.18*inner,v);
    h.models.push(['bench',x,.16,z,-1.407+inner*PI/2,iron]);
    for(const offset of [-.6,.6])h.trunks.push([...m.point(u+.18*inner,v+offset),.397]);
   }
  }
 }
 h.at();
}

export function westWing(h,e,sc,w){
 const X=1171.9,Z=-1151,angle=-1.407;
 const m=anchor(h,X,Z,angle),shops=shoppingFronts(h,e,sc);
 const deck=(l,r,n,s,y,tint=walk,key='concrete')=>
  w.deck(X,Z,angle,l,r,n,s,y,tint,key,true,.31);
 deck(-84,84,front-1,6.5,.143);
 deck(-84,84,-38.5,back+1,.147);
 deck(fEnd-1,eStart+3,back-2,front+2,.151,0xe5d7c5);
 // Keep the four corners connected to both existing paths at the ends.
 for(const [a,b] of [[-96,-78.5],[78.5,100]]){
  deck(a,b,-50.3,6.5,.148,0xd6c2ac,'masonry');
 }
 h.level(...m.point(0,-15.9),()=>{
  block(h,m,-79.5,fEnd,back,front);
  block(h,m,eStart,79.5,back,front,2.3);
  longFaces(h,m,shops);
  returns(h,m,shops);
  passage(h,m,sc);
  gate(h,m);
 });
 endGardens(h,m);
 // Small square planters beside the storefronts. Leave the long walk
 // clear between the planter line and the edge of the concrete apron.
 for(const u of [-63.32,-56.71,-12.14,-7.05,12.3,15.1,28.41,36.23,70.21]){
  m.move(u,4.26);
  h.box(0,.112,0,1.08,.51,.941,0x4a4137);
  h.box(0,.58,0,1.12,.075,.976,0x625248);
  h.plant(...m.point(u,4.26),.815,.46,0x749048,11);
  for(let j=0;j<3;j++)h.plant(...m.point(u+.337*(j-1),4.56),.812,.213,j%2?0xffcb87:0xd88285,5);
  h.trunks.push([...m.point(u,4.26),.591]);
 }
 const add=(name,u,width,distance=10.46,court=false)=>
  shops.find(m,angle,name,u,court?back:front,court?PI:0,width,distance);
 add('Princeton Shopping Center',mid,5.56,17.42);
 add('Starbucks · Shopping Center',-74.95,9.1);
 add('Princeton Bridal',-65.1,10.6,9.69,true);
 add('Image Art',-65.1,10.6);
 add('Alpha Fit Club',-53.68,12.24);
 add('The Bagel Nook',-43.45,8.23);
 add('4Ever Young Med Spa',-35.67,7.32);
 add('Toobydoo · Shopping Center',-24.1,15.84);
 add('Hudson Table',-10.48,11.38);
 add('Pastiamo Pasta Bar & Cafe',-1.67,6.27);
 add('Bella Boutique',13.46,7.89);
 add('LilliPies',12.29,6.24,9.38,true);
 add('Capriotti’s',22.795,5.79);
 add('Back Nine Golf',30.52,9.67);
 add('4 Elements Wellness',38.04,5.36);
 add('Dental Care of Princeton',44.81,8.18);
 add('Tropical Smoothie Cafe',51.04,4.28);
 add('30 Burgers',55.63,4.89);
 add('Dunkin’ · Shopping Center',63.45,10.76);
 add('Cross Culture',73.79,10.67,9.38,true);
 add('Mi España',76.755,5.49);
 h.at();
}

// Building D at the south end of the court. The lot elevation has a dark
// glazed corner, then a broad pale return with one high window under Verizon.
export function southPavilion(h,e,sc,w){
 const X=1197,Z=-1037.5,angle=-1.39,edge=13.05,D=33.7;
 const m=anchor(h,X,Z,angle);
 const {fascia,letters,bay,glass,find}=shoppingFronts(h,e,sc);
 const {box,wall}=h;
 w.deck(X,Z,angle,-18,18,-37,6,.151,walk,'concrete',true,.137,.228);
 h.level(...m.point(0,-D/2),()=>{
  block(h,m,-edge,edge,-D,0);
  fascia(-edge,edge,2.29,true);
  letters('CHOPT',-6.22,.16,12.97,{ink:'#264a39',weight:'800'});
  letters('verizon',6.47,.16,12.62,{weight:'800'});
  bay(-edge,-4.61,5,.317,{double:true,head:2.746});
  box(-2.34,.08,.032,4.49,2.89,.096,0x594435);
  for(let i=0;i<19;i++)box(-4.47+i*.236,.098,.084,.035,2.814,.063,0x44382c);
  for(let i=0;i<4;i++)wall(6.54,.732+.52*i,.033,12.87,.016,0xb2b1a7);
  box(6.5,-.17,.059,13.04,.52,.131,iron);
  glass(8.41,11.04,'devices',2.327,.657);
  wall(9.03,1.24,.205,.82,.823,0x942c36);
  wall(10.38,1.24,.206,.826,.823,0xd0cfc1);
  // Exact wall bases of the rotated shell. The former hand-set position
  // put the north storefront behind a solid wall.
  m.move(-edge,-D,-PI/2);
  fascia(-.12,D+.14,3.12);
  bay(.15,14.57,[10,6],.58);
  letters('WONDER PHO',7.3,3.26,14.57,{font:'Georgia'});
  bay(14.97,D,[4,5],.685,{double:true});
  letters('CHOPT',25.1,3.26,18.6,{ink:'#264a39',weight:'800'});
  m.move(edge,0,PI/2);
  fascia(-.16,D+.12,1.19);
  bay(.36,13.18,'devices',.59,{double:true,sill:.47});
  letters('verizon',6.47,1.33,12.62,{weight:'800'});
  bay(13.43,18.01,2,.24);
  letters('CENTER BARBER SHOP',15.72,1.33,4.58,{font:'Georgia',lower:true});
  for(const z of [21.84,29.87]){
   e.door(z,.155,.14,1.084,2.21,0x585959,'base',.29);
   box(z,2.493,.165,.388,.125,.256,iron);
  }
  m.move(0,-D,PI);
  fascia(-edge,edge);
  // Suite 315 is listed as available. Do not infer a tenant from old signs.
  glass(-11.94,-3.1,'reception',2.74,.72);
  bay(-1.13,12.63,6,.73,{sill:.42});
 });
 // Timber picnic sets and turquoise umbrellas beside the glazed corner.
 for(const [j,u] of [-11.8,-8.77,-5.49,-2.3].entries()){
  const [x,z]=m.point(u,4.295);
  m.move(u,4.295);
  for(const s of [-1,1]){
   box(s*.637,.56,0,.33,.072,1.913,0xab8565);
   for(const t of [-1,1])box(s*.542,.125,t*.704,.111,.438,.148,0x6d5744);
   box(0,.542,s*.704,1.49,.097,.101,0x725945);
   box(0,.588,s*.704,.11,.221,.11,0x795e42);
  }
  for(const dx of [-.28,-.093,.093,.28])box(dx,.809,0,.175,.088,1.917,0xba976c);
  e.umbrella(x,z,.155,0x29868b,1.064,j===1||j===2);
  for(const v of [3.81,4.78])h.trunks.push([...m.point(u,v),.884]);
 }
 find(m,angle,'Chopt',-10.34,0,0,12.97,11.3);
 find(m,angle,'Wonder Pho',-edge,-26.41,-PI/2,14.57,9.54);
 // The narrow south walk needs oblique views of both the door and lettering.
 find(m,angle,'Verizon · Shopping Center',edge,-6.47,PI/2,12.62,4.08,-3.11,.252);
 find(m,angle,'Center Barber Shop',edge,-15.72,PI/2,4.58,4.08,-3.15,.252);
 h.at();
}
