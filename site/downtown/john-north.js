// John Street, looking north from Green. The light-colored porch at
// 125 turns the corner toward 123. On the other side the yellow gable
// is nearly square to its own lot, at an angle to the street.
// Evidence, survey limitations and side views in evidence/west-returns.md.
import {bayardFrontage} from './bayard-lane.js';
import {light,door,hip,steps} from './green-street.js';

const {PI}=Math;
const cream=0xf2efdf,white=0xfbf7ec,iron=0x283332,slate=0x595d62;
const ash=0xb9ad9a,pale=0xe6e6e1,green=0x323f37,gold=0xf4e5ac;

function lawn(h){
 const {at,box,wall,floor,privet}=h;
 // The fence follows the walk. Slightly different offsets at the two
 // ends preserve the strip of grass by the curb and the side drive.
 at(-177.671,-373.413,PI/2-.0214);
 const span=18.727,panels=8,step=span/panels;
 for(let y of [.156,1.094,1.235])box(0,y,0,span,.048,.054,iron);
 for(let i=0;i<=panels;i++){
  const x=i*step-span/2;
  box(x,.021,0,.093,1.343,.093,iron);
  box(x,1.35,0,.132,.053,.132,iron);
  if(i===panels)break;
  for(let j=1;j<=13;j++){
   const u=x+step*j/14;
   wall(u,.123,.011,.033,1.196,iron);
   wall(u,1.302,.013,.047,.043,iron)
  }
  privet(x+step/2,.048,-.704,step+.022,.774+.071*(i%3),1.153)
 }
 // Narrow driveway behind the lawn, bordered by a chain fence.
 at(-185.851,-384.552,.038);
 floor(0,.034,0,17.914,2.886,0x817e73,'concrete',6.79,1.277);
 at(-186.635,-383.138,.025);
 wall(0,.08,0,18.188,1.188,0x3d4641,'Robeson wire',24.7,1.618);
 box(0,1.242,0,18.214,.044,.043,0x747873);
 for(let i=-4;i<=4;i++)box(i*2.268,.018,0,.056,1.298,.056,0x767e78);
 at()
}

function yellowGable(h){
 const {at,wall,box}=h;
 const {set,block,lateral}=bayardFrontage(h,-177.825,-391.53,1.7994);
 const w=7.919,d=7.357,face=-1.034;
 block(0,face,w,d,5.711,gold,h.boards,1.482,1.124);
 lateral(0,face,w,d,5.706,7.587,gold,0,slate);
 // A dark green surround, fine meeting rail and modest sill emphasize
 // the yellow return, the side that is visible from the lawn.
 function pane(x,y,w,t){
  wall(x,y-.089,.023,w+.24,t+.188,green);
  wall(x,y,.039,w,t,0x4c5a5b,'lite');
  wall(x,y+t/2,.053,w,.055,green);
  wall(x,y-.124,.071,w+.312,.086,green)
 }
 for(let k of [-1,1]){
  set(w/2*k,face-d/2,k*PI/2);
  wall(0,.046,.017,d,1.083,0xe1a697,'brickwork',4.29,.661);
  for(let j of [-1,1])for(let y of [1.447,3.742])pane(j*1.729,y,.966,1.312);
  pane(0,5.871,.713,.87)
 }
 set(0,face);
 wall(0,.041,.023,w,1.093,0xe1a697,'brickwork',4.471,.647);
 for(let j of [-1,0,1]){
  const u=j*2.496;
  pane(u,3.718,1.048,1.326);
  if(!j)door(h,u,1.183,.043,green);
  else pane(u,1.467,1.053,1.337)
 }
 // Seen from the next lot looking back, the dark wooden balcony and
 // its stair run along the higher pink basement close to the street.
 set();
 box(-.971,.046,-.409,5.916,1.079,1.234,0xe1a697,'brickwork',1.565);
 box(-.958,1.098,-.391,6.01,.096,1.303,green);
 for(let i of [-2.811,-.689,1.313]){
  wall(i,.311,.224,.914,.527,green);
  wall(i,.384,.236,.76,.397,0x4b5357,'lite')
 }
 for(let x of [-3.864,-1.972,0,1.945])box(x,1.189,.167,.11,1.075,.117,green);
 for(let y of [1.275,2.129])box(-.966,y,.162,5.862,.076,.091,green);
 for(let j=0;j<33;j++)wall(-3.828+j*.178,1.316,.151,.051,.836,green);
 for(let j=0;j<6;j++){
  const x=2.131+j*.278,y=1.189-j*.174;
  box(x,y-.121,-.343,.292,.123,1.017,green);
  box(x,y,.16,.046,.924,.056,green)
 }
 h.rake(1.986,1.177,3.699,.138,.104,.137,green);
 h.rake(1.986,2.132,3.699,1.084,.118,.083,green);
 set(-3.864,-.411,-PI/2);
 for(let y of [1.275,2.126])box(0,y,.017,1.183,.077,.066,green);
 // The lower returns behind the street-facing gable include mixed
 // vegetation points. These short rooflines are estimates.
 block(-.442,-8.323,5.513,3.128,3.119,gold);
 set(-3.198,-9.828,-PI/2);
 pane(.02,1.111,.957,1.261);
 const rear=bayardFrontage(h,-186.519,-397.564,PI/2-.019);
 rear.block(0,0,6.339,7.92,5.264,cream);
 rear.gable(0,0,6.339,7.92,5.258,6.357,cream);
 for(let j of [-1,1])for(let y of [1.051,3.612])light(h,j*1.53,y,.936,1.171);
 rear.set(-3.169,-3.946,-PI/2);
 for(let j of [-1,1])for(let y of [1.163,3.611])light(h,j*1.876,y,.981,1.242);
 at()
}

