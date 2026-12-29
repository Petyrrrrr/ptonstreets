
// Community Park Elementary School from the public paths on
// Witherspoon and John. The angled wings follow 489485909. The two
// levels at John, low garden side and higher roof behind them have
// separate heights from the 2015 grid. See evidence/central-witherspoon.md.
import {gable} from './nassau-porches.js';
import {bends} from './nassau-boundaries.js';

const {PI,ceil}=Math;
const white=0xecebdd,green=0x374f40,ochre=0xf2c688,dark=0x273337;

export function communityPark(g){
 school(g);
 learningGarden(g);
 g.at()
}

function school(g){
 const {at,xyz,box,wall,solid}=g;
 const x=-6.63,z=-1073.64,a=PI/2+.562;
 const reset=()=>at(x,z,a);
 function wing(l,r,back,front,h,band=.477){
   reset();
   const w=r-l,d=front-back,u=(l+r)/2,v=(front+back)/2;
   box(u,-.025,v,w,h-.132,d,ochre,g.paleBrick,2.326);
   box(u,h-band-.108,v,w+.147,.199,d+.14,white);
   box(u,h-band,v,w+.39,band,d+.38,green);
   box(u,h-.032,v,w+.475,.067,d+.461,0x818a80);
   // Split the rotated perimeter to keep the opposite sidewalk on
   // John clear of the long diagonal wing's bounding box.
   const n=ceil(d/11.5);
   for(let i=0;i<n;i++)solid(l,r,back+d*i/n,back+d*(i+1)/n,ceil(w/(front===-.058?3.817:16)))
 }
 wing(-4.832,16.886,-88.699,-21.324,7.479);
 wing(0,28.367,-21.324,-.058,4.146,.905);
 wing(16.886,28.367,-27.082,-21.324,4.173);
 wing(28.367,53.634,-11.607,16.967,4.939,.691);
 wing(53.634,63.341,-12.934,1.171,4.221);
 wing(28.367,53.634,-27.091,-11.607,7.264);
 wing(53.634,69.593,-27.557,-12.934,5.127);
 wing(16.886,35.223,-88.691,-62.811,8.036);
 wing(35.223,41.906,-88.691,-62.811,4.223);
 const turn=(u,v,theta)=>{
   reset();
   const [p,,q]=xyz(u,0,v);
   at(p,q,a+theta)
 };
 // White-framed bands recur on the two-story return and the low
 // frontage. The window count is an estimate between the corner piers.
 function row(w,n,y,h,style=0){
   const pitch=w/n;
   wall(0,y-.074,.024,w+.142,h+.169,white);
   for(let j=0;j<n;j++){
     const u=pitch*(j+.5)-w/2;
     wall(u,y,.05,pitch-.146,h,j%3===0?0x536465:0x657778,'lite');
     wall(u,y+h*.635,.089,pitch-.099,.071,style?green:white);
     wall(u,y,.092,.081,h,style?green:white)
   }
 }
 turn(-4.832,-54.998,-PI/2);
 for(const y of [.957,4.246])row(63.56,19,y,1.975);
 turn(6.027,-21.324,0);
 for(const y of [.931,4.24])row(18.433,6,y,1.945);
 turn(0,-10.671,-PI/2);
 row(18.653,6,.967,1.729);
 turn(14.15,-.058,0);
 row(24.092,8,.981,1.753,1);
 g.landmarks.schoolWingSouth=xyz(-14.15,4.146,.112);
 g.landmarks.schoolWingNorth=xyz(14.202,4.146,.112);
 turn(40.998,16.967,0);
 row(23.221,7,1.091,2.521);
 for(const edge of [-1,1]){
   turn(edge<0?28.367:53.634,9.156,edge*PI/2);
   row(13.163,4,1.124,2.474)
 }
 // Raised square at the change in wing height. This is behind
 // the front edge so only the upper strip shows from the walk.
 reset();
 box(25.121,4.018,-4.077,5.831,2.252,6.421,ochre,g.paleBrick,2.324);
 box(25.121,6.149,-4.077,6.342,.326,6.892,green);
 box(25.121,6.442,-4.077,6.411,.119,6.961,0x9eaa98);
 g.landmarks.schoolClerestory=xyz(25.121,6.521,-.628);
 turn(25.121,-.867,0);
 row(5.214,4,4.449,1.451,1);
 for(const s of [-1,1]){
   turn(25.121+s*2.916,-4.077,s*PI/2);
   row(5.364,4,4.471,1.429,1)
 }
 // A short, sheltered public-facing entrance with a paved forecourt.
 turn(0,-7.964,-PI/2);
 box(0,.011,.941,7.766,3.183,1.975,ochre,g.paleBrick,2.236);
 box(0,3.068,1.833,8.192,.336,4.161,green);
 for(const u of [-2.1,0,2.1])box(u,3.03,2.68,.24,.04,.22,0xffe6ad);
 wall(0,.259,1.953,5.845,2.638,dark);
 g.entry(0,2.746,2.736,white,{doors:2,z:2.014,glass:'office'});
 for(const j of [-1,1]){
   wall(j*2.144,.446,1.972,1.231,2.217,0x677a7b,'lite');
   box(j*1.52,2.12,2.02,.11,.3,.11,dark);
   wall(j*1.52,2.18,2.085,.07,.18,0xffe4a8);
   box(j*3.583,0,3.558,.265,3.117,.261,green)
 }
 turn(11.478,-.058,0);
 g.addShop('Community Park Elementary School','372 Witherspoon St',-11.344,16.861,.184);
 g.directory.at(-1).view=[22.613,-1082.341,1.488,.043];
 at();
 g.path(bends([[22.665,-1081.734],[4.876,-1070.245],[-4.419,-1064.287],[-12.673,-1067.425]]),
   2.169,{color:0xddd6c8,height:.048});
 g.path([[-16.431,-1068.156],[-5.437,-1060.778],[1.552,-1051.876],[-.246,-1045.078]],
   1.931,{color:0xdbd0c1,height:.038});
 g.path([[-12.571,-1068.842],[-8.672,-1062.367]],7.21,{height:.047});
 // A small group of pines between the drive and the north wing.
 for(const [u,v,h] of [[1.063,-1126.448,7.839],[4.471,-1125.955,8.615],[12.034,-1127.341,6.453]]){
   g.pole(u,0,v,.117,h*.766,0x665545,.072,6);
   for(let i=0;i<4;i++)g.plant(u,v,h*(.386+.161*i),h*(.264-.047*i),0x526445,6)
 }
}

