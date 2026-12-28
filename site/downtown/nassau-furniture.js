import {curbAt,junctions} from './nassau-corridor.js';

const {PI,round,abs,hypot,sin,cos}=Math;
const iron=0x323836,silver=0x989e99;
const near=(g,x,z,r=.65)=>g.trunks.some(([u,v,t])=>(u-x)**2+(v-z)**2<(t+r)**2);
const clear=(g,x,z,r)=>!near(g,x,z,r)&&!g.solids.some(([a,b,c,d])=>x>=a-r&&x<=c+r&&z>=b-r&&z<=d+r);

export function meter(g,x,z,angle,single=false){
 const {at,pole,box,trunks,shadow}=g;
 at(x,z,angle);
 pole(0,.144,0,.036,1.066,0x6d746f,.033,6);
 if(!single)box(0,1.091,0,.304,.107,.113,iron);
 for(const d of single?[0]:[-1,1]){
  const u=d*.117;
  box(u,1.134,0,.193,.256,.159,0x4b504f);
  pole(u,1.39,0,.121,.083,silver,.051,6);
  box(u,1.253,.089,.144,.086,.015,0x14292d);
  box(u,1.261,.098,.096,.052,.012,0x899a8f)
 }
 trunks.push([x,z,.129]);shadow(0,.159,0,.789,.609)
}

// Every car is pinned to a marked bay. Use its actual orientation for
// walking collisions, including the turns and angled side street parking.
export function parked(g,p,x,z,a,kind=''){
 const {at,rnd,shadow,trunks,models}=g;
 const theta=a+(rnd()-.5)*.039;
 const index=Math.floor(rnd()*p.colors.length);
 let color=p.colors[index];
 const body=kind||(rnd()<.48?'sedan':'estate');
 // Three shades of white are nearly indistinguishable from the
 // opposite walk. Avoid consecutive identical cars in a short row.
 const last=models.at(-1),pale=c=>c>=0xd0d0d0;
 if(last&&hypot(x-last[1],z-last[3])<9.25&&last[0]===body&&
    (color===last[5]||pale(color)&&pale(last[5]))){
  color=p.colors[(index+3)%p.colors.length]
 }
 models.push([body,x,.016,z,theta,color]);
 trunks.push([x,z,1.27,theta]);
 at(x,z,theta);shadow(0,.032,0,3.5,6.48);shadow(0,.033,0,2.681,5.67)
}

function parking(g,p){
 // Station limits of the marked parking rows. Gaps for crossings, drives,
 // bus pull-ins and the firehouse keep through views open from both lanes.
 const rows=[
  [-380,-343,-1],[-333,-317,-1],[-348,-317,1],
  [66,96,-1],[67,94,1],[119,219,-1],[115,214,1],
  [270,303,1],[275,304,-1],[311,339,-1],[312,365,1],
  [353,372,-1],[382,414,-1],[383,458,1],[422,463,-1],
  [531,592,-1],[533,599,1],[604,618,-1],[626,647,1],[634,647,-1],
  [701,757,-1],[778,798,-1],[704,718,1],[782,799,1],
  [820,834,-1],[850,861,-1],[898,903,-1],[921,938,-1],
  [974,1008,-1],[1023,1047,-1],[1117,1151,-1],[1167,1184,-1],
  [1202,1215,-1],[1244,1257,-1]
 ];
 for(const [a,b,s] of rows){
  const n=Math.max(1,round((b-a)/6.347)),l=(b-a)/n;
  // In the two June views the white bars bracket a longer space
  // outside the sandwich shop. Three single meters anchor this run.
  const stations=a===701?[701,705.109,710.31,716.681,722.887,730.79,737.23,743.83,750.43,757]:null;
  for(let j=0;j<=n;j++){
   const x=stations?stations[j]:a+l*j,c=curbAt(x),inner=s*(c-2.251);
   p.strip([x,inner],[x,s*(c-.427)],.089);
   p.strip([x-(j?.532:0),inner],[x+(j<n?.532:0),inner],.098);
   if(stations&&j<6){
    if([2,4,5].includes(j))meter(g,x,-c-.492,PI,true);
    if(j===4)p.standard(724.47,-6.471,PI/2,p.parking,.344,.528)
   }else if(j%2===1||n===1&&j===0){
    const z=s*(c+.49);
    if(clear(g,x,z,.499))meter(g,x,z,s<0?PI:0,j===n||!j||s>0&&x<250);
    if(j===3&&clear(g,x+.841,z,.37))p.standard(x+.841,z,-s*PI/2,p.parking,.344,.528)
   }
   if(j===n)break;
   const u=(stations?(x+stations[j+1])*.5:x+l*.5)+(g.rnd()-.5)*.446,z=s*(curbAt(u)-1.296);
   const fraction=u<520?.671:u<820?.497:.364;
   if(g.rnd()>fraction||l<5.36)continue;
   // Clear sightline across the last marked space in both June views.
   // Preserve the sequence of models chosen on the rest of Nassau.
   if(s<0&&u>212&&u<219||stations&&[0,3,4].includes(j)){g.rnd();g.rnd();g.rnd();continue}
   const angle=-s*PI/2+Math.atan(s*.0346)*(u>237.74&&u<310?1:0);
   parked(g,p,u,z,angle)
  }
 }
 g.at()
}

