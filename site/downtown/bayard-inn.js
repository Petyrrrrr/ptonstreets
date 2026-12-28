// Two raised porches facing the Palmer House wall. The front garden
// steps and the second flights to the porches are separate. There is
// no public shortcut through either lot.
const {PI,sin,cos}=Math;
const chalk=0xf6f3e8,ivory=0xefe8da,iron=0x283333,stone=0xb6a692;
const green=0x304639,slate=0x535862,roof=0x444d53;

function garden(h,frontage,atInn){
 const {box,xyz,quad,floor,plant}=h;
 const {set}=frontage;
 const reach=atInn?14.76:12.834,porch=atInn?3.071:.268;
 const gate=atInn?0:1.086;
 set();
 const width=atInn?18.889:18.465;
 const from=atInn?2.487:-1.521,to=reach-1.48;
 box(0,.042,(to+from)/2,width,.699,to-from,0x958371,'masonry',1.292);
 floor(0,.748,(to+from)/2,width-.01,to-from-.01,0xb4b98f,'grass',3.42,2.169);
 const walk=atInn?2.746:2.468;
 floor(gate,.769,(to+porch)/2,walk,to-porch+.197,0xcbbda9,'concrete',1.373,5.337);
 for(let j=0;j<4;j++){
  const top=.769-.155*j;
  box(gate,.027,to+.177+j*.357,walk+.172,top-.027,.362,stone,'masonry',1.292);
  box(gate,top-.052,to+.188+j*.357,walk+.249,.062,.366,0xd6ccba)
 }
 // Timber stairs under the villa roof and a stone flight at the inn.
 for(let j=0;j<5;j++){
  const top=1.492-.144*j;
  box(gate,.732,porch+.162+j*.322,walk,top-.732,.327,atInn?stone:ivory);
  box(gate,top-.034,porch+.172+j*.322,walk+.07,.043,.351,atInn?0xcbb9a3:chalk)
 }
 for(const k of [-1,1]){
  const x=gate+k*(walk/2-.041);
  function rail(f,t,d,r,tint){
   for(let j=0;j<=3;j++)box(x,t-r*j/3,f+d*j/3,.051,.827,.052,tint);
   const p=(s,y)=>xyz(x,t-r*s+y,f+d*s);
   quad(p(0,.802),p(1,.802),p(1,.872),p(0,.872),tint)
  }
  if(!atInn)rail(to,.77,1.446,.607,iron);
  rail(porch,1.602,1.67,.721,atInn?iron:chalk);
  if(!atInn){
   const [a,,b]=xyz(gate+k*3.883,0,to-1.297);
   plant(a,b,2.182,1.863,0x637f45,17);
   plant(a+.15,b+.317,1.486,1.412,0x728552,10);
   continue
  }
  // Inside edge of each flower bed curls toward the street. Use
  // actual wall depth here since the beds are low enough to see over.
  const arc=(i,q,y)=>{
   const a=i*PI/24;
   return xyz(k*(1.598+(2.419+q)*(1-cos(a))),y,to-1.243+(2.46+q)*sin(a))
  };
  for(let i=0;i<12;i++){
   const j=i+1;
   for(let q of [0,-.601]){
    quad(arc(i,q,.055),arc(j,q,.055),arc(j,q,.86),arc(i,q,.86),stone,'masonry',.248,.61)
   }
   quad(arc(i,.049,.892),arc(j,.049,.892),arc(j,-.668,.892),arc(i,-.668,.892),0xd7c8ae);
   const [a,,b]=arc(i,-.378,.936);
   plant(a,b,1.094,.417,0x809458,5);
   plant(a+.023,b,1.288,.197,i%3?0xeca89b:0xe8e0c6,5)
  }
  box(k*6.658,.02,to+.804,5.159,.849,.688,stone,'masonry',1.251);
  box(k*6.648,.831,to+.793,5.224,.117,.816,0xccbca8);
  frontage.hedge(k*6.651,to+.522,4.985,1.179,.621,0x75894c)
 }
}

