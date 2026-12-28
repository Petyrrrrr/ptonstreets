// Former school, now the Lewis Center for the Arts at 185 Nassau.
// The two hipped roofs, cupola and raised front portico are conspicuous
// between the trees. See evidence/central-campus.md for dimensions.
import {stairs} from './nassau-stoops.js';
import {bends,walk} from './nassau-boundaries.js';

const {PI,sin,cos}=Math;
const stone=0xe0b89a,brick=0xe0aa8c,base=0xa8917c;
const trim=0xe2d2b4,cream=0xf3e6cf,slate=0x666263,iron=0x35433d;
const oldX=399.38,oldZ=28.666,portal=443.8;

export function arts185(g){
 // Repeat individual glazed units within each bank. The horizontal
 // muntins remain aligned across openings of different widths.
 const sash=g.canvas('Nassau school sash',144,384,c=>{
   const rect=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
   const glass=c.createLinearGradient(0,0,18,384);
   glass.addColorStop(0,'#3b423e');glass.addColorStop(.36,'#849690');
   glass.addColorStop(.51,'#758985');glass.addColorStop(.54,'#596661');
   glass.addColorStop(1,'#353a39');
   rect(0,0,144,384,'#242c27');rect(7,7,130,370,'#43594c');
   rect(15,13,114,358,glass);
   for(let j=0;j<2;j++){
     rect(15+(j+1)*38-1.67,13,3.33,358,'#344635');
     rect(15+(j+1)*38+1.66,13,1.1,358,'#92a292')
   }
   for(let j=1;j<7;j++){
     const y=13+358*j/7,h=j===4?10:4;
     rect(15,y-h/2,114,h,'#334634');rect(15,y+h/2,114,1.6,'#768777')
   }
   rect(5,375,134,4,'#94a28e')
 });
 g.level(oldX,oldZ,()=>westWing(g,sash));
 // The basement extends beneath the lawn. Set the main entry at the
 // streetward foot of its broad flight so the bottom tread meets the path.
 g.level(portal,24.124,()=>highWing(g,sash));
 garden(g);
 g.at()
}

function bank(g,x,w,n,sash,{low=false,basement=true,side=false}={}){
 const {wall,box}=g;
 const floors=low?[[1.233,3.277],[5.679,3.263]]:[[3.071,3.317],[7.722,3.406]];
 if(basement)floors.push([.338,1.357]);
 for(const [y,h] of floors){
   const small=y<1.1;
   wall(x,y-.107,small?.091:.029,w+.263,h+.194,0x6b5847);
   wall(x,y,small?.124:.055,w,h,small?0xcccac5:0xffffff,sash,n,1,.968);
   if(!side){
     box(x,y-.141,.116,w+.403,.161,.352,small?base:trim);
     if(!small){
       wall(x,y+h,.092,w+.343,.212,trim);
       for(const s of [-1,1])wall(x+s*(w/2+.126),y,.068,.133,h,0xb0967d)
     }
   }else wall(x,y-.119,.127,w+.373,.128,trim)
 }
}

// The long frontage has a slightly projecting basement and a thin
// pale belt across the tops of the lower windows.
function bands(g,w,h,low=false){
 const {box}=g,lower=low?.895:2.119;
 box(0,-.041,.019,w+.033,lower+.013,.113,base,g.ashlar,3.384);
 box(0,lower-.116,.061,w+.163,.201,.339,trim);
 box(0,h-.711,.044,w+.184,.152,.287,trim);
 box(0,h-.263,.199,w+.435,.131,.462,0x9b8877);
 box(0,h-.148,.171,w+.662,.181,.684,cream)
}