const north=[
 [-405,12],[-391,14],[-370,11],[-353,8],[-329,9],[-306.23,10],[-290,7.8],
 [14.7,7.65],[35,8.546],[66,10.89],[132,8.9],[151,9.64],[169,10.76],[202,11.96],
 [262,15.46],[280,12.24],[298,10.53],[315,10.6],[352,15.75],[383,13.34],[393,7.42],
 [408,10.22],[441,11.36],[478.6,13.86],[541,17.6],[553,14.2],[575,16.11],[585,13.34],
 [610,10.78],[637,9.34],[674,10.57],[715.63,11.85,-9.13,0xb678a1],[730.16,9.11,-7.03],[744,8.53],[773,9.62],
 [787,11],[796,9.48],[830,13.33],[859,16.12],[887,15.65],[908,12.67],[929,13.67],
 [969,13.23],[982,14.92],[1013,12],[1033,14.33],[1078,16.15],[1098,11.67],
 [1128,17.23],[1154,13],[1176,12.2],[1218,13.2],[1238,15.52],[1271,16.45],
 [1336.9,15.85],[1368.2,12.67],[1381.31,14.38],[1422.8,18.91],[1453.71,14.61],[1487.3,13.08]
];
const south=[
 [-390,10],[-323,10.2],[123,16],[144,14.65],[175,16.92],[192,14.7],[215,14.48],[259,12.56],
 [294,14.15],[326,15.1],[351,13.86],[381,14.57],[423,14.49],[442,15.12],[463,16.2],[494.921,11.34],
 [535.27,15.86],[549,13.41],[566.94,14.73],[594.32,16.1],[634.03,13.43],[690.35,13.2],
 [703,12.789],[736,13.15],[777,10.43],[797,13.6],[855,9.54],[895,9.91],
 // Young curb tree at 277 and the larger tree just west of 287.
 [967.29,6.9,6.89],[979.44,15.74],[1004.8,16.821,6.97],[1025,14.66],[1079,17.1],[1119,14.23],[1158,12.34],
 [1175.67,15.35],[1196.44,16.6],[1226,13.21],[1242,14.46],[1256.7,8.87],[1267,17.33],
 [1328.44,13.13],[1388.2,14.32],[1414.25,16.09],[1443.63,12.89],[1504.27,16.2]
];
function planting(g){
 for(const [s,trees] of [[-1,north],[1,south]]){
  for(const [x,h,setback,tint] of trees){
   const z=setback??s*(curbAt(x)+(x>896?.999:.891));
   if(!clear(g,x,z,.63))continue;
   g.tree(x,z,h,x>907?1.15:.91,tint);
   if(!g.trunks.some(([u,v])=>u===x&&v===z)){
    g.trunks.push([x,z,.018*h]);g.at();g.shadow(x,.16,z,h*.345,h*.265);g.shadow(x,.165,z,1.51,1.48)
   }
   g.at(x,z,.0346*s*(x>237.74&&x<310?1:0));
   g.floor(0,.155,0,2.46,1.242,x<905?0x6e5948:0x647348,'concrete',1.64,.863);
   if(x<903){
    for(const side of [-1,1]){
     g.box(side*1.218,.154,0,.043,.042,1.226,0xada49b);
     g.box(0,.154,side*.604,2.432,.042,.039,0xada49b)
    }
   }
   if(x%3===0||x<245&&x>35||tint){
    const tint=x%2?0x839c5b:0x74884d;
    for(const i of [-2,-1,1,2])g.plant(x+.446*i,z+.127*sin(i+x),.296,.314,tint,5)
   }
  }
 }
 g.at()
}

