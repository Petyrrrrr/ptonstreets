import {vandeventerLot} from './nassau-vandeventer.js';

import {walkup} from './nassau-porches.js';

// Specific cues from the Park Place (2019), Madison (2011), Wiggins
// (2023) and North Tulane (2026) camera pairs. Street-facing colors
// and the assignment of individual features to nearby lots are estimates.
const {sin,cos,PI,min,max}=Math;
const white=0xf2ecdd,iron=0x2b302e,clay=0xa4513f,green=0x335040;

export const houseDetails={
 // Vandeventer, June 2026
 491157353:{tone:0xe2dfcf,balustrade:true},
 491157288:{tone:0xeee1c3,balustrade:true,shutter:0x81907b},
 491157324:{tone:0xeae2d8,balustrade:true,lift:.898},
 491157287:{tone:0xd1d6ce,balustrade:true,shutter:iron},
 491157286:{tone:0xa6c1ca,balustrade:true},
 // Park Place
 491157268:{tone:0xf8e6a6,bay:true,balustrade:true},
 491157269:{tone:0xb0b288,shutter:iron,balustrade:true},
 491157357:{tone:0x8eac8b,shutter:iron,balustrade:true,lift:1.098},
 // Madison
 491157275:{tone:0x375944,balustrade:true},
 491157276:{tone:0x3c5e4b,balustrade:true},
 491157302:{tone:0xe2dfcb,shutter:white,balustrade:true},
 491157301:{tone:0xdedcc9,shutter:white,balustrade:true},
 491157304:{tone:0xeddbc0,enclosed:true},
 491157305:{tone:0xe5e1d4,balustrade:true},
 // North Tulane
 491157341:{tone:0xeec6ad,brick:true,dormer:true,balustrade:true},
 491157336:{tone:0xf5e4a4,shutter:green,balustrade:true},
 // Wiggins
 491157295:{tone:0x859fa9,balustrade:true,dormer:true},
 491157294:{tone:0x9d7c66,balustrade:true},
 491157296:{tone:0xf5eddf,balustrade:true,dormer:true},
 491157297:{tone:0xe9e4d2,balustrade:true,dormer:true},
 491157298:{tone:0xeee8d6,balustrade:true}
};

export function specialLot(g,row){
 if(vandeventerLot(g,row))return true;
 const [id,,x,z,angle,w,d,h,peak]=row;
 if(id===491157339){
   // The mapped duplex had been demolished by February 2024.
   vacantLot(g);return true
 }
 if(id===491157334){
   garages(g,x,z,angle,w,d,h,peak);return true
 }
 if(id===491157346){
   g.level(125.97,-118.136,()=>springMansard(g,x,z,angle,w,d,h));
   return true
 }
 if(id===491157347){
   lincolnRow(g,x,z,angle,w,d,h,peak);
   return true
 }
 return false
}

function vacantLot(g){
 const {at,body,floor,box,wall,pole,canvas}=g;
 const mesh=canvas('North Tulane chain link',256,256,c=>{
   c.strokeStyle='#bcc3bd';c.lineWidth=1.87;
   for(let j=-8;j<=8;j++)for(const s of [-1,1]){
     c.beginPath();c.moveTo(j*32,0);c.lineTo(j*32+s*256,256);c.stroke()
   }
 },'leaf');
 const x=134.89,z=-174.423;
 at(x,z,PI/2+.019);
 floor(0,.056,-15.54,40.277,31.104,0xbfb8a3,'concrete',8.417,7.054);
 floor(2.77,.071,-18.19,32.746,27.311,0x85877d,'asphalt',6.113,4.584);
 for(let i=0;i<12;i++)floor(1.044+3.109*i-18.165,.078,-24.167,.086,5.694,0xa8aaa0);
 function fence(w){
   const n=Math.ceil(w/2.589);
   wall(0,.115,.041,w,1.791,0xfdfbe5,mesh,w/1.272,1.395);
   for(let j=0;j<=n;j++)pole(w*(j/n-.5),.063,.011,.037,1.894,0x737b79,.042,6);
   for(const y of [.155,1.887])box(0,y,.04,w,.044,.044,0x8b948e)
 }
 fence(38.741);
 for(const side of [-1,1]){
   const [a,,b]=g.xyz(side*19.37,0,-7.745);
   at(a,b,side<0?0:PI);
   fence(15.384);
   at(x,z,PI/2+.019)
 }
 for(const u of [-12.338,.177,13.817]){
   box(u,.989,.081,.718,.486,.043,white);
   wall(u,1.306,.114,.719,.131,0xae583f);
   for(let i=0;i<3;i++)wall(u,1.089+.061*i,.116,.416,.026,0x353d3c)
 }
 at()
}

