// Five folding apparatus doors at the Valley and Mount Lucas corner.
// These follow the June 2026 view rather than the pre-construction
// roof survey. See evidence/central-witherspoon.md for the fit.
import {apparatusDoor} from './nassau-firehouse.js';
import {flag} from './nassau-henry.js';
import {walkup} from './nassau-porches.js';

const {PI,ceil}=Math;
const sandstone=0xd1bd9e,brick=0xe8ad90,wine=0x782329,trim=0x733339;
const ash=0x615d5e,cream=0xeadaaf,black=0x283034,copper=0xa04d40;
const glass='Apparatus bay glazing';
const a=-.378319,X=36.26,Z=-1370.425;

export function mountLucas(g){
 const level=g.level||((x,z,fn)=>fn());
 level(X,Z,()=>{
   mainHall(g);
   rearWings(g)
 });
 forecourt(g);
 level(90.851,-1364.534,()=>newHouse(g));
 level(108.116,-1365.888,()=>olderHouse(g));
 houseWalks(g);
 g.at()
}

// One facade lies on the axis from (22.41, −1375.93) to (50.11, −1364.92).
// All returns are located in that same frame. Slice long collision
// rectangles in depth so they stay clear of the Mount Lucas footway.
function locate(g,u=0,v=0,turn=0){
 g.at(X,Z,a);
 const [x,,z]=g.xyz(u,0,v);
 g.at(x,z,a+turn)
}

function block(g,w,d,h){
 g.box(0,0,-d/2,w,1.476,d,sandstone,'concrete',2.16);
 g.box(0,1.473,-d/2,w,h-1.473,d,brick,'redbrick',2.371);
 const n=ceil(d/4);
 for(let j=0;j<n;j++)g.solid(-w/2,w/2,-j*d/n,-(j+1)*d/n,j<2?ceil(w/4):1)
}

function mainHall(g){
 const {xyz,box,wall,pole}=g;
 locate(g);
 block(g,29.797,22.49,5.238);
 wall(0,1.461,.032,29.809,.149,cream);
 wall(0,4.884,.036,29.811,.133,cream);
 // The left edge of each opening can be distinguished from the
 // narrow brick pier by a pale lintel and two slim bollards.
 const width=3.746;
 for(const [i,u] of [-6.315,-1.804,2.477,6.956,11.533].entries()){
   apparatusDoor(g,u,width,4.076,{color:wine,bottom:.482,top:3.861,cols:4,rows:4,frame:trim});
   box(u,4.061,.104,width+.314,.173,.226,sandstone);
   wall(u,.107,.21,.072,3.866,0x391f22);
   for(const s of [-1,1]){
     const x=u+s*(width/2+.162);
     pole(x,.069,.524,.092,.971,0xe1c491,.091,6);
     pole(x,1.038,.524,.091,.072,cream,.052,6)
   }
   wall(u-1.991,3.756,.187,.156,.286,black);
   box(u-1.99,3.901,.343,.073,.067,.344,black);
   pole(u-1.991,3.722,.474,.166,.181,black,.062,6);
   box(u+width/2+.18,3.62,.11,.11,.22,.11,black);
   pole(u+width/2+.18,3.84,.11,.055,.11,0xd82820,.042,6);
   g.landmarks['rescueLeft'+i]=xyz(u-width/2,4.062,.137);
   g.landmarks['rescueRight'+i]=xyz(u+width/2,.072,.137)
 }
 g.addShop('Princeton First Aid & Rescue Squad','2 Mount Lucas Rd',-14.86,14.86,.284);
 g.directory.at(-1).view=[57.217,-1342.605,.367,.108];
 clerestory(g);
 // A blue medical emblem on the tall gray inset over a projecting bay.
 locate(g,-11.853);
 box(0,1.14,.148,5.363,6.739,.362,0x99958e);
 for(let i=1;i<5;i++)wall(0,i*.875+3.133,.348,5.311,.034,ash);
 box(0,0,.695,5.637,3.526,1.419,brick,'redbrick',2.186);
 box(0,3.397,.752,5.769,.319,1.716,copper);
 wall(0,0,1.426,4.725,3.108,black);
 for(let j=0;j<4;j++)wall((j-1.5)*1.178,.304,1.451,1.084,2.617,0xa7c0be,glass);
 for(const r of [0,PI/3,-PI/3]){
   const dx=Math.sin(r),dy=Math.cos(r);
   g.stroke(-dx,5.656-dy,dx,5.656+dy,.378,.486,0x205293)
 }
 g.stroke(0,4.913,0,6.348,.396,.082,cream);
 for(let i=0;i<8;i++)g.stroke(Math.sin(i*1.42)*.13,5.082+i*.135,
    Math.sin((i+1)*1.42)*.13,5.082+(i+1)*.135,.412,.048,cream)
}

