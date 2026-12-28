// First block of Vandeventer. The street climbs south toward Nassau.
// Keep each porch on its own foundation and take its path out to the
// sloping sidewalk. The June views and roof checks are in the section.
import {frameHouse,gable,porch,walkup} from './nassau-porches.js';
import {balustrade} from './nassau-stoops.js';
import {yardTools} from './nassau-yards.js';

const {PI,cos,sin,atan2,hypot}=Math;
const ivory=0xf2eee0,cream=0xe6ddcb,stone=0xb8ab98,slate=0x6d6d69;
const gray=0x626b70,blue=0x899ea9,yellow=0xf3dda0,shutter=0x686c66;
const door=0x363b3d;

export function vandeventerLot(g,row){
 const id=row[0];
 if(id===491157352)gallery(g,row);
 else if(id===491157351)dormerHouse(g,row);
 else if(id===491157349||id===491157350)twins(g,row);
 else{
   if(id===491157288){
     // A mature crown spreads out over the bends just south of Spring.
     // Place its trunk on the lawn and keep the narrow walk clear.
     g.at();
     g.tree(237.759,-134.298,17.82,1.099);
     g.landmarks.vandeventerTree=[237.759,0,-134.298]
   }
   if(id===491157287)hedge(g,238.671,-164.413,-156.614,1.077);
   if(id===491157286)hedge(g,238.423,-175.394,-171.781,.938);
   return false
 }
 g.at();
 return true
}

// Each segment uses a plane of its own, including the splayed sides of
// the bay. The vertical trim continues between the two levels.
function oriel(g,x,z,angle){
 const {at,xyz,quad,wall,light}=g;
 const points=[[1.94,.021],[2.603,1.282],[4.164,1.282],[4.829,.021]];
 const peak=xyz(3.362,6.848,-.144);
 const p=i=>xyz(points[i][0],5.919,points[i][1]);
 for(let i=1;i<points.length;i++){
   const [l,u]=points[i-1],[r,v]=points[i];
   const width=hypot(r-l,v-u);
   const [a,,b]=xyz((l+r)/2,0,(u+v)/2);
   quad(p(i-1),p(i),peak,peak,slate);
   at(a,b,angle-atan2(v-u,r-l));
   wall(0,0,0,width,5.92,gray,g.siding,width/1.267,4.669);
   wall(0,0,.021,width,.631,stone);
   for(const y of [1.057,3.825])light(0,y,width*.783,1.693,2,.056);
   for(const y of [.574,3.172,5.727])wall(0,y,.071,width+.073,.141,ivory);
   for(const s of [-1,1])wall(s*(width-.089)/2,.622,.049,.09,5.164,ivory);
   at(x,z,angle)
 }
 g.solid(1.942,4.825,1.287,0)
}

function gallery(g,[,,x,z,a,w,d,h,peak]){
 const {at,xyz,wall,box,level,landmarks}=g;
 const l=-4.741,r=1.993,u=(l+r)/2,width=r-l,depth=1.786;
 const deck=.577,upper=3.334,step=-3.753;
 level(x,z,()=>{
   frameHouse(g,x,z,a,w,d,h,peak,gray,{base:deck,side:true,roof:0x939593});
   oriel(g,x,z,a);
   box(0,h-.164,.134,w+.163,.224,.347,ivory);
   // Three French lights and an open upper gallery. The rear
   // return is largely hidden from the north and south views.
   for(let i=0;i<3;i++){
     const v=u+(i-1)*2.187;
     g.sash(v,3.449,1.276,2.123,{sill:0,cols:2,rows:4,frame:ivory});
     g.light(-1.646+i*.992,1.031,.987,1.831,2)
   }
   wall(-.653,2.874,.055,3.183,.107,ivory);
   for(const v of [step,1.277]){
     box(v,deck,.071,1.206,2.316,.179,ivory);
     wall(v,deck+.047,.179,.995,2.191,door);
     wall(v,1.476,.204,.794,1.181,0x647170,'lite');
     wall(v+.365,1.438,.223,.044,.199,0xd9bf77)
   }
   box(u,0,depth/2,width+.052,deck,depth,stone);
   box(u,upper-.237,depth/2,width+.052,.242,depth+.211,ivory);
   box(u,deck-.135,depth/2,width+.109,.139,depth+.157,ivory);
   for(const v of [l+.13,-2.871,-.404,r-.134]){
     box(v,deck,depth-.096,.148,upper-deck-.168,.148,ivory);
     box(v,upper-.411,depth-.096,.219,.174,.228,cream)
   }
   balustrade(g,l+.087,r-.087,upper,depth-.034,ivory);
   for(const v of [l+.087,r-.087]){
     const [m,,n]=xyz(v,0,depth/2);
     at(m,n,a+PI/2);
     balustrade(g,-depth/2,depth/2,upper,0,ivory);
     at(x,z,a);
     box(v,upper,depth-.039,.146,1.129,.146,ivory)
   }
   walkup(g,step,deck,depth+.032,1.697,3,1.132,{rail:ivory});
   g.solid(l,r,depth,0);
   landmarks.galleryNorth=xyz(l,5.712,.071);
   landmarks.gallerySouth=xyz(r,3.414,.071)
 });
 pathTo(g,x,z,a,step,depth+1.024,238.128,1.712)
}