function pediment(g,x,y,z,w,h,run,color=cream){
 const {xyz,quad,box,stroke}=g;
 const a=w/2;
 const p=(t,v,d=0)=>xyz(x+t,y+v,z+d);
 box(x,y-.131,z-.187,w+.254,.221,.705,color);
 quad(p(-a,0),p(a,0),p(0,h),p(0,h),0xc6b598);
 for(const s of [-1,1]){
   const u=s*(a+.219);
   quad(p(u,0,.153),p(0,h+.061,.153),p(0,h+.061,-run),p(u,0,-run),slate);
   stroke(x+u,y,x,y+h+.061,z+.178,.243,color);
   stroke(x+u*.827,y+.111,x,y+h-.189,z+.04,.084,trim)
 }
}

function westWing(g,sash){
 const {at,body,box,wall,roof,light}=g;
 const w=27.125,d=15.915,h=10.343;
 at(oldX,oldZ,PI);
 body(w,d,h,stone,g.ashlar,{scale:3.57});
 bands(g,w,h,true);
 for(const t of [-8.695,0,8.695]){
   bank(g,t,5.762,4,sash,{low:true,basement:false});
   for(const s of [-1,1]){
     const u=t+s*3.223;
     wall(u,1.193,.078,.474,8.041,0xe3c5a0,g.ashlar,.142,2.379);
     box(u,9.168,.102,.645,.231,.367,trim)
   }
 }
 roof(0,-d/2,w+.477,d+.446,h,2.531,slate);
 pediment(g,0,h+.026,.398,7.596,1.759,5.563);
 // The cupola is a separate small lantern at the center of the ridge.
 at(399.475,37.011);
 box(0,12.048,0,2.917,1.546,2.917,cream);
 for(const y of [13.461,15.907])box(0,y,0,3.149,.207,3.149,0xede4d4);
 box(0,13.561,0,2.618,2.476,2.618,0xf6f0dc);
 for(let i=0;i<4;i++){
   at(399.475,37.011,i*PI/2);
   for(const s of [-1,1]){
     const u=s*.463;
     wall(u,13.884,1.345,.628,1.558,0x565950);
     for(let j=0;j<7;j++)wall(u,13.934+j*.21,1.372,.628,.058,0xc8c5b7)
   }
   for(const s of [-1,1])box(s*1.135,13.556,1.322,.242,2.385,.132,cream);
   g.quad(g.xyz(-1.609,16.086,1.609),g.xyz(1.609,16.086,1.609),
     g.xyz(0,17.103,0),g.xyz(0,17.103,0),0x838981)
 }
 g.pole(0,17.028,0,.113,.583,cream,.031,7);
 g.landmarks.artsCupola=[399.475,17.103,37.011];
 // Side elevation to the walk behind the picnic tables.
 for(const s of [-1,1]){
   at(oldX-s*w/2,oldZ+d/2,PI+s*PI/2);
   bands(g,d-.019,h-.017,true);
   for(const t of [-3.647,3.647])
     bank(g,t,4.196,3,sash,{low:true,basement:false,side:true})
 }
 // Lower roof and recessed link between the two school buildings.
 g.level(417.364,38.511,()=>{
   at(417.364,38.511,PI);
   body(9.476,15.546,7.122,brick,'redbrick');
   box(0,7.044,-7.762,9.748,.177,15.773,0x776c5e);
   g.entry(0,2.487,3.018,iron,{doors:2,z:.114,tint:0xbac8c3});
   for(const s of [-1,1])for(const y of [1.167,4.457])light(s*2.981,y,1.496,1.834,5);
 });
 at(402.351,43.774,PI);
 body(19.668,23.415,10.021,stone,g.ashlar,{scale:3.45});
 roof(0,-11.666,19.795,23.568,10.003,2.508,slate);
 at(392.517,55.478,-PI/2);
 for(const y of [1.273,5.567])g.windowsInRow(0,23.412,y,3.119,6,5)
}

