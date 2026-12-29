// The intersection pairs a stone-faced sanctuary and an earlier school.
// All dimensions are approximate exterior work. The public walk reaches
// the church steps and the two street corners.
import {gable,porch,returns} from './nassau-porches.js';
import {stairs,balustrade} from './nassau-stoops.js';
const {PI}=Math;
const white=0xf3eddf,cream=0xe9dfc8,stone=0xaea99e,slate=0x565959;
const charcoal=0x373e41,red=0x942e22,iron=0x2c3330,brick=0xcd8f6c;
const west=PI/2-.041;

export function macleanStreet(g){
 at164(g);
 southernGables(g);
 northernGables(g);
 mountPisgah(g);
 douglass(g);
 g.at()
}

// Seven lights and a forked center post. Deep blues and warm borders
// indicate leaded glass without reproducing the design of any pane.
function tracery(g){
 return g.canvas('Witherspoon pointed window',352,512,c=>{
   const frame=()=>{
     c.beginPath();c.moveTo(18,496);c.lineTo(18,216);
     c.quadraticCurveTo(18,103,176,16);
     c.quadraticCurveTo(334,103,334,216);
     c.lineTo(334,496);c.closePath()
   };
   frame();c.strokeStyle='#493932';c.lineWidth=29;c.lineJoin='round';c.stroke();
   c.strokeStyle='#a09e97';c.lineWidth=22;c.stroke();
   c.strokeStyle='#403932';c.lineWidth=7;c.stroke();c.clip();
   const grad=c.createLinearGradient(0,96,0,498);
   grad.addColorStop(0,'#473c34');grad.addColorStop(.43,'#596c75');
   grad.addColorStop(.64,'#48595e');grad.addColorStop(1,'#3b4046');
   c.fillStyle=grad;c.fillRect(0,0,352,512);
   for(const s of [-1,1]){
     const x=176+s*79;
     for(const y of [267,361,454]){
       c.strokeStyle='#947050';c.lineWidth=7;c.strokeRect(x-66,y-38,133,76);
       c.lineWidth=2.35;c.strokeStyle='#362f2d';
       for(let j=-3;j<4;j++){
         const u=x+19.79*j;
         c.beginPath();c.moveTo(u,y-38);c.lineTo(u+9.896,y);
         c.lineTo(u,y+38);c.lineTo(u-9.896,y);c.closePath();c.stroke()
       }
     }
   }
   c.beginPath();c.moveTo(176,505);c.lineTo(176,227);
   for(const x of [18,334]){
     c.moveTo(176,229);c.quadraticCurveTo(176,141,x,135)
   }
   for(const y of [222,313,408]){
     c.moveTo(13,y);c.lineTo(339,y)
   }
   c.strokeStyle='#39312b';c.lineWidth=13;c.stroke();
   c.strokeStyle='#f0eadd';c.lineWidth=7.87;c.stroke();
   const reflection=c.createLinearGradient(0,0,304,250);
   reflection.addColorStop(0,'#bac6cc00');reflection.addColorStop(.71,'#e8edeb47');
   reflection.addColorStop(1,'#d4dedf10');c.fillStyle=reflection;c.fillRect(0,0,352,512)
 },'cutout')
}

