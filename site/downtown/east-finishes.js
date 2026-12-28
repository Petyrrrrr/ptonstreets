// Original, repeatable material sheets for the eastern fronts. The painted
// scenery visible behind windows is illustrative. No photograph is embedded.
const {PI,sin}=Math;
export const tiles='Slate courses',hedgeLeaves='Clipped hedge',shutterSlats='Louver slats',roomKey='East residential glazing';
export const stone='Coursed granite',plaster='Fine stucco';

// A small repeating sheet of split-faced granite. A local seed keeps the
// masonry independent of the trees and of any edits to the shop row.
function granite(h){
 h.canvas(stone,512,512,g=>{
  let seed=1956;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const tints=['#aba9a4','#bdbbb7','#c2c0b6','#cecbbf','#babcb8','#c4c6c3','#c3c1bc','#b6b8b7'];
  function rect(x,y,w,d,c){g.fillStyle=c;g.fillRect(x,y,w,d)}
  rect(0,0,512,512,'#7f807b');
  const courses=[43,33,42,54,38,46,33,57,42,37,50,37];
  let y=0;
  for(const height of courses){
   let x=0;
   while(x<512){
    let w=45+Math.floor(rand()*84);
    if(x+w>472)w=512-x;
    rect(x+1,y+1,w-2,height-2,tints[Math.floor(8*rand())]);
    rect(x+1,y+1,w-3,2,'#f6efd74a');
    rect(x+w-3,y+3,2,height-4,'#69625d53');
    rect(x+1,y+height-3,w-2,2,'#68646159');
    for(let i=0;i<14;i++){
     const dx=(w*.83)*rand(),dy=(height-8)*rand();
     rect(x+2+dx,y+4+dy,w*.121,2+rand()*3,i%3?'#edeedd33':'#5c565433');
    }
    x+=w;
   }
   y+=height;
  }
  for(let j=0;j<6600;j++)rect(rand()*512,rand()*512,1+rand(),1+rand(),j%3?'#66636936':'#ffffff4f');
 });
}