function clerestory(g){
 const {xyz,quad}=g;
 const L=-14.91,R=14.91;
 // The lower sill projects at nearly constant height. The visible
 // roof edge is higher at the western end, over the entrance.
 const cap=x=>7.559-.073*x;
 const p=(x,h,z=.071)=>xyz(x,cap(x)-h,z);
 const strip=(from,to,color,z,lo=L,hi=R)=>
   quad(p(lo,to,z),p(hi,to,z),p(hi,from,z),p(lo,from,z),color);
 quad(p(L,0,.286),p(R,0,.286),p(R,0,-22.653),p(L,0,-22.653),ash,'masonry',11.311,9.027);
 quad(p(L,.084,-22.48),p(R,.084,-22.48),xyz(R,5.217,-22.48),xyz(L,5.217,-22.48),
    brick,'redbrick',13.716,1.484);
 const y=5.162;
 for(const s of [L,R]){
   quad(p(s,.043,.053),p(s,.043,-22.511),xyz(s,y,-22.511),xyz(s,y,.053),brick,'redbrick',9.77,1.203);
   quad(p(s,0,.289),p(s,0,-22.677),p(s,.246,-22.677),p(s,.246,.289),copper)
 }
 for(let j=0;j<21;j++){
   const l=L+j*(R-L)/21,r=l+(R-L)/21;
   quad(xyz(l,y,.061),xyz(r,y,.061),p(r,.178),p(l,.178),0x8c979f,glass);
   quad(xyz(l,y,.103),xyz(l+.077,y,.103),p(l+.077,.175,.103),p(l,.175,.103),wine)
 }
 strip(0,.294,copper,.288,L-.135,R+.135);
 strip(.262,.316,wine,.301);
 g.wall(0,5.119,.12,29.887,.156,trim);
 g.landmarks.rescueCapWest=p(L,0,.286);
 g.landmarks.rescueCapEast=p(R,0,.286)
}

function rearWings(g){
 const {wall,box}=g;
 const rows=[
   // local center and front, width, depth, parapet height
   [1.874,-22.439,26.011,17.605,6.18],
   [.163,-40.009,8.921,4.773,5.217],
   [11.82,-40.017,14.322,6.524,5.348],
   [16.891,-4.894,3.942,35.154,4.566]
 ];
 for(const [u,v,w,d,h] of rows){
   locate(g,u,v);
   block(g,w,d,h);
   box(0,h-.133,-d/2,w+.194,.169,d+.128,copper);
   wall(0,h-.519,.047,w,.115,sandstone)
 }
 for(const [u,v,d,h,n] of [[18.889,-22.454,35.031,4.56,7],
        [18.996,-43.268,6.444,5.291,2],[-11.138,-31.21,17.507,6.176,5],
        [-14.916,-11.234,22.378,5.133,4]]){
   locate(g,u,v,u>0?PI/2:-PI/2);
   wall(0,1.392,.041,d,.163,cream);
   wall(0,h-.575,.061,d,.161,sandstone);
   for(let i=0;i<n;i++){
     const x=((i+.5)/n-.5)*d;
     wall(x,1.856,.071,1.911,1.551,trim);
     for(const s of [-1,1])wall(x+.456*s,1.941,.091,.84,1.365,0xb6c1c4,glass)
   }
 }
 locate(g,11.901,-46.567,PI);
 g.windowsInRow(0,14.117,1.762,1.5,6,4)
}

