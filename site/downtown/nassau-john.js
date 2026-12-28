// From the northern end of the Packet building past John Street.
// The west walk curves away from the curb. Opposite are the houses
// in the two June pairs. See evidence/central-witherspoon.md.
import {returns,walkup,gable,frameHouse} from './nassau-porches.js';
import {gambrel} from './nassau-residential.js';
import {walk} from './nassau-boundaries.js';

const {PI}=Math;
const west=-PI/2,white=0xeeeade,cream=0xe7d7b6,gray=0x9da9ad;
const stone=0xb5ae9c,dark=0x353d40,slate=0x5d6265,brick=0xc68f73;

export function johnStreet(g){
 westWalk(g);
 frontPorches(g);
 schoolRow(g);
 for(const [x,z] of [[37.171,-1005.211],[37.978,-1031.461],
                     [28.329,-1032.029],[40.132,-1089.363]])acorn(g,x,z);
 g.at()
}

export function acorn(g,x,z){
 const iron=0x252b2c;
 g.at();
 for(const [y,h,r,t] of [[.131,.277,.185,.156],[.407,.586,.116,.079],
    [.989,2.66,.076,.047],[3.648,.132,.115,.174],[3.78,.434,.151,.211],
    [4.211,.204,.233,.057],[4.412,.101,.057,.022]])
   g.pole(x,y,z,r,h,y===3.78?0xf8f2e5:iron,t,6);
 g.trunks.push([x,z,.177])
}

function westWalk(g){
 // The three legs follow 967417140, 967417131 and 967417127.
 // The northern walk connects to the school crossing. Keep the
 // asphalt of John Street visible between the two sidewalk ends.
 const tone=0xe0d7c9;
 walk(g,[[26.289,-990.472],[22.66,-993.38],[22.24,-997.43],
   [19.94,-1002.95],[20.99,-1035.78],[21.056,-1036.29]],1.916,.073,tone);
 walk(g,[[21.056,-1042.83],[21.26,-1046.08],[24.29,-1131.33],
   [25.8,-1137.9],[25.427,-1148.461],[31.14,-1148.32],[32.281,-1148.284]],1.957,.081,tone);
 walk(g,[[21.247,-1046.08],[28.895,-1046.06]],1.926,.092,tone);
 // The fourth trunk seen from 299 is in the height-grid scenery.
 // Mottled bark is particularly visible from beside the sycamores.
 const bark=g.canvas('Sycamores at John',192,384,c=>{
   let seed=191272;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   c.fillStyle='#726653';c.fillRect(0,0,192,384);
   for(let j=0;j<725;j++){
     const x=rand()*192,y=rand()*384,w=1.031+rand()*14,h=w*(.81+rand()*2.11);
     c.fillStyle=['#867a60','#695d50','#b4a486','#826b4c','#545044'][j%5];
     for(const u of [x,x-192]){
       c.beginPath();c.moveTo(u,y);c.lineTo(u+w*.567,y-h*.18);
       for(let k=1;k<=5;k++)c.lineTo(u+w*(.67+rand()*.38),y+h*(k/5));
       for(let k=5;k>=1;k--)c.lineTo(u+w*(.35-rand()*.44),y+h*(k/5));
       c.fill()
     }
   }
   const mask=c.createLinearGradient(0,0,0,384);
   mask.addColorStop(0,'#514536');mask.addColorStop(.32,'#51453666');
   mask.addColorStop(.78,'#4c433533');mask.addColorStop(1,'#514536ea');
   c.fillStyle=mask;c.fillRect(0,0,192,384)
 });
 for(const [j,x,z,h] of [[0,24.311,-999.258,15.421],[1,24.53,-1005.765,14.376],
     [2,24.74,-1012.225,16.292],[3,24.98,-1023.872,14.31]]){
   g.tree(x,z,h,.776);
   const p=(i,t)=>{
     const a=2*PI*i/9,r=.349-.186*t;
     return [x+Math.cos(a)*r,t*5.718,z+Math.sin(a)*r]
   };
   for(let i=0;i<9;i++)g.quad(p(i+1,0),p(i,0),p(i,1),p(i+1,1),white,bark,
     1,1,.956,[(i+1)/9,0,i/9,0,i/9,1,(i+1)/9,1]);
   g.landmarks['johnSycamore'+j]=[x,1.73,z]
 }
}

