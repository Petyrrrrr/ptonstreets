// Witherspoon between the Maclean and Clay corners. June 2026 and
// September 2019 reference dates are kept distinct in the street records.
import {frameHouse,gable,walkup} from './nassau-porches.js';
import {yardTools} from './nassau-yards.js';
const {PI}=Math;
const white=0xf5f0e6,cream=0xe6dfc8,slate=0x646462,brick=0xc99276;
const dark=0x343939,stone=0xb3aea5;
const west=PI/2-.033;

export function lytleStreet(g){
 betweenCorners(g);
 outsideStudio(g);
 whiteHouse(g);
 hillier(g);
 byLytle(g);
 hiltons(g);
 g.at()
}

function byLytle(g){
 const {at,box,wall,light,xyz}=g;
 // A large white semicircle spanning both doors, between triple lights.
 const x=7.76,z=-662.711,w=9.193,d=10.294,h=7.457,peak=9.671,gray=0xa3a9ab;
 frameHouse(g,x,z,west,w,d,h,peak,gray,{base:.756,key:g.plaster});
 box(0,h-.238,.077,w+.162,.256,.396,white);
 for(const u of [-2.799,2.799]){
   for(const y of [1.388,4.697]){
     wall(u,y-.068,.049,2.897,1.962,white);
     for(const k of [-1,0,1])light(u+.912*k,y,.886,1.823,3,.074);
     box(u,y-.143,.092,2.914,.124,.267,white)
   }
 }
 wall(0,.74,.049,2.224,3.557,white);
 for(const s of [-1,1]){
   light(.521*s,.767,.994,2.227,9,.079);
   g.sash(.518*s,3.134,.927,1.173,{cols:2,rows:2,frame:white,sill:0,z:.065})
 }
 g.arch(0,4.326,.191,.991,white,{width:.126,rays:5,depth:.077});
 box(0,4.209,.114,2.254,.126,.234,white);
 // Entry sconces and foundation planting beds flanking the Lytle corner walkup.
 for(const s of [-1,1]){
   box(s*1.22,2.18,.12,.11,.24,.13,dark);
   wall(s*1.22,2.22,.19,.06,.14,0xffe4ad);
   g.floor(s*2.82,.04,.62,2.8,.86,0x675542,'masonry');
   for(const j of [-1,0,1]){
     const [px,,pz]=xyz(s*2.82+j*.82,0,.62);
     g.plant(px,pz,.44,.42,0x5f7b44,5)
   }
 }
 walkup(g,0,.767,.087,2.51,4,1.173,{rail:dark,landing:4.24});
 const [p,,q]=xyz(0,0,-d+.075);
 at(p,q,west);
 g.body(8.689,2.662,4.357,gray,g.plaster);
 // The next pair share a brick flight in front of red doors.
 const deck=1.473,color=0xf3e9d2;
 frameHouse(g,9.067,-672.421,west,8.737,10.291,8.114,10.579,color,
   {base:deck,key:g.plaster,side:true});
 for(const s of [-1,1]){
   const u=s*.562;
   box(u,deck,.087,1.213,2.404,.159,white);
   wall(u,deck+.051,.188,1.007,2.293,0xb82821);
   for(const r of [-1,1]){
     const f=u+.235*r;
     wall(f,deck+.191,.198,.368,.657,0x992322);
     wall(f,deck+1.029,.198,.366,1.145,0x9b251f)
   }
   box(s*.167,deck+.931,.227,.059,.196,.069,0xa7874a);
   for(const y of [1.997,5.264]){
     light(2.691*s,y,1.186,1.924,3);
     box(2.691*s,y-.08,.07,1.32,.1,.18,white);
     box(2.691*s,y+1.94,.06,1.32,.11,.15,cream)
   }
   light(u,5.299,1.064,1.879,3);
   box(u,5.22,.07,1.18,.1,.18,white);
   box(s*1.45,deck+1.65,.12,.11,.24,.13,dark);
   wall(s*1.45,deck+1.69,.19,.06,.14,0xffe4ad)
 }
 box(0,7.92,.09,8.92,.18,.28,white);
 box(0,3.881,.299,2.813,.157,.867,white);
 box(0,.087,.378,2.782,deck-.088,.862,brick,'redbrick',1.957);
 walkup(g,0,deck,.807,2.793,8,2.337,{rail:white,red:true,tone:brick,tread:0xc78365,landing:1.717});
 const [r,,t]=xyz(.189,0,-10.19);
 at(r,t,west);
 g.body(4.525,3.037,6.07,color,g.plaster);
 // The ridge returns to parallel at 216. The door is at the south end.
 frameHouse(g,8.766,-682.059,west,7.559,6.675,6.536,8.758,0xe3dbc9,
    {side:true,key:g.plaster,base:.832});
 for(const u of [-2.165,0,2.165]){
   light(u,4.166,1.112,1.798,2);
   light(u,u<0?.832:1.371,1.104,u<0?2.27:1.677,u<0?8:2)
 }
 walkup(g,-2.165,.832,.043,1.623,5,1.455,{rail:dark,landing:4.196});
 const [a,,b]=xyz(0,0,-6.59);
 at(a,b,west);
 g.body(7.423,3.316,6.332,0xe3dbc9,g.plaster);
 const end=0xacb0ae;
 frameHouse(g,8.927,-695.084,west,11.726,20.778,6.756,9.206,end,{base:.639});
 wall(0,.018,.031,11.726,3.472,0xc88e6d,'redbrick',5.427,1.586);
 box(0,3.474,.073,11.872,.177,.196,white);
 for(const u of [-4.302,-1.434,1.434,4.302]){
   light(u,4.414,1.076,1.776,3);
   const door=Math.abs(u)>3;
   light(u,door?.639:1.187,1.16,door?2.327:1.703,door?8:3);
   if(door)walkup(g,u,.639,.101,1.472,3,.945,{rail:white,landing:4.896})
 }
 light(0,7.079,.956,1.256,3,.121);
 at()
}

