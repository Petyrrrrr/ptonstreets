// From Olden Street to the bicycle showroom. The tenant at the Olden
// corner is changing. See the exterior observations in NASSAU-EAST.md.
import {ivory,slate,shutter} from './east-houses.js';
import {tiles} from './east-finishes.js';
const {PI,sin}=Math;
const brick=0xe3b29d,cream=0xeae1cf,iron=0x383735;

export function eastOlden(h,e,d){
 restaurants(h,e,d);
 exchange(h,e,d);
 officeCourt(h,e,d);
 h.at();
}

// OSM 141163333. A low red-brick telephone building stands back from a
// black fence. The entrance precedes a much deeper blank service wall.
function exchange(h,e,d){
 const {at,box,wall}=h;
 const {mass,face,railFence,legend}=e;
 e.turf(695.313,721.941,28.627,9.548);
 e.apron(706.062,708.937,9.542,18.524,0xd9cec1,'concrete',.128);
 for(const [l,r] of [[695.421,705.921],[709.039,721.361]])railFence(l,r,10.081,1.189);
 const x=707.391,z=17.929,a=PI+.033;
 at(x,z,a);
 h.level(707.349,16.337,()=>{
  mass(23.657,49.031,5.684,brick,'redbrick',0,2.02);
  box(0,-.218,-24.512,23.746,.88,49.104,0xcabcac,'concrete',1.911);
  box(0,5.611,-24.519,23.907,.213,49.286,0xb4aaa0);
  box(0,5.027,.065,23.782,.131,.148,cream);
  // White stone surround, cornice, tall transom and central pair of leaves.
  box(0,.106,.061,3.811,4.491,.287,cream);
  for(const s of [-1,1]){
   box(s*1.651,.141,.183,.493,4.132,.421,ivory);
   box(s*1.634,.13,.234,.628,.412,.479,cream);
   box(s*1.633,3.847,.147,.669,.392,.513,cream);
   e.door(s*.623,.394,.241,1.217,2.807,0x4c4743,'lite',.796);
   e.light(s*2.355,2.541,.146,iron);
  }
  box(0,3.117,.311,2.81,.167,.178,ivory);
  wall(0,3.308,.229,2.476,.731,0x526061,'lite');
  for(let j=-2;j<=2;j++)wall(j*.404,3.312,.241,.043,.728,ivory);
  d.cornice(0,4.247,.294,4.089,ivory);
  box(0,-.159,.622,3.85,.539,1.398,0xcfc6b6,'concrete',1.783);
  box(0,-.158,1.421,4.164,.406,.389,0xcfc6b6,'concrete',1.757);
  box(3.914,1.862,.093,1.467,.536,.161,0xe1d9ca);
  box(3.914,2.42,.12,1.56,.05,.2,iron);
  box(3.914,1.82,.12,1.56,.05,.2,iron);
  legend('verizon',3.914,1.941,.181,1.109,.364,null,'#332f32','bold','Arial');
  for(const s of [-1,1]){
   for(const u of [4.489,8.474]){
    wall(u*s,1.212,.01,3.24,3.153,0x994b37,'redbrick',1.596,1.538);
    wall(u*s,1.286,.019,3.081,2.994,brick,'redbrick',1.503,1.459);
   }
   for(const u of [6.575,10.736])box(u*s,.538,.049,.346,4.437,.263,brick,'redbrick',2.03);
   const q=h.xyz(s*11.833,0,-24.543);
   at(q[0],q[2],a+s*PI/2);
   for(let j=0;j<10;j++)box(-21.659+4.811*j,.51,.044,.344,4.741,.223,brick,'redbrick',2.043);
   at(x,z,a);
  }
 });
 // The narrow patio along the western side precedes the service alley.
 face([11.911,.119,7.68],[13.419,.119,7.68],[13.419,.119,-23.129],[11.911,.119,-23.129],0x9b9895,'asphalt',.146,3.065);
}