// Use the street-facing wall to place a lean-to or a glazed porch.
// The low roofs and thin posts distinguish them from the two-story
// balcony on the new building just south of the drive at John.
function lowPorch(g,w,d,y,deck,door,{closed=false,red=false,trim=white,hip=false,roof=slate,landing=4.527}={}){
 const {box,wall,xyz,quad}=g;
 const p=hip?.865:0;
 box(0,.012,d/2,w,deck,d+.053,stone);
 box(0,y,d/2,w+.348,.153,d+.193,trim);
 quad(xyz(-w/2-.191,y+.151,d+.181),xyz(w/2+.191,y+.151,d+.181),
   xyz(w/2+.191-p,y+.62,-.099),xyz(-w/2-.191+p,y+.62,-.099),roof);
 for(const s of [-1,1]){
   const u=s*(w/2+.191);
   quad(xyz(u,y+.15,d+.181),xyz(u,y+.15,-.076),xyz(u-s*p,y+.622,-.076),
     xyz(u-s*p,y+.622,-.076),hip?roof:trim)
 }
 if(closed){
   box(0,deck,d/2,w,y-deck,d,red?brick:trim,red?'redbrick':g.siding,1.537);
   for(const [l,r] of [[-w/2+.21,door-.757],[door+.757,w/2-.21]]){
     if(r-l<.633)continue;
     const n=Math.round((r-l)/.939);
     for(let i=0;i<n;i++)g.light(l+(r-l)*(i+.5)/n,deck+.611,(r-l)/n-.057,
       y-deck-.791,3,d+.057)
   }
   for(const s of [-1,1])quad(xyz(s*w*.501,deck+.552,.277),xyz(s*w*.501,deck+.552,d-.167),
     xyz(s*w*.501,y-.148,d-.167),xyz(s*w*.501,y-.148,.277),0x849496,'lite');
   g.light(door,deck+.017,1.231,y-deck-.132,7,d+.069)
 }else{
   for(const u of [-w/2+.096,door-.879,door+.879,w/2-.096])
     box(u,deck,d-.143,.143,y-deck,.146,trim);
   g.light(door,deck+.022,1.187,y-deck-.14,7);
   for(const s of [-1,1]){
     const l=s<0?-w/2:door+.929,r=s<0?door-.929:w/2;
     if(r-l>.612){
       wall((l+r)/2,deck+.719,d-.139,r-l,.074,trim);
       const count=Math.ceil((r-l)/.213);
       for(let j=1;j<count;j++)wall(l+j*(r-l)/count,deck+.052,d-.141,.052,.704,trim)
     }
   }
 }
 walkup(g,door,deck,d,1.537,Math.round(deck/.183),deck*1.61,{landing})
}