// Long brick building at 217–221. The two doors have separate approaches
// from Witherspoon. Keep the low planting off the through sidewalk.
function hiltons(g){
 const {at,xyz,body,box,wall,light,pole,plant}=g;
 const x=29.362,z=-669.498,a=-PI/2-.04,w=32.263,d=10.961,h=6.363;
 const trim=0xf8f1de,shutter=0x274535;
 at(x,z,a);
 body(w,d,h,0xdc9d83,'redbrick',{near:true,scale:2.036});
 box(0,h-.127,-d/2,w+.173,.148,d+.15,0xae9e91);
 box(0,h-.26,.09,w+.24,.14,.24,trim);
 box(0,.039,.029,w+.039,.359,.121,stone);
 // Brick corner pilasters framing the long frontage.
 for(const s of [-1,1])box(s*(w/2-.22),.38,.05,.44,h-.64,.14,0xc88469,'redbrick',2.04);
 // Ten separate openings upstairs. The large ground floor windows
 // have five panes across and three rows above a continuous low sill.
 for(let j=0;j<10;j++){
   const u=(j-4.5)*3.084;
   light(u,3.79,1.077,1.894,0,.079,shutter);
   g.wall(u,3.694,.109,1.486,.099,trim);
   // Projecting limestone sill and keyed flat-arch lintel.
   box(u,3.66,.12,1.44,.11,.22,cream);
   box(u,5.7,.08,1.38,.15,.16,cream);
   box(u,5.68,.13,.2,.22,.16,trim)
 }
 for(const u of [-10.811,-7.109,-3.406,3.711,8.292,12.873]){
   const width=u<0?3.079:3.785;
   g.sash(u,.829,width,2.067,{rows:3,cols:5,frame:trim,sill:trim,
     glass:0x4b5756,blind:.139,z:.056});
   box(u,2.92,.09,width+.22,.14,.18,cream);
   g.floor(u,.047,.816,width+.539,1.355,0x675542,'masonry');
   for(const j of [-1,0,1]){
     const [f,,t]=xyz(u+width*.346*j,0,.93+.093*j);
     plant(f,t,.474,.529+.06*j,0x728350,6);
     if(j===0)box(u,.58,.86,.16,.12,.16,u<0?0xe88f9e:0xf5e8b8)
   }
 }
 // Twin brass carriage sconces flanking the main double doors.
 for(const s of [-1,1]){
   box(s*1.52,2.14,.12,.12,.26,.14,dark);
   wall(s*1.52,2.18,.20,.07,.16,0xffe4ad)
 }
 for(const s of [-1,1]){
   box(s*.497,.405,.122,.991,2.402,.158,white);
   g.sash(s*.497,1.335,.809,1.338,{cols:2,rows:3,frame:white,sill:0,z:.17});
   wall(s*.497,.596,.227,.733,.548,0xd6d0c3);
   box(s*.123,1.111,.264,.046,.224,.059,0x826942);
   box(1.24*s,.355,.142,.167,2.671,.229,trim);
   const u=1.137*s;
   box(u,.298,.329,.054,1.031,.052,dark);
   box(u,.137,1.405,.056,1.073,.049,dark);
   box(u,1.21,.847,.061,.054,1.232,dark)
 }
 box(0,2.94,.149,2.761,.166,.278,trim);
 // The other door is on the north end beneath a small gabled pediment.
 const door=-14.16;
 light(door,.361,1.322,2.451,6,.147);
 box(door,2.724,.178,1.963,.159,.363,trim);
 g.quad(xyz(door-1.01,2.847,.186),xyz(door+1.01,2.847,.186),
   xyz(door,3.465,.186),xyz(door,3.465,.186),trim);
 for(const s of [-1,1]){
   g.stroke(door+1.05*s,2.833,door,3.491,.229,.098,white);
   box(door+.807*s,.303,.149,.157,2.519,.276,trim);
   const [f,,v]=xyz(door+1.517*s,0,1.042);
   g.plant(f,v,.883,.889,0x617846,9)
 }
 for(const [u,span,y] of [[0,2.391,.405],[door,1.912,.361]]){
   walkup(g,u,y,.074,span,1,.684);
   const [px,,pz]=xyz(u,0,.652);
   const left=px-3.584;
   g.apron(left,pz-span/2,px+.141,pz+span/2,0xd19e7d,'brickwork',.126);
   at(x,z,a);
   g.solid(u-span/2,u+span/2,.741,.016)
 }
 g.addShop('Hiltons Princeton','221 Witherspoon St',-5.639,5.639,.793);
 g.landmarks.hiltons=xyz(0,2.984,.286);
 for(const side of [-1,1]){
   const [u,,v]=xyz(side*w/2,0,-d/2);
   at(u,v,a+side*PI/2);
   for(const y of [.961,3.766])g.windowsInRow(0,d,y,1.925,3,0,{shutter});
   at(x,z,a)
 }
 const [r,,s]=xyz(0,0,-d);
 at(r,s,a+PI);
 for(const y of [1.047,3.776])g.windowsInRow(0,w,y,1.891,10,2);
 // A slim mast is visible above this otherwise low roof. The rooftop
 // silhouette, and all parked vehicles behind the building, are scenery.
 at();
 pole(34.727,h,-665.794,.272,23.619,0x858889,.194,7);
 for(const [y,b] of [[24.448,1.72],[28.723,1.526]]){
   box(34.727,y,-665.794,3.184,.109,2.87,0x737673);
   for(const j of [-1,1])for(const i of [-1,1])
     box(34.727+j*1.419,y-.014,-665.794+i*1.256,.334,b,.361,0xb4b1a8)
 }
 const {paving,row}=yardTools(g);
 paving(39.443,-690.461,73.407,-654.412);
 g.path([[26.814,-688.58],[41.207,-688.398]],4.178,{height:.061,color:0xc9c6bb,key:'asphalt',scale:6.29});
 g.path([[50.88,-650.742],[50.887,-655.087]],5.372,{height:.062,color:0xc9c6bb,key:'asphalt',scale:6.29});
 row(44.459,-683.472,-PI/2,[null,null,4,null,null,null,1,null,null,null],{wheel:false});
 row(56.382,-657.515,PI/2,[null,null,null,null,2,null,null,null,null,null],{wheel:false});
 row(62.057,-682.601,-PI/2,[null,null,null,null,null,null,null,null],{wheel:false});
 row(68.194,-657.477,PI/2,[null,null,null,null,null,null,7,null,null,null],{wheel:false});
 at()
}

