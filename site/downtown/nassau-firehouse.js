// Princeton Fire Department and the Community Park South frontage.
// The positions of the four apparatus doors, tower and flag are checked
// from Witherspoon. See evidence/central-witherspoon.md.
import {walk} from './nassau-boundaries.js';
import {flag} from './nassau-henry.js';
import {yardTools} from './nassau-yards.js';

const {PI}=Math;
const white=0xf6f1e7,dark=0x262a2e,silver=0xb6b4a9;
const red=0x953526,brick=0xdca17f,cream=0xe4d6b9;
const glass='Apparatus bay glazing';

// Both fire and rescue doors have a gridded section. This small
// sheet is shared between them and the glazing in the entry tower.
function makeGlass(g){
 g.canvas(glass,296,176,c=>{
   const sky=c.createLinearGradient(0,0,0,176);
   sky.addColorStop(0,'#262729');sky.addColorStop(.213,'#48575c');
   sky.addColorStop(.56,'#6f7f85');sky.addColorStop(.653,'#838b89');
   sky.addColorStop(1,'#283235');
   c.fillStyle=sky;c.fillRect(0,0,296,176);
   for(let i=0;i<18;i++){
     const y=66+8*Math.cos(13.74*i)+12*Math.sin(i);
     c.fillStyle=i%4?'#1f2a227d':'#1e2c24a7';
     c.fillRect(i*16.49,y,16.53,176-y)
   }
   c.fillStyle='#89989536';c.beginPath();c.moveTo(0,44);c.lineTo(296,0);
   c.lineTo(296,52);c.lineTo(0,87);c.fill();
   c.fillStyle='#cbc3a73b';c.fillRect(11,24,83,3);c.fillRect(175,24,82,3)
 })
}

export function apparatusDoor(g,x,w,h,{color=0xe1e0db,bottom=1.126,top=3.183,
    cols=5,rows=3,frame=0x696966,z=.128}={}){
 const {wall}=g;
 wall(x,0,z-.043,w+.162,h+.022,dark);
 wall(x,0,z,w,h-.042,color);
 for(const y of [.23,.54,.87,3.369,3.771,4.084]){
   if(y<bottom||y>top&&y<h-.09)wall(x,y,z+.019,w-.18,.03,frame)
 }
 wall(x,bottom,z+.024,w-.234,top-bottom,0xc7cacb,glass);
 const pitch=(w-.234)/cols;
 for(let i=0;i<=cols;i++)wall(x+(i-cols/2)*pitch,bottom-.017,z+.061,.062,top-bottom+.066,color);
 for(let j=0;j<=rows;j++){
   const y=bottom+j*(top-bottom)/rows;
   wall(x,y-.026,z+.067,w-.22,.063,color)
 }
 wall(x,h-.114,z+.037,w+.035,.08,frame)
}

export function firehouse(g){
 makeGlass(g);
 (g.level||((x,z,fn)=>fn()))(60.618,-1215.563,()=>station(g));
 stationApron(g);
 parkWalk(g);
 parkEdge(g);
 g.at()
}

