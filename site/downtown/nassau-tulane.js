// North Tulane, June 2026. The mapped fronts and roof heights are in
// nassau-lots.js. See evidence/tulane-north.md for additional views,
// parcel checks and the distinction between measured and fitted spans.
import {gable,porch,returns,walkup} from './nassau-porches.js';

const {PI,cos,sin,ceil}=Math;
const trim=0xf7f3e7,iron=0x292e2d,brick=0xf4d5c7,gravel=0xbfb5a4;
const paving=0xd7d0bf,slate=0x676361,tan=0xe0cfad;

export function tulaneLot(g,row){
 const id=row[0];
 if(id===491157334)garagePair(g,row);
 else if(id===491157341)brickHouse(g,row);
 else if(id===491157336)yellowHouse(g,row);
 else if(id===491157339)clearedLot(g);
 else return false;
 g.at();
 return true
}

// Use a fixed leaf pattern so a change in one garden doesn't move
// randomly spaced plantings on the rest of the side streets.
function shrub(g,u,v,y,r,tint){
 for(let i=0;i<7;i++){
   const a=i*2.4+u+v,x=u+.32*r*cos(3*a),z=v+.32*r*sin(3*a),h=y+.25*r*sin(a);
   const p=(s,t)=>g.xyz(x+r*s*cos(a),h+.87*r*t,z+r*s*sin(a)+.25*r*t);
   g.quad(p(-1,-1),p(1,-1),p(1,1),p(-1,1),tint,'leaves'+i%4)
 }
}
function hedge(g,x,z,w,d,h){
 // Texture the clipped faces too. The projecting leaves break up
 // the silhouette without leaving exposed green planes underneath.
 const foliage=g.canvas('Tulane boxwood',192,192,c=>{
   let seed=337;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   c.fillStyle='#294328';c.fillRect(0,0,192,192);
   const colors=['#253e21','#35512e','#435d2a','#627b38','#4f6934','#33482d'];
   for(let i=0;i<2635;i++){
     c.fillStyle=colors[Math.floor(6*rand())];
     c.beginPath();c.ellipse(rand()*192,rand()*192,1+rand()*2,2+rand()*3,PI*rand(),0,2*PI);c.fill()
   }
 });
 g.box(x,0,z,w,h-.137,d,0xebf0df,foliage,.847);
 const n=ceil(w/.53),m=ceil(d/.53);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const a=x+w*((i+.5)/n-.5),b=z+d*((j+.5)/m-.5);
   shrub(g,a,b,h-.157+.041*sin(i*4.13+j),.398,(i+j)%2?0xb7ce96:0x91ad81)
 }
 g.solid(x-w/2,x+w/2,z+d/2,z-d/2)
}

function keystone(g,x,y,z,span,h){
 const f=(s,k)=>g.xyz(x+s*span*(k?.5:.34),y+h*k,z+.021*k);
 g.quad(f(-1,0),f(1,0),f(1,1),f(-1,1),trim);
 g.box(x,y+h-.025,z-.011,span+.038,.044,.114,trim)
}

