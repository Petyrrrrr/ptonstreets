// The retained blue masonry house on the Wiggins side of North Tulane.
// See evidence/wiggins-west.md for the June views and the site limits.
import {returns,walkup} from './nassau-porches.js';
import {along} from './nassau-boundaries.js';

const {cos,sin,PI}=Math;
const chalk=0xecece3,blue=0x87a1ae,iron=0x222a2b;

// Use local, repeatable leaf cards so these details don't move trees
// or parked cars on unrelated streets.
export function wigginsLeaves(g,u,v,h,r,tint,count=7){
 for(let i=0;i<count;i++){
   const a=i*2.4+v+u,x=u+.36*r*cos(3*a),z=v+.36*r*sin(3*a),y=h+.211*r*sin(a);
   const p=(s,t)=>g.xyz(x+s*r*cos(a),y+.917*r*t,z+s*r*sin(a)+.227*r*t);
   g.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),tint,'leaves'+i%4,1,1,.756)
 }
}

// Nine small panes above a plain lower sash. Each lower pair shares
// one set of shutters at its two outer edges.
function windows(g,u,y,pair){
 const {wall,sash}=g;
 const w=pair?.881:1.025,h=pair?1.691:1.575;
 for(const s of pair?[-1,1]:[0]){
   const x=u+.531*s;
   sash(x,y,w,h,{frame:chalk,rows:2,cols:1,blind:pair?.11:.157});
   for(let j=1;j<3;j++){
     wall(x+w*(j/3-.5),y+h/2,.102,.024,h/2,chalk);
     wall(x,y+h*(.5+j/6),.105,w,.025,chalk)
   }
 }
 for(const s of [-1,1]){
   const x=u+(pair?1.328:.865)*s;
   wall(x,y-.063,.038,.456,h+.17,iron);
   wall(x,y+.011,.047,.384,h+.037,0x363b3b);
   for(let j=0;j<15;j++)wall(x,y+.058+j*h/15,.053,.363,.029,iron)
 }
}

function entrance(g,u){
 const {box,pole,wall,quad,xyz,stroke}=g;
 const deck=.631,v=1.529,base=3.249,peak=3.895;
 box(u,0,v/2,2.492,deck,v,0xb2afa3,'concrete',1.97);
 box(u,deck-.111,v/2,2.586,.123,v+.153,0xd0cabe);
 box(u,deck,.068,1.865,2.452,.129,chalk);
 g.light(u,deck,1.163,2.249,6,.161);
 for(const side of [-1,1]){
   const x=u+side*1.029;
   wall(u+side*.713,deck+.149,.165,.219,1.993,0x465659);
   for(let j=1;j<5;j++)wall(u+side*.713,deck+.156+.391*j,.175,.223,.031,chalk);
   box(x,deck,v-.147,.323,.183,.327,chalk);
   pole(x,deck+.171,v-.147,.133,base-deck-.226,chalk,.109,10);
   pole(x,base-.163,v-.147,.141,.111,chalk,.16,10);
   box(x,base-.075,v-.147,.35,.078,.35,chalk);
   // The blue tympanum is recessed inside the white molded triangle.
   quad(xyz(u+side*1.471,base,v+.161),xyz(u,peak,v+.161),
        xyz(u,peak,-.07),xyz(u+side*1.471,base,-.07),0x626260);
   stroke(u+side*1.474,base,u,peak,v+.177,.153,chalk);
   stroke(u+side*1.274,base+.014,u,peak-.118,v+.136,.059,0xc3c1b1)
 }
 box(u,base-.211,v/2,2.764,.219,v+.191,chalk);
 box(u,base-.039,v/2,2.897,.097,v+.321,0xe3dece);
 quad(xyz(u-1.401,base,v+.093),xyz(u+1.401,base,v+.093),
      xyz(u,peak,v+.093),xyz(u,peak,v+.093),blue);
 g.solid(u-1.297,u+1.297,v+.079,0)
}