export function eastFinishes(h){
 granite(h);
 woodland(h);
 windows(h);
 // Fine painted stucco retains the very light color of the rebuilt
 // street fronts. The grain is subtle enough to avoid large dark flecks.
 h.canvas(plaster,256,256,g=>{
  let seed=1989;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  g.fillStyle='#fafaf8';g.fillRect(0,0,256,256);
  for(let j=0;j<8200;j++){
   const x=rand()*256,y=rand()*256;
   g.fillStyle=j%3?'#9c988d29':'#fffeef91';
   g.fillRect(x,y,1.2,1.4);
   if(j%3){g.fillStyle='#ffffff83';g.fillRect(x,y-.683,1.217,.813)}
  }
 });
 // Blond brick is common on the school and the shops on either side of
 // Chestnut and Pine. The tile repeats every 2.4 metres at the nominal scale.
 const buff='Blond brick',lap='Painted clapboard',painted='Painted brick';
 h.canvas(painted,256,256,g=>{
  g.fillStyle='#d4d2cb';g.fillRect(0,0,256,256);
  for(let j=0;j<16;j++)for(let i=0;i<7;i++){
   const x=(i-j%2*.5)*256/6,y=j*16;
   g.fillStyle=['#faf9f8','#f8f8f5','#f7f7f5','#ffffff'][(i*i+j+2*i*j)%4];
   g.fillRect(x+.411,y+.923,41.747,14.823);
   g.fillStyle='#e9e8e2';g.fillRect(x+.543,y+14.698,41.248,.813);
  }
 });
 h.canvas(lap,256,256,g=>{
  g.fillStyle='#ffffff';g.fillRect(0,0,256,256);
  for(let j=0;j<16;j++){
   const y=j*16;
   g.fillStyle='#d1d1d1';g.fillRect(0,y,256,1.14);
   g.fillStyle='#e6e6e6';g.fillRect(0,y+1.1,256,1.58);
   g.fillStyle='#f5f5f5';g.fillRect(0,y+2.6,256,2.51);
  }
 });
 h.canvas(buff,512,512,g=>{
  const vw=512/11;
  g.fillStyle='#928675';g.fillRect(0,0,512,512);
  for(let j=0;j<32;j++)for(let i=0;i<12;i++){
   const x=(i-(j%2)/2)*vw,y=j*16;
   const colors=['#d1b692','#dfc39d','#d2b58d','#cab595','#d5c09e','#cfb88e','#e1c49b'];
   g.fillStyle=colors[Math.floor(3.5+3.491*sin(2.78*i+j*j*.417))];
   g.fillRect(x+.79,y+.94,vw-1.67,14.41);
   g.fillStyle='#f0e2c665';g.fillRect(x+.93,y+1.01,vw-2.07,1.26);
   g.fillStyle='#7e735a66';g.fillRect(x+1.442,y+14.183,vw-2.26,1.08);
  }
 });
 // A single generated sheet holds twelve illustrative interiors. These are
 // neither photographs nor measurements of the businesses behind the glass.
 const displayKey='East shop displays';
 h.canvas(displayKey,1280,960,g=>{
  let seed=43537;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function rect(x,y,w,d,c){g.fillStyle=c;g.fillRect(x,y,w,d)}
  const palette=['#a85a31','#694433','#eab960','#91aa9a','#6f3d39','#ba9b68','#d8b788','#42705d'];
  for(let i=0;i<12;i++){
   g.save();g.translate((i%4)*320,Math.floor(i/4)*320);g.scale(5/6,5/6);
   g.beginPath();g.rect(0,0,384,384);g.clip();
   rect(0,0,384,384,['#544537','#392d26','#413f3a','#3d3832','#252a34','#444743',
    '#685543','#314446','#5a6a6f','#513c2a','#745839','#6e3735'][i]);
   rect(0,0,384,76,'#271f1f');
   if(i<2){
    // Bottles and medicine cartons.
    for(let y=116;y<365;y+=60){
     rect(0,y,384,7,'#211c19');rect(0,y,384,2,'#b09770');
     for(let x=10;x<380;x+=23){
      const height=17+rand()*21;
      rect(x,y-height,19,height,palette[Math.floor(rand()*8)]);
      if(i)rect(x+6,y-height-11,6,14,'#805639');
      rect(x+2,y-height*.71,15,height*.45,rand()>.24?'#e7dbc2':'#9f452a');
     }
    }
   }else if(i===2){
    // Mirrors, salon chairs and drum lamps.
    for(const x of [60,242]){
     rect(x,84,106,133,'#b3a68d');rect(x+6,90,94,119,'#756352');
     rect(x-21,214,148,14,'#302725');rect(x+33,306,21,77,'#504137');
     rect(x-7,252,108,69,'#1a1b19');rect(x-20,292,134,22,'#292724');
    }
   }else if(i===8){
    // Crushed ice and a chilled counter with trays and price slips.
    rect(21,62,342,63,'#254052');
    for(let j=0;j<12;j++)rect(32+j*28,79+12*rand(),13+rand()*12,17,'#c4d1c8');
    rect(0,184,384,144,'#b3c1bc');rect(0,331,384,53,'#465865');
    for(let j=0;j<7;j++){
     const x=10+54*j;
     rect(x,191,47,92,'#94a7a7');
     for(let k=0;k<18;k++){
      const u=x+7+rand()*36,v=205+72*rand();
      g.fillStyle=['#d8dbce','#ca896b','#899599','#caac86'][j%4];
      g.beginPath();g.ellipse(u,v,7,4,rand()-.4,0,2*PI);g.fill();
     }
     rect(x,176,33,25,'#ece6cb');rect(x+5,184,23,5,'#52585a');
    }
    rect(0,284,384,8,'#405871');rect(0,305,384,15,'#607d8b');
   }else if(i===9){
    // Stacks of cups, coffee bags and an espresso machine.
    for(let j=0;j<2;j++){
     const y=89+j*67;
     rect(0,y+46,175,7,'#251f1a');
     for(let k=0;k<6;k++){
      const x=k*28+8;
      rect(x,y,23,46,'#856341');rect(x+2,y+13,19,24,palette[(j+k)%8]);
     }
    }
    rect(183,152,173,86,'#bcb6aa');rect(193,183,153,52,'#3d3430');
    for(let j=0;j<5;j++){
     const x=198+j*28;
     rect(x,167,12,40,'#796554');rect(x-4,213,25,23,'#ddd7c6');
     for(let k=0;k<5+j%2;k++)rect(x,109+k*8,19,7,'#eee2c7');
    }
    rect(0,234,384,161,'#6b4834');rect(0,232,384,12,'#cab58d');
   }else if(i===6||i===7||i>9){
    // Booths and framed wall hangings recede behind two furnished tables.
    for(let j=0;j<3;j++){
     const x=17+j*122,c=i>9?'#9d7445':'#877e6d';
     rect(x,83,104,106,'#382d29');rect(x+6,89,92,94,c);
     rect(x+14,97,76,78,i===7?'#4b6067':'#483e32');
     for(let k=0;k<28;k++){
      const y=113+rand()*46;
      rect(x+19+rand()*62,y,2+6*rand(),5+rand()*11,i>9?'#bd894e70':'#95b9c968');
     }
    }
    rect(0,209,384,175,i>9?'#4d2424':'#352920');
    for(let j=0;j<2;j++){
     const x=9+j*188,y=239+(i+j)%2*42;
     rect(x+66,y,27,129,'#2c201b');
     rect(x,y,164,15,i===6?'#e2d8bf':'#937358');
     for(const u of [x+33,x+126]){
      rect(u,y-18,12,18,'#d5c7ae');rect(u+5,y-24,4,24,'#e6d69b');
      rect(u-25,y+21,62,91,'#302520');
      for(let j=0;j<4;j++)rect(u-22,y+25+j*6,56,3,'#755342');
     }
     rect(x+72,y-24,16,24,'#8ca598');
     rect(x+77,y-36,6,13,'#b28b57');
    }
    if(i===11)for(let j=0;j<7;j++)rect(j*59,0,6,250,'#874e39');
   }else{
    // Sandwich, tea and cafe counters.
    rect(16,47,352,90,'#241f1c');
    for(let x=30;x<332;x+=84)for(let j=0;j<8;j++)
     rect(x,57+j*9,24+rand()*47,j?1:5,j?'#afa898':'#edc279');
    for(let x=32;x<375;x+=54){
     const top=151+32*rand();
     rect(x,top,33,230-top,palette[Math.floor(rand()*8)]);
     rect(x+2,top+5,29,12,'#ded5b8');
    }
    rect(0,211,384,173,['#77432c','#415450','#67543c'][i-3]);
    for(let x=2;x<384;x+=19)rect(x,231,2,153,'#251b1938');
    rect(0,208,384,18,'#b69c79');rect(0,208,384,4,'#f6e7ab');
    if(i===4){
     for(const x of [41,149,259]){
      rect(x,149,32,64,'#9cbf9d');rect(x+6,140,18,20,'#b9d1b0');
      rect(x+7,156,18,48,'#f1cb62');
     }
    }
   }
   for(const x of [69,274]){
    const y=38+rand()*81;
    rect(x,0,3,y,'#19120f');rect(x-18,y,39,10,'#ffe0a4');
    const glow=g.createRadialGradient(x,y,3,x,y,99);
    glow.addColorStop(0,'#ffda907a');glow.addColorStop(1,'#ffc26800');
    rect(x-99,y-99,198,198,glow);
   }
   const reflection=g.createLinearGradient(0,0,0,384);
   reflection.addColorStop(0,'#637e9256');reflection.addColorStop(.6,'#4b65731c');reflection.addColorStop(1,'#142024ac');
   rect(0,0,384,384,reflection);
   g.restore();
  }
 });
 const map=h.mats.get(displayKey).map;
 h.mats.set(displayKey,new h.T.MeshStandardMaterial({map,side:h.T.DoubleSide,vertexColors:true,
  roughness:.215,metalness:.22,emissiveMap:map,emissive:0x93826f,emissiveIntensity:.26}));

 return {buff,lap,painted,displayKey};
}