function oneTwentyFive(h){
 const {at,box}=h;
 const {set,block,gable,rail,chimney}=bayardFrontage(h,-161.755,-389.418,-PI/2-.022);
 const w=6.022,d=10.767;
 block(0,0,w,d,6.037,pale);
 gable(0,0,w,d,6.027,7.977,pale);
 chimney(-.163,-5.203,6.973,8.773,.631);
 set();
 for(let j of [-1,1]){
  light(h,j*1.427,3.878,1.049,1.574,0,false,true);
  if(j===1)door(h,1.45,.686,.035,green);
  else light(h,-1.392,1.148,1.176,1.657)
 }
 light(h,0,6.316,.718,.838);
 for(let k of [-1,1]){
  set(k*w/2,-d/2,k*PI/2);
  for(let i=-1;i<=1;i++){
   const x=i*3.107;
   light(h,x,3.879,.966,1.474);
   light(h,x,1.132,.964,1.479)
  }
 }
 set(0,-d,PI);
 for(let j of [-1,1])for(let y of [1.134,3.89])light(h,j*1.426,y,.95,1.496);
 set();
 // The leg of the porch visible through the trees turns south between
 // the houses. The return length and the post spacing are estimates.
 box(.602,.052,.866,7.194,.561,1.842,0xb9af9c,'masonry',1.742);
 box(.602,.586,.866,7.291,.102,1.911,white);
 box(3.609,.051,-1.94,1.211,.563,3.795,ash);
 box(3.609,.582,-1.942,1.27,.101,3.871,white);
 hip(h,.604,2.007,7.601,4.702,3.31,3.872,slate);
 hip(h,2.913,.811,2.916,4.934,3.284,3.772,slate);
 function post(x,f){
  box(x,.671,f,.146,2.494,.146,cream);
  box(x,.672,f,.242,.19,.238,white);
  box(x,3.019,f,.239,.161,.237,white)
 }
 for(let x of [-2.76,-1.062,.648,2.338,4.014])post(x,1.592);
 for(let f of [-.117,-1.913,-3.619])post(4.014,f);
 rail(-1.058,1.602,.681,3.394,.783);
 rail(3.177,1.602,.681,1.645,.783);
 steps(h,1.476,1.824,1.528,.68,3,4.008,true);
 set(4.014,-1.018,PI/2);
 rail(0,.017,.68,5.18,.787);
 set(-2.764,.77,-PI/2);
 rail(0,.025,.68,1.512,.782);
 at()
}