// The two doors sit inside a common red brick face. A masonry pier
// separates them. Pedestrian access turns down the sides of the house.
function garageDoor(g,x,w){
 const {xyz,box,quad,wall}=g;
 const half=w/2,head=2.14,rise=.201;
 const arc=t=>head+rise*(1-t*t);
 // Carry the shallow segmental arch through the reveal to the door.
 const point=(t,v)=>xyz(x+t*half,arc(t),v);
 for(let j=0;j<16;j++){
   const a=j/8-1,b=a+.125;
   quad(point(a,.019),point(b,.019),xyz(x+b*half,2.596,.019),xyz(x+a*half,2.596,.019),
        brick,'redbrick',w/35,.146);
   quad(point(a,.018),point(b,.018),point(b,-.158),point(a,-.158),0x744c3b);
   const cap=t=>xyz(x+t*(half+.135),arc(t)+.202,.038);
   quad(point(a,.039),point(b,.039),cap(b),cap(a),j%2?0xaa5640:0x954b37)
 }
 keystone(g,x,head+rise-.037,.066,.302,.34);
 wall(x,0,-.162,w+.031,2.46,trim);
 for(const s of [-1,1])box(x+s*(half-.031),0,-.108,.077,head,.119,trim);
 for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   const u=x+(k-1.5)*(w-.19)/4,y=.189+j*.527;
   wall(u,y,-.147,.489,.438,0xaaa69a);
   wall(u,y+.028,-.136,.438,.389,0xf9f6eb);
   wall(u,y+.071,-.128,.353,.287,0xebe8df)
 }
 g.arch(x,1.883,-.072,half-.136,trim,{rise:.342,rays:7,steps:16,depth:.047,fill:0x36494a});
 box(x,1.843,-.066,w-.195,.045,.107,trim);
 box(x,.057,-.062,w,.091,.201,0x939087)
}

function garagePair(g,[,,x,z,a,w,d,h,peak]){
 const {at,xyz,box,level,floor,wall,quad,landmarks}=g;
 const half=w/2,pier=.55,door=2.45,edge=pier+door;
 at(x,z,a);
 level(x,z,()=>{
   // Return the brick base down the sides. Set the tan siding behind
   // the street wall so the upper windows remain in brick.
   g.body(w,d-.24,1.018,brick,'redbrick',{z:-.24});
   g.body(w,d-.24,h,tan,g.siding,{z:-.24,y:1.018});
   for(const [l,r] of [[-half,-edge],[-pier,pier],[edge,half]])
     box((l+r)/2,0,-.124,r-l,2.596,.286,brick,'redbrick',2.236);
   box(0,2.596,-.124,w,h-2.596,.286,brick,'redbrick',2.236);
   g.solid(-half,half,.019,-.249);
   g.cornice(-half,half,h-.233,trim,.349);
   g.pitched(-half,half,h,peak,d,slate,{over:.16,key:'masonry',end:tan,endKey:g.siding});
   for(const side of [-1,1]){
     const u=side*(pier+door/2);
     garageDoor(g,u,door);
     const id=side<0?'tulaneNorth':'tulaneSouth';
     landmarks[id+'L']=xyz(u-door/2,2.14,.019);
     landmarks[id+'R']=xyz(u+door/2,2.14,.019);
     for(const px of [side*1.461,side*4.314]){
       for(const y of [3.577,6.447])
         g.sash(px,y,.948,1.536,{z:.026,frame:trim,shutters:iron,rows:4,cols:3,
           blind:cos(px*2.452+y)>.343?.227:0});
       keystone(g,px,5.225,.084,.226,.236)
     }
     // The attic lights are semicircular. Above them the two
     // triangular gables meet the continuous roof over the side wall.
     const mid=side*w/4,[u0,,v0]=xyz(mid,0,.04);
     at(u0,v0,a);
     gable(g,w/4-.156,h+.041,peak-.074,d/2,tan,trim);
     g.arch(0,h+.405,.186,.906,trim,{rise:.773,rays:5,width:.104,depth:.076});
     box(0,h+.302,.125,2.108,.106,.233,trim);
     box(-2.224,h+.19,-2.284,.48,peak-h+.357,.579,tan);
     box(-2.224,peak+.535,-2.284,.552,.091,.657,0xb6aa93);
     at(x,z,a);
     const [sx,,sz]=xyz(side*half,0,-d/2);
     at(sx,sz,a+side*PI/2);
     for(const y of [1.009,3.584,6.446])
       g.windowsInRow(0,d,y,1.542,4,2,{skip:side>0&&y<2?[0]:[]});
     if(side>0){
       // Side approach under the white lean-to, hidden beyond the jamb.
       quad(xyz(-6.68,2.673,1.279),xyz(-3.911,2.673,1.279),
            xyz(-3.911,2.977,0),xyz(-6.68,2.977,0),trim);
       box(-5.295,2.585,1.266,2.783,.105,.081,trim)
     }
     at(x,z,a)
   }
 });
 // One continuous paver apron rises with the terrain to the back of
 // the lighter municipal sidewalk. Both paths continue beside the house.
 floor(0,.132,2.72,6.55,5.943,0xc4c1b8,g.paleBrick,3.577,2.477);
 for(const s of [-1,1]){
   floor(s*3.198,.139,2.749,.125,5.699,0xa9a8a5,g.paleBrick,.106,2.588);
   floor(s*6.688,.126,-.566,1.213,12.834,paving,'concrete',.567,6.018)
 }
 // The modeled curb follows the road centre between Spring and Wiggins.
 // Splay the lip into the road without interrupting the through sidewalk.
 const lip=(s,outer)=>{
   const v=z+s*(outer?3.603:3.266);
   const u=141.5+(v+147.19)*1.91/127.01+3.001;
   return [u+(outer?-.412:.064),outer?.013:.155,v]
 };
 const apron=0xcdcabd;
 quad(lip(-1,false),lip(1,false),lip(1,true),lip(-1,true),apron,'concrete',3.149,.207);
 for(const side of [-1,1]){
   const [sx,,sz]=lip(side,false),foot=[sx,.008,sz+side*.533];
   quad(lip(side,false),foot,lip(side,true),lip(side,true),apron,'concrete',.219,.207)
 }
 hedge(g,3.877,3.028,.717,3.516,.709);
 for(const side of [-1,1])for(let k=0;k<4;k++)
   shrub(g,(4.049+k*.484)*side,.649,.577,.664,0x839770);
 g.pole(5.247,.013,2.221,.088,2.685,0x604636,.043,7);
 for(let i=0;i<5;i++)
   shrub(g,5.247+.563*cos(i*2.4),2.221+.49*sin(i*2.4),2.588+.334*cos(i),1.026,0xed584f);
 g.pole(-5.062,.008,2.054,.072,1.432,0x69523d,.042,7);
 shrub(g,-5.062,2.054,1.146,1.135,0xb2c58b);
 shrub(g,-4.739,2.631,.532,.591,0x9aae76);
 // Keep the pole and its collision disk at the outside of the pavement.
 const [px,,pz]=xyz(4.667,0,5.036);
 g.pole(4.667,0,5.036,.158,10.313,0x76634f,.112,9);
 for(const y of [2.492,7.296,8.151])g.pole(4.667,y,5.036,.164,.084,iron,.164,8);
 g.trunks.push([px,pz,.158])
}