function highWing(g,sash){
 const {at,body,box,wall,roof}=g,h=12.294,d=23.634;
 const c=442.985,w=43.778;
 at(c,30.519,PI);
 body(w,d,h,stone,g.ashlar,{scale:3.565});
 roof(0,-d/2,w+.636,d+.472,h,4.143,slate);
 at(portal,30.519,PI);
 bands(g,24.998,h);
 for(const s of [-1,1]){
   for(const t of [5.981,9.766])bank(g,s*t,2.905,2,sash);
   pediment(g,s*8.267,h-.032,-2.876,4.047,2.276,4.517);
   box(s*8.267,12.118,-3.991,3.571,1.139,2.043,0xae8a70,g.ashlar,3.66);
   wall(s*8.267,12.348,-2.962,1.991,.581,iron);
   // Two higher projections behind the roof, visible above the ridge.
   box(s*8.362,15.506,-11.019,3.611,3.327,3.813,0x977766,g.ashlar,3.416);
   box(s*8.362,18.705,-11.019,3.864,.282,4.049,0x998d7e)
 }
 portico(g);
 // The end bays stand forward of the rest of the facade.
 for(const [x,z,width] of [[426.107,27.581,10.147],[460.56,27.821,8.628]]){
   at(x,z,PI);
   body(width,7.583,h+.042,stone,g.ashlar,{scale:3.565});
   bands(g,width,h+.042);
   bank(g,0,width*.633,4,sash);
   pediment(g,0,h+.139,.319,width+.276,1.971,10.397);
   for(const s of [-1,1]){
     const u=s*(width/2-.284);
     wall(u,2.273,.099,.448,9.374,0xd8c0a3,g.ashlar,.148,2.522);
     box(u,11.323,.174,.547,.403,.376,trim)
   }
 }
 at(464.875,40.973,PI/2);
 bands(g,26.158,h-.017);
 for(const t of [-9.036,-3.085,3.085,9.036])bank(g,t,4.068,3,sash,{side:true});
 at(421.093,40.941,-PI/2);
 for(const t of [-9.036,-3.085])bank(g,t,4.068,3,sash,{side:true});
 at(421.093,34.288,-PI/2);
 g.entry(0,2.317,2.896,iron,{doors:2,z:.134,tint:0xc0c3bd});
 // The theater and studio wing to the rear has a substantially lower roof.
 at(445.517,53.763,PI);
 body(42.896,16.826,4.364,brick,'redbrick');
 box(0,4.288,-8.391,43.137,.157,17.14,0x888478);
 box(0,4.396,-8.391,21.352,.643,16.983,0x8c8882);
 box(-2.034,4.741,-8.391,6.953,1.775,15.664,0x8a8883)
}

function portico(g){
 const {wall,box,pole,xyz}=g;
 const width=7.752,deck=2.069,d=1.817;
 // Central raised entry. The four limestone shafts extend through
 // both storeys, with the outer pair set against the wall.
 box(0,0,d/2,width+.731,deck-.062,d,base,g.ashlar,2.55);
 box(0,deck-.115,d/2,width+.83,.149,d+.166,trim);
 stairs(g,0,deck,d,width,12,4.578,{landing:0,rail:iron,tint:0xc9bca8});
 for(const s of [-1,1]){
   const u=s*(width/2+.144);
   for(let i=0;i<3;i++){
     const v=d+.758+i*1.526,y=deck+.273-i*.613;
     box(u,0,v,.492,y,1.558,base,g.ashlar,2.265);
     box(u,y-.112,v,.571,.164,1.618,trim)
   }
   const a=s*4.026,b=s*2.459;
   g.landmarks[s>0?'artsEastShaft':'artsWestShaft']=xyz(b,6.264,.362);
   box(a,deck,.133,.733,9.491,.343,trim);
   wall(a,deck+.341,.333,.524,8.803,cream);
   pole(b,deck+.481,.362,.413,8.658,cream,.357,10);
   for(const x of [a,b]){
     box(x,deck-.091,.352,.913,.469,.918,trim);
     box(x,deck+.324,.352,.991,.188,.952,cream);
     box(x,11.148,.352,.841,.277,.803,trim);
     box(x,11.372,.352,1.057,.213,.989,cream)
   }
   const x=s*3.247;
   for(const y of [3.141,7.722])g.light(x,y,.822,3.05,5,.123)
 }
 box(0,11.557,.322,9.106,.628,.887,trim);
 box(0,12.04,.367,9.418,.191,1.026,cream);
 // The entrance and its upper window sit deeper than the columns.
 box(0,deck,.114,2.622,3.022,.277,cream);
 for(const s of [-1,1]){
   const u=s*.564;
   wall(u,deck+.052,.271,1.079,2.574,0x5c6564);
   g.picture(u,deck+.782,.281,.889,1.674,0xbcbab3,'glazing',1,.623);
   for(const t of [-1,1])wall(u+t*.139,deck+.198,.298,.227,.421,0x414744);
   box(s*.158,deck+.857,.346,.062,.66,.091,0xc5b484)
 }
 wall(0,deck+2.695,.281,2.224,.242,iron);
 g.text('185',0,deck+2.698,.29,.453,.236,cream,'600 96px Georgia');
 pediment(g,0,deck+3.223,.436,3.171,.674,.568);
 wall(0,7.487,.094,2.769,3.603,trim);
 for(const s of [-1,1])g.light(.599*s,7.657,1.151,3.238,5,.132);
 box(0,7.416,.144,2.871,.222,.419,cream);
 g.landmarks.artsDoor=xyz(0,deck+2.858,.298);
 g.landmarks.artsStair=xyz(0,.298,d+4.578);
 g.addShop('Lewis Center for the Arts',185,-4.226,4.226,d+4.578);
 g.directory.at(-1).view=[439.39,4.411,-2.965,.208]
}