export function wigginsHouse(g,[,,x,z,a,w,d,h,peak]){
 const {at,xyz,box,pole,solid,floor}=g;
 const entry=-.229;
 at(x,z,a);
 g.level(x,z,()=>{
   g.body(w,d,h,blue,g.paleBrick);
   g.pitched(-w/2,w/2,h,peak,d,0x615d5a,{key:'masonry',end:blue,endKey:g.paleBrick});
   returns(g,x,z,a,w,d,h,{base:.586});
   box(0,h-.224,.08,w+.292,.205,.355,chalk);
   box(0,h-.063,.138,w+.516,.102,.317,chalk);
   box(0,.013,.033,w,.58,.126,0x8c8d85,'concrete',2.134);
   for(const s of [-1,1])pole(s*(w/2-.097),.139,.153,.051,h-.255,chalk,.051,6);
   for(const j of [-1,0,1]){
     const u=entry+3.205*j;
     windows(g,u,4.211,false);
     if(j)windows(g,u,1.206,true);
     g.landmarks['wigginsBlue'+(j+1)]=xyz(u,5.017,.094)
   }
   entrance(g,entry);
   // The chimney breaks the roof line near the eastern gable.
   box(-4.878,6.393,-3.884,.636,2.918,.761,0xe0b4a4,'redbrick',1.984);
   box(-4.878,9.258,-3.884,.788,.162,.907,0xae8a78);
   // Only the front of this short eastern wing is clear in the view.
   const u=-w/2-1.382;
   box(u,-.421,-4.277,2.839,3.887,5.008,blue,g.paleBrick,2.268);
   box(u,3.361,-4.277,3.016,.194,5.231,chalk);
   const [sx,,sz]=xyz(u,0,-1.772);
   at(sx,sz,a);
   g.pitched(-1.421,1.421,3.553,4.169,5.01,0x66615d,{over:.118,end:blue,endKey:g.paleBrick});
   at(x,z,a);
   g.light(u,1.294,1.018,1.639,0,-1.712);
   solid(u-1.411,u+1.388,-1.773,-6.781)
 });
 walkup(g,entry,.648,1.609,1.901,4,1.086,{base:.097,landing:2.152});
 solid(entry-.964,entry+.964,2.72,1.491);
 at();
 // The maple and ivy are over existing sampled tree positions. Only
 // the slender tree between the porch and fence needs a new trunk.
 for(let i=0;i<17;i++){
   const a=2.415*i;
   const r=.404+.074*sin(i*.977);
   wigginsLeaves(g,107.5+.294*cos(a),-267.5+.294*sin(a),.231+.325*i,r,0x98a775,5)
 }
 for(let i=0;i<6;i++){
   const a=2.415*i;
   wigginsLeaves(g,129.5+1.411*cos(a),-267.5+1.39*sin(a),5.627+.836*sin(2*a),1.928,0xe95148)
 }
 pole(120.97,0,-268.392,.089,4.326,0x6b5343,.045,6);
 for(let i=0;i<5;i++){
   const a=2.411*i;
   wigginsLeaves(g,120.97+.527*cos(a),-268.392+.374*sin(a),3.155+i*.429,.838,0xa6c178,5)
 }
 floor(118.975,.036,-240.54,26.132,29.158,0xb5a88f,'concrete',8.69,9.796);
 rearConstruction(g);
 siteFence(g)
}