function mountPisgah(g){
 const {at,xyz,box,wall,body,quad,ashlar,stroke}=g;
 const x=5.831,z=-553.674,a=west,w=10.351,half=w/2,d=21.866;
 const h=9.307,peak=12.159,stonework=0xffc6bb,ledge=0xe0cdb6;
 const level=.521;
 // The rectified Maclean sidewalk takes a narrow slice out of the north
 // edge of the mapped outline. Keep the two buttresses behind the walk.
 g.apron(5.183,-558.577,10.567,-548.199,0xd2cbbb,'concrete',.117);
 at(x,z,a);
 box(0,.007,-d/2,w,h,d,white,g.plaster,2.564);
 for(let i=0;i<6;i++)g.solid(-half,half,-i*d/6,-(i+1)*d/6);
 gable(g,half,h,peak,d+.044,white,ledge,.065,g.plaster);
 wall(0,.007,.095,w,h+.019,stonework,ashlar,w/2.676,h/1.049);
 const crest=peak+.193;
 quad(xyz(-half,h,.095),xyz(half,h,.095),xyz(0,crest,.095),xyz(0,crest,.095),
      stonework,ashlar,1,1,1,[0,0,w/2.676,0,half/2.676,(crest-h)/1.049,half/2.676,(crest-h)/1.049]);
 for(const s of [-1,1]){
   stroke(s*half,h,0,crest,.282,.182,ledge);
   const [u,,v]=xyz(s*(half-.328),0,.163);
   at(u,v,a+s*.661);
   box(0,-.032,0,.874,10.424,.875,stonework,ashlar,1.647);
   box(0,.054,.038,.992,1.666,.952,stonework,ashlar,1.579);
   for(const y of [1.641,8.85,10.279])box(0,y,.019,1.066,.159,1.035,ledge);
   const corners=[[-.516,-.516],[.516,-.516],[.516,.516],[-.516,.516]];
   const tip=xyz(0,11.374,0);
   for(let j=0;j<4;j++){
     const [m,n]=corners[j],[r,t]=corners[(j+1)%4];
     quad(xyz(m,10.432,n),xyz(r,10.432,t),tip,tip,j%2?0x99938d:0xbab1a4)
   }
   at(x,z,a);
   g.solid(s*half-.441,s*half+.441,.737,-.11)
 }
 // The lower stone surround is slightly wider at the top corners.
 box(0,.3,.129,2.746,2.946,.361,ledge);
 box(0,3.041,.187,3.008,.288,.424,cream);
 box(0,3.291,.232,3.151,.13,.469,ledge);
 wall(0,level,.328,2.336,2.541,0x542b22);
 for(const s of [-1,1]){
   const u=.561*s;
   wall(u,level+.018,.349,1.093,2.449,red);
   for(const y of [level+.182,level+1.063]){
     const hh=y<1?.699:1.189;
     wall(u,y,.358,.822,hh,0x73251f);
     wall(u,y+.046,.364,.739,hh-.086,0x9f3829)
   }
   wall(u,level+.04,.355,1.02,.12,0xc19553);
   box(.103*s,1.479,.385,.041,.329,.082,0xc19553);
   box(s*1.58,2.14,.18,.15,.36,.15,iron);
   wall(s*1.58,2.21,.265,.09,.22,0xffe4a8);
   g.pot(2.046*s,1.136,.343,{base:.119,tub:0x48453b,flowers:true})
 }
 stairs(g,0,level,.305,3.357,2,.773,{rails:false,landing:0});
 g.solid(-1.686,1.686,1.151,.047);
 wall(0,3.861,.148,4.439,6.342,0xffffff,tracery(g));
 box(0,3.72,.163,4.688,.236,.424,ledge);
 g.landmarks.mtPisgah=xyz(0,6.625,.17);
 g.addShop('Mt. Pisgah AME Church','172 Witherspoon St',-half,half,1.149);
 g.directory.at(-1).view=[16.176,-553.647,PI/2,.292];
 // Maclean return, tall rectangular openings over small basement lights.
 const [f,,t]=xyz(half,0,-d/2);
 at(f,t,a+PI/2);
 box(0,9.119,.107,d+.042,.233,.26,white);
 box(0,.011,.044,d,.417,.147,stone);
 for(let k=0;k<5;k++){
   const u=(k-2)*3.939;
   box(u,4.051,.059,1.934,3.793,.13,white);
   for(const j of [-1,1])
     g.sash(u+.433*j,4.173,.741,3.538,{z:.12,cols:2,rows:5,frame:white,glass:0x515956,sill:0});
   box(u,3.964,.116,2.074,.153,.264,stone);
   g.light(u,1.013,1.31,1.158,2);
   box(u,.941,.083,1.418,.129,.27,stone)
 }
 at(x,z,a);
 const [p,,q]=xyz(-half-3.093,0,-.094);
 at(p,q,a);
 const run=6.324;
 body(run,d-.267,3.224,white,g.plaster);
 wall(0,0,.081,run,3.243,0xffe1c8,ashlar,run/2.676,3.246/1.049);
 for(const j of [-1,1])g.sash(1.296*j,1.087,1.319,1.364,{z:.082,cols:2,rows:2,frame:white,sill:stone});
 for(const v of [.082,-d+.192])quad(xyz(-run/2,3.221,v),xyz(run/2,3.221,v),
   xyz(run/2,4.114,v),xyz(run/2,4.114,v),stonework,ashlar,run/2.676,.931);
 quad(xyz(-run/2-.153,3.242,.211),xyz(run/2,4.123,.211),
      xyz(run/2,4.123,-d),xyz(-run/2-.153,3.242,-d),slate,'masonry',2.46,d/2.6);
 stroke(-run/2-.153,3.242,run/2,4.123,.227,.125,white);
 const [r,,s]=xyz(-run/2,0,-d/2);
 at(r,s,a-PI/2);
 for(const u of [-7.613,-2.911,1.659])
   for(const j of [-1,1])g.light(u+.601*j,.877,1.061,1.764,3);
 g.light(7.113,.191,1.166,2.272,7);
 g.awning(7.113,2.314,2.539,0x78483d,{reach:.986,rise:.574});
 at();
 g.path([[8.882,-558.65],[9.087,-541.602],[-2.408,-541.928]],1.307,
        {color:0xc6bba6,height:.092})
}