// Supplementary footprint f85569625. Two buildings occupy a court set
// behind the frontage. The June street and 2015 elevation data predate the
// proposed replacement. The side wing is lower than the main roof.
function officeCourt(h,e,d){
 const {at,box,floor}=h;
 const {mass,face,apron,sash,rearSash,buff}=e;
 apron(721.905,747.861,9.544,37.976,0xb2aca4,'asphalt',.109);
 apron(720.883,727.468,37.937,66.256,0xa6a199,'asphalt',.112);
 apron(747.862,765.034,27.125,39.121,0xaea79e,'asphalt',.108);
 at();
 for(let j=0;j<8;j++)floor(724.685,.132,14.068+j*2.568,4.896,.076,ivory);
 for(let j=0;j<7;j++)floor(744.312,.132,17.157+j*2.61,4.683,.076,ivory);
 // A distinct ridge behind the tall columns spans most of the court.
 h.level(736.481,34.883,()=>{
  at(736.412,38.717,PI-.019);
  mass(19.541,13.49,7.166,brick,'redbrick');
  for(const side of [0,-13.59]){
   face([-10.024,7.131,side],[10.024,7.131,side],[3.341,10.95,-6.889],[-3.341,10.95,-6.889],slate,tiles,6.109,3.063);
  }
  for(const s of [-1,1])face([s*10.024,7.131,0],[s*10.024,7.131,-13.59],[s*3.341,10.95,-6.889],[s*3.341,10.95,-6.889],slate,tiles,4.029,3.071);
  e.gable(6.734,.154,6.092,7.219,7.103,3.573,brick,'redbrick',slate,ivory);
  rearSash(6.767,7.736,1.111,1.566,ivory,.202,3,4);
  d.cornice(0,6.914,.039,19.578);
  for(let j=-3;j<=3;j++){
   const x=j*2.699;
   if(j)sash(x,1.122,1.239,1.788,ivory,.016,3,4,0x5b6c70,shutter,true);
   rearSash(x,4.386,1.15,1.829,ivory,.031,3,4,0x617077,shutter);
  }
  d.entry(0,.661,{leaf:iron,lights:.299,fan:.292,glass:true});
  for(const s of [-1,1]){
   box(s*1.12,2.45,.1,.11,.24,.12,iron);
   h.wall(s*1.12,2.49,.17,.06,.14,0xffe4ad);
  }
  box(-2.889,6.763,1.296,13.812,.414,2.813,cream);
  d.cornice(-2.889,7.127,2.631,13.789,ivory);
  box(-2.889,-.132,1.293,13.703,.775,2.626,0xb4aa9d,'concrete',1.736);
  d.stoop(0,.644,2.713,.322,3,2.604);
  for(const x of [-9.121,-5.091,-1.537,3.182]){
   h.pole(x,.475,2.36,.197,6.316,0xe6cdab,.182,8);
   box(x,6.492,2.362,.484,.291,.492,cream);
   box(x,.577,2.362,.501,.291,.502,cream);
  }
 });
 h.level(741.308,52.102,()=>{
  at(741.418,51.971,PI-.021);
  mass(11.259,16.762,6.612,0xd5cabc,e.lap);
  e.gable(0,0,11.259,16.762,6.597,1.524,0xd5cabc,e.lap,slate);
 });
 h.level(755.369,37.452,()=>{
  at(755.369,37.452,PI-.02);
  mass(10.519,10.231,5.694,0xf0e2cb,buff);
  box(0,5.623,-5.058,10.823,.196,10.486,0x76736e);
  for(const x of [-3.994,-1.937,1.937,3.994])rearSash(x,1.278,1.302,2.158,ivory,.018,2,3);
  d.entry(0,.286,{leaf:0x556161,w:1.078,glass:true});
 });
}