// The mapped building at 190 is L-shaped. The rear is a wide low
// former workshop, quite distinct from the pitched roofs by the street.
function hillier(g){
 const {body,at,box,wall,light,xyz}=g;
 const x=-8.251,z=-616.154,w=22.916,d=19.867;
 const tint=0xb7b7ae;
 at(x,z,west);
 body(w,d,5.368,tint,'masonry',{scale:2.476});
 box(0,5.252,-d/2,w+.084,.165,d+.139,slate);
 for(const u of [-8.892,-5.028,2.661,6.603,10.131]){
   const width=u>9?1.831:2.988;
   g.sash(u,1.543,width,2.832,{cols:u>9?3:5,rows:5,frame:dark,sill:stone,glass:0x596364})
 }
 box(-1.115,.048,.029,3.448,4.314,.314,dark);
 g.entry(-1.115,2.829,3.213,dark,{doors:2,flare:.126,z:.367});
 wall(-1.115,3.24,.223,2.873,.811,0x485451,'lite');
 // Modern steel entry canopy, plaque, sconces and planters at Studio Hillier.
 box(-1.115,4.16,.76,3.68,.12,1.24,dark);
 g.text('STUDIO HILLIER',-1.115,4.17,1.40,2.1,.16,white,'600 84px Arial');
 for(const s of [-1,1]){
   box(-1.115+s*1.92,2.42,.12,.12,.34,.14,dark);
   wall(-1.115+s*1.92,2.46,.20,.07,.24,0xffe4ad);
   box(-1.115+s*2.02,.04,.46,.52,.56,.52,0x3c4040);
   const [px,,pz]=xyz(-1.115+s*2.02,0,.46);
   g.plant(px,pz,.74,.32,0x5a7942,5)
 }
 // Register the driveway where the studio is reached from the street.
 g.addShop('Studio Hillier','190 Witherspoon St',-6.663,2.816,.497);
 g.directory.at(-1).view=[14.912,-611.193,1.455,.058];
 const [f,,t]=xyz(-15.669,0,0);
 at(f,t,west);
 body(8.551,d,4.787,tint,'masonry');
 box(0,4.674,-d/2,8.813,.159,d+.174,slate);
 const {paving,row}=yardTools(g);
 paving(-8.879,-617.651,5.333,-604.825);
 g.path([[12.33,-611.157],[4.931,-611.414]],6.731,
        {key:'asphalt',scale:5.282,height:.053,color:0xbbb9b5});
 // Connect the apron across the footway and only the paved part of
 // the court. Keep the parked cars, grass and workshop sides solid.
 g.walks?.push([4.6,-614.13,13.08,-608.35],[-7.12,-617.13,5.21,-605.25]);
 row(1.176,-614.696,PI,[null,4,null],{wheel:false});
 row(1.006,-607.67,0,[null,7],{wheel:false});
 at()
}