function faces(g,p){
 const {at,wall,box,pole,floor,shadow,streetAsset,rnd}=g;
 const ink=0x283b37;
 // Iron wastebaskets, bench ends, bicycle hoops and the bus stop pairs.
 for(const [key,x,s=-1,r=.29] of [
  ['litter',21],['bench',27,-1,.78],['bench',76,-1,.8],['bike',89,-1,.46],
  ['bench',101,-1,.78],['litter',117.31],['litter',147.83],['bench',153.21,-1,.84],
  ['bike',166.22,-1,.47],['bike',177.05,-1,.47],['bench',184.24,-1,.86],
  ['bike',207.24,-1,.48],['litter',210.1],['litter',210.97],['hydrant',251],
  ['bench',268.93,-1,.76],['litter',351.07],['bike',443.23,-1,.486],
  ['litter',481.17],['hydrant',510.16],['bike',535.25,-1,.486],['litter',602.18],
  ['bike',670.14,-1,.477],['litter',724.832],['bench',741.38,-1,.81],['bike',751.27,-1,.46],
  ['bike',789.21,-1,.483],['litter',810.67],['litter',832.1],
  ['bench',1093.61,-1,.81],['litter',1092.05],['bench',1234.02,-1,.81],['litter',1232.56],
  ['hydrant',138,1],['litter',207,1],['hydrant',360.54,1],['litter',522.35,1],
  ['hydrant',739.68,1],['bike',760.01,1,.43],['bike',808.36,1,.427],['litter',810.6,1],
  ['bench',637.614,1,.81],['litter',989.53,1],['bench',1338.33,-1,.819],
  ['bench',937.44,1,.81],['litter',938.88,1]
 ]){
  const z=s*(curbAt(x)+.787);
  if(clear(g,x,z,r*.94))streetAsset(key,x,z,key==='bike'?PI*.485:s===-1?0:PI,r)
 }
 // Two benches face the storefronts. Leave room to pass the stair
 // to the east of the retaining wall and between the benches and shops.
 for(const x of [719.486,723.14])streetAsset('bench',x,-7.062,PI,.78);
 // Tilt-top mailboxes by Moore and east of Harrison.
 for(const [x,c,d=-1] of [[410.8,0x305446],[474.17,0x244b73],[1356.7,0x294e77,1]]){
  const z=d*(curbAt(x)+.816);
  at(x,z,d>0?PI:0);
  for(const a of [-1,1])for(const b of [-1,1])box(a*.28,.143,b*.197,.049,.45,.054,iron);
  box(0,.412,0,.678,.782,.513,c);
  let last=[-.256,1.193];
  for(let i=1;i<=9;i++){
   const t=PI*i/9;const next=[-.256*cos(t),1.193+.233*sin(t)];
   g.quad(g.xyz(-.339,last[1],last[0]),g.xyz(.339,last[1],last[0]),
    g.xyz(.339,next[1],next[0]),g.xyz(-.339,next[1],next[0]),c);
   for(const s of [-1,1]){
    const o=g.xyz(s*.339,1.189,0);
    g.quad(o,g.xyz(s*.339,last[1],last[0]),g.xyz(s*.339,next[1],next[0]),o,c)
   }
   last=next
  }
  box(0,1.147,.256,.549,.085,.077,0x232926);wall(0,.712,.26,.372,.228,0xefe9da);
  shadow(0,.159,0,1.32,1.087);g.trunks.push([x,z,.334])
 }
 // The two June views from 158 and 160 put the notice pillar in front
 // of the cinema's right jamb. The notices themselves are illustrative.
 const k=p.plate('bulletins',256,512,(c,w,h)=>{
  c.fillStyle='#285783';c.fillRect(0,0,w,h);
  for(let j=0;j<9;j++){
   const x=9+(j%2)*105+rnd()*24,y=38+Math.floor(j/2)*75+rnd()*40;
   const w=j<4?92:57;
   c.save();c.translate(x,y);c.rotate(.23*sin(j*4.23));
   c.fillStyle=['#f6ddbd','#f7f5e8','#9cb8dc','#e4e3d7'][j%4];c.fillRect(0,0,w,w*1.26);
   c.fillStyle=j%3?'#233d62':'#ac613e';c.fillRect(5,9,w-10,j<4?52:11);
   for(let i=0;i<6;i++)c.fillRect(7,(j<4?67:25)+i*6,w*(.43+rnd()*.37),3);
   c.restore()
  }
 });
 const x=220.59,z=-12.108;
 g.level(x,z,()=>{
  at(x,z);
  pole(0,.125,0,.856,.132,0x7e7159,.856,8);
  pole(0,2.24,0,.87,.071,0xa05138,.87,8);
  pole(0,2.31,0,.877,.091,0xf5edda,.877,8);
  pole(0,2.4,0,1.411,.081,0xf5edda,1.411,8);
  pole(0,2.48,0,1.402,.749,0x749786,.035,8);
  for(let j=0;j<8;j++){
   at(x,z,(j+.5)*PI/4);
   wall(0,.251,.779,.647,1.997,0xffffff,k);
   box(.318,.248,.777,.041,2.006,.045,0x214875);
   at(x,z,j*PI/4);
   p.tube([0,2.487,1.402],[0,3.245,.02],.018,ink,4);
   at(x,z,(j+.5)*PI/4);
   p.tube([0,2.487,1.297],[0,3.245,.02],.012,0x93b7a8,4)
  }
 });
 g.trunks.push([x,z,.842]);at();shadow(x,.156,z,3.456,2.94);
 p.standard(218.58,-8.965,PI/2,p.parking,.344,.528,2.64);
 at();floor(217.23,.156,-9.21,2.224,1.099,0x705c47);
 for(const u of [106,123,172.04,188.42,198.31,266.91,395.66,429.77,669.45,731.23,857.11]){
  const v=-curbAt(u)-.923;
  if(!clear(g,u,v,1.074))continue;
  at(u,v);floor(0,.156,0,2.314,1.236,0x6c5b48);
  for(let j=-2;j<3;j++)g.plant(u+j*.419,v,.373,.374,j%2?0x869957:0x67824d,6)
 }
 at()
}