function garages(g,x,z,a,w,d,h,peak){
 const {at,box,wall,body,light,windowsInRow,arch,cornice}=g;
 at(x,z,a);
 const half=w/2;
 g.level(x,z,()=>{
   body(w,d,3.149,0xf1d5ae,'brickwork');
   body(w,d,h,0xdac9a8,g.siding,{y:3.149});
   box(0,3.019,.082,w+.082,.231,.276,white);
   cornice(-half,half,h-.108,white,.287);
   g.pitched(-half,half,h,peak,d,0x746d62,{over:.166,end:0xd8c7a9,key:'masonry'});
 });
 for(const side of [-1,1]){
   const u=side*w*.258;
   g.floor(u,.096,2.872,3.129,5.921,0xb7b0a2,'concrete',1.766,3.462);
   box(u,.138,.044,3.261,2.504,.227,white);
   for(let i=0;i<5;i++)for(let j=0;j<4;j++){
     const v=u+.751*(j-1.5),y=.223+.477*i;
     wall(v,y,.183,.704,.423,0xb4b0a4);
     wall(v,y+.024,.199,.631,.364,i===4?0x475655:white)
   }
   g.level(x,z,()=>{
     for(const y of [3.641,6.412])
       windowsInRow(u,4.997,y,1.788,2,y<4?1:3,{shutter:iron,inset:.173});
     box(u,h-.039,-1.166,2.986,1.086,2.615,0xd9cbb7,g.siding,1.296);
     arch(u,h+1.022,.182,1.481,white,{rise:.878,width:.122,fill:0xe2d8bf,steps:13,depth:.066});
     light(u,h+.039,1.016,.991,2,.174);
     arch(u,h+1.036,.217,.511,white,{rise:.423,width:.082,rays:4,steps:10});
     for(let j=0;j<13;j++){
       const p=(k,z)=>g.xyz(u+1.611*cos(k*PI/13),h+1.028+1.033*sin(k*PI/13),z);
       g.quad(p(j,.307),p(j+1,.307),p(j+1,-3.703),p(j,-3.703),0x6e695d)
     }
   });
 }
 light(0,.182,1.082,2.291,10);
 box(0,2.475,.274,1.622,.193,.692,white);
 for(const side of [-1,1]){
   const [u,,v]=g.xyz(side*half,0,-d/2);
   at(u,v,a+side*PI/2);
   g.level(x,z,()=>{
     for(let i=0;i<3;i++)windowsInRow(0,d,.987+2.662*i,1.672,4,i+2)
   });
   at(x,z,a)
 }
 at()
}

// The low row opposite the market has two concrete flights. The left
// landing serves two doors. The single door is farther
// up the slope, so the runs have different numbers of risers.
function lincolnRow(g,x,z,a,w,d,eave,peak){
 const {at,body,xyz,wall,box,windowsInRow,light,landmarks}=g;
 const tint=0xd59d83,roof=0x565757,grey=0xb6afa3;
 const base=1.347;
 at(x,z,a);
 g.level(x,z,()=>{
   body(w,d,eave,tint,'redbrick');
   g.pitched(-w/2,w/2,eave,peak,d,roof,{over:.234,end:tint,endKey:'redbrick',key:'masonry'});
   box(0,eave-.103,.103,w+.498,.211,.274,white);
   wall(0,0,.036,w,.599,0x785f50);
   for(const t of [-5.334,-2.639,-1.311,.612,2.917,5.369]){
     light(t,4.537,1.029,1.515,1,.074);
     wall(t,4.389,.081,1.182,.134,grey)
   }
   for(const t of [-5.334,.612,5.369]){
     light(t,1.871,1.166,1.687,1,.072);
     wall(t,1.721,.081,1.292,.128,grey)
   }
   for(const t of [-2.639,-1.311,2.917]){
     box(t,base,.056,1.221,2.542,.114,0xece2d6);
     wall(t,base+.092,.123,.957,2.347,white);
     wall(t,base+1.301,.133,.828,.946,0x525555,'lite');
     wall(t,base+1.292,.144,.04,.958,white);
     wall(t,base+1.753,.144,.822,.042,white);
     box(t+.365,base+1.062,.168,.067,.119,.082,iron);
     box(t,base+2.527,.124,1.347,.187,.313,grey);
     landmarks[t< -2?'lincolnEast':t<0?'lincolnMiddle':'lincolnWest']=xyz(t,base+2.419,.147)
   }
   for(const [u,v,b,W,n] of [[0,-d,PI,w,6],[w/2,-d/2,PI/2,d,3],[-w/2,-d/2,-PI/2,d,3]]){
     at(x,z,a);
     const [j,,k]=xyz(u,0,v);
     at(j,k,a+b);
     for(const y of [1.901,4.432])windowsInRow(0,W,y,1.65,n,2)
   }
 });
 for(const [u,width,n] of [[-1.973,4.019,5],[2.927,2.047,4]]){
   at(x,z,a);
   const toe=.793+n*.322;
   const [j,,k]=xyz(u,0,toe);
   const h=base+(g.grade?g.grade(x,z)-g.grade(j,k):0);
   g.level(j,k,()=>{
     box(u,0,.447,width,h,.938,grey,'concrete',2.133);
     walkup(g,u,h,.825,width,n,n*.322,{tone:grey,tread:0xd5cec0,rail:iron,base:.096});
     const id=u<0?'lincolnPair':'lincolnSingle';
     landmarks[id+'L']=xyz(u-width/2,.094,toe);
     landmarks[id+'R']=xyz(u+width/2,h,.825)
   });
   g.solid(u-width/2,u+width/2,toe,.014);
   g.apron(j-width*.359,-96.583,j+width*.359,k+.031,0xd4c9b6,'concrete',.103)
 }
 at()
}