// June 2026, after removal of the separate one-storey office. Only
// the exposed concrete level is supported by both side views. The
// south edge, inner bays and temporary timber spacing are estimates.
function rearConstruction(g){
 const {box,solid,landmarks}=g;
 const west=111.53,east=127.946,front=-255.175,back=-225.472;
 const x=(west+east)/2,z=(front+back)/2,w=east-west,d=back-front;
 const form=0xb98b5c,raw=0xbbb6ab;
 const grade=g.grade(121.1,-241.88),top=4.718;
 // Carry one flat slab between Sylvia Beach Way and the lower side
 // at North Tulane. Step the columns down to the existing terrain.
 g.level(121.1,-241.88,()=>{
   const column=(u,v,l,b)=>{
     const y=g.grade(u,v)-grade-.287;
     box(u,y,v,l,top-y-.267,b,raw,'concrete',1.89);
     solid(u-l/2,u+l/2,v+b/2,v-b/2)
   };
   // The wall ends double as reproducible sight lines in the review
   // cameras. Short vertical joints mark estimated formwork lengths.
   function wall(u,side,start,end,name){
     const length=end-start,n=Math.ceil(length/1.456);
     column(u-side*.133,(start+end)/2,.266,length);
     landmarks[name+'N']=[u,top,start];
     landmarks[name+'S']=[u,top,end];
     for(let i=1;i<n;i++){
       const v=start+i*length/n;
       box(u+.006*side,-.365,v,.017,top+.104,.021,0x959790)
     }
   }
   wall(west,-1,-255.175,-241.077,'wigginsSylvia');
   wall(east,1,-248.105,-240.675,'wigginsTulane');
   for(const u of [west+.278,x,east-.278]){
     for(const v of [-254.715,-249.17,-243.405,-237.586,-231.584,-225.977]){
       if(u<x&&v< -241||u>x&&v< -240&&v> -248)continue;
       column(u,v,.473,.452)
     }
   }
   box(x,top-.273,z,w+.35,.273,d,raw,'concrete',2.776);
   for(const side of [-1,1]){
     const u=x+side*(w/2+.149);
     box(u,top-.009,z,.097,.248,d+.071,form);
     for(let i=0;i<14;i++)box(u,top,z+(i/13-.5)*d,.077,1.164,.076,form);
     for(const y of [.581,1.043])box(u,top+y,z,.055,.098,d,form);
     box(x,top-.003,z+side*d/2,w+.365,.247,.11,form)
   }
 });
 // Temporary scaffold visible in the open bays, clear of the lot line.
 for(const side of [-1,1]){
   const u=side<0?west-.665:east+.665;
   for(let i=0;i<7;i++){
     const v=back-.457-i*2.032,h=grade+top-g.grade(u,v);
     g.pole(u,.031,v,.036,h,0x90948d,.036,5);
     if(!i)continue;
     for(const y of [1.167,2.034,3.259])box(u,y,v+1.016,.062,.074,2.038,0x808986);
     const p=(a,y)=>[u,y,v+a];
     for(const s of [-1,1])
       g.quad(p(.014,1.66+s*1.256),p(2.024,1.66-s*1.256),
              p(2.024,1.719-s*1.256),p(.014,1.719+s*1.256),0x918d7d)
   }
 }
}

function siteFence(g){
 const {box,pole,wall,solid}=g;
 // Open galvanized chain link over a low, opaque black silt skirt.
 // Orange safety netting was visible through the street-side panels.
 const net=g.canvas('Wiggins safety netting',128,128,c=>{
   c.fillStyle='#fd8437';
   for(let i=0;i<8;i++){
     c.fillRect(16*i,0,2.98,128);
     c.fillRect(0,16*i,128,3.081)
   }
 },'leaf');
 const nw=[104.992,-268.091],ne=[132.864,-271.071];
 function barrier(path,orange){
   along(g,path,w=>{
     wall(0,.076,0,w,1.821,0xafb3b0,'Fence mesh',w*.925,1.722);
     box(0,.04,.017,w+.006,.494,.026,0x343835);
     if(orange)wall(0,.425,.047,w+.016,.832,0xf7c07a,net,w*2,1.661);
     for(const y of [.147,1.865])box(0,y,.038,w+.013,.041,.036,0x939995);
     pole(-w/2,.01,.047,.042,1.931,0xa2a69d,.042,6);
     box(-w/2,.044,.036,.442,.097,.275,0x5b5853);
     solid(-w/2,w/2,.13,-.08)
   },2.757)
 }
 barrier([nw,ne],true);
 barrier([ne,[134.068,-223.289]],true);
 barrier([[105.845,-222.353],nw],false)
}
