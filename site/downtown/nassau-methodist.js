// Princeton United Methodist Church. A square tower sits behind the
// projecting nave gable and beside a lower, faceted western end. The
// massing follows the footprint, 2015 roof grid and dated street views.
// Stained glass and rubble masonry are original geometric impressions.
export function methodistChurch(g){
 const {at,xyz,wall,box,quad,canvas,stroke,solids,backOfWalk}=g;
 const {PI,sin,cos,tan}=Math;
 const coping=0xc7bba6,iron=0x373634,stone=0xf9f0de,slate=0x51555a;
 const granite=canvas('Vandeventer rubble',768,512,c=>{
   let seed=409;
   const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   const colors=['#837e77','#989284','#7b7775','#967665','#908178','#756a60','#a39a88','#756e67','#8f8682'];
   c.fillStyle='#bdb3a1';c.fillRect(0,0,768,512);
   const slab=(u,v,w,h)=>{
     const dx=1+rand()*2.13,dy=1.1+rand()*2.33;
     c.beginPath();c.moveTo(u+dx,v+1);c.lineTo(u+w-5,v+dy);
     c.lineTo(u+w-1,v+dy+3);c.lineTo(u+w-2,v+h-4);
     c.lineTo(u+w-6,v+h-1);c.lineTo(u+dx,v+h-2);c.lineTo(u+1,v+h-5);c.closePath();
     c.fillStyle=colors[Math.floor(rand()*colors.length)];c.fill();
     c.strokeStyle='#433c3952';c.lineWidth=1.3;c.stroke();
     c.fillStyle='#ded1b821';c.fillRect(u+dx,v+dy,w*.83,2.1);
     for(let k=0;k<34;k++){
       c.fillStyle=k%2?'#38271f19':'#cfc3a91a';c.fillRect(u+rand()*w,v+rand()*h,rand()*4,rand()*3)
     }
   };
   let y=0;
   while(y<512){
     const h=18+Math.floor(rand()*18);
     for(let u=-8-rand()*42;u<768;){
       const width=19+rand()*53;
       if(rand()<.134&&h>24){slab(u,y,width,h*.49);slab(u,y+h*.49,width,h*.51)}
       else slab(u,y,width,h);
       u+=width
     }
     y+=h
   }
 });
 const pane=canvas('Vandeventer glass',192,512,c=>{
   c.fillStyle='#272d34';c.fillRect(0,0,192,512);
   const colors=['#465451','#3b5265','#4e5f64','#7f7251','#394249','#744f48','#735b42'];
   for(let j=0;j<22;j++)for(let i=-1;i<5;i++){
     const x=i*48+j%2*24,y=j*24;
     c.beginPath();c.moveTo(x,y-22);c.lineTo(x+22,y);
     c.lineTo(x,y+22);c.lineTo(x-22,y);c.closePath();
     c.fillStyle=colors[(j*19+i*11+j*i+63)%7];c.fill()
   }
   for(const y of [103,256,407]){
     c.beginPath();c.arc(96,y,56,0,2*PI);c.fillStyle='#404a4d';c.fill();
     c.strokeStyle='#927e55';c.lineWidth=6;c.stroke();
     for(let j=0;j<6;j++){
       c.beginPath();c.arc(96+27*cos(j*PI/3),y+27*sin(j*PI/3),16,0,2*PI);
       c.fillStyle=j%2?'#6a5243':'#607676';c.fill();c.strokeStyle='#343537';c.lineWidth=3;c.stroke()
     }
   }
   for(let i=0;i<8;i++){c.fillStyle='#302e2e';c.fillRect(0,64*i,192,5)}
 });

 // Pointed windows, sound openings and entrance arches share the same
 // reveals. Jamb and arch stones project slightly ahead of the inner trim.
 function lancet(x,y,w,h,{z=.038,frame=.148,rise=w*.736,door=false,bell=false,bars=1}={}){
   const r=w/2,spring=y+h-rise,col=door?0x855236:bell?0x292927:0xc0c9c5;
   const point=(s,t,offset=0,front=0)=>xyz(x+s*(r+offset)*(1-t*t),
     spring+(rise+offset)*(1.538*t-.538*t*t),z+front);
   wall(x,y,z,w,h-rise,col,door||bell?'base':pane,1,1,.67);
   for(const s of [-1,1])
     box(x+s*(r+frame/2),y-.031,z+.057,frame,h-rise+.041,.197,coping);
   // Span both jambs with horizontal strips. A pair of fans would draw
   // the same flat head with two coincident vertices in every triangle.
   const segments=w>=1.18?8:w<.62?5:6;
   for(let j=0;j<segments;j++){
     const t=j/segments,q=(j+1)/segments;
     quad(point(-1,t),point(1,t),point(1,q),point(-1,q),door?0x604532:0x354145,'lite');
     for(const s of [-1,1]){
       quad(point(s,t,0,.164),point(s,q,0,.164),point(s,q,frame,.164),point(s,t,frame,.164),j%2?coping:0xb3a997);
       quad(point(s,t,0,.164),point(s,q,0,.164),point(s,q),point(s,t),0x928572)
     }
   }
   if(door){
     for(let j=1;j<12;j++)wall(x+(j/12-.5)*w,y,z+.014,j===6?.055:.018,h-rise,0x583524);
     for(const s of [-1,1]){
       for(let v of [y+.255,spring-.271]){
         wall(x+s*.321*w,v,z+.037,w*.348,.048,iron);
         wall(x+s*.476*w,v-.067,z+.042,.082,.167,iron)
       }
       box(x+s*.11,y+.949,z+.077,.041,.315,.107,iron)
     }
     wall(x,spring-.063,z+.036,w,.082,0x503c30)
   }else if(bell){
     for(let q=0;q<12;q++)wall(x,y+.086+q*(h-rise-.141)/12,z+.051,w-.064,.056,0x625a51)
   }else{
     for(let j=0;j<bars;j++)wall(x+((j+1)/(bars+1)-.5)*w,y,z+.042,.045,h-rise+.021,iron);
     for(let j=1;j<4;j++)wall(x,y+(h-rise)*j/4,z+.043,w,.035,iron);
     for(let s of [-1,1])stroke(x,spring+rise*.51,x+s*r*.837,spring,z+.041,.037,iron)
   }
   box(x,y-.113,z+.104,w+2*frame+.155,.136,.352,coping)
 }
 function buttress(x,height,reach=.65,width=.721){
   for(let i=0;i<3;i++){
     const d=reach*(1-.184*i),w=width*(1-.087*i),y=height*i/3;
     box(x,y,d/2-.016,w,height/3,d,stone,granite,3.154);
     box(x,y+height/3-.138,d/2,w+.097,.116,d+.062,coping)
   }
 }
 function gable(x,z,w,y,peak,depth){
   at(x,z);
   const r=w/2;
   for(const s of [-1,1]){
     quad(xyz(s*(r+.192),y,.149),xyz(0,peak,.149),xyz(0,peak,-depth-.041),xyz(s*(r+.192),y,-depth-.041),slate);
     stroke(s*(r+.143),y-.036,0,peak+.034,.183,.188,coping)
   }
   const q=w/3.27,t=(peak-y)/3.27;
   for(const d of [.031,-depth-.014])quad(xyz(-r,y,d),xyz(r,y,d),xyz(0,peak,d),xyz(0,peak,d),stone,granite,1,1,1,[0,0,q,0,q/2,t,q/2,t]);
   box(0,peak-.038,-depth/2,.148,.139,depth+.364,0x726b5e)
 }

 // Main front and side walls. Return heights increase slightly toward
 // the north end of the ridge in the lidar grid.
 const nave=266.216,street=-18.431;
 g.level(nave,street,()=>{
   at();
   box(nave,0,-32.472,14.503,7.586,28.085,stone,granite,3.287);
   solids.push([258.964,-46.515,273.468,street]);
   gable(nave,street,14.503,7.581,12.759,28.085);
   box(0,0,.056,14.546,.681,.252,0xd9d1bc,granite,2.392);
   for(const s of [-1,1]){
     buttress(s*6.868,7.764,.81,.911);
     buttress(s*3.379,7.338,.697,.71);
     lancet(s*5.071,1.709,1.131,3.613,{frame:.169});
     lancet(s*1.697,3.866,1.295,5.282,{frame:.184});
     box(s*2.179,3.587,.136,1.613,.213,.554,coping)
   }
   lancet(0,3.866,1.594,6.288,{frame:.171,bars:2});
   lancet(0,.292,2.141,3.069,{door:true,frame:.249,rise:.94});
   for(const s of [-1,1]){
     box(s*1.58,2.24,.16,.16,.40,.20,iron);
     box(s*1.58,2.30,.19,.10,.24,.12,0xffe4ad)
   }
   box(0,0,.454,2.953,.219,1.211,0xb9aa91);
   box(0,.219,.223,2.711,.091,.794,0xc4b8a5);
   box(0,3.602,.106,5.237,.141,.386,coping);
   box(0,10.887,.136,.121,.873,.142,coping);
   box(0,11.412,.141,.559,.122,.158,coping);
   g.landmarks.methodistGable=xyz(0,12.759,.149);
   for(let s of [-1,1]){
     at(nave+s*7.252,-32.472,s*PI/2);
     box(0,7.281,.051,28.172,.234,.368,coping);
     for(let j=0;j<6;j++){
       const u=-11.667+j*4.662;
       if(s<0&&u<-6.1)continue;
       buttress(u-2.16,6.727,.447,.544);
       for(const d of [-1,1])lancet(u+.664*d,1.653,1.018,4.602,{bars:0,frame:.117})
     }
   }
 });

 // The three louvred openings under each crenellated parapet are visible
 // from both approaches. Return heights cluster at 17 to 19.4 meters.
 const tx=256.196,tz=-27.996,r=2.792;
 g.level(tx,tz+r,()=>{
   at();
   box(tx,0,tz,2*r,18.193,2*r,stone,granite,3.278);
   solids.push([tx-r,tz-r,tx+r,tz+r]);
   g.landmarks.methodistTower=[tx-r,19.402,tz+r];
   for(let i=0;i<4;i++){
     at(tx+r*sin(i*PI/2),tz+r*cos(i*PI/2),i*PI/2);
     if(i<2||i===3){
       for(const s of [-1,1])buttress(s*2.431,11.647,.495,.657);
       if(!i)lancet(0,.214,2.366,3.816,{door:true,frame:.288,rise:1.274});
       else lancet(0,1.224,1.081,3.269,{frame:.173});
       for(const s of [-1,1])lancet(s*.459,7.48,.434,1.912,{frame:.106,bars:0})
     }
     for(const y of [4.859,11.693,16.926,17.91])box(0,y,.113,2*r+.436,.177,.342,coping);
     for(let j=-1;j<=1;j++)lancet(j*1.185,12.594,.891,3.609,{bell:true,frame:.169});
     for(let s of [-1,1])box(s*2.531,11.745,.095,.418,6.317,.271,stone,granite,2.704);
     for(let j=-2;j<=2;j++){
       const u=1.248*j,h=Math.abs(j)===2?1.176:.897;
       box(u,18.173,-.111,.697,h,.581,stone,granite,2.663);
       box(u,18.131+h,-.101,.757,.118,.675,coping)
     }
   }
 });
 // Polygonal western chapel, with five separate planes and a hipped roof.
 const cx=250.003,cz=-26.392,radius=3.409;
 const half=radius*tan(PI/10);
 g.level(cx,cz,()=>{
   for(let j=-2;j<=2;j++){
     const a=j*PI/5;
     at(cx+radius*sin(a),cz+radius*cos(a),a);
     box(0,0,-.241,half*2+.099,5.479,.498,stone,granite,3.227);
     box(0,5.379,.065,half*2+.071,.117,.29,coping);
     lancet(0,1.291,1.031,3.087,{frame:.133});
     quad(xyz(-half-.097,5.462,.232),xyz(half+.097,5.462,.232),xyz(0,8.117,-radius),xyz(0,8.117,-radius),slate)
   }
   solids.push([cx-3.407,-30.663,cx+3.406,-23.073]);
   at();
   box(252.666,0,-38.686,12.464,6.112,16.256,stone,granite,3.287);
   box(250.033,0,-28.512,6.754,5.481,4.652,stone,granite,3.287);
   solids.push([246.434,-46.814,258.898,-30.558]);
   const side=246.434;
   at(side,-38.686,-PI/2);
   for(const u of [-7.967,8.483])
     quad(xyz(u,6.08,.084),xyz(3.013,10.801,.084),xyz(3.013,10.801,-12.417),xyz(u,6.08,-12.417),slate);
   quad(xyz(-7.967,6.078,.035),xyz(8.483,6.078,.035),xyz(3.013,10.802,.035),xyz(3.013,10.802,.035),stone,granite,4.923,1.382);
   for(let j=-1;j<=1;j++)lancet(3.431+j*1.544,2.011,1.096,j===0?6.259:5.289);
   for(const u of [-6.354,-3.593,-.862,7.072])lancet(u,1.501,.947,3.213);
   for(const u of [-7.732,-4.812,-2.219,.476,6.258])buttress(u,5.676,.466,.607);
 });
 // Low connecting wing. The classroom windows and rear details are inferred.
 g.level(245.409,-56.09,()=>{
   at();
   box(260.567,0,-56.09,30.316,6.603,18.715,0xe6d8c4,granite,3.287);
   solids.push([245.409,-65.447,275.725,-46.733]);
   at(0,-46.733);
   g.pitched(245.409,275.725,6.629,9.937,18.714,slate);
   at(245.409,-56.09,-PI/2);
   for(let j=-3;j<=3;j++)for(const y of [.978,3.882])g.sash(j*2.598,y,1.191,1.786,{frame:coping,rows:6,cols:3});
 });

 // Two paths cross the lawn. The hedge stops at both entrances.
 at();
 const a=244.117,b=277.463,za=backOfWalk(a),zb=backOfWalk(b);
 quad([a,.037,za],[b,.037,zb],[b,.037,-47.02],[a,.037,-47.02],0x98a469,'grass',6.9,7.4);
 g.pave(tx-1.61,tx+1.61,tz+r-.092);
 g.pave(nave-1.516,nave+1.516,street-.173);
 for(const [l,u] of [[244.503,254.167],[258.036,264.282],[267.997,276.846]]){
   const n=Math.ceil((u-l)/.736);
   for(let j=0;j<n;j++){
     const x=l+(u-l)*(j+.5)/n,v=backOfWalk(x)-.551;
     box(x,.126,v,(u-l)/n+.03,.603,.621,0x516448);
     wall(x,.162,v+.329,1.21,.773,0x849867,'leaves'+j%4)
   }
 }
 for(let i=0;i<15;i++){
   const v=-14.513-i*.772;
   box(244.679,.096,v,.642,.656,.802,0x526549);
   g.plant(244.684,v,.684,.522,0x718752,4)
 }
 const sx=250.048,sz=-15.014;
 for(const s of [-1,1]){
   box(sx+s*1.439,.038,sz,.123,1.926,.193,0x443a34);
   box(sx+s*1.439,1.95,sz,.17,.08,.24,coping)
 }
 box(sx,.642,sz,2.937,1.241,.162,0x343938);
 box(sx,1.87,sz,3.08,.09,.24,0x443a34);
 g.text('PRINCETON',sx,1.418,sz+.096,2.153,.326,0xf5eddc,'600 92px Georgia');
 g.text('UNITED METHODIST CHURCH',sx,1.175,sz+.096,2.638,.172);
 wall(sx,.703,sz+.093,2.663,.406,0xe6dfcd);
 for(const y of [.794,.908,1.031])wall(sx,y,sz+.109,2.084,.033,0x59555a);
 solids.push([sx-1.524,sz-.138,sx+1.524,sz+.138]);
 // Two mature trees sit behind the curb line in the June view. Their
 // crowns overlap the building returns, so only use them as height cues.
 for(const [x,z,height] of [[261.327,-15.356,18.819],[275.226,-15.114,21.662]]){
   at();g.shadow(x,.054,z,4.71,4.41);
   g.tree(x,z,height,.891);
   if(!g.trunks.some(([u,v])=>u===x&&v===z))g.trunks.push([x,z,.018*height])
 }
 at(0,tz+r);
 g.addShop('Princeton United Methodist Church','7 Vandeventer Ave',tx-1.302,tx+1.302)
}