function forecourt(g){
 const {xyz,at,quad}=g;
 locate(g);
 // The concrete apron tapers toward the public walk, between the flag
 // and a young tree. Follow the angled Valley Road sidewalk at its base.
 const line=(x,z,t)=>[x,.086,z+.0551*(x-18.378)+t];
 const lower=t=>line(17.871+26.747*t,-1354.808,.12);
 const upper=t=>xyz(-9.417+23.463*t,.086,-.183);
 for(let j=0;j<6;j++){
   const u=j/6,v=(j+1)/6;
   quad(lower(u),lower(v),upper(v),upper(u),0xd7cfc2,'concrete',2.016,6.212);
   if(j){
     const l=lower(u),h=upper(u);
     const edge=(p,x)=>[p[0]+x,.09,p[2]];
     quad(edge(l,-.028),edge(l,.028),edge(h,.028),edge(h,-.028),0x988d7e)
   }
 }
 g.path([[24.112,-1373.172],[18.914,-1360.247],[16.328,-1354.464]],2.417,{height:.072,color:0xd8d0bf});
 at(19.791,-1374.622,a);
 g.box(0,0,0,.64,.16,.64,sandstone,'masonry',1.4);
 g.pole(0,0,0,.078,10.042,0xd8d1bc,.038,6);
 flag(g,[0,.031,0],[0,10.083,0],[1.436,-.521,1.287],.119);
 g.landmarks.rescueFlag=xyz(0,10.06,0);
 at();
 g.streetAsset('hydrant',61.732,-1366.701,-.294,.321);
 g.landmarks.rescueHydrant=[61.732,.011,-1366.701];
 g.tree(49.386,-1357.963,6.314,.738);
 g.landmarks.rescueTree=[49.386,.011,-1357.963];
 for(let j=0;j<9;j++)g.plant(51.327+j*1.26,-1365.327-j*3.221,.578,.985,0xb1a578,4)
}