export function attic(g,look,w,h,peak,d){
 const {box,wall,windowsInRow,xyz,quad,stroke}=g;
 if(look.bay){
   // Projecting white bay at the east end of the pale house.
   const x=w*.316,e=h+.141,half=1.594,t=1.021;
   box(x,0,.443,half*2,e-.04,1.079,white,g.siding,1.28);
   for(const y of [1.037,4.423]){
     windowsInRow(x,2.991,y,1.901,3,3,{z:1.004,inset:.036});
     box(x,y-.09,.997,3.264,.137,.167,white)
   }
   quad(xyz(x-half,e-.201,t),xyz(x+half,e-.201,t),xyz(x,e+1.857,t),xyz(x,e+1.857,t),white);
   for(const s of [-1,1]){
     const a=x+s*(half+.167);
     quad(xyz(a,e-.141,t+.178),xyz(x,e+1.867,t+.178),xyz(x,e+1.867,-3.897),xyz(a,e-.141,-3.897),0x686761);
     stroke(a,e-.16,x,e+1.883,t+.189,.151,white)
   }
   wall(x,e+.161,t+.03,.561,.813,0x5f645c)
 }
 if(!look.dormer)return;
 const width=w*(look.brick?.813:.577),top=peak-.567,base=h+.317;
 if(top-base<1.118)return;
 const reach=Math.min(d*.461,4.712);
 box(0,base,-reach/2-.349,width,top-base,reach,white,g.siding,1.282);
 box(0,top-.083,-reach/2-.196,width+.411,.194,reach+.552,0x686862);
 windowsInRow(0,width,base+.183,min(1.442,top-base-.281),width>6.211?4:3,1,{z:-.299,inset:.243});
 box(0,base-.024,-.321,width+.059,.105,.159,white)
}

