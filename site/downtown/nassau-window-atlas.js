// Illustrated storefronts for central Nassau. A shared sheet keeps the
// window views to one material. These are impressions of what a pedestrian
// sees through glass. All the interiors and graphics are original drawings.
const subjects=[
 'glazing','glazing','office','office','home','espresso','espresso','wine',
 'records','jewels','footwear','clothing','clothing','counter','grill','grocery',
 'bakery','salad','diner','tickets','pharmacy','pharmacy','courier','reading',
 'yogurt','dress','salon','tea','florist','vacant','restaurant','gallery'
];
const side=256,across=8,wide=side*across,high=side*Math.ceil(subjects.length/across);
const {PI,cos,sin}=Math;

export function shopWindows({quad,canvas,mats}){
 const cells=new Map();
 const key=canvas('Central shop windows',wide,high,c=>{
   subjects.forEach((subject,i)=>{
     c.save();c.translate(i%across*side,Math.floor(i/across)*side);
     c.beginPath();c.rect(0,0,side,side);c.clip();
     draw(c,subject,i,i>0&&subject===subjects[i-1]);
     c.restore()
   })
 });
 const material=mats?.get(key);
 if(material?.emissive){
   // Show a little of the warm display lighting under the awnings.
   material.emissiveMap=material.map;
   material.emissive.setHex(0x918879);
   material.emissiveIntensity=.219
 }
 subjects.forEach((subject,i)=>{
   if(!cells.has(subject))cells.set(subject,[]);
   cells.get(subject).push([i%across*side,Math.floor(i/across)*side])
 });
 return function pane(points,tint,subject,j=0,ao=.69,lo=0,hi=1){
   const views=cells.get(subject);
   if(!views){
     // Existing single-material custom displays, including the bookstore.
     quad(...points,tint,subject,j%2?-1:1,1,ao);
     return
   }
   const index=Math.abs(Math.round(j));
   const [x,y]=views[index%views.length];
   const flip=Math.floor(index/views.length)%2;
   const s=(x+(flip?251:5))/wide,t=(x+(flip?5:251))/wide;
   const a=1-(y+251)/high,b=1-(y+5)/high;
   const u=s+(t-s)*lo,v=s+(t-s)*hi;
   quad(...points,tint,key,1,1,ao,[u,a,v,a,v,b,u,b])
 }
}