// Housing outside of the municipal inventory. Roof forms are estimated
// from accumulated height samples. Entries and colors are illustrative.
function betweenCorners(g){
 const {at,box,wall,light,windowsInRow}=g;
 // Face, center, yaw, width, depth, eave, peak, ridge parallel to the street,
 // ground-floor door column, color, porch projection and front walk.
 for(const [x,z,a,w,d,h,peak,side,entry,color,reach,landing] of [
   [6.29,-621.11,PI/2-.047,7.097,12.336,6.352,8.107,false,0,0xc8cdbb,1.222,3.771],
   [7.305,-639.469,PI/2-.052,9.529,11.441,5.927,7.735,true,1,0xe3dbcc,.893,3.153],
   [32.741,-616.02,-PI/2-.026,8.185,13.726,7.52,10.277,false,2,0xdccba9,1.786,4.755],
   [29.327,-627.949,-PI/2-.017,6.836,13.086,7.021,9.473,false,0,0xe6e1c9,1.345,2.24],
   [29.297,-638.738,-PI/2-.002,10.928,15.468,8.696,10.721,true,1,0xc5c5bb,1.513,2.154]
 ]){
   const n=w<7?2:w<9?3:4,deck=h>7?.881:.718;
   const u=(w-.92)*((entry+.5)/n-.5);
   frameHouse(g,x,z,a,w,d,h,peak,color,{side,base:deck});
   for(const y of [deck+.436,h-2.286])
      windowsInRow(0,w,y,1.713,n,3,{skip:y<2?[entry]:[]});
   light(u,deck,1.118,2.261,9);
   if(!side)light(0,h+.247,.796,Math.min(1.284,(peak-h)*.536),3,.112);
   const span=Math.min(5.811,w-.144),center=Math.min((w-span)/2,Math.max((span-w)/2,u));
   box(center,.021,reach/2,span,deck-.021,reach,stone,'stucco',2.183);
   box(center,deck+2.381,reach/2,span+.166,.159,reach+.143,white);
   for(const s of [-1,1])box(center+(span/2-.087)*s,deck,reach-.075,.118,2.404,.126,white);
   wall(center,deck+2.427,reach+.091,span+.156,.071,slate);
   walkup(g,u,deck,reach,1.552,deck>.818?5:4,deck>.818?1.456:1.167,{rail:dark,landing})
 }
 at()
}