export function porch(g,{centers,center,span,front,base,look,y}){
 const {box,wall,light,windowsInRow}=g;
 if(look.enclosed){
   box(center,base,front-.097,span-.109,y-base,.196,white);
   const door=centers[0];
   light(door,base+.051,1.116,2.186,8,front+.039);
   const l=center-span*.5,r=center+span*.5;
   for(const [a,b] of [[l,door-.649],[door+.649,r]]){
     if(b-a<.63)continue;
     windowsInRow((a+b)/2,b-a,base+.668,1.396,Math.ceil((b-a)/1.051),3,{z:front+.067,inset:.068});
     box((a+b)/2,base+.591,front+.033,b-a,.127,.097,white)
   }
   return
 }
 if(!look.balustrade)return;
 const a=center-span*.5,b=center+span*.5;
 for(const [l,r] of [[a,centers[0]-.74],[centers.at(-1)+.74,b]]){
   if(r-l<.287)continue;
   for(const y of [base+.114,base+.843])box((l+r)/2,y,front-.071,r-l,.067,.078,white);
   const n=Math.ceil((r-l)/.171);
   for(let k=0;k<n;k++)wall(l+(k+.5)*(r-l)/n,base+.151,front-.056,.042,.716,white)
 }
 if(!look.lift)return;
 // The pitch of the stair includes the fall from the porch to the
 // landing. Set its base from the ground below the last tread.
 const u=centers[0],n=8;
 const [x,,z]=g.xyz(u,0,front+.319*n),sill=g.levelAt?.();
 const rise=base-.091+(sill&&g.grade?g.grade(...sill)-g.grade(x,z):0);
 g.level(x,z,()=>{
   const height=i=>.091+rise*(1-i/n);
   for(let i=0;i<n;i++){
     box(u,0,front+.319*(i+.5),1.473,height(i),.335,clay);
     for(const s of [-1,1])box(u+.673*s,height(i),front+.319*(i+.5),.058,.861,.062,white)
   }
   for(const s of [-1,1]){
     const p=(i,q)=>g.xyz(u+.673*s,.875+height(i)+q*.047,front+.319*(i+.5));
     g.quad(p(0,-1),p(0,1),p(n-1,1),p(n-1,-1),white)
   }
 })
}

// Two pitches on each side of a gambrel, closed at both ends.
export function gambrel(g,w,d,h,peak,roof,tone){
 const {quad,xyz}=g;
 const half=w/2,split=h+(peak-h)*.729;
 const profile=[[.174,h],[-d*.128,split],[-d*.5,peak],[-d*.872,split],[-d-.174,h]];
 const edge=(u,i)=>xyz(u,profile[i][1],profile[i][0]);
 for(let i=0;i<4;i++){
   const l=-half-.168,r=half+.168;
   quad(edge(l,i),edge(r,i),edge(r,i+1),edge(l,i+1),roof,'masonry',w/2.192,d*.161);
   for(const x of [-half,half])
     quad(edge(x,i),edge(x,i+1),xyz(x,h,profile[i+1][0]),xyz(x,h,profile[i][0]),tone)
 }
}