function douglass(g){
 const {at,xyz,box,body,light,pitched}=g;
 const x=3.16,z=-580.648,a=PI/2-.016,w=12.395,d=10.161;
 const deck=.988,h=8.357,peak=10.804,facade=0xddd9c9;
 at(x,z,a);
 body(w,d,h,facade,g.plaster,{scale:2.357});
 box(0,.042,-d/2,w+.117,deck-.054,d+.127,stone,'stucco',2.064);
 pitched(-w/2,w/2,h,peak,d,slate,{over:.226,end:facade,endKey:g.plaster,key:'masonry',ridge:-4.312});
 box(0,h-.232,.077,w+.131,.247,.337,slate);
 for(const s of [-1,1]){
   for(const y of [1.647,5.247])for(const j of [-1,1])
     light(4.046*s+j*.652,y,1.127,2.099,3);
   const [u,,v]=xyz(s*w/2,0,-d/2);
   at(u,v,a+s*PI/2);
   for(const y of [1.638,5.257]){
     for(const j of [-1,1])light(s*2.147+j*.676,y,1.169,2.139,3);
     light(-s*2.384,y,1.161,2.111,3)
   }
   for(const j of [-1,1])light(-.642*s+j*.81,h+.228,1.008,1.423,3);
   at(x,z,a)
 }
 // Narrow entrance pavilion with an offset door, then the wider rear arm.
 const [p,,q]=xyz(0,0,2.351);
 at(p,q,a);
 body(3.992,2.528,h,facade,g.plaster);
 gable(g,1.996,h,10.324,6.186,facade,slate,.07,g.plaster);
 light(-.69,deck,1.161,2.418,7);
 box(-1.42,deck+1.78,.1,.13,.3,.13,iron);
 g.wall(-1.42,deck+1.84,.175,.08,.18,0xffe4a8);
 light(.729,1.671,1.104,2.006,3);
 for(const s of [-1,1]){
   light(s*.674,5.269,1.145,2.04,3);
   const [u,,v]=xyz(1.996*s,0,-1.154);
   at(u,v,a+s*PI/2);
   for(const y of [1.641,5.261])light(0,y,.936,2.026,3);
   at(p,q,a)
 }
 const wood=0x72503c;
 box(.269,.044,.917,3.396,deck-.038,1.751,wood);
 box(.269,deck-.082,.895,3.486,.117,1.854,0x977159);
 for(const u of [-1.342,1.881])box(u,deck,1.689,.133,1.061,.147,wood);
 balustrade(g,-1.336,1.886,deck,1.689,wood);
 for(const y of [deck+.249,deck+.914])box(1.882,y,.819,.108,.093,1.724,wood);
 const [front,,side]=xyz(-1.379,0,.884);
 at(front,side,a-PI/2);
 stairs(g,0,deck,0,1.497,5,1.586,{landing:.707,rail:wood,tint:0x80583e});
 // The mapped tree is at 10.5,−577.5, just inside the opening.
 g.path([[6.376,-577.17],[8.072,-577.982],[10.516,-578.739],[11.497,-578.754]],1.461,
        {height:.084,color:0xd4c7ae});
 at(p,q,a);
 g.addShop('Douglass Hall','184 Witherspoon St',-2.996,2.996,1.537);
 g.landmarks.douglassHall=xyz(0,8.191,.11);
 at(x,z,a);
 const [r,,t]=xyz(.159,0,-d+.141);
 at(r,t,a);
 body(7.722,5.386,8.434,facade,g.plaster);
 gable(g,3.861,8.412,9.687,5.433,facade,white,.07,g.plaster);
 returns(g,r,t,a,7.722,5.386,8.434,{base:deck});
 at();
 const fence={flat:true,tint:0x535956,pitch:.149};
 g.rails([[-11.26,-571.274],[9.539,-570.274],[10.209,-577.737]],.982,fence);
 g.rails([[10.292,-579.729],[10.506,-587.183]],.982,fence);
 for(const z of [-574.842,-575.949,-584.541,-586.356])
   g.plant(8.831,z,.571,.927,0x768151,6);
 at()
}

