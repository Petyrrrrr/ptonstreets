// Lower Pyne. The broad gable is on Witherspoon in E29. The smaller
// gables face Nassau in E30/E31 and the June 2026 view at 92 Nassau.
// The 2015 roof returns constrain the main ridge at about 13.35 m and
// put the four smaller peaks near X 11.5, 17, 22.6 and 28.4.
export function lowerPyne(g){
 const {at,xyz,wall,box,quad,pole,floor,canvas,stroke,building,entry,awning,
         text,addShop,landmarks}=g;
 const {sin,PI}=Math;
 const ink=0x282528,wood=0x211f22,white=0xf8f4e9,brass=0xc59e5f;
 const front=-14.6,wings=[11.65,17.03,22.61,28.4];
 const tiles=canvas('Lower Pyne tiles',256,256,c=>{
   c.fillStyle='#845045';c.fillRect(0,0,256,256);
   for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
     const a=32*i+16*(j%2);
     c.fillStyle=['#ad6250','#b66754','#b66b53','#ab6151','#c37b62'][(7*i+11*j+i*j+48)%5];
     c.fillRect(a,j*16,31,14.5);c.fillStyle='#cf8872';c.fillRect(a,j*16+13,31,1)
   }
 });
 const leaded=canvas('Lower Pyne casements',160,320,c=>{
   const tint=c.createLinearGradient(0,0,0,320);
   tint.addColorStop(0,'#27292d');tint.addColorStop(.32,'#484c4f');
   tint.addColorStop(.39,'#7b8585');tint.addColorStop(1,'#424341');
   c.fillStyle=tint;c.fillRect(0,0,160,320);
   for(let i=0;i<5;i++){
     c.fillStyle=i%2?'#dcdee215':'#3432342c';c.fillRect(i*32,0,32,320);
     c.fillStyle='#2a2929';c.fillRect(i*32,0,3,320)
   }
   c.fillStyle='#302c2c';for(let i=0;i<10;i++)c.fillRect(0,i*32,160,i===3?11:3)
 });

 // A low rear court between the two taller wings. Keep the north wall
 // of the Witherspoon return at -35 where the existing portico begins.
 building(10.2,31.54,front,13.12,9.51,white,{key:'stucco',base:3.41});
 at();
 for(const [a,b,back,height] of [[10.2,18.78,-35,9.5],[18.78,25.98,-35,4.77],[25.98,31.54,-43.3,11.51]]){
   box((a+b)/2,0,(back-27.72)/2,b-a,height,-27.72-back,white,'stucco',2.4);
   g.solids.push([a,back,b,-27.72])
 }
 floor(20.91,13.28,-23.06,14.13,9.42,0x544b43);
 // Close the end facing Agricola. The old flat cap projected through
 // the west slope and showed sky beneath it from Small World Coffee.
 floor(16.33,13.49,-26.84,4.9,16.6,0x5c544d);
 quad([18.78,9.5,-35],[9.66,9.5,-35],[13.88,13.49,-35],[18.78,13.49,-35],white,'stucco',3.8,1.66);
 quad([18.78,9.5,-27.72],[18.78,9.5,-35],[18.78,13.49,-35],[18.78,13.49,-27.72],white,'stucco',3.04,1.66);
 box(16.33,13.333,-35.071,4.924,.156,.176,wood);
 // Clay-tiled street slopes, a clipped ridge over the eastern oriel and
 // the roof return parallel to Witherspoon.
 quad([9.66,9.51,-14.14],[31.73,9.51,-14.14],[31.73,13.39,-18.54],[9.66,13.39,-18.54],0xffffff,tiles,10,3.2);
 quad([31.73,9.51,-14.14],[31.73,9.51,-22.3],[31.73,13.39,-18.54],[31.73,13.39,-18.54],white,'stucco',3,1.4);
 quad([31.73,9.51,-22.3],[26,9.51,-22.3],[26,13.39,-18.54],[31.73,13.39,-18.54],0xdbd4cf,tiles,2,3);
 quad([9.66,9.5,-35.14],[9.66,9.5,-22.94],[13.88,13.49,-18.54],[13.88,13.49,-35.14],0xeee0d7,tiles,6,3.3);
 quad([9.66,9.5,-22.94],[13.88,13.49,-18.54],[9.66,13.39,-18.54],[9.66,13.39,-18.54],0xd6b6a5,tiles,2,2);
 box(20.72,13.342,-18.54,22.17,.129,.23,0x8c493e);
 box(20.79,9.315,-14.34,21.91,.192,.364,wood);
 box(9.78,9.267,-24.63,.262,.238,20.76,wood);
 // Skylight on the Nassau pitch, visible between the middle gables.
 for(const [w,a,b,c] of [[.916,.488,.699,white],[.743,.504,.687,0x474947]]){
   const pt=(u,t)=>[20.01+u,9.57+3.88*t+(w<.8?.029:0),-14.14-4.4*t];
   quad(pt(-w/2,a),pt(w/2,a),pt(w/2,b),pt(-w/2,b),c)
 }
 for(const [x,z,top] of [[10.21,-20.56,14.45],[15.97,-18.32,14.91],[25.94,-18.76,15.06],[13.98,-25.8,14.8]]){
   box(x,11.83,z,.693,top-12,.857,0xe1beb2,'redbrick',2.02);
   box(x,top-.25,z,.879,.204,1.04,0x814b38);
   for(const s of [-1,1])pole(x+.169*s,top-.063,z,.108,.392,0xcbab8c,.093)
 }
 landmarks.pyneWest=[9.66,13.39,-18.54];
 landmarks.pyneRidge=[31.73,13.39,-18.54];

 function gable(x,y,r,h,z,deep,large=false){
   const p=(u,v,d=0)=>xyz(x+u,y+v,z+d);
   quad(p(-r,0),p(r,0),p(0,h),p(0,h),white,'stucco',2,1);
   for(const s of [-1,1]){
     if(!large)quad(p(s*r,-.072,.118),p(0,h+.05,.118),p(0,h+.05,-deep),p(s*r,-.072,-deep),0xe8dbcc,tiles,1.4,1.7);
     stroke(x+s*r,y-.075,x,y+h+.074,z+.134,.19,wood);
     for(const f of [.267,.538,.792]){
       const u=r*f;
       stroke(x+s*u,y,x+s*u*.5,y+h*f*.5,z+.068,.137,ink);
       stroke(x+s*u*.5,y+h*f*.5,x,y+h*f,z+.068,.137,ink)
     }
   }
   box(x,y-.11,z+.035,r*2,.169,.207,wood);
   wall(x,y,z+.095,.139,h,wood);
   if(large)wall(x,y+h*.464,z+.102,r*1.02,.117,wood)
 }
 function diamond(x,y,w,h,z){
   for(const s of [-1,1]){
     stroke(x+s*w/2,y+h/2,x,y,z,.101,ink);
     stroke(x+s*w/2,y+h/2,x,y+h,z,.101,ink)
   }
   wall(x,y+h*.5-.066,z+.012,.132,.132,wood)
 }
 function flowers(x,y,w,z,i){
   box(x,y,z,w,.192,.311,wood);
   for(let j=0;j<6;j++){
     const u=x+w*((j+.5)/6-.5),h=.249+sin(j*15+i)*.058;
     wall(u,y+.06,z+.165,w*.314,h,0x98a05f,'leaves'+(j+i)%4);
     for(let k=0;k<3;k++)wall(u+k*.086-.086,y+.103+h*.65+.047*sin(14*k+j),z+.177,.062,.061,(k+j+i)%3?0xc13e47:0xf1c47d)
   }
 }
 function oriel(x,width,reach,i){
   const end=i===3,half=width/2;
   box(x,3.495,.169,width+.19,5.851,.31,ink);
   for(const s of [-1,1]){
     const a=x+s*(half+.323),b=x+s*half;
     quad(xyz(a,3.875,.178),xyz(b,3.875,reach),xyz(b,9.364,reach),xyz(a,9.364,.178),wood);
     if(end)for(const y of [4.56,7.13])
       quad(xyz(a,y,.223),xyz(b,y,reach+.014),xyz(b,y+1.81,reach+.014),xyz(a,y+1.81,.223),0xd5d4bd,leaded)
   }
   wall(x,end?3.802:4.298,reach,width+.057,end?5.567:5.071,wood);
   for(const [y,h] of [[4.56,1.742],[7.13,1.876]]){
     for(let j=0;j<3;j++){
       const u=x+(j-1)*width/3;
       wall(u,y,reach+.018,width/3-.134,h,(j+i)%4?0xfafffd:0xcac6c1,leaded);
       wall(u,y+.663*h,reach+.031,width/3-.092,.055,ink)
     }
     if(!end)flowers(x,y-.16,width+.185,reach+.109,i)
   }
   for(let j=0;j<5;j++){
     const u=x+width*((j+.5)/5-.5),w=width/5-.064;
     if(!end){
       wall(u,6.439,reach+.03,w*.84,.494,white);
       quad(xyz(u-w*.42,6.921,reach+.03),xyz(u+w*.42,6.921,reach+.03),xyz(u,7.05,reach+.03),xyz(u,7.05,reach+.03),white);
       quad(xyz(u-w*.52,6.604,reach+.03),xyz(u,6.485,reach+.03),xyz(u+w*.52,6.604,reach+.03),xyz(u,6.697,reach+.03),white)
     }else wall(u,6.43,reach+.03,w,.612,white);
     if(!end){
       const support=(s,t)=>xyz(u+s,3.447+.913*t,.335+(reach-.269)*t*t);
       for(let k=0;k<4;k++)quad(support(-w*.38,k/4),support(w*.38,k/4),support(w*.38,(k+1)/4),support(-w*.38,(k+1)/4),white)
     }else wall(u,3.955,reach+.026,w,.433,white)
   }
   for(const y of [4.413,6.274,7.016,9.023])box(x,y,reach-.027,width+.14,.094,.198,wood)
 }
 function timbers(a,b,bays,side=false){
   for(const y of [3.384,4.337,6.222,7.005,8.995,9.304])box((a+b)/2,y,.116,b-a,.15,.279,ink);
   const cuts=[a,...bays.map((u,j)=>j===bays.length-1?b:(u+bays[j+1])/2)];
   for(const x of cuts)box(x,3.398,.128,.166,6.007,.287,ink);
   for(let i=0;i<bays.length;i++){
     const x=bays[i],w=side?2.98:i===3?2.62:2.29;
     for(const s of [-1,1]){
       const u=x+s*(w/2+.24),v=cuts[i+(s>0?1:0)];
       if((v-u)*s<.55)continue;
       wall(u,3.422,.252,.138,5.91,wood);
       for(const y of [6.322,7.187])diamond((u+v)/2,y,Math.abs(v-u)-.084,.743,.204);
       stroke(v,3.491,u,6.155,.244,.137,wood);
       stroke(u,7.951,v,9.038,.207,.124,wood)
     }
     oriel(x,w,side?.544:i===3?.935:.614,i)
   }
 }

 at(0,front);
 timbers(10.19,31.54,wings);
 for(let i=0;i<4;i++){
   const peak=i===3?12.02:11.615;
   gable(wings[i],9.34,i===3?1.888:1.655,peak-9.34,i===3?.983:.731,3.31);
   landmarks['pyneGable'+i]=xyz(wings[i],peak,i===3?.983:.731)
 }
 at(10.2,front,-PI/2);
 timbers(-20.4,0,[-17.12,-10.25,-3.94],true);
 gable(-3.94,9.446,4.365,3.982,.548,1,true);
 for(const x of [-15.738,-10.233])gable(x,9.38,1.824,2.562,.65,3.26);
 box(-3.972,3.159,.387,8.025,.351,.296,wood);
 text('HAMILTON  JEWELERS',-3.972,3.185,.553,4.21,.282,white,'500 92px Georgia');

 // The four display windows and dark paneled bases are visible in the
 // June view. The jewelry cases are an illustration of the shop interior.
 const showcase=canvas('Lower Pyne window cases',512,352,c=>{
   const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
   const wash=c.createLinearGradient(0,0,0,352);
   wash.addColorStop(0,'#161715');wash.addColorStop(.26,'#776246');
   wash.addColorStop(.75,'#503520');wash.addColorStop(1,'#251c15');rect(0,0,512,352,wash);
   for(let j=0;j<4;j++){
     const x=j*128;
     rect(x,22,4,266,'#38281c');rect(x+7,48,112,189,'#59402e');rect(x+17,64,92,137,'#433325');
     rect(x+19,70,88,6,'#ddb975');rect(x+21,145,85,3,'#b68c56');
     for(const y of [89,150]){
       const spot=c.createRadialGradient(x+64,y,3,x+64,y,87);
       spot.addColorStop(0,'#fdd69277');spot.addColorStop(1,'#a95a2100');rect(x-26,y-86,178,176,spot)
     }
   }
   rect(0,268,512,84,'#33261b');rect(0,259,512,9,'#dec19b');
   for(let j=0;j<8;j++){
     const x=j*64+13,y=j%3?218:195;
     rect(x-5,y+25,52,255-y-25,'#a3825e');
     c.beginPath();c.ellipse(x+21,y+13,22,18,.3,0,2*PI);c.fillStyle='#e0cfb5';c.fill();
     c.beginPath();c.arc(x+21,y+5,15,0,PI);c.strokeStyle='#986a37';c.lineWidth=2;c.stroke()
   }
   rect(0,0,512,352,'#21384759');rect(0,0,512,23,'#232626');
   for(const x of [47,246,424]){
     c.beginPath();c.moveTo(x,0);c.lineTo(x+37,0);c.lineTo(x-34,352);c.lineTo(x-103,352);
     c.closePath();c.fillStyle='#b2c2c72b';c.fill()
   }
 });
 at(0,front);
 for(const [a,b,east] of [[10.22,14.25],[15.43,19.66],[21.22,25.98],[25.98,30.19,true]]){
   const x=(a+b)/2,w=b-a;
   box(x,.142,.028,w,3.374,.29,wood);
   for(let j=0;j<8;j++)wall(a+w*(j+.5)/8,.228,.191,w/8-.161,.336,white);
   box(x,.586,.208,w,.094,.259,ink);
   wall(x,.754,.191,w-.472,1.992,0xffffff,showcase);
   for(let j=0;j<12;j++){
     const p=(k,t)=>xyz(a+.181+(w-.362)*k/12,t?2.75:2.473+.209*sin(k*PI/12),.214);
     quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),ink)
   }
   for(const s of [-1,1])box(x+s*(w/2-.134),.142,.216,.229,3.31,.239,ink);
   if(!east){
     awning(x,w-.147,2.452,0x1d4d3f,{rise:.581,valance:.222,reach:1.178,side:false});
     text('HAMILTON',x,2.469,1.213,1.667,.192,white,'500 92px Georgia')
   }
   text('HAMILTON  JEWELERS',x,3.104,.199,w*.808,.307,white,'500 92px Georgia')
 }
 for(const [a,b] of [[14.25,15.43],[19.66,21.22],[30.19,31.54]]){
   const x=(a+b)/2;
   entry(x,b-a,2.964,wood,{flare:.127,z:-.379,tint:0x979692,handle:brass});
   box(x,2.955,.024,b-a,.45,.294,wood)
 }
 addShop('HAMILTON',92,10.2,25.98)
}