// OSM 141163334. The west corner is two stories high. The eastern half
// drops to a line of arches under the upper dining terrace. The higher
// brick wall resumes behind it, following the 2015 LiDAR height profile.
function restaurants(h,e,d){
 const {at,box,wall}=h;
 const {mass,apron,display,door,face,sash,legend,umbrella,patio,visit}=e;
 const red=0xe9b39f,trim=0xf0ebe0,charcoal=0x313532;
 apron(665.06,695.392,9.544,25.91,0xc9a58c,'masonry',.122);
 h.level(679.515,11.761,()=>{
  at(681.801,18.174,PI);
  mass(24.555,5.287,8.574,red,'redbrick',0,1.976);
  box(0,8.452,-2.682,24.681,.156,5.446,0x6c6860);
  for(const u of [-10.063,-7.092,-4.124,-1.166]){
   sash(u,5.207,2.217,2.472,ivory,.016,3,2);
  }
  at(691.661,23.38,PI);
  mass(5.112,5.981,8.415,red,'redbrick',0,1.975);
  ficus(h,e,d,red,trim);
  at(686.468,11.758,PI);
  mass(11.958,6.533,4.384,red,'redbrick',0,1.983);
  box(0,4.011,.054,12.099,.346,.262,trim);
  d.cornice(0,4.29,.088,12.171,ivory);
  box(0,4.334,-3.201,12.026,.111,6.569,0xbcab96);
  // Thai Village precedes Efes when viewed from the east.
  for(const [x,sign,detail,style] of [[-2.923,'THAI VILLAGE','#8e2d28',6],[2.94,'EFES  MEDITERRANEAN  GRILL','#20201f',7]]){
   const u=x+(x<0?-1.654:1.644),v=x+(x<0?1.044:-1.05);
   door(u,.18,.143,1.218,2.399,charcoal,'glazing',.793);
   e.arc(u,2.557,.144,.659,.117,trim,0x58696c,12,.841);
   for(const s of [-1,1])box(u+s*.738,.116,.077,.133,2.48,.27,trim);
   for(const j of [-1,1]){
    const g=v+j*.892;
    display(g,.152,.147,1.506,2.411,charcoal,style,1,.444);
    e.arc(g,2.541,.135,.769,.117,trim,0x606c6d,12,.767);
   }
   box(x,3.281,.106,5.428,.664,.273,trim);
   legend(sign,x,3.378,.251,4.916,.436,null,detail,'700','Arial');
   for(const s of [-1,1]){
    box(x+s*1.55,4.02,.32,.04,.04,.44,iron);
    h.pole(x+s*1.55,3.89,.51,.11,.09,iron,.03,8);
    h.pole(x+s*1.55,3.86,.51,.068,.025,0xffe4ad,.068,6);
   }
  }
  wall(0,4.55,.036,11.897,1.097,iron,'Garden railings',5.94,1);
  box(0,5.562,.044,12.019,.069,.112,iron);
  for(let j=0;j<7;j++)box(-5.963+j*1.987,4.41,.064,.074,1.227,.081,iron);
  at(692.421,14.964,PI/2);
  wall(0,4.512,.04,6.197,1.128,iron,'Garden railings',3.08,1);
  box(0,5.563,.042,6.35,.074,.102,iron);
  for(const x of [-1.482,1.47])e.rearSash(x,.899,1.941,1.924,ivory,.067,2,2);
  for(const x of [682.293,685.708,689.171]){
   patio(x,15.309,4.463,.14);
   umbrella(x,15.309,4.469,0xd1b072,1.483);
  }
 });
 for(const [x,z,c,closed] of [[681.802,10.528,iron,true],[685.243,10.531,iron,true],[689.374,10.603,0xb12a2e,false],[693.805,12.816,0xb12a2e,false],[693.846,15.426,0xb12a2e,false]]){
  patio(x,z,.154,z<11?PI/2:0);
  umbrella(x,z,.142,c,1.028,closed);
 }
 visit('Efes Mediterranean Grill','235',683.44,11.512,5.814,[684.846,1.264,PI-.137,.13]);
 visit('Thai Village','235',689.391,11.512,5.809,[686.76,2.99,PI+.299,.135]);
}