function garden(g){
 const {at,box,tree,trunks,solids,path}=g;
 at();
 const paving=0xd6d3c9,grey=0xbeb9af;
 const x0=416.566,z0=19.387,rx=4.885,rz=7.085;
 const ring=Array.from({length:25},(_,i)=>[x0+rx*sin(i*PI/12),z0-rz*cos(i*PI/12)]);
 walk(g,ring,3.133,.122,paving);
 walk(g,bends([[379.75,21.53],[386.1,24.5],[392,23.94],[394.73,18.59],
       [398.24,17.56],[402.72,20.8],[405.91,24.42],ring[18]]),3.136,.102,paving);
 walk(g,bends([ring[6],[426.63,18.33],[430.75,21.55],[434.44,23.94],
       [438.97,21.61],[443.78,18.14],[450.38,17.77],[466.74,18.09]]),
       3.172,.099,0xbab6af,'asphalt',3.931);
 walk(g,bends([ring[12],[417.43,34.66],[420.754,34.398]]),2.492,.092,grey);
 path([[420.547,34.418],[421.39,34.35]],2.486,{height:.088,color:grey});
 walk(g,[[466.246,9.231],[466.74,18.09],[467.15,26.422]],2.418,.084,grey);
 path([[467.091,26.121],[469.15,62.11],[469.35,68.34],[468.51,72.31],[466.67,74.57]],2.384,{height:.073});
 path([[380.34,29.775],[380.74,33.76],[381.85,57.86],[381.89,62.12]],3.261,{height:.082});
 // The former route from Nassau toward the columned doorway is
 // closed at the street. Approach the base of the steps from the loop.
 walk(g,[[443.78,18.14],[443.797,22.731]],2.901,.114,paving);
 g.apron(439.448,22.371,448.169,24.398,0xd3cfc2,'concrete',.117);
 solids.push([439.468,24.195,448.122,30.531]);
 g.apron(415.035,9.279,416.868,12.955,0xe1dfd5,'concrete',.126);
 g.apron(465.384,9.252,467.106,11.132,0xc9c5b9,'concrete',.105);
 gardenFence(g);
 // A pair of curved seats around the lawn and low lights by the paving.
 for(const side of [-1,1])gardenSeat(g,side,x0,z0);
 for(const [x,z] of [[414.668,11.798],[418.278,11.845],[410.134,17.039],
    [423.369,21.598],[412.596,25.719],[418.685,28.033],[415.802,33.166],
    [390.345,25.684],[400.855,17.174],[428.192,17.595],[437.719,24.825],
    [446.09,20.073],[457.267,19.786],[465.044,21.121]]){
   at(x,z);
   box(0,.041,0,.157,.538,.157,iron);
   box(0,.578,0,.148,.086,.149,0xffedbf);
   box(0,.664,0,.171,.071,.171,0x313630);
   trunks.push([x,z,.105])
 }
 // The small timber deck lies between the street and a dark walk.
 at(454.126,14.371,-.023);
 box(0,.017,0,4.272,.274,3.123,0x726c62);
 for(let i=0;i<19;i++)
   g.floor(0,.308,(i-9)*.163,4.373,.147,i%2?0xb4ac9d:0xaea998);
 // The central oak lines up with both Street View stations. The
 // remaining positions combine a single bearing with the roof grid.
 let index=0;
 for(const [x,z,h,w] of [[397.994,13.265,20.825,1.084],[405.501,13.924,20.385,.948],
   [425.176,14.614,18.539,.941],[435.726,13.795,20.927,1.123],
   [449.585,13.143,21.548,1.15],[459.658,12.419,18.747,1.017]]){
   tree(x,z,h,w);
   g.landmarks['artsOak'+index++]=[x,1.583,z];
   if(!trunks.some(([u,v])=>u===x&&v===z))trunks.push([x,z,.018*h])
 }
 at()
}