// Street view from the north end of the cemetery, September 2019.
function outsideStudio(g){
 const {at,body,box,wall,light,quad,xyz}=g;
 const a=west,w=5.082,deck=.747;
 frameHouse(g,5.466,-592.612,a,w,11.464,6.228,7.97,0xb0b6b8,{base:deck});
 for(const s of [-1,1])light(1.172*s,4.012,1.032,1.763,3);
 light(0,6.433,.746,.987,3,.132);
 box(0,.034,.741,w-.208,3.491,1.634,0xd4d3c8,g.siding,1.286);
 box(0,3.489,.746,w+.058,.157,1.934,slate);
 light(1.499,deck,1.243,2.386,9,1.578);
 for(let j=0;j<4;j++)light(-1.868+.742*j,1.22,.769,1.913,3,1.585);
 walkup(g,1.499,deck,1.572,1.629,4,1.243,{landing:3.617,rail:dark});
 const x=5.412,z=-599.953,width=8.484,d=13.957;
 // The bright wall behind the trees has a recessed passage, clear to
 // the sidewalk. The neighboring drive leads to the actual rear block.
 g.apron(5.285,-604.049,12.319,-595.985,0xbdb5a6,'concrete',.111);
 at(x,z,a);
 body(width,d,6.611,white,g.plaster,{y:3.073});
 gable(g,width/2,6.617,8.583,d,white,white,.078,g.plaster);
 for(const s of [-1,1]){
   const u=2.618*s;
   box(u,.002,-d/2,3.251,3.078,d,white,g.plaster,2.158);
   for(const j of [-1,1])light(u+.559*j,4.214,.986,1.679,3,.098)
 }
 g.floor(0,.141,-1.6,2.129,3.491,0x989285);
 wall(0,.093,-3.183,2.074,3.031,0x343938);
 light(0,.169,1.258,2.623,11,-3.125);
 g.solid(-width/2,width/2,.021,-d);
 const [r,,s]=xyz(width/2,0,-d/2);
 at(r,s,a+PI/2);
 for(const y of [1.143,4.362])g.windowsInRow(0,d,y,1.712,4,3);
 at();
 for(const [u,v] of [[8.237,-597.431],[9.119,-601.211],[7.258,-603.173]]){
   const h=3.922+.233*Math.sin(v);
   g.floor(u,.123,v,1.331,1.297,0x50534e);
   for(let j=-4;j<=4;j++)g.floor(u+j*.127,.127,v,.048,1.165,0x363936);
   g.pole(u,.131,v,.092,h-.644,0x594937,.059,6);
   g.plant(u,v,h,.988,0x71804d,12);
   g.trunks.push([u,v,.113])
 }
}

function whiteHouse(g){
 const {at,box,light,xyz,wall}=g;
 const x=32.539,z=-600.108,a=-PI/2-.023,w=11.712,deck=.819;
 frameHouse(g,x,z,a,w,13.703,7.338,10.087,white,{base:deck,side:true});
 gable(g,2.016,7.305,9.959,6.394,white);
 light(0,7.711,1.074,1.366,3,.103);
 for(let i=0;i<6;i++)light((i-2.5)*1.713,4.608,1.052,1.992,3);
 box(0,.019,.945,w-.326,deck-.033,1.902,stone,g.ashlar,2.207);
 box(0,deck,.942,w-.327,2.897,1.878,white);
 box(0,deck+2.819,.948,w-.037,.185,2.211,slate);
 for(const s of [-1,1])for(let i=0;i<4;i++){
   const u=s*(1.523+i*1.109);
   light(u,1.234,1.003,1.963,0,1.897);
   wall(u,3.178,1.928,.954,.188,0x4a5250)
 }
 light(0,deck,1.393,2.572,6,1.922);
 box(0,3.538,2.155,2.68,.209,.808,white);
 const tip=xyz(0,4.436,2.496);
 g.quad(xyz(-1.329,3.687,2.496),xyz(1.329,3.687,2.496),tip,tip,white);
 for(const s of [-1,1])g.stroke(s*1.384,3.668,0,4.431,2.591,.146,white);
 walkup(g,0,deck,1.926,2.117,4,1.285,{landing:4.981,rail:dark,brickWalk:true});
 at();
 g.path([[24.166,-593.533],[34.817,-593.398],[38.517,-593.646]],3.472,
    {height:.068,key:'brickwork',color:0xbc886f});
 g.rails([[25.041,-591.877],[31.12,-591.958]],.951,{flat:true});
 at()
}