function lighting(g,p){
 const northCurved=[-409.31,-376.48,-337.51,87.47,118.18,159.16,null,293.49,336.15,421.84,482.54,519.13,
                    568.86,629.11,666.19,723.879,763.72,802.92,848.9,896.75,944.04,1011.3,1069.45,1132.77,1199.71,1265.48];
 const southCurved=[-397,-388.13,-327.14,71.85,111.09,156.15,208.18,278.13,313.26,
   345.05,385.31,429.89,468.11,504.45,546.68,589.3,640.93,685.55,719.01,754.62,
   787.84,844.89,871.83,924.18,952.56,1001.4,1050.31,1101.42,1155.57,1219.84,1276.51];
 for(const [s,list] of [[-1,northCurved],[1,southCurved]]){
  for(const [i,x] of list.entries()){
   if(x===null)continue; // The lamp at the cinema is part of the traffic signal.
   const z=s*(curbAt(x)+.567);
   if(clear(g,x,z,.593)&&!junctions.some(([c,n,t])=>(s<0?n:t)>0&&abs(x-c)<(s<0?n:t)/2+1.848)){
    if(x===723.879){
     g.at(x,z);g.pole(0,.113,0,.129,7.289,0x7b6d5f,.097,8);
     p.tube([0,6.722,0],[0,7.835,1.643],.044,silver,6);
     p.tube([0,7.835,1.643],[0,7.996,2.416],.044,silver,6);
     g.box(0,7.893,2.414,.323,.143,.783,silver);
     g.box(0,7.832,2.414,.287,.071,.644,0xffefd3);
     g.trunks.push([x,z,.133])
    }else p.curvedLamp(x,z,i,x>-315&&x<496)
   }
  }
 }
 for(const x of [-341.11,-325,-309.78,19.33,62.37,138.34,164.64,180.45,203.85,267.91,301.19,
                 321.55,358.77,393.99,440.15,467.85,506.01,615.91,639.31,678,739.36,785.41,825,882,1038.12,1156.17,1259.2]){
  const z=-curbAt(x)-.621;
  if(!clear(g,x,z,.487))continue;
  g.lamp(x,z);
  if(x>0&&x<550){
   g.at(x,z);
   for(const j of [-1,1]){
    const u=j*.642;
    p.tube([0,3.19,0],[u,3.19,0],.024,iron,5);
    for(const d of [-1,1])p.tube([u,3.19,0],[u+d*.242,2.878,0],.011,iron,4);
    g.pole(u,2.64,0,.167,.226,0x6f453a,.296,7);
    g.plant(x+u,z,2.923,.284,0xa7ac68,5);
    for(let i=0;i<9;i++)g.pole(u+.263*sin(i*2.39),2.86+.066*sin(i),.263*cos(i*2.39),.051,.061,i%3?0xc24c6c:0xf5d1bd,.07,5)
   }
  }
 }
 g.at()
}
export function nassauFurniture(g,p){
 planting(g);
 lighting(g,p);
 faces(g,p);
 parking(g,p);
 g.at()
}