// Both houses present long ridges parallel to the street. Behind the
// north gable of each main volume the returns drop to a single storey.
function eastPair(h){
 const {at,box,wall,quad,xyz,privet}=h;
 const home=bayardFrontage(h,-160.55,-406.197,-PI/2-.0314);
 const {set,block,lateral,chimney}=home;
 block(0,0,9.521,8.221,5.936,white,h.limewash,2.051,.789);
 block(1.659,-8.196,6.194,2.31,3.168,white,h.limewash,2.051,.742);
 lateral(0,0,9.521,8.221,5.924,8.241,white);
 chimney(3.767,-3.879,6.702,9.327,.684);
 // The dark sash sits inside a pale casing with a thin inner rail.
 function black(x,y,w,t){
  wall(x,y-.071,.023,w+.233,t+.155,cream);
  wall(x,y,.039,w,t,iron);
  for(let i=0;i<2;i++)wall(x,y+.082+i*t/2,.064,w-.138,t/2-.125,0x495453,'lite');
  wall(x,y-.155,.066,w+.314,.114,ash)
 }
 for(let i of [-1,0,1]){
  black(i*3.013,3.815,1.173,1.524);
  if(i){
   black(i*2.993,1.227,1.254,1.667);
   black(i*2.991,.247,.941,.436)
  }
 }
 for(let k of [-1,1]){
  set(k*4.76,-4.113,k*PI/2);
  for(let j of [-1,0,1])for(let y of [1.29,3.811])black(j*2.49,y,.932,1.399)
 }
 set(1.639,-10.518,PI);
 for(let j of [-1,1])light(h,j*1.515,1.19,.971,1.491);
 set();
 door(h,0,.916,.03,iron,1.19);
 box(0,.026,.804,2.774,.894,1.698,ash,'masonry',1.795);
 box(0,.855,.806,2.91,.109,1.747,cream);
 box(0,3.269,.823,3.036,.238,1.882,white);
 for(let k of [-1,1]){
  const x=k*1.203;
  box(x,.958,1.286,.186,2.336,.18,white);
  box(x,.937,1.286,.284,.13,.282,cream);
  box(x,3.128,1.286,.262,.151,.272,cream);
  const p=(u,v,w)=>xyz(k*u,v,w);
  quad(p(1.588,3.476,1.847),p(0,4.168,1.847),p(0,4.168,-.068),p(1.588,3.476,-.068),iron);
  quad(p(1.532,3.49,1.799),p(0,4.151,1.799),p(0,3.49,1.799),p(0,3.49,1.799),cream);
  h.rake(x*1.31,3.468,0,4.17,1.856,.127,white)
 }
 steps(h,0,1.685,2.167,.963,5,4.852,true);
 // The small rear service roof on the blue pair occupies the north half.
 const next=bayardFrontage(h,-162.11,-419.158,-PI/2-.0161);
 next.block(0,0,10.058,10.074,5.991,0x9caeba);
 next.block(-2.454,-10.022,5.057,2.817,3.328,pale);
 next.lateral(0,0,10.058,10.074,5.968,8.71,0x9caeba);
 next.chimney(.127,-7.818,6.03,9.276,.715);
 for(let i of [-1.5,-.5,.5,1.5]){
  light(h,i*2.527,3.956,1.022,1.41);
  if(Math.abs(i)>1)porchDoor(h,i*2.527);
  else light(h,i*2.527,1.217,1.126,1.655)
 }
 for(let k of [-1,1]){
  next.set(k*5.03,-5.064,k*PI/2);
  for(let j of [-1,0,1])for(let y of [1.209,3.965])light(h,j*3.068,y,1.079,1.446);
  light(h,0,6.382,.834,1.279)
 }
 next.set();
 // Extend the porch and planter through the grass at -.08. Keep both
 // top surfaces and the threshold in place.
 box(0,-.113,.894,9.956,.719,1.852,0xbca992,'masonry',1.883);
 box(0,.591,.913,10.005,.107,1.911,white);
 hip(h,0,2.056,10.519,4.572,3.27,3.816,0x687074);
 for(let k of [-1,1]){
  for(let x of [.968,2.748,4.694]){
   box(x*k,.681,1.536,.178,2.475,.182,white);
   box(x*k,.688,1.536,.254,.155,.257,cream)
  }
  steps(h,k*3.793,1.867,1.663,.692,3,2.971,true)
 }
 next.rail(0,1.571,.689,5.48,.811);
 box(0,-.113,2.327,5.467,.399,.795,ash,'masonry',1.077);
 for(let i=-3;i<=3;i++)privet(i*.723,.213,2.337,.775,.527+.029*(i%3),.657);
 next.set(-2.49,-12.836,PI);
 for(let k of [-1,1])light(h,k*1.103,1.198,1.059,1.237);
 at()
}

function houseNumber(h,digits,vertical=false){
 const w=vertical?64:192,t=vertical?192:64;
 return h.canvas('John Street '+digits,w,t,g=>{
  g.fillStyle='#fff';g.fillRect(0,0,w,t);
  g.fillStyle='#242629';g.font='bold 54px Arial';g.textAlign='center';
  if(vertical)for(let i=0;i<3;i++)g.fillText(digits[i],32,51+i*64);
  else g.fillText(digits,96,51)
 })
}