// Street-facing elevations between Shirley Court and Maclean. The
// reduced rear sections rely primarily on roof heights from 2015.
function at164(g){
 const {at,body,box,windowsInRow,light}=g;
 const x=6.337,z=-523.497,w=12.164,d=16.568,h=7.432;
 const color=0xd5c9b4;
 at(x,z,west);
 body(w,d,h,color,g.plaster);
 box(-3.536,.029,-18.727,5.068,7.541,4.611,color,g.plaster,2.264);
 box(0,h-.164,-d/2,w+.135,.229,d+.149,slate);
 box(0,.061,.02,w+.051,.539,.176,stone);
 returns(g,x,z,west,w,d,h,{base:.54});
 for(let j=0;j<2;j++)windowsInRow(0,w,1.393+j*3.43,1.669,5,3,{skip:j?[]:[2]});
 light(0,.388,1.354,2.623,8);
 box(0,3.077,.494,2.051,.092,1.073,slate);
 box(0,3.04,.52,.22,.04,.2,0xffe6ad);
 for(const s of [-1,1]){
   box(s*.88,2.14,.1,.12,.28,.12,iron);
   g.wall(s*.88,2.2,.17,.075,.16,0xffe4a8)
 }
 stairs(g,0,.419,.024,1.978,2,.612,{rails:false,landing:2.429});
 at()
}