function station(g){
 const {at,xyz,body,box,wall,text}=g;
 const x=60.618,z=-1215.563,a=-PI/2-.042,w=25.78,d=25.571;
 at(x,z,a);
 body(w,d,7.889,brick,'redbrick');
 box(0,7.793,-d/2,w+.162,.177,d+.287,0x615955);
 box(0,7.62,.08,w+.24,.15,.26,cream);
 box(0,6.399,.078,w+.173,.159,.255,cream);
 box(0,4.395,.062,w+.148,.134,.247,0xbd957d);
 // The open second bay and engine are a June scene detail.
 const centers=[-6.41,-.936,4.478,9.884],span=4.514;
 for(const [j,u] of centers.entries()){
   for(const s of [-1,1]){
     box(u+s*(span/2+.114),0,.103,.23,4.313,.254,0xbdb2a1);
     wall(u+s*(span/2+.142),4.004,.236,.187,.177,0x72463b)
   }
   // Apparatus bay overhead downlight and red warning beacon above each bay.
   box(u,4.28,.36,.06,.05,.38,dark);
   g.pole(u,4.16,.52,.13,.09,dark,.04,8);
   g.pole(u,4.13,.52,.08,.03,0xffe6b2,.08,6);
   if(j===1)engine(g,u,span);
   else apparatusDoor(g,u,span,4.123);
   g.landmarks['fireDoor'+j+'Left']=xyz(u-span/2,4.123,.139);
   g.landmarks['fireDoor'+j+'Right']=xyz(u+span/2,.115,.139)
 }
 // Illuminated safety beacons between bays.
 for(const px of [-3.67,1.77,7.18]){
   box(px,3.62,.16,.14,.24,.14,dark);
   wall(px,3.67,.24,.09,.12,0xd83428)
 }
 text('P R I N C E T O N   F I R E   D E P A R T M E N T',1.593,5.024,.142,20.866,.927,white,'500 96px Arial');
 for(const [j,t] of ['PRINCETON ENGINE CO. NO. 1','PRINCETON HOOK AND LADDER CO.','MERCER ENGINE CO. NO. 3'].entries())
   text(t,(j-1)*6.893+1.617,4.642,.137,5.991,.301,white);
 g.landmarks.fireHouseTitle=xyz(1.593,5.506,.14);
 g.landmarks.fireHouseBand=xyz(1.72,6.47,.188);
 g.addShop('Princeton Fire Department','363 Witherspoon St',-12.464,12.416,.255);
 g.directory.at(-1).view=[39.976,-1215.456,-PI/2,.075];
 for(const side of [-1,1]){
   at(x,z,a);
   const [p,,q]=xyz(side*w/2,0,-d/2);
   at(p,q,a+side*PI/2);
   wall(0,6.399,.034,d,.158,cream);
   if(side>0)for(const y of [1.734,4.589])g.windowsInRow(0,d,y,1.294,6,2,{inset:2.066})
 }
 at(x,z,a);
 const [u,,v]=xyz(0,0,-d);
 at(u,v,a+PI);
 for(let i=0;i<4;i++)apparatusDoor(g,(i-1.5)*5.37,4.419,4.369);
 // A recessed return joins the entry side to the short north wing.
 const A=65.953,B=-1231.544;
 at(A,B,a);
 body(7.239,20.932,8.107,brick,'redbrick');
 box(0,8.002,-10.437,7.491,.14,21.12,0x666567);
 for(const y of [1.134,4.781])g.windowsInRow(0,6.422,y,1.682,3,3);
 const [i,,j]=xyz(-3.619,0,-10.479);
 at(i,j,a-PI/2);
 for(const y of [1.252,4.682])g.windowsInRow(0,20.767,y,1.589,5,2);
 // A projecting masonry tower frames the narrow vertical glass strip.
 at(59.489,-1227.187,a);
 body(5.263,5.419,9.233,0xba7c60,'redbrick');
 box(0,9.141,-2.73,5.496,.191,5.689,0x594e46);
 box(.127,2.474,.136,2.489,4.529,.276,white);
 wall(.117,2.563,.287,2.278,4.236,0xb9c5cc,glass);
 for(const f of [-.391,.611])wall(f,2.557,.312,.075,4.288,white);
 for(const y of [3.607,4.673,5.742])wall(.119,y,.316,2.28,.081,white);
 wall(.121,0,.075,2.269,2.493,dark);
 for(const s of [-1,1])wall(.121+.529*s,.527,.114,.891,1.868,0xc5c7ba,glass);
 box(.131,2.442,.512,2.635,.163,1.187,cream);
 for(const s of [-1,1])wall(2.473*s,0,.031,.113,9.164,0x663928);
 g.landmarks.fireTowerLeft=xyz(-2.628,8.928,.04);
 g.landmarks.fireTowerGlass=xyz(.122,6.798,.324);
}

function stationApron(g){
 const {at,xyz}=g;
 const x=60.618,z=-1215.563,a=-PI/2-.042;
 at(53.381,-1210.376,a);
 g.pole(0,.068,0,.063,10.334,0xbeb9ab,.033,7);
 g.pole(0,10.36,0,.086,.149,0xba9553,.04,7);
 flag(g,[0,.077,0],[0,10.291,0],[2.113,-.794,.663],.138);
 g.landmarks.fireFlag=xyz(0,10.471,0);
 const {paving}=yardTools(g);
 paving(46.897,-1238.176,66.023,-1224.324);
 paving(61.11,-1238.471,90.216,-1234.844);
 at(x,z,a);
 g.floor(1.489,.094,7.004,22.036,14.534,0xd7d4ca,'concrete',7.226,4.765);
 for(let j=0;j<5;j++)g.floor(-9.021+j*5.419,.098,6.985,.033,14.463,0x928c83);
 for(const v of [4.845,9.811])g.floor(1.494,.098,v,21.826,.041,0x928c83);
 g.path([[46.466,-1227.089],[59.461,-1227.141]],2.089,{height:.119,color:0xd8cfc2});
 at();
 g.floor(48.65,.121,-1202.887,1.233,1.179,0xbcbdb8,'concrete');
 g.streetAsset('hydrant',48.65,-1202.887,.01,.318);
 g.landmarks.fireHydrant=[48.65,.814,-1202.887]
}

function engine(g,u,w){
 const {wall,box}=g;
 wall(u,.073,.073,w,4.096,0x1d2222);
 for(const s of [-1,1]){
   wall(u+1.373*s,.126,.088,.335,.909,0x121516);
   wall(u+1.592*s,1.849,.155,.163,.487,0x5d6261)
 }
 box(u,.527,.173,2.939,2.251,.153,red);
 wall(u,1.581,.26,2.813,1.111,dark);
 wall(u,1.665,.267,2.704,.931,0xb0c4c4,glass);
 wall(u,1.625,.279,.063,1.005,red);
 wall(u,1.318,.266,2.868,.114,white);
 wall(u,.808,.273,1.396,.651,dark);
 for(let i=0;i<8;i++)wall(u,.823+i*.089,.28,1.45,.026,silver);
 for(const s of [-1,1])for(const [j,color] of [[0,cream],[1,0xc97a3b]]){
   wall(u+s*(.877+.243*j),.929,.265,.191,.201,color);
   wall(u+s*(.364+.477*j),2.796,.209,.396,.124,j?0xbf3732:white)
 }
 box(u,.469,.254,3.056,.229,.204,silver)
}