// Park Place, September 2019. The residence is newer than the height
// survey. Its street wall uses the two public outlines. The rear tower
// and roof heights are visual estimates against neighboring houses.
export function cedarHouse(g){
 const {at,xyz,box,wall,body,floor,quad,canvas,plant}=g;
 const cedar=canvas('Park Place cedar',256,256,c=>{
   for(let j=0;j<16;j++){
     const y=j*16;
     c.fillStyle=['#a35633','#b1603e','#a95c3b','#994d29','#b26541'][(j*7+j*j)%5];
     c.fillRect(0,y,256,16);
     c.fillStyle='#673724';c.fillRect(0,y,256,1);
     c.fillStyle='#d99a714b';c.fillRect(0,y+1.2,256,.84);
     for(let i=0;i<13;i++){
       c.fillStyle=i%2?'#34180118':'#f4b27e1f';
       c.fillRect((i*71+j*127)%256,y+2+(i*3+j*7)%13,31+27*cos(i),.76)
     }
   }
 });
 const silver=canvas('Park Place standing seams',128,128,c=>{
   c.fillStyle='#a8a9a5';c.fillRect(0,0,128,128);
   for(let j=0;j<4;j++){
     c.fillStyle='#6f7173';c.fillRect(j*32,0,2.5,128);
     c.fillStyle='#d7dddc';c.fillRect(j*32+2,0,1.3,128)
   }
 });
 const x=287.886,z=-125.155,a=-.041;
 const half=9.361,h=6.781,d=8.352,peak=9.046;
 at(x,z,a);
 g.level(x,z,()=>{
   body(half*2,d,h,white,cedar,{scale:2.396});
 });
 box(0,.079,.019,half*2,.486,.147,0xc0b4a9,'masonry',2.378);
 const window=(u,y,w,height,z=.061,n=1)=>{
   box(u,y-.119,z,w+.203,height+.213,.128,iron);
   for(let j=0;j<n;j++)
     wall(u+(j+.5-n/2)*w/n,y,z+.079,w/n-.063,height,0x516262,'lite',1,1,.617);
   box(u,y+height*.717,z+.091,w,.049,.037,iron)
 };
 function hip(x,z,width,depth,y,top){
   const w=width/2,dx=Math.min(depth*.479,width*.427);
   const f=(u,v,h)=>xyz(x+u,h,z+v);
   for(const [s,left,right] of [[.174,-w,w],[-depth-.174,w,-w]]){
     const u=left>0?1:-1;
     quad(f(left,s,y),f(right,s,y),f(right+u*dx,-depth/2,top),f(left-u*dx,-depth/2,top),white,silver,1,1,1,
       [0,0,width*.552,0,(width-dx)*.552,1.48,dx*.552,1.48]);
     box(x,y-.054,z+s,width,.112,.186,0x9c9f9d)
   }
   for(const side of [-1,1]){
     const u=side*w,t=side*(w-dx),r=depth*.538;
     quad(f(u,.188,y),f(u,-depth-.181,y),f(t,-depth/2,top),f(t,-depth/2,top),white,silver,1,1,1,
       [0,0,r,0,r*.5,1.48,r*.5,1.48]);
     box(x+u,y-.053,z-depth/2,.201,.116,depth+.376,0xa4a49d)
   }
 }
 g.level(x,z,()=>{
   hip(0,0,2*half+.275,d,h,peak);
   for(const u of [-4.481,4.047]){
     box(u,h+.083,-1.559,2.876,1.131,2.486,white,silver,1.528);
     box(u,h+1.196,-1.485,3.166,.151,2.784,0x979b99);
     window(u,h+.268,2.381,.773,-.284,3)
   }
   for(const u of [-7.986,-5.933,-3.028,.871,3.934,7.338])
     window(u,3.903,u===3.934?2.077:1.035,2.118,.067,u===3.934?2:1);
 });
 for(const u of [-7.983,-5.922,-3.031])window(u,.879,1.138,2.096);
 box(.319,.138,.097,2.882,3.062,.258,iron);
 window(.319,.341,2.543,2.612,.195,3);
 box(.284,3.087,.749,3.941,.146,1.66,0x8c9092);
 box(5.581,.13,.063,5.635,2.829,.177,iron);
 for(let j=0;j<7;j++)wall(5.581,.214+j*.368,.172,5.377,.345,0x797b78);
 wall(5.581,2.412,.185,5.378,.217,0x3e5254);
 for(let i=0;i<7;i++)wall(3.28+i*.771,2.411,.193,.067,.219,0x71716c);
 floor(5.545,.068,2.646,5.798,5.573,0xcec3af,'concrete',2.993,2.695);
 floor(.233,.081,2.36,1.509,4.933,0xd5d0c0,'concrete',.823,2.251);
 // Low garden wall with a gap for the path. Keep the driveway clear.
 box(-5.073,.079,3.276,8.227,.676,.386,0xc7bca9,'masonry',1.752);
 box(-5.073,.734,3.276,8.277,.091,.473,0xe2d7ca);
 for(let j=0;j<10;j++){
   const [px,,pz]=xyz(-8.618+.792*j,0,2.439+.337*sin(j*7.87));
   plant(px,pz,.647,.616,0x88a660,7)
 }
 g.level(x,z,()=>{
   for(const side of [-1,1]){
     const [u,,v]=xyz(side*half,0,-d/2);
     at(u,v,a+side*PI/2);
     for(const y of [1.243,4.254])for(const p of [-2.372,.083,2.486])window(p,y,.991,1.745);
     at(x,z,a)
   }
   const [u,,v]=xyz(-3.889,0,-7.741);
   at(u,v,a);
   body(5.536,5.983,8.976,white,cedar,{scale:2.437});
   window(-.381,7.146,3.727,1.343,.083,4);
   hip(0,0,5.763,6.029,8.912,10.531);
 });
 at();
 // The large pale trunk stands behind the walk opposite the bay.
 g.tree(317.1,-107.36,16.396,1.131);
 at();g.pole(317.1,.083,-107.36,.407,6.114,0xb9ac96,.277,9);
 for(let i=0;i<4;i++){
   const a=i*PI/2+.279,dx=.136*cos(a),dz=.136*sin(a);
   const p=(j,k)=>[317.1+dx*j-dz*k,3.57+k*.846,-107.36+dz*j+dx*k];
   quad(p(-1,0),p(1,0),p(.68,5),p(-.68,5),0xab9c86)
 }
 at()
}