function draw(c,kind,index,alternate){
 let seed=2831+1223*index;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const pick=list=>list[Math.floor(random()*list.length)];
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const oval=(x,y,w,h,color,a=0)=>{
   c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fillStyle=color;c.fill()
 };
 const line=(x,y,u,v,width,color)=>{
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 };
 const poly=(color,...p)=>{
   c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
   c.closePath();c.fillStyle=color;c.fill()
 };
 const grad=(x,y,u,v,...colors)=>{
   const d=c.createLinearGradient(x,y,u,v);
   colors.forEach((color,i)=>d.addColorStop(i/(colors.length-1),color));return d
 };
 const halo=(x,y,r,glow='#fff0b996')=>{
   const d=c.createRadialGradient(x,y,2,x,y,r);
   d.addColorStop(0,glow);d.addColorStop(1,'#ffd59500');rect(x-r,y-r,2*r,2*r,d)
 };
 const light=(x,y,r,color)=>{
   line(x,0,x,y,1.6,'#332e27');
   oval(x,y+2,r+1,r*.523,color);rect(x-4,y-r*.541,8,7,color);
   oval(x,y+5,r*.92,r*.26,'#ffedbc');
   halo(x,y+7,49)
 };
 const frame=(x,y,w,h,ink='#e2c9a3',base='#394343')=>{
   rect(x-2,y+2,w+4,h+1,'#1d1a168c');rect(x,y,w,h,ink);rect(x+2,y+2,w-4,h-4,base)
 };
 const leaflet=(x,y,w,h,base='#efe2be',ink='#53432d')=>{
   rect(x,y,w,h,base);
   for(let j=0;j<8;j++)rect(x+w*.11,y+(.11+j*.103)*h,(j%4===0?.77:.31+.41*random())*w,j%4===0?2:1,ink)
 };
 const cup=(x,y,s,color='#edeadf')=>{
   oval(x,y,s+3,s*.3,'#36241f');
   oval(x,y-1,s+1.9,s*.3,'#efdfba');
   oval(x+s*.64,y-s*.525,s*.35,s*.377,color);
   oval(x+s*.64,y-s*.525,s*.212,s*.255,'#685b45');
   poly(color,x-s*.439,y-2,x+s*.409,y-2,x+s*.625,y-s,x-s*.625,y-s);
   oval(x,y-s,s*.621,s*.176,'#67442b')
 };
 const bottle=(x,y,w,h,tint)=>{
   const u=x+w/2;
   rect(x,y-h*.671,w,h*.671,tint);
   oval(u,y-h*.647,w*.493,h*.096,tint);
   rect(u-w*.2,y-h,w*.402,h*.32,tint);
   rect(u-w*.223,y-h,w*.443,h*.138,pick(['#804831','#b0914b','#292824','#843f38']));
   rect(x+.6,y-h*.558,w-1.2,h*.296,pick(['#ddcbaa','#aba08d','#e8d7ac','#5d4333']));
   line(x+1.4,y-h*.656,x+1.4,y-2,1.4,'#fff2c94d');
   rect(x+w*.39,y-h*.486,w*.318,1.5,'#574836')
 };
 const plaque=(x,y,w,h)=>{
   frame(x,y,w,h,'#9d7d4f','#333d36');
   for(let j=0;j<7;j++){
     const a=y+8+j*(h-12)/7;
     rect(x+6,a,(w-16)*(.36+.321*random()),j?.969:2.5,'#ebdcb1');
     if(j)rect(x+w-13,a,7,1.17,'#b19166')
   }
 };
 const palette=['#c56542','#ad8c64','#d7c5a0','#b7a17f','#c28660','#819797','#d5b15f'];
 const cool=['glazing','office','vacant','sky','pharmacy','salon','courier','yogurt'].includes(kind);
 const base=cool?'#788483':'#a37955';
 // Far wall, side walls, recessed floor and ceiling. A few common guide
 // heights keep adjacent panes in the same room.
 rect(0,0,256,256,grad(0,30,0,216,'#272720',base,'#65584b','#362b25'));
 poly(cool?'#42545b':'#48332b',0,0,29,44,29,188,0,253);
 poly(cool?'#4d5755':'#362825',256,0,228,44,228,188,256,253);
 poly('#272521',0,0,256,0,228,44,28,44);
 poly('#735f4a',29,188,228,188,256,251,0,251);
 for(let j=0;j<8;j++)line(28+j*29,188,(j-3.5)*49+128,256,1.3,'#382e2b98');
 rect(0,246,256,13,'#32302d');
 for(let j=0;j<3;j++){
   const x=49+j*79;
   oval(x,23,9,3.3,'#ffebc8');halo(x,26,34,'#fff2bd45')
 }

 function vitrine(){
   if(kind==='home'){
     // Ceramic table settings and housewares in a deep wooden cabinet.
     rect(0,0,256,256,grad(0,17,0,248,'#34281f','#ae8c63','#785b3c'));
     for(let j=0;j<3;j++){
       const y=235-j*73;
       rect(0,y+5,256,4,'#463427');rect(0,y,256,6,'#af8750');
       for(let i=0;i<3;i++){
         const x=47+i*81,tint=pick(['#f1dbab','#5c8483','#e1dfcb','#dcbba2']);
         const style=(i+2*j)%3;
         if(style===0){
           oval(x,y-28,29.5,28,tint);
           oval(x,y-28,26,25,'#435b73');oval(x,y-28,24,23,'#f0e2bd');
           oval(x,y-28,18,17,'#ad9156');oval(x,y-28,17,16,tint);
           for(let k=0;k<4;k++){
             oval(x-13,y-3-k*2.8,21.5,4.2,'#ab885b');
             oval(x-13,y-4.5-k*2.8,21.5,4.2,'#eee0bf')
           }
         }else if(style===1){
           for(const s of [-1,1]){
             const u=x+15*s,h=s<0?53:37;
             rect(u-7,y-h,14,h*.5,tint);
             oval(u,y-h*.369,13,h*.381,tint);
             oval(u-4,y-h*.4,2,h*.214,'#fcf5df66');
             oval(u,y-h,9,3,'#ba9d69');oval(u,y-h,6,2,'#544636')
           }
         }else{
           for(let k=-1;k<=1;k++){
             const u=x+18*k;
             oval(u,y-2,8,2,'#c7d2c8');rect(u-1,y-25,2,23,'#c7d2c8');
             oval(u,y-33,8.55,14,'#a0babbad');
             oval(u,y-43,8.55,3,'#dce5d9');oval(u-3,y-34,1.75,9,'#e8ecdc')
           }
         }
       }
       for(const u of [12,247])rect(u,y-68,3,68,'#6b5138')
     }
     for(const u of [52,204]){
       halo(u,24,55);rect(u-13,16,26,5,'#fff1be')
     }
     return
   }
   if(kind==='glazing'||kind==='office'||kind==='vacant'){
     const office=kind==='office',vacant=kind==='vacant';
     const left=alternate?18:53;
     rect(0,19,256,186,grad(0,25,0,191,'#463f36',vacant?'#484744':'#a99877','#635341'));
     frame(left,56,128,111,'#ece0c2','#39464b');
     for(let j=0;j<6;j++){
       const x=left+j*21+5;
       rect(x,59,17,102,grad(x,61,x+16,61,'#b0b5ab','#58665e'));
       rect(x,61,16,28+j*2,'#a9a18a')
     }
     rect(0,172,256,9,'#40322b');
     if(vacant){
       rect(0,28,256,194,'#1d252a9d');
       for(let j=0;j<4;j++)rect(29+j*65,31,2,222,'#91968f3d')
     }else if(office){
       frame(alternate?172:21,75,42,53,'#645443','#ddd5bd');
       rect(19,186,212,14,'#644832');
       for(const u of [32,207])rect(u,195,9,55,'#3a302b');
       const u=alternate?102:133;
       rect(u-3,144,8,41,'#384043');rect(u-17,185,39,3,'#3e4141');
       frame(u-32,130,65,42,'#303434','#414b54');
       for(let j=0;j<4;j++)rect(u+37,183-j*5,32,4,pick(palette));
       const a=alternate?53:66;
       oval(a,188,22,26,'#3c3d3a');rect(a-22,187,44,37,'#3a3935');
       rect(a-4,224,8,23,'#252a2e');rect(a-23,245,48,3,'#313436')
     }else{
       const u=alternate?52:195;
       rect(u-19,201,38,47,'#463d32');
       for(let j=0;j<23;j++)oval(u+15*sin(j*4.71),142+66*random(),7+4*random(),13+6*random(),pick(['#455237','#849159','#5a6c3c']),j*.42);
       rect(0,178,256,4,'#dbdbce4d')
     }
     return
   }
   if(kind==='records'||kind==='gallery'){
     const records=kind==='records';
     rect(0,0,256,256,grad(0,9,0,219,'#46362a',records?'#ab915d':'#c3c2b6','#705641'));
     // Independent abstract covers and pictures on an interior wall.
     for(let row=0;row<(records?2:1);row++)for(let i=0;i<(records?5:3);i++){
       const w=records?42:72,x=records?7+50*i:7+81*i,y=records?28+49*row:48;
       const height=records?w:96;
       frame(x,y,w,height,'#362e27',pick(palette));
       if((row+i)%2===0){
         oval(x+w*.57,y+height*.45,w*.312,w*.312,pick(['#304039','#bc6748','#ece1c3']));
         line(x+w*.18,y+height*.85,x+w*.91,y+height*.42,w*.062,'#504e58')
       }else{
         for(let j=0;j<8;j++)line(x+w*.15,y+height*(.21+.07*j),x+w*(.38+.52*random()),y+height*.832,w*.047,pick(palette))
       }
       if(records){
         rect(x+4,y+5,w*.62,2.74,'#f3e7bb');rect(x+4,y+10,w*.47,1.3,'#e4c684');
         rect(x+w-11,y+height-9,8,5,'#eee4c8')
       }
     }
     if(records){
       rect(0,123,256,6,'#34281c');
       for(let i=0;i<4;i++){
         const x=2+i*64;
         rect(x,137,62,116,'#715134');
         for(let j=0;j<12;j++){
           const y=142+6*j;
           frame(x+4,y,55,56,pick(palette),pick(['#433932','#a7573d','#3e5263','#b6a372']));
           rect(x+8,y+2,42*random(),2,'#dfcf9f')
         }
         rect(x+8,134,43,11,'#d6b959');rect(x+16,138,24,3,'#5f4514');
         rect(x,228,63,26,'#a57747');rect(x+2,231,59,4,'#ce9451')
       }
     }else{
       rect(20,197,216,8,'#744d37');
       for(const x of [31,219])rect(x,205,9,52,'#483122');
       for(let i=0;i<3;i++)frame(67+i*46,164,38,34,'#483832',pick(palette))
     }
     for(let x=63;x<247;x+=127){
       rect(x-39,13,78,4,'#fff1be');halo(x,14,41)
     }
     return
   }
   if(kind==='wine'||kind==='grocery'||kind==='pharmacy'||kind==='courier'||kind==='reading'){
     const chemist=kind==='pharmacy',paper=kind==='reading',post=kind==='courier';
     const wine=kind==='wine',food=kind==='grocery';
     if(chemist||post){
       rect(0,0,256,256,grad(0,14,0,241,'#bebfae','#b5b9b2','#8f9b9a','#827765'));
       for(let j=0;j<3;j++){
         const x=41+j*99;
         rect(x-37,18,75,6,'#fffee9');halo(x,18,54,'#fffdd89a')
       }
       rect(0,29,256,15,chemist?'#aa4a41':'#5e4a37')
     }
     const rows=wine?4:5;
     for(let j=0;j<rows;j++){
       const y=243-j*(wine?53:41),height=wine?48:36;
       rect(7,y-height,243,height,chemist?'#828f94':post?'#846f50':paper?'#684933':'#40312b');
       for(let x=9;x<242;){
         const w=post?23:paper?4+random()*10:chemist?9+random()*10:wine?11+random()*5:14+random()*9;
         const h=height*(.56+.384*random());
         if(wine||food&&j%2){
           bottle(x,y-1,w,h,pick(['#5f3931','#231f1d','#30241b','#30452d','#a38348']))
         }else if(post){
           frame(x,y-height+1,w,height-3,'#635745','#b09675');
           rect(x+4,y-height+5,9,5,'#e3dabb');oval(x+17,y-8,2,2,'#4f4942')
         }else{
           const tint=chemist?pick(['#dadfd4','#abc4c8','#dedacc','#6c909e','#d6a5a2','#a9bb8a']):pick(palette);
           rect(x,y-h,w-.5,h,tint);
           rect(x+1,y-h+3,w-2.5,1.5,paper?'#b59058':'#796456');
           rect(x+1,y-5,w-2.5,2,'#eeeeccbb');
           rect(x+.8,y-h+8,w*.58,h*.311,chemist?'#628397':paper?'#ddd1ae':'#894335')
         }
         x+=w+1.6
       }
       rect(6,y,244,4,chemist?'#faf9e4':'#997755');
       rect(6,y+4,244,2,chemist?'#aaa18a':'#362b26');
       if(wine||food||chemist)for(let u=0;u<6;u++)rect(19+u*38,y,14,3,'#ecd8a7')
     }
     if(wine){
       frame(alternate?170:23,42,64,31,'#cca266','#731d2b');
       for(let j=0;j<3;j++)rect((alternate?180:33)+j*4,48+j*8,46-j*7,3,'#e4be7f');
       light(alternate?83:175,39,16,'#c5aa77')
     }
     if(chemist){
       const u=alternate?168:29;
       frame(u,58,59,79,'#cfccc0','#537a88');
       rect(u+7,63,44,21,'#b1d3db');
       for(let j=0;j<6;j++)rect(u+6,90+j*7,27+16*random(),3,'#f4eee1');
       rect(0,165,256,22,'#d9d7c5a3');
       rect(0,179,256,3,'#a93230b2')
     }
     if(paper){
       rect(0,192,256,57,'#785636');rect(0,191,256,5,'#dac497');
       for(const s of [-1,1]){
         poly('#594329',128,201,128,229,128+s*76,219,128+s*71,196);
         poly('#f4e7c4',128,197,128,222,128+s*71,216,128+s*68,193);
         for(let j=0;j<5;j++)line(128+s*5,201+j*4,128+s*61,197+j*4,1,'#a1957a')
       }
     }
     if(post){
       for(let j=0;j<6;j++){
         const x=6+81*(j%3),y=208-37*Math.floor(j/3);
         rect(x,y,76,35,'#bd9364');rect(x+31,y,11,35,'#89673f');
         leaflet(x+6,y+4,21,19)
       }
     }
     if(food){
       oval(201,74,19,32,'#bc4d32');rect(190,38,22,6,'#38241d');
       for(let j=0;j<10;j++)rect(185,48+5.5*j,31,1.7,'#562e2580');
       halo(201,81,39)
     }
     return
   }
   if(kind==='jewels'||kind==='footwear'||kind==='clothing'||kind==='dress'||kind==='florist'){
     const jewels=kind==='jewels',shoes=kind==='footwear',flowers=kind==='florist';
     rect(4,33,248,217,grad(15,30,230,224,jewels?'#624733':'#626667',jewels?'#b8966a':'#97856e','#49413d'));
     if(jewels){
       for(const [x,y,h] of [[37,127,2],[128,77,1],[213,132,2]]){
         rect(x-32,y,64,126,'#ccb58f');
         rect(x-28,y+2,56,118,grad(x-28,y,x+28,y+49,'#f4dfbb','#947e5c'));
         oval(x,y,29,9,'#efddb5');
         poly('#efe3c6',x-19,y-34,x-10,y-36,x-9,y-51,x+10,y-51,x+10,y-36,x+20,y-34,x+11,y,x-11,y);
         for(let j=0;j<=16;j++)oval(x-17+j*2.1,y-33+21*sin(PI*j/16),1.4,1.4,'#a27940');
         oval(x,y-9,3.5,5,h===1?'#5b8085':'#986548');halo(x,y-37,43)
       }
       for(let j=0;j<6;j++){
         const x=13+j*41;
         frame(x,191,31,32,'#6a5137','#45332d');
         oval(x+16,207,8,7,'#deb86c');oval(x+16,207,6,5,'#45332d')
       }
     }else if(shoes){
       for(let j=0;j<4;j++)for(let i=0;i<3;i++){
         const x=16+i*81,y=82+j*50-(i===1?9:0),tone=pick(['#d8cebc','#568085','#c86939','#333745','#d8d3c2','#a55d54']);
         rect(x,y,58,4,'#ece6d5');rect(x,y+4,58,3,'#66584c');
         poly(tone,x+4,y-4,x+9,y-26,x+17,y-20,x+27,y-24,x+36,y-15,x+51,y-11,x+56,y-5);
         rect(x+6,y-6,50,4,'#f5f0e4');
         for(let k=0;k<3;k++)line(x+24+3*k,y-20+2*k,x+22+4*k,y-15+3*k,1.4,'#ecdbb5')
       }
     }else if(flowers){
       for(let j=0;j<8;j++){
         const x=35+j%4*63,y=147+103*Math.floor(j/4);
         poly('#775b48',x-17,y-48,x+17,y-48,x+12,y,x-12,y);
         for(let i=0;i<11;i++){
           const u=x+40*random()-20,v=y-48-47*random();
           line(x,y-48,u,v,2,'#49583b');oval(u,v,8,14,'#5c7748',i*.83);
           const color=pick(['#e7bfaa','#f7dfaa','#da8068','#ebdcd4','#aa6875']);
           for(let k=0;k<6;k++)oval(u+4*cos(k*PI/3),v+4*sin(k*PI/3),3,3,color);
           oval(u,v,3,3,'#8d7144')
         }
       }
     }else{
       const dress=kind==='dress';
       line(2,65,252,65,4,'#594334');
       for(let j=0;j<8;j++){
         const x=27+28*j,y=82+6*sin(j*3.76);
         const tint=dress?pick(palette):pick(['#cd6d38','#333031','#efe9d4','#cc6e39','#644d45']);
         line(x,63,x,y,2,'#60503d');line(x-22,y+7,x,y,3,'#a59577');line(x,y,x+22,y+7,3,'#a59577');
         poly(tint,x-18,y+5,x-6,y-1,x+6,y-1,x+18,y+5,x+29,y+37,x+16,y+41,x+13,y+31,x+17,y+(dress?129:83),x-17,y+(dress?129:83),x-13,y+31,x-17,y+41,x-28,y+37);
         oval(x,y,7,5,'#4d4135');
         if(!dress)rect(x-11,y+28,22,4,'#eee0bb')
       }
       if(!dress)for(let j=0;j<5;j++)for(let k=0;k<4;k++){
         const x=7+j*49,y=228-13*k;
         rect(x,y,45,12,pick(alternate?palette:['#222427','#cd6e34','#a4a4a1']));
         rect(x+5,y+3,11,5,'#fff3d7')
       }
     }
     rect(0,247,256,9,'#4f3725');
     for(const x of [53,163,219])halo(x,46,64,'#fff0bb75');
     return
   }
   if(kind==='tickets'||kind==='salon'){
     const salon=kind==='salon';
     rect(4,24,248,183,salon?'#937b64':'#5d3f2d');
     if(salon){
       for(const x of [61,190]){
         frame(x-42,45,84,107,'#b6a589','#bbc1bd');
         poly('#e3e8e0a8',x-39,56,x-27,47,x+33,47,x-39,127);
         rect(x-51,155,102,9,'#453731');
         for(let i=0;i<3;i++)bottle(x+17+8*i,155,6,18+i*3,'#7a694f');
         rect(x-7,186,14,53,'#998870');oval(x,239,30,6,'#493e30');
         rect(x-31,144,62,61,'#292421');oval(x,145,31,8,'#292421');
         rect(x-38,178,76,29,'#3d342b');rect(x-29,175,58,24,'#605348')
       }
     }else{
       frame(21,44,213,91,'#e3ce9f','#433127');
       for(let j=0;j<7;j++){
         rect(33,56+10*j,72+66*random(),3,'#e2d7ad');
         rect(187,56+10*j,21,3,'#e2d7ad')
       }
       rect(49,178,82,53,'#342f2c');rect(54,184,72,41,'#788181');
       leaflet(159,154,44,67);rect(0,219,256,32,'#a77852')
     }
     return
   }
   if(kind==='restaurant'||kind==='diner'||kind==='tea'){
     const tea=kind==='tea',diner=kind==='diner';
     rect(10,48,236,115,tea?'#708681':diner?'#9d684b':alternate?'#ae805e':'#8b755c');
     for(let i=0;i<3;i++){
       const x=25+77*i;
       frame(x,58,55,63,'#d0b486',pick(['#456565','#8a5842','#826244']));
       oval(x+31,80,14,14,tea?'#df9a86':'#d8a965');
       poly('#314d4c',x+5,114,x+19,83,x+32,102,x+45,96,x+51,114)
     }
     if(diner)rect(0,129,256,79,'#8b3c34');
     for(const u of [16,182]){
       rect(u,151,56,86,'#49382e');
       for(let j=0;j<5;j++)rect(u+5+10*j,155,5,58,'#9b805c')
     }
     rect(113,198,29,58,'#58422c');
     oval(126,191,108,24,tea?'#f3d9c8':'#b39469');
     for(const u of [73,187]){
       oval(u,192,28,6,'#f2e5cd');oval(u,191,21,4,'#bc9b70');
       cup(u-16,181,11)
     }
     if(tea){
       oval(133,179,21,15,'#ddbf87');
       oval(133,164,12,3,'#f3d8a0');oval(133,160,5,4,'#c8a151');
       poly('#dfbd89',117,169,98,162,113,183)
     }else if(diner){
       for(let i=0;i<3;i++)bottle(109+12*i,182,11,33,i%2?'#d5ab42':'#923922')
     }else{
       rect(112,162,19,23,'#a3b8af');
       for(let j=0;j<7;j++)oval(123+13*sin(j),151+8*cos(j*.6),7,11,pick(palette),j)
     }
     light(alternate?176:88,57,23,tea?'#d3bf99':'#78432c');
     return
   }

   // Counter-service windows. Vary the back wall, foreground, display
   // lighting and fixtures while keeping a consistent horizontal counter.
   const espresso=kind==='espresso',salad=kind==='salad',bakery=kind==='bakery';
   const yogurt=kind==='yogurt',grill=kind==='grill';
   const color=salad?'#5c8165':bakery?'#d1928c':yogurt?'#ebc8ac':espresso?'#4b5c47':grill?'#d0b493':'#5b705d';
   rect(0,32,256,137,color);
   for(let j=0;j<9;j++)rect(0,39+14*j,255,1,'#e5d3bc28');
   if(yogurt){
     for(let j=0;j<4;j++){
       const x=17+j*58;
       frame(x,58,49,89,'#cecbc7','#514744');
       rect(x+4,62,41,17,pick(['#efb6aa','#ddac72','#bbdeab']));
       for(let k=0;k<2;k++){
         const u=x+14+k*22;
         rect(u-4,84,9,29,'#cbbcb0');rect(u-2,102,4,19,'#2d2724')
       }
       rect(x+6,133,37,9,'#c8c1b6')
     }
   }else{
     for(let j=0;j<3;j++)plaque(9+82*j,45,73,57);
     rect(0,137,256,6,'#6a482e');
     for(let j=0;j<17;j++)bottle(8+j*15,137,11,17+13*random(),pick(palette))
   }
   rect(0,162,256,86,grad(0,163,0,248,'#4f3523','#9e724b','#795035'));
   for(let j=0;j<24;j++)rect(11*j,169,2,81,'#44382668');
   rect(0,155,256,11,'#dbc097');
   if(espresso&&!alternate){
     frame(87,91,141,64,'#372f2a','#a69a82');
     rect(92,108,130,36,'#4d463e');
     for(let i=0;i<4;i++){
       rect(104+i*31,108,8,16,'#c5b697');
       rect(104+i*31,117,22,4,'#292727');cup(109+i*31,145,12)
     }
     for(let j=0;j<4;j++)for(let k=0;k<5-j;k++)rect(96+24*k+j*6,84-j*6,19,5,'#e9deb7');
     for(let j=0;j<2;j++){
       const x=29+35*j;
       rect(x-12,119,24,36,'#413832');oval(x,111,14,16,'#584333');
       rect(x-14,99,28,6,'#3d342c')
     }
   }else if(grill){
     frame(26,108,126,42,'#d3c6ad','#73695f');
     for(let j=0;j<8;j++)rect(35+14*j,114,3,28,'#544e48');
     for(let j=0;j<4;j++)bottle(165+j*16,154,13,46,j%2?'#cf9b3d':'#bd4532')
   }else{
     const length=6;
     frame(14,144,231,96,'#413b34','#594332');
     for(let row=0;row<3;row++){
       const y=154+31*row;
       rect(21,y+19,216,4,'#dfc8a4');rect(23,y+22,212,2,'#53402d');
       for(let j=0;j<length;j++){
         const x=37+36*j;
         if(bakery){
           rect(x-9,y+7,19,11,'#cb9271');
           oval(x,y+3,11,9,pick(['#f8e8b9','#d59593','#efd4ad','#96624b']));
           oval(x,y-5,3,3,'#ae4332')
         }else{
           const shades=salad?['#95a753','#608039','#dd854c','#aac467']:yogurt?['#ced292','#dda594','#f1cfb1']:['#ce9663','#dcb069','#ecd093','#c28058'];
           for(let i=0;i<4;i++)oval(x+9*cos(i*3.42),y+7+6*sin(i*1.23),7.5,4.9,pick(shades),i*.49)
         }
         rect(x-8,y+18,18,5,'#f0ddc1')
       }
     }
     rect(19,147,221,89,'#e5ece634');
     poly('#ffffff24',57,147,116,147,49,236,21,236)
   }
   light(alternate?69:194,48,18,espresso?'#9d8156':'#402f26')
 }

 vitrine();
 // Reflections are deliberately understated. A pale sliver of sky, tree
 // canopy and sill break up the otherwise identical floor-to-ceiling glass.
 const plain=kind==='glazing';
 const offset=22*random();
 c.save();c.globalAlpha=plain?.199:.145;
 rect(0,0,256,128,grad(0,10,0,128,'#b2cde0','#6d8f96','#5a5755'));
 for(let i=0;i<28;i++)oval(-34+350*random(),96+31*random(),8+32*random(),9+24*random(),'#435653');
 for(let i=0;i<4;i++){
   const x=54+59*i-offset;
   line(x,103,x+4,166,4.2,'#4b4f4b');line(x+2,127,x-21,99,3.1,'#4b4f4b')
 }
 rect(0,167,256,3,'#babebc');rect(0,182,256,5,'#c4b49f');
 c.restore();
 if(!plain){
   rect(0,0,256,256,grad(0,0,0,256,'#22303955','#3b516022','#7f939826','#292b327a'));
   poly('#e0eff015',41+offset,0,66+offset,0,16,256,-8,256);
   poly('#dae1e117',187+offset,0,207+offset,0,159,256,133,256);
   rect(0,0,256,14,'#211e193f')
 }
}