function tenBayard(h,front){
 const {box,wall,quad,xyz,floor,sash,roof:hip}=h;
 const f=front(h,-457.192,-60.624,1.65726);
 const {set,block,ends,window,chimney,rail,door,hedge}=f;
 // The porch and the shallow wrap cover a lower level at the mapped
 // front line. The taller, inset north block has three actual stories.
 block(-2.272,-16.421,6.543,15.939,6.843,0xe2dcd0);
 f.gable(-2.272,-16.421,6.543,15.939,6.843,9.923,0xe2dcd0);
 ends(-2.272,-16.421,6.543,15.939,4,[1.419,4.678]);
 block(5.636,-9.009,9.03,9.141,10.679,ivory);
 hip(5.636,-13.58,9.07,9.173,10.678,1.596,slate);
 ends(5.636,-9.009,9.03,9.141,3,[1.363,4.733,8.068],green);
 for(let y of [1.368,4.756,8.082])for(let u of [5.795,8.686])window(u,y,1.086,1.973,-8.998,green);
 block(-1.059,-1.818,11.594,14.763,9.921,chalk,h.boards,1.463,1.639);
 hip(-1.059,-9.201,11.748,14.826,9.918,3.514,slate);
 ends(-1.059,-1.818,11.594,14.763,4,[2.213,6.341],green);
 chimney(-4.737,-10.119,10.172,14.86,1.048);
 chimney(4.362,-13.804,9.827,14.168,.95);
 // A single dormer and twin narrow upper lights on the left.
 // Extend the cheeks into the main hip at the height of the dormer
 // eaves. The ridge meets the slope farther upslope than the cheeks.
 box(-3.326,10.077,-4.867,2.798,2.162,4.85,ivory);
 f.gable(-3.326,-2.44,2.788,6.05,12.203,12.975,chalk);
 for(let j of [-1,1])window(-3.326+j*.567,10.236,.874,1.671,-2.434);
 set(0,-1.818);
 for(let u of [-4.726,-1.438,2.742]){
  sash(u,6.274,1.281,2.281,.038,{rows:4,shutter:green});
  if(u<0)sash(u,2.177,1.311,2.363,.031,{rows:4,shutter:green})
 }
 door(1.086,1.649,.036,1.392,2.389,0x283532);
 h.fanlight(1.086,4.553,.198,.869,.457,chalk,5);
 for(let j=-6;j<=6;j++){
  const u=j*.91-1.036;
  for(let k of [-1,1])box(u+k*.112,9.321,.163,.097,.563,.427,chalk);
  box(u,9.754,.144,.478,.158,.494,ivory)
 }
 box(-1.044,9.145,.189,11.836,.119,.371,ivory);
 box(-1.07,9.834,.156,12.286,.193,.603,chalk);
 set();
 box(-.181,.054,-.781,13.395,1.584,2.096,ivory,'Bank porch lattice',1.317);
 box(-.181,5.242,-.804,13.738,.206,2.288,chalk);
 box(-.181,5.449,-.842,13.928,.097,2.45,roof);
 for(let u of [-6.461,-2.955,-.384,2.549,6.214]){
  box(u,1.612,.072,.156,3.651,.188,chalk);
  for(let y of [1.638,1.891,4.842,5.096])box(u,y,.072,.247,.122,.257,ivory);
  for(let k of [-1,1]){
   const p=(d,y)=>xyz(u+k*d,y,.106);
   quad(p(.052,4.511),p(.792,5.217),p(.624,5.229),p(.041,4.897),chalk)
  }
 }
 rail(-3.451,.093,1.658,6.123);rail(4.416,.099,1.653,3.658);
 garden(h,f,false);
 hedge(-6.422,8.572,4.477,1.413,.953);
 hedge(7.162,8.741,4.037,1.493,.99);
 floor(12.439,.051,-7.263,3.289,40.364,0x989491,'asphalt',1.431,15.224);
 h.at()
}