function woodland(h){
 h.canvas(hedgeLeaves,256,256,g=>{
  let seed=26352;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const palette=['#394227','#465326','#687240','#5e6c35','#697743','#738247','#758553','#91a25d'];
  g.fillStyle='#334426';g.fillRect(0,0,256,256);
  // Paint overlapping clusters across the tile boundaries, including low,
  // cool shadows between leaves where a clipped hedge is thickest.
  for(let j=0;j<640;j++){
   const x=rand()*284-14,y=rand()*284-14,k=rand()*1.4;
   const i=j<430?1:4;
   for(let t=0;t<6;t++){
    const a=t*PI/3+k;
    const u=x+Math.cos(a)*5,v=y+Math.sin(a)*4;
    g.fillStyle=palette[Math.floor(rand()*4)+i-1];
    g.beginPath();g.ellipse(u,v,3.5+rand()*2,2.7+rand(),a,0,2*PI);g.fill();
   }
  }
 });
}

function windows(h){
 h.canvas(shutterSlats,64,192,g=>{
  g.fillStyle='white';g.fillRect(0,0,64,192);
  for(let i=0;i<15;i++){
   const y=i*12.8;
   g.fillStyle='#aaa';g.fillRect(0,y,64,3.7);
   g.fillStyle='#d1d1d1';g.fillRect(0,y+3.6,64,3.3);
  }
 });
 h.canvas(tiles,512,256,g=>{
  let seed=13175;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  g.fillStyle='#aeaeae';g.fillRect(0,0,512,256);
  for(let j=0;j<8;j++)for(let i=0;i<13;i++){
   const w=512/12,x=(i-j%2*.5)*w,y=j*32;
   const f=Math.floor(223+32*rand());
   g.fillStyle='rgb('+f+','+f+','+f+')';g.fillRect(x+.71,y+1.36,w-1.21,30.46);
   g.fillStyle='#6d6d6d43';g.fillRect(x+.897,y+1.145,w-1.31,2.137);
   g.fillStyle='#ffffff58';g.fillRect(x+.92,y+30.192,w-1.3,1.031);
  }
 });
 // Six variations keep adjacent sash windows from reading as a single
 // continuous mirror. The glass catches the sky more strongly near its top.
 h.canvas(roomKey,768,512,g=>{
  let seed=87152;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  for(let i=0;i<6;i++){
   g.save();g.translate((i%3)*256,Math.floor(i/3)*256);
   g.beginPath();g.rect(0,0,256,256);g.clip();
   rect(0,0,256,256,['#383335','#48433e','#373430','#403d35','#5d5446','#353330'][i]);
   rect(0,0,256,61,'#201d1a');
   if(i===1||i===3||i===4){
    const h=[0,139,0,53,214,0][i];
    rect(0,0,256,h,'#d4d0c180');
    for(let j=0;j<h-4;j+=7)rect(0,j,256,2,'#30281e47');
    rect(0,h-3,256,6,'#928473');
   }
   if(i===2||i===5)for(const x of [14,208]){
    rect(x,0,38,256,'#b1a28c69');
    for(let j=0;j<4;j++)rect(x+j*9,0,3,256,'#d3c9ac72');
   }
   const reflection=g.createLinearGradient(0,0,0,256);
   reflection.addColorStop(0,'#8bb2d385');reflection.addColorStop(.62,'#bfdbec65');reflection.addColorStop(1,'#434a51ba');
   rect(0,0,256,256,reflection);
   for(let j=0;j<140;j++){
    const x=rand()*284-14,y=133+42*sin(x*.014+i)+82*rand();
    g.fillStyle=j%2?'#424f3751':'#344a423a';
    g.beginPath();g.ellipse(x,y,5+rand()*13,4+rand()*11,.4,0,2*PI);g.fill();
   }
   rect(0,0,256,14,'#161c2857');
   rect(11,15,6,214,'#d5e3ee17');rect(240,0,16,256,'#1c1d2229');
   g.restore();
  }
 });
 const map=h.mats.get(roomKey).map;
 h.mats.set(roomKey,new h.T.MeshStandardMaterial({map,side:h.T.DoubleSide,vertexColors:true,
  roughness:.267,metalness:.157,emissiveMap:map,emissive:0x777b81,emissiveIntensity:.19}));
}