// Anchor each staircase at the toe. This keeps the upper tread on the
// porch datum and the bottom tread on the sloping path.
function flight(g,x,z,u,deck,depth,width,steps,run,options){
 const [a,,b]=g.xyz(u,0,depth+run);
 const top=deck+(g.grade?g.grade(x,z)-g.grade(a,b):0);
 g.level(a,b,()=>walkup(g,u,top,depth,width,steps,run,options));
 g.solid(u-width/2,u+width/2,depth+run,depth)
}

function brickHouse(g,[,,x,z,a,w,d,h,peak,,gap]){
 const {at,xyz,level,box,floor,sash,solid}=g;
 const depth=1.849,deck=.496;
 at(x,z,a);
 level(x,z,()=>{
   g.body(w,d,h,brick,'redbrick');
   g.pitched(-w/2,w/2,h,peak,d,slate,{over:.165,key:'masonry',end:brick,endKey:'redbrick'});
   returns(g,x,z,a,w,d,h,{base:deck});
   g.cornice(-w/2,w/2,h-.234,trim,.221);
   for(const t of [-2.634,0,2.634]){
     sash(t,4.113,.926,1.637,{frame:trim,cols:3});
     if(t)sash(t,1.105,.947,1.794,{frame:trim,cols:3})
   }
   const top=peak-.571,width=.813*w;
   box(0,h+.189,-2.619,width,top-h-.189,4.584,trim,g.siding,1.288);
   box(0,top-.036,-2.453,width+.394,.161,4.654,slate);
   box(0,h+.177,-.287,width+.119,.096,.116,trim);
   for(const s of [-1,1])for(const k of [-1,1])
     sash(s*1.716+k*.508,h+.503,.787,1.32,{frame:trim,z:-.311,blind:s===1?.318:0});
   box(0,deck,.069,1.38,2.339,.166,trim);
   g.light(0,deck+.024,1.16,2.252,8,.174);
   porch(g,{half:3.798,top:3.122,deck,d:depth,step:0,width:1.733,
     posts:[-3.633,-1.023,1.023,3.633],postWidth:.138,tint:trim});
   solid(-3.799,3.799,depth,0)
 });
 flight(g,x,z,0,deck,depth,1.652,3,.997,{rail:0x763e34,red:true,tone:0xd9a185,base:.099});
 // A near-level landing bridges the two stair runs. Let the exposed
 // sides of the landing grow deeper as the garden falls to the walk.
 const toe=gap-.821,start=depth+.997,run=.717;
 const [u,,v]=xyz(0,0,toe),[sx,,sz]=xyz(0,0,start);
 const first=.099+(g.grade?g.grade(sx,sz)-g.grade(u,v):0);
 level(u,v,()=>{
   walkup(g,0,.351,toe-run,1.53,2,run,{base:.123,rail:iron});
   const p=(s,k)=>xyz(s*.765,k?.351:first,k?toe-run:start);
   g.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),paving,'concrete',.812,2.129);
   for(const s of [-1,1])g.quad(xyz(s*.765,0,start),xyz(s*.765,0,toe-run),
     p(s,1),p(s,0),0x9e9283)
 });
 solid(-.763,.763,toe,toe-run);
 floor(0,.122,toe+.45,1.533,.943,paving,'concrete',.812,.477);
 for(const side of [-1,1]){
   box(side*3.673,0,toe-.115,5.623,.42,.255,0x646452,g.ashlar,1.827);
   box(side*3.673,.415,toe-.115,5.686,.075,.336,0x736e60);
   solid(side*3.673-2.812,side*3.673+2.812,toe+.051,toe-.282);
   hedge(g,side*2.538,2.426,2.592,.722,.863);
   hedge(g,side*3.479,toe-.864,4.685,.683,.782)
 }
}