function pathTo(g,x,z,a,u,depth,end,width,brick=false){
 const px=x+u*cos(a)+depth*sin(a),pz=z-u*sin(a)+depth*cos(a);
 const far=pz+(end-px)*cos(a)/sin(a);
 g.path([[px,pz],[end,far]],width,{height:.075,
   key:brick?'redbrick':'concrete',color:brick?0xe8af94:0xd8ceba})
}

// A shallow shed dormer and pale shutters distinguish the older
// clapboard house opposite the gallery. The red path reaches its steps.
function dormerHouse(g,[,,x,z,a,w,d,h,peak]){
 const {box,wall,quad,xyz,level,light}=g;
 const depth=2.351,deck=.903,span=w/2-.442,tone=0xdddcd3;
 level(x+3.993*sin(a),z+3.993*cos(a),()=>{
   frameHouse(g,x,z,a,w,d,h,peak,tone,{base:deck,side:true});
   for(const y of [1.464,4.934])for(let j=-2;j<=2;j++){
     if(j===0&&y<2)continue;
     light(j*2.844,y,1.172,1.875,0,.063,shutter)
   }
   box(0,deck,.052,2.246,2.621,.189,ivory);
   wall(0,deck+.033,.163,1.204,2.313,door);
   for(const s of [-1,1])light(s*.819,deck+.223,.346,2.088,2,.171);
   wall(0,deck+.979,.18,.956,1.191,0x52605a,'lite');
   // A recessed dormer sits just above the eave.
   const width=5.603,left=-width/2,top=peak-1.13;
   box(0,h+.272,-3.026,width,top-h-.273,4.152,tone,g.siding,1.293);
   for(const v of [-1.639,0,1.639])light(v,h+.474,1.202,top-h-.653,2,-.892);
   box(0,top-.121,-.951,width+.123,.172,.271,ivory);
   quad(xyz(left-.201,top,-.753),xyz(-left+.201,top,-.753),
        xyz(-left+.201,top+.25,-7.014),xyz(left-.201,top+.25,-7.014),slate);
   for(const s of [-1,1]){
     const u=s*(width/2+.029);
     quad(xyz(u,top-.089,-.881),xyz(u,top+.193,-7.014),xyz(u,h+.418,-7.014),
          xyz(u,h+.418,-.881),tone,g.siding,4.233,1.466)
   }
   widePorch(g,span,depth,deck,3.974,{posts:[-7.031,-4.231,-1.454,1.454,4.231,7.031]});
   walkup(g,0,deck,depth+.045,2.268,5,1.669,{rail:ivory});
   g.landmarks.vandeventerDormer=xyz(0,top,-.858)
 });
 pathTo(g,x,z,a,0,depth+1.574,225.719,2.196,true);
 hedge(g,222.897,-84.993,-81.528,1.604);
 screen(g);
 hedge(g,222.617,-94.652,-89.643,1.53);
 driveways(g)
}

function widePorch(g,half,d,deck,top,{posts,width=2.364,brackets=false}){
 // The raised porch base encloses the space under the deck, including
 // the corner where the ground falls away from the stairs.
 g.box(0,0,d/2,half*2-.068,deck-.153,d-.035,stone);
 porch(g,{half,top,deck,d,step:0,width,posts,tint:ivory,brackets});
 g.solid(-half,half,d,0)
}

function twins(g,[id,,x,z,a,w,d,h,peak]){
 const {at,xyz,box,wall,light,level}=g;
 const north=id===491157349,tone=north?yellow:blue;
 const half=w/2-.297,depth=2.234,deck=north?1.315:1.134,top=deck+2.832;
 const run=north?2.214:1.885,approach=depth+run;
 level(x+approach*sin(a),z+approach*cos(a),()=>{
   frameHouse(g,x,z,a,w,d,h,peak,tone,{side:true,base:deck,trim:ivory});
   for(const s of [-1,1]){
     const u=s*1.232,outer=s*w*.329;
     box(u,deck,.061,1.423,2.379,.173,ivory);
     light(u,deck+.026,1.115,2.263,s===1?6:8,.164);
     light(outer,deck+.479,1.312,1.978,1,.064);
     for(const t of [outer,u])light(t,h-2.388,1.202,1.883,2,.069);
     const [X,,Z]=xyz(s*w*.246,0,0);
     at(X,Z,a);
     gable(g,w*.19,h-.073,peak-.318,d*.466,tone);
     light(0,h+.341,.869,1.36,0,.111);
     if(north)g.landmarks[s<0?'twinSouth':'twinNorth']=xyz(0,peak-.318,.289);
     at(x,z,a)
   }
   widePorch(g,half,depth,deck,top,{width:4.414,
     posts:[-half+.122,-4.686,-2.358,0,2.358,4.686,half-.122],brackets:north});
   for(const s of [-1,1]){
     const u=s*1.232;
     walkup(g,u,deck,depth+.039,1.747,north?7:6,run,{rail:ivory});
     if(north)g.landmarks[s<0?'vandeventerStepS':'vandeventerStepN']=xyz(u,deck,depth+.044)
   }
   if(north){
     // Shallow valance and brackets under the leading edge of the roof.
     wall(0,top-.224,depth-.042,half*2-.214,.065,ivory);
     for(let i=0;i<66;i++)
       wall((i-32.5)*(half*2-.169)/66,top-.189,depth-.036,.053,.199,ivory)
   }
 });
 for(const s of [-1,1])pathTo(g,x,z,a,s*1.232,approach-.083,north?224.732:225.116,1.773)
}