function gardenFence(g){
 const {at,box,rails,stroke,trunks}=g;
 const z=10.824,open=415.951,closed=442.088,half=1.423;
 for(const [l,r] of [[381.619,open-.912],[open+.912,closed-half],[closed+half,464.813]]){
   rails([[l,z],[r,z]],1.384,{tint:0x252c27,pitch:.143});
   for(const x of [l,r]){
     at(x,z);
     box(0,.012,0,.134,1.423,.134,iron);
     g.pole(0,1.423,0,.131,.188,iron,.035,6);
     trunks.push([x,z,.125])
   }
 }
 // The closed gate sits west of the entrance's centerline. Grass
 // fills the space between the fence and the newer transverse walk.
 rails([[closed-half,z],[closed,z],[closed+half,z]],1.319,{tint:0x292e29,pitch:.132});
 at(closed,z,PI);
 for(const s of [-1,1]){
   const x=s*(half-.016);
   stroke(x,.199,0,1.134,.021,.057,iron);
   stroke(x,1.134,0,.199,.021,.057,iron)
 }
 for(const y of [.179,1.107])box(0,y,0,2*(half-.016),.071,.091,iron);
 g.landmarks.artsClosed=[closed,.766,z];
 g.landmarks.artsClosedEast=[closed+half,.766,z];
 g.landmarks.artsClosedWest=[closed-half,.766,z];
 g.landmarks.artsOpen=[open,.766,z];
 at()
}

function gardenSeat(g,s,x,z){
 const {at,quad}=g;
 const p=(i,r,y)=>{
   const t=i*.558/12+.415;
   return [x+s*(r-.243)*sin(t),y,z-(r+1.602)*cos(t)]
 };
 for(let i=0;i<12;i++){
   const a=i+.021,b=i+.98,c=i%3?0xbca98e:0xceba9e;
   quad(p(i,6.111,.082),p(i+1,6.111,.082),p(i+1,7.482,.082),p(i,7.482,.082),0xddd9cd,'concrete',.328,.724);
   quad(p(a,6.639,.539),p(b,6.639,.539),p(b,7.172,.539),p(a,7.172,.539),c);
   for(const r of [6.639,7.172])
     quad(p(a,r,.371),p(b,r,.371),p(b,r,.539),p(a,r,.539),0x92846c);
   if(i%3===1){
     const [u,,v]=p(i+.504,6.895,.091);
     at(u,v,-s*(i*.558/12+.415));
     g.box(0,.044,0,.158,.377,.526,0x343833);
     g.trunks.push([u,v,.348])
   }
 }
 at()
}