function yellowHouse(g,[,,x,z,a,w,d,h,peak,,gap]){
 const {at,level,box,sash,solid,floor}=g;
 const deck=.613,depth=1.449,step=-2.855,tone=0xf5e4a4,green=0x335040;
 at(x,z,a);
 level(x,z,()=>{
   g.body(w,d,h,tone);
   gable(g,w/2,h,peak,d,tone,trim);
   returns(g,x,z,a,w,d,h,{base:deck});
   box(0,h-.139,.097,w+.213,.183,.253,trim);
   // The attic has a narrow light on each side of a rounded centre.
   for(const s of [-1,1])sash(s*.994,h+.384,.708,1.119,{z:.08,frame:trim});
   sash(0,h+.384,.892,1.207,{z:.08,frame:trim});
   g.arch(0,h+1.647,.206,.45,trim,{rise:.479,rays:3,width:.093,depth:.064});
   for(const u of [step,.112,2.943]){
     sash(u,4.568,.974,1.742,{frame:trim,shutters:green,blind:u<0?.256:0});
     if(u!==step)sash(u,1.143,.996,1.807,{frame:trim,shutters:green})
   }
   box(step,deck,.087,1.394,2.395,.196,trim);
   g.light(step,deck+.024,1.185,2.29,6,.206);
   porch(g,{half:w/2-.302,top:3.214,deck,d:depth,step,width:1.543,
     posts:[-4.273,-1.918,1.113,4.274],postWidth:.143,tint:trim});
   solid(-4.423,4.423,depth,.012)
 });
 flight(g,x,z,step,deck,depth,1.517,3,.914,{rail:trim,base:.109});
 floor(step,.109,(gap+2.328)/2,1.525,gap-2.159,paving,'concrete',.725,.419);
 hedge(g,1.315,2.005,6.192,.486,1.207);
 hedge(g,-4.23,2.012,.681,.472,1.012);
 floor(6.815,.073,-4.491,3.391,15.201,gravel,'concrete',1.699,6.913)
}