// One entrance at each end of the full porch. Only the south door's
// number is legible in the oblique view through the tree.
function porchDoor(h,x){
 const {box,wall}=h;
 box(x,.689,.075,1.306,2.276,.149,cream);
 wall(x,.699,.159,1.105,2.183,0x797b78);
 wall(x,.711,.17,1.053,2.145,white);
 for(const k of [-1,1]){
  box(x+k*.226,.906,.177,.343,1.176,.032,pale)
 }
 for(const k of [-1,0,1])for(const y of [2.413,2.591]){
  wall(x+k*.278,y,.181,.241,.144,0x536266,'lite')
 }
 box(x+.423,1.634,.196,.079,.145,.081,iron);
 box(x+.366,1.687,.247,.161,.029,.037,iron);
 if(x>0){
  wall(x,2.214,.183,.348,.116,white,houseNumber(h,'133'));
  box(x-.844,2.034,.088,.151,.273,.189,iron);
  wall(x-.844,2.074,.19,.106,.166,0xffe3be)
 }
}

// The low blue porch and the taller tan facade share a footprint in the
// supplementary plan. The 2015 height profile separates their rooflines.
function westPair(h){
 const blue=bayardFrontage(h,-177.091,-407.403,PI/2+.049);
 const high=bayardFrontage(h,-176.82,-415.289,PI/2+.064);
 h.level(-177.091,-407.403,()=>stonePorch(h,blue));
 h.level(-177.122,-412.354,()=>tallFront(h,high));

 // The brick forecourt and drive follow grade. The houses stand at a
 // slight angle to John, so meet the sidewalk along its own bearing.
 high.set();
 const pt=(x,f)=>h.xyz(x,.131,f);
 const edge=x=>pt(x,1.146+.086*x);
 h.quad(edge(-4.795),edge(4.795),pt(4.795,-1.475),pt(-4.795,-1.475),
  0xe4a28a,'masonry',5.149,1.458);
 h.quad(edge(4.795),edge(7.946),pt(7.946,-12.778),pt(4.795,-12.778),
  0xc4b8a6,'concrete',1.976,8.932);
 h.privet(8.319,.023,-.422,.683,1.013,3.204);
 h.at()
}

function stonePorch(h,blue){
 const {wall,box,pole,rake}=h;
 const azure=0xc2d7df,w=5.908,body=13.85;
 blue.block(0,-1.561,w,body,5.891,azure);
 // Keep the measured low ridge, set back behind the flat front cornice.
 hip(h,0,-1.436,w+.297,body+.285,5.891,7.159);
 box(0,5.688,-1.547,w+.276,.449,.368,white);
 box(0,6.099,-1.544,w+.397,.081,.492,cream);
 for(let i of [-1,0,1]){
  light(h,i*1.802,3.693,1.073,1.594,-1.551);
  if(i===-1)door(h,-1.819,.48,-1.492,0x6d797f);
  else light(h,i*1.771,1.081,1.037,1.543,-1.441)
 }
 wall(0,.419,-1.533,w,2.601,0xc5baa8,'masonry',3.355,1.587);
 box(0,0,-.711,w,.417,1.697,0x938576,'masonry',1.474);
 box(0,.413,-.702,w+.09,.089,1.767,ash);
 box(0,3.003,-.729,w+.247,.201,1.883,cream);
 // Four turned posts on gray plinths. The left opening meets the steps.
 for(const x of [-2.712,-.904,.904,2.712]){
  box(x,.492,-.099,.294,.568,.308,0x9da29f);
  box(x,1.048,-.099,.346,.088,.359,0xb5b7b2);
  pole(x,1.129,-.099,.091,.354,white,.062);
  pole(x,1.479,-.099,.062,1.231,white,.082);
  for(const y of [1.184,1.441,2.659])pole(x,y,-.099,.104,.065,white,.1);
  box(x,2.708,-.099,.171,.312,.173,white);
  for(const k of [-1,1])if(Math.abs(x+.301*k)<2.903)rake(x,2.739,x+.301*k,3.023,-.086,.081,white);
 }
 blue.rail(.904,-.121,.492,3.616,.754);
 steps(h,-1.811,.161,1.372,.502,2,1.228);
 blue.set(-w/2,-8.459,-PI/2);
 for(let i of [-2,-1,0,1,2])for(let y of [1.024,3.617])light(h,i*2.627,y,.987,1.364);
 blue.set(0,-15.421,PI);
 for(let j of [-1,1])for(let y of [1.103,3.625])light(h,j*1.326,y,.998,1.61)
}