function learningGarden(g){
 const {at,xyz,box,wall}=g;
 const l=-7.552,r=7.013,n=-1092.532,s=-1076.861;
 g.rails([[r,n],[l,n],[l,s],[r,s],[r,n]],1.779,{pitch:.174,tint:dark,flat:true});
 const mesh=(a,b,c,d)=>{
   for(const y of [.415,.839,1.251])
     g.quad([a,y,b],[c,y,d],[c,y+.033,d],[a,y+.033,b],0x464940)
 };
 mesh(r,n,r,s);mesh(l,s,r,s);mesh(l,n,r,n);
 at();
 g.landmarks.schoolGardenNorth=[r,1.779,n];
 g.landmarks.schoolGardenSouth=[r,1.779,s];
 for(const x of [-4.621,.432,4.423])for(let j=0;j<4;j++){
   const z=n+2.448+j*3.508;
   box(x,.029,z,3.112,.338,1.924,0x85694e);
   g.floor(x,.371,z,2.92,1.79,0x554a36);
   for(let k=0;k<3;k++)g.plant(x+k-.928,z,j%2?.744:.568,.924,
     j%3?0x90a555:0x759442,4)
 }
 // A white board is visible towards the north end of the fence. Its
 // text cannot be established at this distance.
 at(7.082,-1089.533,PI/2);
 g.landmarks.schoolGardenSign=xyz(0,2.293,.102);
 box(0,1.583,0,1.432,.817,.057,white);
 box(0,2.41,0,1.52,.07,.11,green);
 wall(0,2.206,.043,1.407,.161,0x648355);
 for(const j of [-1,1])wall(j*.581,.06,-.051,.077,1.554,dark);
 for(let i=0;i<3;i++)wall(-.104,1.726+.136*i,.041,.819+.141*(i%2),.034,0x567a55);
 at(-4.813,-1099.63,PI/2);
 g.body(2.753,3.114,1.891,0xb0bcad);
 gable(g,1.391,1.857,2.475,3.161,0xb0bcad);
 wall(0,.057,.082,1.192,1.714,0x4d5d54);
 for(const x of [-.292,.292])wall(x,.113,.092,.521,1.6,0x69766c);
 g.landmarks.schoolShed=xyz(0,2.475,.231);
 at()
}