// 41 Spring. The long return is visible on axis from South Tulane.
// The stair geometry is an exterior silhouette, not a walkable stair.
function springMansard(g,x,z,a,w,d,top){
 const {at,xyz,quad,box,wall,light,body,stroke,windowsInRow}=g;
 const eave=8.473,depth=1.304,shingles=0x53575c;
 at(x,z,a);
 body(w,d,eave,0xe7bfac,'redbrick',{near:true});
 box(0,top-.158,-d/2,w-2*depth+.288,.171,d-2*depth+.301,0x6a716d);
 const faces=[[0,0,0,w,3],[w/2,-d/2,PI/2,d,6],[0,-d,PI,w,3],[-w/2,-d/2,-PI/2,d,6]];
 for(let i=0;i<faces.length;i++){
   const [u,v,b,L,n]=faces[i],[px,,pz]=xyz(u,0,v);
   at(px,pz,a+b);
   const l=L/2+.173,h=l-depth-.173;
   quad(xyz(-l,eave,.173),xyz(l,eave,.173),xyz(h,top,-depth),xyz(-h,top,-depth),
        shingles,'masonry',1,1,1,[0,0,L*.491,0,(L-depth)*.491,1.827,depth*.491,1.827]);
   box(0,eave-.328,.052,L+.286,.286,.436,white);
   box(0,eave-.082,.092,L+.351,.137,.475,0xbcb2a2);
   windowsInRow(0,L,4.644,2.239,n,1);
   windowsInRow(0,L,1.023,2.261,n,2,{skip:i===0?[1]:[],shutter:i===1?green:0});
   if(i===0)g.level(x,z,()=>{
     light(0,.34,1.261,2.716,8);
     box(0,3.141,.317,2.24,.228,.792,white)
   });
   if(i===1)g.landmarks.springMansardEdge=xyz(L/2,0,.062);
   for(let j=0;j<n;j++){
     const u=L*((j+.5)/n-.5),base=eave+.402;
     box(u,base,-.693,1.423,2.007,1.522,white);
     light(u,base+.119,1.191,1.784,2,.104);
     box(u,base+1.964,.088,1.616,.159,.301,white);
     const r=base+2.049;
     quad(xyz(u-.811,r,.179),xyz(u+.811,r,.179),xyz(u,r+.614,.179),xyz(u,r+.614,.179),white);
     for(const s of [-1,1]){
       quad(xyz(u+s*.861,r,.248),xyz(u,r+.66,.248),xyz(u,r+.66,-1.227),xyz(u+s*.861,r,-1.227),shingles);
       stroke(u+s*.866,r-.003,u,r+.701,.259,.073,white)
     }
   }
   if(!i)g.level(x,z,()=>{
     for(let j=0;j<3;j++){
       box(0,0,.423+.37*j,2.109,.485-.133*j,.386,0x9c8f84);
       for(const s of [-1,1])box(s*.957,.483-.131*j,.453+.357*j,.056,.849,.052,iron)
     }
     g.solid(-1.034,1.034,1.317,.116)
   });
   if(i===2){
     // Looking east from 32 South Tulane puts both landings on the
     // short elevation facing Lincoln Court, beside the corner sash.
     g.landmarks.springReturn=xyz(-5.174,2.885,1.23);
     for(const u of [-5.184,-2.206,2.206,5.184])box(u,0,1.103,.076,7.504,.079,iron);
     for(const y of [3.823,7.391]){
       for(const s of [-1,1]){
         const x=3.694*s;
         box(x,y,.632,3.202,.146,1.286,iron);
         box(x,y+.979,1.233,3.239,.062,.061,iron);
         for(let k=0;k<14;k++)wall(x+(k-6.5)*.234,y+.126,1.224,.045,.845,iron);
         // End rails face the view up Lincoln Court.
         const end=5.244*s;
         box(end,y+.979,.633,.068,.062,1.249,iron);
         for(let j=0;j<6;j++){
           const v=.114+j*.217;
           quad(xyz(end,y+.126,v-.024),xyz(end,y+.126,v+.024),
             xyz(end,y+1.002,v+.024),xyz(end,y+1.002,v-.024),iron)
         }
       }
       const low=y<5?.248:3.981;
       for(let j=0;j<18;j++){
         const u=4.209*(j/17-.5)*(y<5?1:-1),v=low+(y-low)*j/17;
         box(u,v,.756,.314,.068,.937,iron);
         wall(u,v+.066,1.174,.046,.948,iron)
       }
       const x=y<5?-2.134:2.134;
       stroke(x,low+.988,-x,y+1.027,1.185,.072,iron);
       stroke(x,low-.029,-x,y-.048,1.191,.161,iron)
     }
     g.solid(-5.287,5.287,1.232,.037,3)
   }
   at(x,z,a)
 }
 at()
}