function frontPorches(g){
 const {at,xyz,body,wall,box,light}=g;
 // The tree and hedge conceal much of 299. Use the pre-application
 // proportions for this part, leaving the proposed rear wing out.
 const x=47.449,z=-1010.479,a=west-.013,w=11.054,d=9.342,h=5.741;
 at(x,z,a);
 body(w,d,h,0xddd1b7);
 gambrel(g,w,d,h,8.184,slate,0xddd1b7);
 returns(g,x,z,a,w,d,h,{base:.448});
 for(const s of [-1,1]){
   for(const j of [-1,1])light(s*3.096+j*.556,1.006,1.043,1.82,2);
   light(3.096*s,3.751,1.043,1.668,2)
 }
 light(0,3.754,1.045,1.698,2);
 light(0,.449,1.251,2.446,7);
 box(0,2.883,.661,2.349,.184,1.482,white);
 walkup(g,0,.451,.031,1.694,3,.939,{landing:7.915});
 for(const s of [-1,1])for(let j=0;j<4;j++)
   g.plant(41.971+.102*j,z+s*(1.783+j*1.013),.845,1.144,0x6f8d58,7);
 g.tree(40.761,-1009.291,5.366,.828);
 g.path([[38.414,-1002.352],[56.62,-1002.083],[74.211,-1001.56]],3.275,
   {height:.058,color:0xc2bfba,key:'asphalt',scale:3.629});
 // 303 is newer than the rooftop survey. The width of the porch
 // is estimated from both views along Witherspoon, 20.6 m apart.
 const u=49.057,v=-1026.554,b=west+.062,W=9.142,D=19.146,blue=0x597990;
 at(u,v,b);
 body(W,D,7.943,blue);
 box(0,7.857,-D/2,W+.318,.186,D+.324,0x555f6b);
 returns(g,u,v,b,W,D,7.943,{base:.489,trim:0xdce0dc});
 const front=1.863,peak=9.307;
 gable(g,W/2,6.221,peak,4.134,blue,white,front);
 light(0,6.649,.989,1.432,3,front+.069);
 for(const y of [.434,3.297]){
   box(0,y-.172,.947,W,.166,1.965,white);
   light(0,y,1.206,2.276,7);
   for(const s of [-1,1]){
     for(const j of [-1,1])light(s*2.491+.526*j,y+.374,.996,1.749,3);
     for(const k of [1.103,2.012,4.44])box(s*k,y,1.736,.166,2.918,.202,white);
     wall(.896*s,y+1.717,.071,.124,.249,dark)
   }
 }
 box(0,6.063,.925,W+.199,.17,2.151,white);
 for(const y of [3.418,4.186])wall(0,y,1.808,W-.187,.089,white);
 for(let j=-23;j<=23;j++)wall(.186*j,3.442,1.779,.056,.779,white);
 walkup(g,0,.433,1.893,1.904,2,.612,{landing:8.183});
 g.landmarks.balconyNorth=xyz(-W/2,6.221,front);
 g.landmarks.balconySouth=xyz(W/2,6.221,front);
 g.landmarks.balconyPeak=xyz(0,peak,front);
 // Across the drive at John is a long, white enclosed porch.
 frameHouse(g,48.593,-1040.185,west-.026,9.398,10.809,6.443,9.091,white,
   {base:.475,side:true,chimney:2.716,trim:white});
 g.landmarks.johnHouseSouth=xyz(4.699,2.626,-10.809);
 // The roof returns at the white house extend beyond the lower
 // wall. From John the last visible white corner is on the return.
 at(48.593,-1039.116,west-.026);
 lowPorch(g,10.312,1.779,2.769,.437,1.691,{closed:true,roof:0xbab7ad,landing:0});
 // The John corner canopy has its trunk almost on the door's axis.
 // Bend the path north of it before meeting the public sidewalk.
 g.path([[46.143,-1037.489],[45.244,-1037.512],[43.367,-1038.973],
   [41.691,-1039.067],[39.684,-1039.142]],1.522,{height:.087,color:0xd4ccbc});
 at(48.593,-1040.185,west-.026);
 for(const s of [-1,1])for(const j of [-1,1])
   light(2.206*s+.517*j,4.211,.997,1.667,3);
 at(48.593,-1039.116,west-.026);
 for(const u of [-4.114,.645,2.64,4.112]){
   wall(u,2.459,2.117,.074,.333,dark);
   wall(u,2.412,2.121,.149,.173,0xf9d79a)
 }
 g.landmarks.johnPorchNorth=xyz(-5.143,2.626,1.824);
 g.landmarks.johnPorchSouth=xyz(5.143,2.626,1.824);
 at()
}

export function hipped(g,x,z,a,w,d,h,ridge,tone,dormers=[],key=g.siding){
 const {at,xyz,body,box}=g;
 at(x,z,a);
 body(w,d,h,tone,key);
 box(0,h-.167,-d/2,w+.466,.204,d+.518,white);
 g.roof(0,-d/2,w,d,h,ridge-h,slate);
 returns(g,x,z,a,w,d,h,{base:.572});
 for(const u of dormers){
   const [p,,q]=xyz(u,0,-.706);
   at(p,q,a);
   box(0,h+.197,-1.418,1.834,1.139,2.862,white);
   g.light(0,h+.341,1.362,.907,3,.029);
   gable(g,.921,h+1.313,h+1.947,3.661,white);
   at(x,z,a)
 }
}