function tallFront(h,high){
 const {box,sash}=h;
 const tan=0xe4cda9,face=-1.459;
 high.block(0,face,9.589,12.767,8.728,tan);
 high.lateral(0,-1.456,9.589,6.341,8.714,10.407,tan);
 high.gable(0,-4.809,9.59,9.415,8.733,10.292,tan);
 high.chimney(-.229,-4.518,9.477,11.76,.793);
 for(const y of [4.049,6.82])for(const i of [-1,0,1]){
  sash(2.875*i,y,1.228,1.542,face,{cols:1,rows:2,col:white,depth:.063,sill:false});
 }
 // The exposed south wall above the blue roof is blank in the oblique view.
 high.set(4.792,-7.765,PI/2);
 for(let y of [4.019,6.836])for(let j of [-1.5,-.5,.5,1.5])light(h,j*3.031,y,1.049,1.446);
 high.set(0,-14.234,PI);
 for(let y of [1.268,4.119,6.797])for(let i of [-1,0,1])light(h,i*2.638,y,1.103,1.479);
 high.set();
 // The projection in the oblique view belongs to the hood. The large
 // gridded light sits against the same clapboard wall as the black door.
 sash(1.612,.904,4.333,1.914,face,{cols:7,rows:4,col:white,bar:.036,depth:.061,sill:false});
 box(1.612,.782,face+.058,4.587,.091,.19,white);
 shedHood(h,face);
 brickEntry(h,face)
}

function shedHood(h,face){
 const {box,quad,xyz,pole}=h;
 const edge=face+1.128,w=9.721,r=w/2;
 // A short soffit closes the bottom. The shingled roof bears against the
 // wall, with triangular cheeks at its ends and no columns on the walk.
 box(0,3.136,face+.526,w,.113,1.089,white);
 quad(xyz(-r,3.261,edge),xyz(r,3.261,edge),xyz(r,3.695,face-.035),xyz(-r,3.695,face-.035),
  slate,h.slates,4.694,.635);
 for(const x of [-r,r])quad(xyz(x,3.236,edge),xyz(x,3.23,face),
   xyz(x,3.681,face),xyz(x,3.261,edge),cream);
 box(0,3.082,edge-.075,w,.184,.133,white);
 box(0,3.139,edge+.027,w+.085,.114,.092,0xb9b9af);
 const drain=-4.657;
 box(drain,3.092,face+.599,.091,.085,1.035,white);
 pole(drain,.096,face+.117,.057,3.044,white,.057);
 for(const y of [.531,2.581])box(drain,y,face+.093,.142,.047,.169,0xbab9ad)
}

function brickEntry(h,face){
 const {box,wall,quad,xyz}=h;
 const x=-2.943,landing=.811,run=.273,rise=.167,rear=-.972,start=-.542;
 door(h,x,landing,face+.013,iron,1.074);
 wall(x+.603,1.844,face+.131,.111,.333,white,houseNumber(h,'132',true));
 box(x+.996,1.441,face+.103,.427,.314,.196,iron);
 box(x+.996,1.722,face+.133,.471,.057,.246,iron);
 box(x+.993,2.183,face+.108,.167,.312,.221,iron);
 wall(x+.993,2.244,face+.227,.10,.162,0xffe3a3);

 // The top tread continues back to the threshold. All four brick risers
 // have a pale cap, and the posts meet the rails at their actual ends.
 for(let i=0;i<4;i++){
  const y=landing-i*rise,front=start+(i+.5)*run,back=i?front-run:face;
  box(x,0,(front+back)/2,1.995,y-.055,front-back,0xd18a76,'redbrick',1.76);
  box(x,y-.055,(front+back+.023)/2,2.034,.055,front-back+.023,0xc2bcb0,'concrete',1.34)
 }
 for(const k of [-1,1]){
  const u=x+k*.921;
  for(const [f,y] of [[rear,landing],[start,landing],[start+3*run,landing-3*rise]]){
   box(u,y,f,.041,.842,.041,iron)
  }
  box(u,landing+.821,(rear+start)/2,.053,.048,start-rear,iron);
  const p=(j,y,s)=>xyz(u+.026*s,landing+.821-j*rise+y,start+j*run);
  for(const s of [-1,1])quad(p(0,0,s),p(3,0,s),p(3,.048,s),p(0,.048,s),iron);
  for(const y of [0,.048])quad(p(0,y,-1),p(0,y,1),p(3,y,1),p(3,y,-1),iron);
  quad(p(3,0,-1),p(3,0,1),p(3,.048,1),p(3,.048,-1),iron)
 }
}

export function johnNorth(h){
 lawn(h);
 yellowGable(h);
 oneTwentyFive(h);
 eastPair(h);
 westPair(h);
 h.at()
}