function southernGables(g){
 const {at,body,box,xyz,light,wall}=g;
 for(const [x,z,a,w,d,h,peak,deck,reach,tone] of [
   [28.174,-519.626,-PI/2+.046,7.876,13.979,6.336,8.535,.697,1.534,0xe8dfc8],
   [28.712,-531.367,-PI/2-.038,7.639,10.552,6.329,8.637,.914,1.831,0xd4d6d4]
 ]){
   const first=z>-525;
   at(x,z,a);
   body(w,d,h,tone);
   box(0,-.022,-d/2,w+.064,deck,d+.067,stone,'masonry',2.111);
   gable(g,w/2,h,peak,d+.078,tone);
   returns(g,x,z,a,w,d,h,{base:deck});
   for(const s of [-1,1])light(s*1.549,4.137,1.089,1.614,3);
   light(0,h+.265,.932,1.165,3,.102);
   if(first){
     const entry=2.26;
     porch(g,{half:w/2-.074,top:3.311,deck,d:reach,step:entry,width:1.976,
       posts:[-3.694,-1.257,1.126,3.673],round:true,angle:.379,hip:true});
     light(entry,deck,1.088,2.226,9);
     for(const j of [-1,0,1])light(-1.29+j*1.139,1.144,1.032,1.769,3);
     stairs(g,entry,deck,reach,1.977,4,1.168,{rail:white,landing:4.211})
   }else{
     const entry=-2.295;
     porch(g,{half:w/2-.038,top:3.428,deck,d:reach,step:entry,width:1.747,
       posts:[-3.592,-1.186,3.598],angle:.388,postWidth:.147,hip:true});
     box(1.463,deck,.956,4.63,2.553,1.876,tone,g.siding,1.289);
     wall(1.479,1.289,1.909,3.972,1.812,white);
     for(const s of [-1,1])light(1.479+s*1.392,1.381,.823,1.634,3,1.941);
     wall(1.479,1.405,1.931,1.879,1.563,0x495554,'lite');
     light(entry,deck,1.081,2.261,9);
     box(w/2-.034,.021,-d+.761,.491,7.919,.744,brick,'redbrick',2.146);
     const [u,,v]=xyz(-.869,0,.766);
     at(u,v,a-.581);
     light(0,deck,1.152,2.207,10,.318);
     at(x,z,a);
     stairs(g,entry,deck,reach,1.747,5,1.493,{red:true,landing:3.887,rail:iron});
     const [p,,q]=xyz(-.673,0,-d+.221);
     at(p,q,a);
     body(6.441,4.501,3.475,tone);
     gable(g,3.221,3.357,4.61,4.638,tone)
   }
 }
 at()
}