// From the public side of Valley Road. A tan house was still under
// construction in June. Keep it separate from the older low beige house
// and omit temporary containers, fencing, and uncertain address numbers.
function newHouse(g){
 const {at,wall,body,box,quad,xyz}=g;
 const shingle=g.canvas('Valley cedar shingles',144,144,c=>{
   c.fillStyle='#aca18c';c.fillRect(0,0,144,144);
   for(let j=0;j<8;j++)for(let i=-1;i<9;i++){
     const x=i*18+(j%2)*9,y=j*18;
     c.fillStyle=['#eee7d7','#f7ecda','#eee3cf','#e5dbc6'][(i*i+j*i+311)%4];
     c.fillRect(x,y,17.46,16.94);
     c.fillStyle='#fffae784';c.fillRect(x,y,17.46,1.233)
   }
 });
 const angle=-.019,bodyTint=0xd5b993,jamb=0x363936,redwood=0x883f32;
 const reset=()=>at(90.851,-1364.534,angle);
 reset();
 body(10.784,9.529,7.991,bodyTint,shingle,{scale:1.292});
 box(0,0,.059,10.794,1.426,.19,0xb5a898,'concrete',1.715);
 // Slightly sloping, deep roof with a red soffit. Its overhang is
 // visible from the intersection as well as the near-frontal view.
 const L=-5.928,R=5.953;
 const point=(u,v,d=0)=>xyz(u,8.218-.032*u+d,v);
 for(const [dy,color] of [[0,ash],[-.302,copper]])
   quad(point(L,1.799,dy),point(R,1.799,dy),point(R,-9.932,dy),point(L,-9.932,dy),color);
 for(const s of [L,R])quad(point(s,1.8),point(s,-9.934),point(s,-9.934,-.321),point(s,1.8,-.321),trim);
 for(const z of [1.801,-9.932])
   quad(point(L,z),point(R,z),point(R,z,-.311),point(L,z,-.311),redwood);
 g.landmarks.newHouseLeft=point(L,1.79);
 g.landmarks.newHouseRight=point(R,1.79);
 const darkPane=(x,y,z,w,h)=>{
   wall(x,y,z,w,h,jamb);
   wall(x,y+.078,z+.033,w-.149,h-.158,0x617278,glass);
   wall(x,y+h*.623,z+.054,w-.079,.066,jamb)
 };
 // The projecting bay shades a deep brick-red entrance.
 box(-4.184,4.223,.612,2.642,3.591,1.342,bodyTint,shingle,1.284);
 wall(-4.174,1.463,.157,2.582,2.862,redwood);
 for(const s of [-1,1]){
   darkPane(-4.176+.557*s,4.454,1.317,1.068,3.074);
   box(-4.176+1.157*s,1.431,.546,.267,2.81,1.149,redwood,g.siding,1.412)
 }
 wall(-4.174,1.453,.201,1.985,2.543,0x251e1c);
 box(-4.174,0,.692,2.574,1.437,1.494,0xbeb3a4);
 walkup(g,-4.174,1.447,1.43,2.485,8,2.861);
 g.landmarks.newHouseEntry=xyz(-4.176,1.463,1.084);
 for(const x of [-2.397,-1.13,.137,2.334]){
   const w=x<2?1.154:1.032;
   wall(x,3.836,.086,w,.918,redwood);
   darkPane(x,4.667,.132,w,2.634);
   darkPane(x,1.616,.163,x>2?2.02:w,2.421);
   darkPane(x,.411,.188,w-.112,.797)
 }
 box(4.579,.039,.044,1.021,7.69,.221,0xe3d0b5,g.plaster,1.941);
 g.landmarks.newHouseTrio=xyz(-1.13,4.271,.128);
 for(const s of [-1,1]){
   reset();
   const [x,,z]=xyz(s*5.397,0,-4.756);
   at(x,z,angle+s*PI/2);
   for(const u of [-2.928,.017,2.92]){
     darkPane(u,1.596,.053,1.307,2.182);
     darkPane(u,4.687,.053,1.309,2.582)
   }
 }
}

function olderHouse(g){
 const {at,body,box,light,xyz}=g;
 const beige=0xdbcaa7;
 at(108.116,-1365.888,-.017);
 body(11.464,8.739,3.592,beige,g.siding);
 box(0,.013,.061,11.514,.674,.148,0xae9d89);
 g.pitched(-5.746,5.746,3.554,5.968,8.747,0x615953,
   {key:'masonry',end:beige,endKey:g.siding,over:.499});
 box(0,3.429,.233,11.703,.172,.644,0xf1e6d3);
 for(const u of [-4.333,-3.217,2.862,3.977])light(u,1.182,1.137,1.626,1);
 light(-.894,.561,1.269,2.461,8);
 box(-.894,0,.413,2.214,.569,.919,sandstone);
 walkup(g,-.894,.574,.873,2.179,3,1.139);
 g.landmarks.beigeDoor=xyz(-.894,.572,.117);
 g.landmarks.beigeRoof=xyz(-5.77,5.969,-4.334)
}

function houseWalks(g){
 g.at();
 g.path([[86.613,-1360.331],[86.458,-1351.111]],2.077,{color:0xded1b9,height:.081});
 g.path([[107.257,-1365.057],[107.09,-1351.077]],1.437,{color:0xdcd1c1,height:.081});
 g.path([[98.637,-1350.943],[98.883,-1365.776],[99.642,-1374.96]],3.508,
    {color:0xb4aca1,height:.053,key:'asphalt',scale:3.157});
 for(let i=0;i<5;i++)g.plant(103.02+i*.844,-1363.716,.547,.729,0xacb16e,5)
}