// The lettering belongs to the June 2026 facade. Ficus announced its
// closure, so this entrance does not appear in the shop finder.
function ficus(h,e,d,red,trim){
 const {at,box,wall}=h;
 const {mass,door,display,face,sash,legend}=e;
 const frame=0x242428,shade=0x2e2930;
 function awning(x,w,top,label){
  const a=x-w/2,b=x+w/2;
  const front=.907,foot=2.698;
  face([a,top,.131],[b,top,.131],[b,foot,front],[a,foot,front],shade);
  for(const X of [a,b]){
   face([X,top,.131],[X,foot,front],[X,foot,.131],[X,foot,.131],shade);
  }
  box(x,2.405,.889,w,.301,.074,shade);
  legend(label,x,2.417,.935,label==='F I C U S'?1.312:w-.238,.276,null,'#f7f6ec','500','Arial');
 }
 function upper(x,width,count){
  sash(x,5.069,width,2.643,frame,.032,count,count,0x42535a);
  box(x,7.786,.063,width+.364,.212,.206,trim);
  box(x,4.968,.098,width+.293,.126,.256,trim);
 }
 at(676.93,11.634,PI);
 mass(7.063,6.612,9.339,red,'redbrick',0,1.974);
 d.cornice(0,9.061,.064,7.216,trim);
 box(0,4.163,.105,7.22,.226,.285,trim);
 upper(-1.973,1.814,2);
 upper(1.203,3.276,4);
 for(const u of [-1.614,1.614])display(u,.148,.145,2.661,3.702,frame,7,2,.417,trim);
 awning(.028,6.081,4.149,'F I C U S');

 // The chamfer at Olden Street has a stepped parapet and a projecting
 // metal hood with a rounded edge. The awnings stop at its white piers.
 at(671.424,13.311,-PI*.729);
 box(0,-.147,-1.997,5.242,9.476,4.068,red,'redbrick',1.971);
 for(const [y,w] of [[9.293,4.363],[9.624,3.874],[9.931,3.268]]){
  box(0,y,-.148,w,.367,.361,red,'redbrick',1.971);
  box(0,y+.288,-.148,w+.16,.122,.446,trim);
 }
 for(const side of [-1,1])box(side*2.421,9.258,-.146,.523,.137,.413,trim);
 const x=-.211;
 sash(x,4.955,1.682,2.969,frame,.087,2,4,0x414c53);
 e.arc(x,7.96,.115,.858,.142,frame,0x46545a,8,.254);
 for(const s of [-1,1]){
  const a=x+s*1.887;
  door(x+s*.561,.17,.153,1.104,2.639,frame,'glazing',.888);
  wall(x+s*1.398,.454,.159,.438,2.355,0x394748,'lite');
  box(x+s*1.658,.145,.142,.112,2.931,.224,frame);
  box(a,-.154,.146,.542,.911,.485,red,'redbrick',1.793);
  box(a,.703,.164,.621,.136,.542,trim);
  box(a,.832,.121,.429,3.185,.398,trim);
  box(a,3.836,.129,.581,.231,.503,trim);
 }
 box(x,2.851,.109,3.375,1.137,.237,frame);
 for(let i=-17;i<=17;i++)wall(x+.095*i,2.874,.243,.043,1.067,0x49413f);
 legend('F I C U S',x,3.096,.268,2.607,.652,null,'#f3f3e9','500','Arial');
 for(let j=0;j<12;j++){
  const p=(i,y,z=0)=>[x-2.21+i*4.42/12,y,.178+z*(.216+.923*sin(i*PI/12))];
  face(p(j,4.746),p(j+1,4.746),p(j+1,4.451,1),p(j,4.451,1),frame);
  face(p(j,4.451,1),p(j+1,4.451,1),p(j+1,4.271,1),p(j,4.271,1),shade);
  face(p(j,4.271,1),p(j+1,4.271,1),p(j+1,3.977,1),p(j,3.977,1),trim);
  face(p(j,3.977),p(j+1,3.977),p(j+1,3.977,1),p(j,3.977,1),0x958f82);
 }
 at(669.431,16.598,-PI/2);
 mass(3.065,4.168,9.323,red,'redbrick',0,1.977);
 d.cornice(0,9.042,.061,3.036,trim);
 upper(0,2.611,4);
 display(0,.139,.149,2.564,3.658,frame,3,2,.441,trim);
 awning(.011,3.022,3.973,'CONTEMPORARY CUISINE');
 at(669.51,20.738,-PI/2);
 upper(-1.247,1.693,2);
 display(-1.247,.139,.143,1.941,3.477,frame,7,2,.445,trim);
 awning(-1.247,2.529,3.977,'F I C U S');
 sash(1.318,5.069,1.519,2.389,frame,.027,2,2);
 sash(1.318,1.154,1.492,2.259,frame,.027,2,2);
}