// The gable at 173 projects on the south. The next pair reverse this
// arrangement, one with a porch recessed into the corner, one glazed.
function northernGables(g){
 const {at,xyz,body,box,light,wall,stroke}=g;
 const navy=0x3b566b;
 for(const [number,x,z,a,w,d,h,peak,deck,reach,tone] of [
   [173,27.321,-543.616,-PI/2-.023,7.09,12.094,6.873,8.977,.904,2.629,0xf2de95],
   [177,27.934,-556.455,-PI/2-.027,7.285,11.263,6.957,9.074,.823,2.743,0xf7f3e7],
   [181,27.913,-569.305,-PI/2-.004,7.771,10.962,7.329,9.284,.972,2.902,0xefe1bb]
 ]){
   const south=number===173,middle=number===177,sign=south?1:-1;
   const key=middle?g.siding:g.plaster;
   at(x,z,a);
   const wing=south?4.743:4.159,off=sign*(w-wing)/2,other=-sign*wing/2;
   const [u,,v]=xyz(0,0,-reach);
   at(u,v,a);
   body(w,d-reach,h,tone,key);
   box(0,-.017,-(d-reach)/2,w+.087,deck,d-reach+.126,stone,'stucco',2.187);
   g.pitched(-w/2,w/2,h,peak,d-reach,slate,{over:.137,end:tone,endKey:g.plaster,key:'masonry'});
   returns(g,u,v,a,w,d-reach,h,{base:deck});
   const [p,,q]=xyz(off,0,reach);
   at(p,q,a);
   body(wing,reach+.146,h,tone,key);
   box(0,.014,-reach/2,wing+.073,deck-.011,reach+.088,stone,'stucco',2.072);
   gable(g,wing/2,h,peak,reach+(d-reach)*.511,tone,white,.061,key);
   light(0,h+.287,.881,1.149,3,.11);
   for(const s of [-1,1]){
     light(s*1.023,h-2.214,1.048,1.763,3,.077,south?navy:0);
     wall(s*(wing/2-.075),deck,.026,.148,h-deck,white)
   }
   if(south){
     for(const s of [-1,1])light(-.611+s*.679,1.377,1.061,1.566,3,.064,navy);
     light(1.289,deck,1.123,2.185,8);
     box(0,3.183,.292,wing+.218,.119,.778,slate);
     box(1.264,3.185,.67,2.196,.116,.736,slate);
     at(x,z,a);
     light(other,4.523,1.026,1.807,3,-reach+.128,navy);
     light(other,1.857,.893,.874,3,-reach+.129);
     stairs(g,off+1.289,deck,.126,1.757,5,1.553,{landing:4.266,rail:white})
   }else{
     for(const s of [-1,1])light(s*.94,1.599,1.024,1.612,3);
     if(!middle){
       for(const s of [-1,1])stroke(.581*s,h+.07,1.287*s,h+.811,.145,.109,slate);
       wall(0,h-.113,.128,wing,.157,slate);
       box(-.927,h-.316,-5.391,.449,2.943,.694,brick,'redbrick',2.001)
     }
     at(x,z,a);
     const rem=w-wing;
     box(other,h-.038,-reach*.471,rem+.126,.135,reach+.337,slate);
     box(other,h-.163,.013,rem+.139,.16,.272,white);
     box(other,3.751,-reach/2-.062,rem,h-3.751,reach,tone,key,middle?1.289:2.04);
     box(other,.039,-reach/2,rem,deck-.026,reach+.086,stone,'stucco',2.184);
     if(middle){
       light(other,4.661,.828,1.271,3,-.029);
       box(w/2-.075,deck,-.165,.138,3.767-deck,.134,white);
       wall(other,3.687,-.021,rem,.187,white);
       box(other-.612,deck,-reach+.057,1.126,2.419,.127,white);
       wall(other-.612,deck+.077,-reach+.143,.951,2.233,0xbd5628);
       wall(other-.612,deck+1.485,-reach+.148,.691,.593,0x576264,'lite');
       light(other+.656,1.631,.982,1.444,3,-reach+.161)
     }else{
       for(const j of [-1,1])light(other+.748*j,h-2.214,1.036,1.764,3,-.026);
       box(other+.651,deck,-reach/2,rem-1.291,3.768-deck,reach,tone,g.plaster,2.114);
       wall(other+.634,1.359,.037,2.049,1.899,white);
       wall(other+.634,1.452,.051,1.878,1.733,0x535d64,'lite');
       light(other-1.175,deck,1.106,2.343,9,-reach+.103);
       const [r,,s]=xyz(-.119,0,-d+.131);
       at(r,s,a);
       body(w-.319,6.149,3.796,tone,g.plaster);
       at(x,z,a)
     }
     stairs(g,other-(middle?.57:1.137),deck,.038,middle?1.672:1.413,5,1.461,
       {landing:3.68,rail:white})
   }
 }
 at();
 // The large tree stands by the south edge of the drive, inside the
 // low wall. Leave the lane open to the arched garage lights.
 g.tree(25.49,-559.328,15.597,.812);
 // A break in the garden wall frames the driveway to a recessed garage.
 g.path([[23.481,-562.329],[32.039,-562.837],[47.147,-563.212]],3.512,
        {height:.052,key:'asphalt',color:0xc1bcb5,scale:4.898});
 at(46.713,-563.286,-PI/2);
 body(5.157,5.362,2.934,cream,g.plaster);
 gable(g,2.578,2.934,3.872,5.443,cream);
 for(const j of [-1,1]){
   const t=1.205*j;
   box(t,.021,.052,2.144,2.313,.114,white);
   for(let i=0;i<7;i++)wall(t,.312+i*.277,.126,2.013,.022,stone);
   for(const u of [-.684,-.228,.228,.684])wall(t+u,1.686,.139,.402,.239,charcoal)
 }
 for(const [x,z,w] of [[24.679,-571.971,3.494],[24.507,-566.432,3.73],[24.068,-558.339,3.363]]){
   at(x,z,-PI/2-.041);
   box(0,.006,0,w,.468,.291,0xd4c6ae,g.ashlar,2.167);
   box(0,.477,0,w+.094,.091,.376,stone)
 }
 at()
}