function schoolRow(g){
 const {at,xyz,wall,box,light}=g;
 // The north end of 311 projects under a short gable.
 hipped(g,48.927,-1057.497,west-.0491,7.98,12.389,6.988,10.051,white,[1.832]);
 const [u,,v]=xyz(-1.699,0,1.028);
 at(u,v,west-.0491);
 box(0,0,-.627,3.903,7.083,1.382,white,g.siding,1.293);
 gable(g,1.967,7.072,8.644,5.014,white);
 for(const y of [1.197,4.399])for(const i of [-1,1])light(i*.556,y,1.019,1.773,2,.127);
 light(0,7.314,.861,.827,3,.123);
 at(48.927,-1057.497,west-.0491);
 light(1.898,4.399,1.143,1.772,2);
 light(1.483,.608,1.253,2.364,6);
 walkup(g,1.483,.617,.047,1.734,3,.911,{landing:6.421});
 // Wide cream porch, with two separate dormers above the hip.
 hipped(g,49.992,-1070.968,west-.0674,11.388,10.666,6.987,9.695,cream,[-2.343,2.343]);
 lowPorch(g,11.154,1.764,3.312,.754,-1.216,{hip:true});
 for(const x of [-3.981,-1.223,1.441,3.921]){
   if(x!==-1.223)light(x,1.165,1.131,1.774,2);
   light(x,4.356,1.133,1.71,2)
 }
 g.landmarks.creamNorth=xyz(-5.664,6.974,.225);
 g.landmarks.creamSouth=xyz(5.664,6.974,.225);
 // Three shallow risers and a red central door between white columns.
 hipped(g,51.118,-1086.684,west-.027,8.548,12.944,6.755,8.176,0xadc2c6);
 for(const s of [-1,1]){
   for(const y of [1.161,4.36])light(s*2.561,y,1.234,1.656,2,.053,dark);
   box(s*2.561,.868,.169,1.559,.283,.32,white);
   for(const j of [-1,0,1]){
     const [x,,z]=xyz(s*2.561+j*.452,0,.173);
     g.plant(x,z,1.197,.247,0x93a467,4)
   }
   g.pole(s*.946,.542,1.213,.126,2.517,white,.097,6)
 }
 light(0,4.365,1.239,1.656,2,.053,dark);
 wall(0,.532,.095,1.471,2.446,white);
 wall(0,.543,.117,1.233,2.328,0xa43131);
 for(const i of [-1,1])for(const j of [0,1,2]){
   wall(i*.273,.701+.68*j,.121,.447,.577,0x7c2526);
   wall(i*.273,.735+.68*j,.127,.398,.529,0xa5322b)
 }
 box(0,.022,.631,2.382,.506,1.423,stone);
 box(0,3.013,.729,2.621,.233,1.621,white);
 walkup(g,0,.527,1.276,2.231,3,.915,{landing:8.091});
 g.landmarks.schoolDoor=xyz(0,1.682,.101);
 g.landmarks.schoolDoorNorth=xyz(-4.274,6.529,.157);
 g.landmarks.schoolDoorSouth=xyz(4.274,6.529,.157);
 // Two paired upstairs windows above an enclosed full-width extension.
 hipped(g,50.902,-1100.651,west-.012,10.778,15.912,6.527,8.122,gray);
 for(const s of [-1,1])for(const i of [-1,1])light(s*2.457+i*.648,4.046,1.235,1.804,5);
 lowPorch(g,10.473,2.012,3.151,.559,-2.751,{closed:true});
 g.landmarks.grayNorth=xyz(-5.29,6.473,.117);
 g.landmarks.graySouth=xyz(5.29,6.473,.117);
 // The brick corner has a higher ridge. It also faces Guyot Avenue.
 hipped(g,51.283,-1116.316,west-.021,12.329,13.464,6.998,10.213,0xd79b7f,[],'redbrick');
 for(const s of [-1,1])for(const i of [-1,1])light(s*3.119+i*.655,4.524,1.229,1.754,2);
 lowPorch(g,10.771,1.352,3.133,.611,1.354,{closed:true,red:true,hip:true});
 for(const [x,z] of [[40.607,-1049.038],[41.883,-1079.554],[42.691,-1093.416],[43.127,-1108.27]])
   g.path([[x,z],[70.967,z+.922]],2.931,{color:0xc6c2ba,key:'asphalt',scale:4.957,height:.063});
 at()
}
