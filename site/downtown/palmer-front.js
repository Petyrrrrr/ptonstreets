// 46–56 Nassau at the western entrance to Palmer Square.
// The shop divisions run across the party line. See evidence/bayard.md
// for the 2019–26 observations and approximate doorway widths.
import {westernKit} from './bayard.js';

const {PI}=Math;
const chalk=0xf9f6ef,stone=0xe9d9bc,slate=0x595850,metal=0x333532,
 cedar=0x3d302b,brick=0xf0d4bb,brass=0xb99b69;

// Fit the three mapped brick fronts together at the Palmer Square return.
// Keep each side on its street wall, with an angled sill between the ends.
export const nassauZ=x=>-13+(x+129.4)*.04586;
const angle=-Math.atan(.04586),nz=Math.cos(angle),nx=Math.sin(angle);
export function nassauFace(h,x,name,width,address){
 const z=nassauZ(x);
 h.at(x,z,angle);
 if(name)h.directory.push({name,x,z,nx,nz,width,...(address?{address}:{})})
}

export function nassauBlock(h,l,r,back,top,color,{base=0,lip=0,doors=false}={}){
 const {quad,solids}=h;
 const a=l-lip,b=r+lip,f=nassauZ(a)+lip,g=nassauZ(b)+lip,o=back-lip;
 const key=base?'base':'brickwork',height=(top-base)/2.15;
 function side(x,z,u,v,y=base){
  const s=doors&&x<u?(x-a)/(nz*2.15):0,t=s+Math.hypot(x-u,z-v)/2.15,bottom=(y-base)/2.15;
  quad([x,y,z],[u,y,v],[u,top,v],[x,top,z],color,key,1,1,.85,
   [s,bottom,t,bottom,t,height,s,height])
 }
 side(b,o,a,o);side(b,g,b,o);side(a,o,a,f);
 if(doors){
  // Urban Outfitters has a deep entry between two flush window cases.
  const m=(l+r)/2,u=m-1.364*nz,v=m+1.364*nz;
  side(l,f,u,nassauZ(u));side(v,nassauZ(v),r,g);
  side(u,nassauZ(u),v,nassauZ(v),3.023);
  nassauFace(h,m);
  h.wall(0,0,-.722,2.938,3.023,cedar)
 }else side(a,f,b,g);
 const deck=y=>quad([a,y,f],[b,y,g],[b,y,o],[a,y,o],color,key);
 deck(top);
 if(base){deck(base);return}
 // Match the skew with short collision intervals. The existing raised
 // concrete walk spans this whole area, including the newly exposed strip.
 const n=Math.ceil((r-l)/2.5),w=(r-l)/n;
 for(let i=0;i<n;i++){
  const x=l+i*w;
  solids.push([x,back,x+w,nassauZ(x+w)])
 }
}