// A continuous band of pale sky and dark tree crowns across the upper
// windows. This is a painted suggestion of reflections at street level.
// Keep the specular response of the scene's untextured window glass.
export function upperWindows({canvas,quad,xyz,mats}){
 const width=1024,height=384;
 const key=canvas('Nassau sash glass',width,height,c=>{
   const sky=c.createLinearGradient(0,0,0,height);
   for(const [t,color] of [[0,'#e1e9f1'],[.36,'#f2f5f1'],[.72,'#c4cac6'],[1,'#919699']])
     sky.addColorStop(t,color);
   c.fillStyle=sky;
   c.fillRect(0,0,width,height);
   let seed=250189;
   const random=()=>((seed=seed*16807%2147483647)/2147483647);
   // Carry every silhouette through the wrap in the sheet.
   function shape(ink,draw){
     c.fillStyle=ink;
     for(const x of [-width,0,width]){
       c.save();
       c.translate(x,0);
       c.beginPath();
       draw();
       c.fill();
       c.restore()
     }
   }
   for(let i=0;i<11;i++){
     const x=i*97,y=197+random()*96;
     shape('#665f572e',()=>{
       c.moveTo(x,height);c.lineTo(x,y);c.lineTo(x+52,y-35);
       c.lineTo(x+103,y);c.lineTo(x+103,height)
     })
   }
   for(const [x,y,spread] of [[13,185,122],[265,152,137],[603,199,111],[828,99,145]]){
     shape('#46545158',()=>{
       c.moveTo(x-9,height);c.lineTo(x-47,y+15);c.lineTo(x-3,y+87);
       c.lineTo(x+53,y+34);c.lineTo(x+5,y+109);c.lineTo(x+14,height)
     });
     for(let j=0;j<53;j++){
       const a=2*PI*random(),r=spread*Math.sqrt(random());
       const u=x+cos(a)*r,v=y+sin(a)*r*.77;
       const w=14+random()*24,h=9+random()*15;
       shape(j%3?'#5d70541e':'#414e5641',()=>c.ellipse(u,v,w,h,a*.22,0,2*PI))
     }
   }
   for(const x of [39,95,373,688,814]){
     const w=35+random()*51;
     shape('#fcf4e139',()=>{
       c.moveTo(x,0);c.lineTo(x+w,0);c.lineTo(x+w+88,height);c.lineTo(x+88,height)
     })
   }
 });
 const base=mats?.get('lite'),painted=mats?.get(key);
 if(base&&painted?.map){
   const glass=base.clone();
   glass.map=painted.map;
   mats.set(key,glass)
 }
 return function reflection(x,y,z,w,h,color,shade=1){
   const l=x-w/2,r=x+w/2;
   const a=xyz(l,y,z),b=xyz(r,y,z),c=xyz(r,y+h,z),d=xyz(l,y+h,z);
   // Project along the local facade. Adjacent panes share a reflection
   // even when a single bank of windows spans several separate quads.
   const start=(a[0]*(b[0]-a[0])+a[2]*(b[2]-a[2]))/(w*14.33)+y*.032;
   const end=start+w/14.33;
   quad(a,b,c,d,color,key,1,1,shade*1.16,
        [start,.035,end,.035,end,.965,start,.965],1.183)
 }
}