// Lot 47 of block 27.02. Its southern line steps in toward the garage.
// The earlier rear parking stalls were gone in the February 2024 aerial.
function clearedLot(g){
 const {at,xyz,quad,box,pole,wall,floor,solid}=g;
 const mesh=g.canvas('North Tulane screen',256,256,c=>{
   // Green privacy cloth, visible chain link and openings at the rails.
   for(let i=0;i<64;i++){
     c.fillStyle=['#49634d','#516b56','#536b56','#4b634d'][i%4];
     c.fillRect(i*4,14,3.43,228)
   }
   c.strokeStyle='#abb6ad9c';c.lineWidth=1.347;
   for(let i=-8;i<=8;i++)for(const s of [-1,1]){
     c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32+s*256,256);c.stroke()
   }
 },'leaf');
 const x=135.193,z=-177.478,a=PI/2+.02435,half=16.32;
 at(x,z,a);
 const p=(u,v)=>xyz(u,.066,-v);
 const surface=(l,r,b,f)=>quad(p(l,b),p(half,b),p(half,f),p(r,f),
     0xbbb09b,'concrete',1,1,1,[l/3,b/3,half/3,b/3,half/3,f/3,r/3,f/3]);
 surface(-half,-half,0,16.48);
 surface(-half,-11.545,16.48,21.481);
 surface(-11.545,-11.545,21.481,28.253);
 // A remnant of the drive cuts into the bare north end of the lot.
 floor(5.576,.075,-5.191,7.436,10.488,gravel,'concrete',3.361,4.699);
 floor(5.576,.084,-3.09,4.963,6.206,0xaaa69c,'asphalt',.704,.783);
 function fence(width){
   const n=ceil(width/2.46),bay=width/n;
   for(let j=0;j<n;j++){
     const u=bay*(j+.5-n/2);
     wall(u,.113,.019,bay+.008,1.731,0xffffff,mesh,2,1);
     for(const y of [.132,1.839])box(u,y,.028,bay+.011,.046,.041,0x9ca6a1)
   }
   for(let j=0;j<=n;j++)pole(bay*(j-n/2),.053,.055,.041,1.869,0x929d94,.041,7);
   solid(-width/2,width/2,.088,-.022,n)
 }
 fence(2*half);
 for(const side of [-1,1]){
   const reach=side===1?28.253:16.48;
   const [sx,,sz]=xyz(side*half,0,-reach/2);
   at(sx,sz,a+side*PI/2);
   fence(reach);
   at(x,z,a)
 }
 // Short timber fence at the neighbouring yard. Keep its alignment
 // clear of the through sidewalk at the change in property line.
 const start=half+.11,end=half+4.082,u=(start+end)/2;
 box(u,0,-.099,end-start,.289,.292,0x948673,'masonry',1.711);
 box(u,.275,-.099,end-start,.088,.33,0xc7997b,'redbrick',1.326);
 for(const y of [.479,1.143])box(u,y,-.166,end-start,.086,.084,0xbda885);
 for(let j=0;j<28;j++){
   const px=start+(j+.5)*(end-start)/28;
   box(px,.336,-.086,.104,.971,.064,0xd9c3a2);
   quad(xyz(px-.052,1.305,-.054),xyz(px+.052,1.305,-.054),
        xyz(px,1.369,-.054),xyz(px,1.369,-.054),0xd9c3a2)
 }
 solid(start,end,.078,-.239)
}