function upper(h){
 const {at,xyz,box,quad,wall,shell,sash,rake,slates,fanlight}=h;
 // The low block has two upper levels and white dormers. Close the
 // shallow back on a lower roof while preserving the existing footprint.
 nassauBlock(h,-160.5,-147.2,-26.791,10.312,0xe6d7c4);
 shell(-160.5,-147.2,-30,-26.791,4.053,0xe3c7af);
 nassauBlock(h,-147.2,-129.4,-25.5,14.8,0xe3d5c9);
 for(const front of [true,false]){
  const edge=x=>[x,10.317,front?nassauZ(x)+.193:-26.985];
  quad(edge(-160.51),edge(-147.19),[-147.19,13.683,-20.387],
   [-160.51,13.683,-20.387],slate,slates,7.95,4.477)
 }
 nassauFace(h,-153.85);
 box(0,10.14,.085,13.382,.225,.407,chalk);
 box(0,10.36,.102,13.437,.076,.501,slate);
 // The January 2020 roof is clearest in leaf-off frame E21.
 for(const u of [-5.138,-1.697,1.697,5.138]){
  const top=12.462;
  box(u,10.443,-1.641,1.375,1.677,2.572,chalk);
  sash(u,10.516,.987,1.086,-.307,{cols:2,rows:2,col:chalk,sill:false});
  fanlight(u,11.544,-.158,.493,.467,chalk,1);
  const peak=xyz(u,top,-.256);
  quad(xyz(u-.694,12.086,-.256),xyz(u+.694,12.086,-.256),peak,peak,chalk);
  for(const k of [-1,1]){
   const x=u+.832*k;
   quad(xyz(x,12.046,-.461),xyz(x,12.046,-4.148),xyz(u,top,-4.148),xyz(u,top,-.461),slate);
   rake(x,12.033,u,top,-.473,.126,chalk)
  }
 }
 // Three storeys of white sashes over the high shopfront. The projecting
 // east gable, fanlight and paired chimneys continue in campus-returns.
 nassauFace(h,-138.3);
 box(0,14.555,.062,17.928,.231,.337,chalk);
 box(0,14.773,.083,17.989,.119,.453,stone);
 const r=3.928,t=16.896;
 quad(xyz(-r,14.821,.128),xyz(r,14.821,.128),xyz(0,t,.128),xyz(0,t,.128),brick,
  'brickwork',1,1,1,[0,0,3.63,0,1.815,.966,1.815,.966]);
 for(const k of [-1,1]){
  quad(xyz(k*r,14.806,.364),xyz(k*r,14.806,-4.247),
   xyz(0,t,-4.247),xyz(0,t,.364),slate,slates,2.517,2.512);
  rake(k*r,14.806,0,t,.377,.202,chalk)
 }
 // The lower building abuts a second, narrower stack at the party line.
 at(-147.2,-19.25,-PI/2);
 const g=xyz(0,18.328,.014);
 quad(xyz(-6.25,14.79,.014),xyz(5.443,14.79,.014),g,g,brick,'brickwork',1,1,1,
  [0,0,5.81,0,2.905,1.589,2.905,1.589]);
 box(0,15.59,-.357,4.047,2.776,.954,brick,'brickwork',2.159);
 box(0,18.357,-.357,4.229,.153,1.069,0x967965);
 // The cream stone belt and lintels bridge the original shop division.
 for(const [l,r,count,stories] of [[-160.5,-147.2,6,2],[-147.2,-129.4,6,3]]){
  nassauFace(h,(l+r)/2);
  const w=(r-l)/nz;
  box(0,3.793,.077,w,.186,.208,stone);
  for(let i=0;i<count;i++){
   // The upper front above Polo clusters the middle four lights.
   // The wider gap on each side is particularly clear over the museum.
   const x=stories===2?w*((i+.5)/count-.5):[-7.117,-3.281,-1.096,1.096,3.281,7.117][i];
   for(let j=0;j<stories;j++){
    const y=4.469+j*(stories===2?3.066:3.487);
    const shade=[0,.07,.284,.17,.032,.512][(i+2*j+stories)%6];
    sash(x,y,1.108,1.839,.008,{cols:3,rows:4,col:chalk,shade});
    wall(x,y+1.965,.031,1.453,.118,0xc59375,'brickwork',.679,.07);
    if(!j&&(stories===2?i===1:i===0||i===2)){
     box(x,y+.037,.285,.712,.386,.363,0xc7c0b6);
     for(let k=0;k<5;k++)wall(x,y+.077+k*.058,.476,.607,.029,0x665d51)
    }
   }
  }
 }
}