// The clipped face is continuous behind the irregular leafy top.
function hedge(g,x,n,s,h){
 const {at,box,plant,quad,xyz}=g;
 at();
 box(x,0,(n+s)/2,.653,h-.294,s-n,0x354b32);
 const count=Math.ceil((s-n)/.65);
 for(let i=0;i<count;i++){
   const z=n+(i+.5)*(s-n)/count;
   plant(x,z,h-.298,.483,i%2?0xcbd69e:0xafc08c,6);
   for(const k of [-1,1]){
     const u=x+k*.337;
     const p=(a,y)=>xyz(u,y,z+a*.512);
     quad(p(-1,-.048),p(1,.009),p(1,h-.157),p(-1,h-.112),
          i%2?0xc3ce95:0xe0e2af,'leaves'+i%4)
   }
 }
}

// In the two June views of the gap beside the theatre, a white
// garage and red gravel yard lie on opposite sides of a small tree.
// Keep both drives distinct from the public path to the side door.
function driveways(g){
 const {at,box,wall,floor,tree,path,landmarks,xyz}=g;
 const x=214.101,z=-74.584;
 at(x,z,PI/2);
 g.level(x,z,()=>{
   g.body(3.478,6.826,2.516,0xc1c2bb);
   gable(g,1.739,2.503,3.226,6.842,0xc8c9bd,ivory);
   box(0,2.386,.095,3.598,.153,.167,ivory);
   box(0,0,.059,2.878,2.32,.091,ivory);
   for(let j=0;j<5;j++)wall(0,.092+.431*j,.115,2.613,.397,0xc0c3bd);
   for(let j=-2;j<=2;j++)wall(.497*j,1.826,.121,.423,.294,0x687068);
   landmarks.vandeventerGarageSouth=xyz(-1.739,2.442,.087);
   landmarks.vandeventerGarageNorth=xyz(1.739,2.442,.087)
 });
 at();
 path([[x-.033,z],[217.157,-74.995],[225.895,-75.995]],4.321,
      {height:.078,color:0xc5c3bd,key:'asphalt',scale:4.879});
 floor(222.933,.057,-66.707,6.229,11.402,0xb27c67,'concrete',3.023,5.472);
 path([[199.991,-68.755],[211.067,-68.892],[219.997,-68.352]],5.146,
      {height:.058,color:0xb27c67,scale:2.076});
 // A small pale addition is tucked behind the stage. Its roof is
 // obscured by the platform. Only estimate the visible low wall.
 box(206.441,0,-64.154,4.363,2.236,3.712,0xece2c5);
 box(206.441,2.148,-64.154,4.532,.148,3.869,slate);
 g.solids.push([204.261,-66.013,208.622,-62.301]);
 tree(215.948,-72.852,10.683,.946);
 tree(215.771,-77.014,7.902,.636);
 landmarks.garageTreeSouth=[215.948,0,-72.852];
 landmarks.garageTreeNorth=[215.771,0,-77.014];
 yardTools(g).car(217.862,-68.326,-1.477,3)
}

// A continuous dark screen rises above the porch at its southern
// edge. The individual crowns merge. Approximate their outlines with
// staggered layers, instead of extending a solid hedge up to the roof.
function screen(g){
 const {pole,quad,xyz}=g;
 for(let i=0;i<4;i++){
   const x=222.136+.161*cos(i*2),z=-79.076-1.147*i;
   const h=8.943-.813*cos(i*3.61);
   pole(x,.093,z,.667,h*.981,0x2f4529,.189,5);
   for(let j=0;j<8;j++){
     const a=2.4*j,r=.966-.41*(j/8)**3,y=.883+j*(h-1.327)/7;
     for(let k=0;k<4;k++){
       const u=cos(a+k*PI/2),v=sin(a+k*PI/2);
       const p=(s,t)=>{
         const width=s*r*(t>0?.869:1.075),depth=r*(t>0?.358:.733);
         return xyz(x+u*width-v*depth,y+1.271*t,z+u*depth+v*width)
       };
       quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),
            i%2?0xbfcf93:0xaebe8d,'leaves'+(j+k)%4)
     }
   }
 }
 g.landmarks.vandeventerScreen=[222.296,9.345,-80.271]
}