function parkWalk(g){
 // Reach the park from the school crossing. Use the driveway between
 // sidewalk ends at both mouths of the parking lot.
 const tone=0xddd5c2;
 // Keep a thin asphalt strip across each drive so the crossing remains
 // supported even if the lower-detail parking mesh is absent.
 walk(g,[[25.724,-1155.459],[26.047,-1160.505]],1.936,.048,0xadaeac,'asphalt',3.891);
 walk(g,[[32.27,-1234.037],[32.35,-1238.945]],1.936,.048,0xadaeac,'asphalt',3.891);
 g.at(32.31,-1236.37,-.018);
 for(let j=0;j<6;j++)g.floor(0,.054,.75*(j-2.5),1.835,.309,0xeee8db);
 g.at();
 walk(g,[[25.427,-1148.461],[25.61,-1153.8],[25.742,-1155.613]],1.936,.075,tone);
 walk(g,[[26.035,-1160.376],[26.15,-1162.24],[28.24,-1227.94],
   [32.23,-1230.31],[32.25,-1231.77],[32.269,-1234.126]],1.936,.075,tone);
 walk(g,[[32.349,-1238.779],[32.39,-1241.62],[30.59,-1243.79],
   [29.8,-1246.82],[30.92,-1255.17],[35.04,-1255.02],[37.22,-1254.945]],1.936,.075,tone);
 g.at()
}

export function parkBin(g,x,z){
 const green=0x34634d;
 g.at(x,z,PI/2);
 g.pole(0,.071,0,.391,.943,green,.424,9);
 g.pole(0,1.01,0,.465,.081,0x295338,.456,9);
 g.pole(0,1.089,0,.446,.14,green,.269,9);
 g.pole(0,1.231,0,.243,.01,0x14221d,.24,8);
 g.trunks.push([x,z,.359]);
 g.at()
}

function parkEdge(g){
 const {box,wall,at}=g;
 // The parking stalls come from the landscape layer. Put the chargers
 // and racks behind the path, clear of its narrower curved reach.
 const amber=0xfac537;
 for(const [i,x,z] of [[0,24.533,-1207.977],[1,24.714,-1213.011],[2,24.884,-1217.77]]){
   at(x,z,PI/2-.034);
   box(0,.015,0,1.892,.074,.823,0xbbb9ac);
   box(0,.089,0,.294,1.787,.227,0x465255);
   wall(0,.59,.124,.251,1.112,0xb7bfba);
   wall(0,1.382,.137,.217,.219,dark);
   wall(0,1.258,.137,.217,.044,0x73b457);
   for(const s of [-1,1]){
     g.pole(.645*s,.091,0,.074,.823,amber,.071,5);
     g.pole(.645*s,.916,0,.074,.052,amber,.029,5);
     let [u,v]=[.133*s,1.718];
     for(const [t,y] of [[.309,1.513],[.388,.563],[.266,.337],[.128,.693]]){
       g.stroke(u,v,t*s,y,.01,.046,0x212523);
       u=t*s;v=y
     }
   }
   g.landmarks['parkCharger'+i]=[x,.114,z]
 }
 // Five inverted U stands, seen edge on from the center of the street.
 for(let i=0;i<5;i++){
   const x=26.493+.03*i,z=-1224.995-1.02*i;
   at(x,z,.066);
   for(const s of [-1,1]){
     g.pole(.322*s,.049,0,.031,.814,dark,.033,5);
     g.stroke(.331*s,.827,.239*s,.95,0,.069,dark)
   }
   box(0,.908,0,.509,.064,.066,dark);
   g.landmarks['parkRack'+i]=[x,.047,z]
 }
 const center=[26.26,-1222.618];
 parkBin(g,...center);
 g.landmarks.parkBin=[center[0],.069,center[1]];
 // Irregular low growth along the depression between sidewalk and lot.
 const line=[[22.345,-1163.342],[23.619,-1175.147],[24.636,-1191.42],[24.893,-1203.662]];
 g.path(line,2.221,{height:.014,color:0x878d68,key:'grass',scale:2.183});
 for(let i=0;i<32;i++){
   const x=23.026+i*.064+.723*Math.cos(i*1.963);
   const z=-1164.325-i*1.238+.392*Math.cos(i);
   g.plant(x,z,.34+.17*Math.cos(i*.844),.706+.221*Math.cos(i*.571),i%4?0x9da05c:0xb8987b,4)
 }
 at()
}