function optician(h){
 const {xyz,quad,box,wall,canvas,shade,mark,interior,fanlight,rake}=h;
 // The older white awning reads Club Monaco in the reference from 2019.
 // The grey Warby Parker blind and illuminated shelves are in B1422–26.
 const x=-157.046;
 nassauFace(h,x,'WARBY PARKER',6.674,'46 Nassau St');
 const room=interior(2,1);
 const frames=canvas('Nassau spectacle shelves',280,360,c=>{
  for(let i=0;i<9;i++){
   const y=i*40,u=y+26;
   const grad=c.createLinearGradient(0,y,0,y+40);
   grad.addColorStop(0,'#ffeaba');grad.addColorStop(.37,'#e3ce9c');
   grad.addColorStop(.78,'#a08a68');grad.addColorStop(1,'#70523a');
   c.fillStyle=grad;c.fillRect(0,y,280,40);
   c.fillStyle='#594337';c.fillRect(0,u+6,280,6);
   c.fillStyle='#fff3d8';c.fillRect(0,u+4,280,4);
   for(let j=0;j<7;j++){
    if((j+3*i)%17===8)continue;
    const v=20+40*j;
    c.strokeStyle=['#594038','#24201d','#7a4524','#3a443c'][(i+j*3)%4];
    c.lineWidth=1.85;c.beginPath();
    c.moveTo(v-14,u-4);c.lineTo(v-9,u-5);c.lineTo(v+9,u-5);c.lineTo(v+14,u-4);
    const width=(i+j)%3?4.8:5.3,depth=(2*i+j)%3?3.5:4.6;
    for(const k of [-1,1]){
     c.moveTo(v+7*k+width,u-1);
     c.ellipse(v+7*k,u-1,width,depth,0,0,2*PI)
    }
    c.stroke()
   }
  }
 });
 for(const k of [-1,1]){
  const u=k*2.009;
  box(u,.153,.207,2.117,2.874,.411,0xc4bdae);
  wall(u,.472,.43,1.986,2.457,0xfff4db,frames);
  wall(u,.472,.445,1.986,2.457,0xb0c2c8,'west pane');
  box(u,.333,.286,2.162,.143,.571,0xc7beb0);
  const p=(w,y,f)=>xyz(k*w,y,f);
  quad(p(.947,.465,.418),p(.683,.465,.122),p(.683,2.878,.122),p(.947,2.878,.418),
   0xe5d5bb,frames,.286,1,.74);
  box(k*.636,.153,.113,.094,2.777,.128,metal)
 }
 wall(0,.171,.076,1.227,2.697,0x9c846a,room);
 wall(0,.171,.083,1.227,2.697,0xb3b19f,'west pane');
 box(0,.175,.105,1.16,.18,.024,brass,'brass');
 box(.496,1.011,.18,.047,.472,.069,brass,'brass');
 box(0,2.421,.124,1.251,.068,.106,metal);
 for(const k of [-1,1])box(k*.42,3.015,.27,.18,.034,.18,0xfff0cc);
 box(0,3.047,.16,6.313,.122,.535,chalk);
 const f=shade(0,2.24,.214,6.135,1.136,.623,0x858381,.231);
 mark('warby',0,2.242,f,3.125,.204);
 // A fanlight and tall pediment separate the shopfronts.
 nassauFace(h,-152.322);
 box(0,.144,.173,1.842,2.848,.361,chalk);
 wall(0,.168,.369,1.288,2.23,0x292c2c);
 box(0,.175,.38,1.16,.18,.024,brass,'brass');
 wall(0,.494,.381,1.058,1.784,0x545451,'glazing');
 box(.476,1.072,.411,.047,.213,.047,brass,'brass');
 fanlight(0,2.433,.381,.634,.535,chalk,3);
 const g=xyz(0,3.63,.425);
 quad(xyz(-1.158,2.979,.425),xyz(1.158,2.979,.425),g,g,0xe4ddce);
 for(let k of [-1,1]){
  box(k*.851,.18,.341,.145,2.886,.254,chalk);
  box(k*.851,2.788,.356,.274,.178,.346,chalk);
  box(k*.851,1.96,.49,.13,.26,.11,metal);
  wall(k*.851,1.995,.55,.08,.175,0xffe4b3);
  rake(1.213*k,2.964,0,3.711,.531,.158,chalk)
 }
 box(0,2.954,.306,2.204,.147,.427,chalk)
}