function veranda(h,front){
 const {box,wall,quad,xyz,pole,sash,directory}=h;
 const f=front(h,-467.332,-120.795,1.66944);
 const {set,block,ends,window,chimney,lateral,column,door,rail,hedge}=f;
 // The long back extension recedes from both corners of the main
 // façade. Its roof turns perpendicular to the original gambrel.
 block(-1.428,-10.669,13.86,8.616,7.808,ivory);
 f.gable(-1.433,-10.69,13.838,8.62,7.81,11.987,ivory);
 ends(-1.428,-10.669,13.86,8.616,3,[1.854,5.179]);
 block(.078,-19.07,5.934,3.511,7.846,ivory);
 f.gable(.078,-19.07,5.934,3.511,7.846,10.667,ivory);
 block(-9.11,-6.987,2.284,13.54,4.167,ivory);
 block(0,0,15.993,11.618,7.834,chalk,h.boards,1.462,1.611);
 lateral(0,0,15.993,11.618,7.831,12.083,chalk,10.936,0x666760);
 ends(0,0,15.993,11.618,4,[2.044,5.337]);
 for(let k of [-1,1]){
  for(let z of [-3.412,-8.313])chimney(k*2.37,z,10.765,12.91,.849);
  for(let a of [3.211,6.218]){
   const u=k*a;
   sash(u,2.127,1.322,1.817,.014,{cols:3,rows:6,shutter:green});
   sash(u,5.077,1.271,1.991,.018,{cols:3,rows:6,shutter:green})
  }
 }
 // Three low shed dormers stand just in front of the change of pitch.
 for(let u of [-5.224,0,5.224]){
  const w=u?2.687:3.246;
  box(u,8.131,-.806,w,1.681,2.181,chalk);
  box(u,9.784,-.801,w+.302,.103,2.352,roof);
  for(let k of [-1,1])window(u+k*w*.212,8.28,w*.339,1.314,.288)
 }
 // Centered square bay above a dark, shallow standing-seam roof.
 box(0,4.597,.923,4.332,3.157,2.087,chalk,h.boards,1.433);
 box(0,7.643,.962,4.727,.262,2.306,ivory);
 for(let i of [-1,1]){
  sash(i*.747,4.891,1.101,2.317,1.987,{rows:6});
  set(2.166*i,.896,i*PI/2);window(0,4.921,1.092,2.224);
  set()
 }
 rail(0,2.211,4.747,3.594,.732);
 door(0,1.627,.022,1.667,2.116,green);
 box(0,.041,1.498,16.228,1.588,3.152,ivory,'Bank porch lattice',1.327);
 box(0,4.13,1.501,16.357,.154,3.382,chalk);
 const p=(u,f)=>xyz(u,4.323+.152*(3.464-f),f);
 quad(p(-8.267,3.472),p(8.267,3.472),p(8.267,-.116),p(-8.267,-.116),roof);
 for(let j=-14;j<=14;j++){
  const u=j*.561;
  quad(p(u,3.469),p(u,-.083),xyz(u,4.91,-.083),xyz(u,4.376,3.469),iron)
 }
 box(0,4.237,3.401,16.669,.159,.183,iron);
 for(let u of [-7.786,-4.621,-1.762,1.762,4.621,7.786]){
  column(u,2.779,1.631,4.164,.147);
  for(let k of [-1,1])h.rake(u,3.689,u+k*.478,4.137,2.836,.074,chalk)
 }
 for(let k of [-1,1])rail(k*4.783,2.803,1.662,6.123,.782);
 garden(h,f,true);
 // The two small lights and the banner belong to the garden. Give
 // both faces of the banner original typography, without a crest.
 for(let s of [-1,1]){
  const u=s*2.848;
  pole(u,.66,11.189,.089,2.109,iron,.054,7);
  pole(u,2.746,11.189,.113,.414,0xeee4bc,.177,6);
  pole(u,3.149,11.189,.212,.183,iron,.051,6);
  for(let i=0;i<6;i++){
   const a=PI*i/3;
   pole(u+.146*cos(a),2.755,11.189+.146*sin(a),.017,.41,iron,.017,4)
  }
  hedge(s*5.737,11.491,5.673,1.138,.982);
  hedge(s*2.148,8.266,1.202,1.366,.791,0x667a46)
 }
 const post=8.921;
 box(post,.025,13.291,.172,3.282,.168,green);
 box(post,2.976,12.616,.129,.134,2.009,green);
 pole(post,3.29,13.291,.152,.167,0xb09260,.036,6);
 for(let j of [-1,1])box(post,2.69,12.352+j*.392,.026,.299,.039,iron);
 box(post,1.029,12.352,.063,1.692,1.024,0xbe7a37);
 for(let s of [-1,1]){
  set(post,12.352,s*PI/2);
  wall(0,1.117,.043,.916,1.498,0xe2b66f);
  h.mark('peacock',0,1.927,.055,.913,.196,0x3f3a29);
  h.mark('inn',0,1.716,.056,.532,.191,0x403827);
  wall(0,2.213,.054,.521,.022,0x8d7544)
 }
 // Red café umbrellas read through the tree on the south. The pale
 // canopy on the other side stops short of the mapped service lane.
 set();
 for(const [u,v,tint] of [[-6.956,5.719,0xb74238],[-4.849,8.316,0xb23e37],[6.311,5.259,chalk]]){
  pole(u,.744,v,.037,2.869,iron,.037,6);
  pole(u,3.072,v,1.594,.639,tint,.121,8);
  pole(u,2.964,v,1.581,.117,tint,1.594,8);
  pole(u,.759,v,.126,.626,iron,.079,7);
  box(u,1.383,v,1.049,.074,1.051,0x897460)
 }
 directory.push({name:'The Peacock Inn',address:'20 Bayard Ln',
  aliases:['The Perch at Peacock Inn'],x:-467.332,z:-120.795,
  nx:sin(1.66944),nz:cos(1.66944),width:15.993,
  view:[-449.356,-122.571,1.669,.141]});
 h.at()
}

export function bayardInn(h,frontage){
 tenBayard(h,frontage);veranda(h,frontage)
}