function clothing(h){
 const {box,wall,mark,shade,interior}=h;
 const green=0x214b3e;
 // One awning on the lower building and two on the high block. A dark
 // door interrupts the large eastern display beside the museum entrance.
 nassauFace(h,-142.397,'POLO RALPH LAUREN',17.889,'54 Nassau St');
 for(const [j,[x,w]] of [[-149.234,3.829],[-144.101,5.073],[-137.276,7.143]].entries()){
  nassauFace(h,x);
  box(0,.156,.124,w,2.883,.249,cedar);
  const cut=j===2?1.898:0,b=(w-.236-cut)/2;
  for(const k of [-1,1]){
   const u=k*(b+cut)/2;
   const key=interior(1,(j+(k+1)/2)%3);
   wall(u,.491,.261,b-.064,2.421,0xffefdc,key);
   wall(u,.491,.276,b-.064,2.421,0x93a8ad,'west pane');
   box(u,.312,.237,b+.043,.176,.461,chalk);
   box(k*(w/2-.037),.163,.173,.114,2.992,.329,chalk)
  }
  if(cut){
   for(let k of [-1,1]){
    const u=k*cut/4;
    box(u,.163,.256,cut/2-.021,2.616,.074,0x49352b);
    box(u,.175,.298,cut/2-.09,.18,.024,brass,'brass');
    wall(u,.617,.308,cut/2-.178,1.932,0x9e9883,'glazing');
    box(k*.172,1.047,.364,.044,.494,.069,brass,'brass')
   }
  }
  box(0,3.012,.196,w+.112,.148,.547,chalk);
  const z=shade(0,2.259,.23,w+.059,1.142,.607,green,.245);
  if(j!==1)mark('polo',0,2.262,z,Math.min(w-.234,4.772),.232,0xf2dbac)
 }
}

function museum(h){
 const {box,wall,mark}=h;
 // One recessed white six-light door and a projecting four-pane display.
 // The wider display and second, round-headed entry face Palmer Square.
 nassauFace(h,-131.072,'MUSEUM STORE',3.344,'56 Nassau St');
 for(let i=0;i<9;i++){
  const w=i%2?.898:.786;
  box(-1.897,.155+i*.391,.092,w,.355,.197,0xb3937b,'brickwork',1.896);
  box(1.393,.155+i*.391,.089,i%2?.554:.486,.355,.182,0xb3937b,'brickwork',1.896)
 }
 box(-1.312,.147,.176,.257,2.966,.371,chalk);
 box(-1.312,2.06,.385,.13,.26,.11,metal);
 wall(-1.312,2.095,.445,.08,.175,0xffe4b3);
 box(-.632,.147,.046,1.139,2.966,.097,chalk);
 box(-.632,.158,.112,.96,.175,.024,brass,'brass');
 wall(-.632,.936,.108,.954,1.284,0xb5ae9e,'glazing');
 wall(-.632,.936,.121,.052,1.284,chalk);
 for(let j=1;j<3;j++)wall(-.632,.936+j*.428,.126,.954,.056,chalk);
 wall(-.632,.347,.117,.887,.416,0xe0d9cd);
 box(-.208,.979,.149,.043,.272,.052,0xa18b6f,'brass');
 box(.532,.143,.226,1.196,2.977,.462,chalk);
 wall(.532,.791,.469,1.023,2.237,0xe7e3ce,'display');
 box(.532,.791,.483,.069,2.245,.079,chalk);
 box(.532,1.874,.483,1.039,.074,.083,chalk);
 box(.537,.665,.283,1.294,.132,.592,chalk);
 for(let j=0;j<5;j++)wall(.532,.342+j*.047,.476,.652,.024,0x848883);
 box(-.136,3.076,.235,2.604,.298,.565,0x625e56);
 mark('museum',-.136,3.108,.529,2.521,.211);
 box(-.136,3.358,.236,2.832,.171,.713,chalk);
 box(-.136,3.515,.184,2.973,.069,.887,chalk)
}

export function palmerFront(h){
 h.walks?.push([-175.24,-15.103,-129.4,-13]);
 const kit=westernKit(h);
 upper(kit);
 optician(kit);
 clothing(kit);
 museum(kit);
 h.at()
}
