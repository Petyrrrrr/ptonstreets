// John Street, Quarry to Community Park Elementary. Distances follow
// the mapped centerline north from the reviewed Quarry approach, then
// east around the recreation courts. Offsets are positive on the right.
import {overhead} from './approaches.js';
const {PI,hypot,atan2,ceil}=Math;
const dark=0x393b39,post=0x767772;

function axis(roads){
 const road=id=>roads.find(r=>r.id===id).path;
 const path=[...road(11642187).slice(12),...road(278740718).slice(1),
  ...road(917267740).slice(0,-1).reverse()];
 const m=[-.9209],dirs=[];
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[u,v]=path[i],l=hypot(u-x,v-z);
  dirs.push([(u-x)/l,(v-z)/l]);m.push(m[i-1]+l)
 }
 const offsets=path.map(([x,z],j)=>{
  const [a,b]=dirs[j-1]||dirs[0],[c,d]=dirs[j]||dirs.at(-1);
  return [-(b+d)/(1+a*c+b*d),(a+c)/(1+a*c+b*d)]
 });
 const leg=s=>m.findIndex(v=>v>=s)-1;
 function at(s,d=0){
  const i=leg(s),t=(s-m[i])/(m[i+1]-m[i]);
  return [0,1].map(j=>(1-t)*(path[i][j]+d*offsets[i][j])+t*(path[i+1][j]+d*offsets[i+1][j]))
 }
 function face(s,dir=1){
  const [x,z]=dirs[leg(s)];return atan2(-dir*x,-dir*z)
 }
 function run(a,b,f){
  for(const s of m)if(s>a&&s<b){f(a,s);a=s}
  f(a,b)
 }
 return {at,face,run}
}

function markings(g,p,mark,{at,face,run}){
 const line=(a,b,d,w,c,y)=>run(a,b,(s,t)=>mark(at(s,d),at(t,d),w,c,y));
 function word(text,s,d,w,l,dir=1,color=p.white){
  const label=p.plate('John road '+text,416,366,c=>{
   c.scale(1,2.53);p.print(c,text,208,77,404,158,'white','Helvetica','900')
  },true);
  g.at(...at(s,d),face(s,dir));g.floor(0,.032,0,w,l,color,label);g.at()
 }
 function atCross(x,z,a,brick=false,n=5){
  g.at(x,z,a);
  const ends=(u,v)=>{const [x,,z]=g.xyz(u,0,v);return [x,z]};
  if(brick){
   g.floor(0,.019,0,6.96,2.23,0xe0ac96,'masonry',3.8,1.23);
   for(const d of [-1.13,1.13])mark(ends(-3.45,d),ends(3.45,d),.12,p.white,.026)
  }else for(let j=0;j<n;j++){
   const u=(j+.5-n/2)*6.74/n;
   mark(ends(u,-1.067),ends(u,1.067),.636,p.white,.027)
  }
  g.at()
 }
 // The mapped crossing at Maclean already has paired white edges.
 g.at(...at(143.574),face(143.574));
 g.floor(0,.019,0,6.97,2.21,0xe0ac96,'masonry',3.8,1.23);g.at();
 atCross(-162.62,-572.006,1.508,true);
 // Both approaches to the park are visible from 207. Five broad
 // stripes across John, then the separate ladder along its east walk.
 atCross(...at(229.36),face(229.36));
 atCross(-160.55,-657.265,1.506,false,6);

 // SLOW and HUMP lie before the two chevrons. The shallow ramps,
 // the street and the lettering share the neighborhood terrain.
 const chevron=p.plate('John hump',320,244,c=>{
  c.fillStyle='white';c.beginPath();
  for(const [x,y] of [[5,235],[160,8],[315,235],[245,235],[160,106],[75,235]])c.lineTo(x,y);
  c.fill();c.beginPath();c.moveTo(127,235);c.lineTo(160,190);c.lineTo(193,235);c.fill()
 },true);
 for(const s of [207.15,260.82]){
  const pt=(u,d,h)=>{const [x,z]=at(s+u,d);return [x,h,z]};
  for(const [a,b,h,k] of [[-1.56,-.53,.011,.085],[-.53,.56,.085,.085],[.56,1.56,.085,.011]]){
   const q=[pt(a,-2.898,h),pt(a,2.898,h),pt(b,2.898,k),pt(b,-2.898,k)];
   g.quad(...q,0xa9a8a5,'asphalt',1,1,1,q.flatMap(([x,,z])=>[x/11,-z/11]))
  }
  for(const d of [-1.372,1.372]){
   const q=[pt(-1.52,d-1.129,.029),pt(-1.52,d+1.129,.029),pt(-.55,d+1.129,.102),pt(-.55,d-1.129,.102)];
   g.quad(...q,0xeae6db,chevron)
  }
  word('HUMP',s-3.817,0,3.271,2.168);
  if(s<220)word('SLOW',s-7.676,0,3.135,2.168)
 }
 word('BLVD',292.15,-.477,2.539,1.428);
 const wheel=p.plate('John bike',384,289,c=>{
  c.lineWidth=15;c.strokeStyle='white';
  for(const u of [87,297]){c.beginPath();c.arc(u,180,65,0,2*PI);c.stroke()}
  for(const q of [[[87,180],[187,180],[256,83],[139,83],[87,180]],[[297,180],[245,31],[286,31]],[[187,180],[124,36]],[[89,36],[147,36]]]){
   c.beginPath();for(const [x,y] of q)c.lineTo(x,y);c.stroke()
  }
 },true);
 g.at(...at(294.91,-.477),face(294.91));g.floor(0,.029,0,1.562,1.949,p.white,wheel);g.at();
 mark(at(378.47,-3.461),at(378.47,3.461),.379,p.white,.029);
 // The middle of the two-way block stays clear. The northern stub
 // is visible in both the September 2019 and December 2021 views.
 for(const d of [-.116,.116])for(const [a,b] of [[393.65,412.89],[425.74,452.619],[469.82,485.96]]){
  line(a,b,d,.105,p.yellow)
 }
 word('STOP',450.86,1.799,2.298,2.35);

 // East of the courts the school walk has parallel stalls. Cars
 // facing the service yard use perpendicular stalls on the other side.
 for(let s=589.59;s<647;s+=6.26){
  mark(at(s,-3.435),at(s,-1.504),.108);
  mark(at(s-.589,-1.504),at(s+.589,-1.504),.106)
 }
 // FIRE LANE begins at the change in bearing along the school wing.
 for(const d of [-3.433,-1.42])line(659.07,730.79,d,.12,p.yellow);
 for(const [a,b] of [[660,685],[696.51,729.688]]){
  for(let s=a;s<b;s+=2.162)mark(at(s,-3.402),at(s+1.095,-1.444),.114,p.yellow)
 }
 for(const [i,m] of ['FIRE','LANE'].entries()){
  g.at(...at(688.152+i*4.331,-2.461),face(688)+PI/2);
  const tile=p.plate('John '+m,448,138,c=>p.print(c,m,224,71,420,127,'white','Helvetica','900'),true);
  g.floor(0,.032,0,3.93,.817,p.yellow,tile)
 }
 g.at();
 for(const [j,text] of ['NO','PARKING','FIRE','LANE'].entries()){
  word(text,723.617-j*1.302,.811,text==='NO'?1.418:2.993,1.014,-1,p.yellow)
 }
 for(const s of [677.86,715.86]){
  g.at(...at(s,.528),face(s,-1));
  const arrow=p.plate('John straight',184,328,c=>{
   c.fillStyle='white';c.beginPath();
   for(const [x,y] of [[92,0],[184,163],[121,132],[121,325],[63,325],[63,132],[0,163]])c.lineTo(x,y);
   c.fill()
  },true);
  g.floor(0,.031,0,1.074,2.275,p.white,arrow)
 }
 g.at();
 for(const m of [725.41,726.08])mark(at(m,-1.32),at(m,3.11),.121);
 // The blue access strip reaches the school ramp beyond the parking bay.
 const blue=0x417bb7;
 for(const s of [672.34,674.38])mark(at(s,-3.458),at(s,3.487),.113,blue,.031);
 for(let d=-3.346;d<2.571;d+=.987)mark(at(672.36,d),at(674.32,d+.91),.1,blue,.032)
}

// Regulatory signs use the current approach pictures except on the
// short two-way block, where the available views predate 2026.
function equipment(g,p,{at,face}){
 const ink='#242827';
 const standard=(s,d,key,w,h,y,dir=1)=>p.standard(...at(s,d),face(s,dir),key,w,h,y);
 const speed=p.plate('John speed',244,310,c=>{
  c.fillStyle='#faf8ed';c.fillRect(0,0,244,310);
  c.strokeStyle=ink;c.lineWidth=6;c.strokeRect(6,6,232,298);
  for(const [word,y,h] of [['SPEED',58,56],['LIMIT',118,54],['20',219,145]])p.print(c,word,122,y,211,h,ink)
 });
 for(const [s,d] of [[23.31,3.859],[233.45,-3.817]])standard(s,d,speed,.599,.745,1.956);
 // Lower text on the white plates is indistinct. Keep only the
 // two confirmed headers, without importing hours from Nassau.
 for(const [s,d,top,color] of [[39.65,-3.83,'NO','#9a392d'],[271.6,3.825,'2 HR','#266047']]){
  const key=p.plate('John '+top+' parking',226,328,c=>{
   c.fillStyle='#faf8ed';c.fillRect(0,0,226,328);
   c.strokeStyle=color;c.lineWidth=5;c.strokeRect(6,6,214,316);
   p.print(c,top,113,63,174,78,color);p.print(c,'PARKING',113,135,202,53,color);
   c.fillStyle='#8e8f87';
   for(let i=0;i<3;i++)c.fillRect(38,196+i*32,150,7)
  });
  standard(s,d,key,.42,.636,1.955)
 }
 const warn=p.plate('John speed hump',304,304,c=>{
  c.fillStyle='#f4b743';c.strokeStyle=ink;c.lineWidth=4;
  c.beginPath();for(const [x,y] of [[5,152],[152,5],[299,152],[152,299]])c.lineTo(x,y);
  c.closePath();c.fill();c.stroke();
  p.print(c,'SPEED',152,122,168,48,ink);p.print(c,'HUMP',152,179,158,47,ink)
 },true);
 const tab=p.plate('John 15',148,164,c=>{
  c.fillStyle='#edb23e';c.fillRect(0,0,148,164);
  c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(5,5,138,154);
  p.print(c,'15',74,63,129,108,ink);p.print(c,'MPH',74,132,114,39,ink)
 });
 function mount(s,d,h,y){
  const [x,z]=at(s,d);
  g.at(x,z,face(s));
  g.pole(0,.116,0,.033,h-.116,post,.032,6);g.trunks.push([x,z,.064]);
  const pt=(u,v)=>g.xyz(u,y+v,.017);
  return pt
 }
 for(const [s,d] of [[207.117,-3.872],[260.762,3.814]]){
  const pt=mount(s,d,2.936,2.476);
  g.quad(pt(-.491,0),pt(0,-.491),pt(.491,0),pt(0,.491),0x909897);
  g.wall(0,1.979,.063,.994,.994,0xffffff,warn);
  p.face(tab,0,1.589,.052,.442,.485,.021)
 }

 // Pentagonal school crossing signs and two separate, inward pointing
 // arrows on the north side of Lytle. The speed panel is farther north.
 const school=p.plate('John school walk',250,244,c=>{
  c.fillStyle='#e6ec3f';c.strokeStyle=ink;c.lineWidth=5;
  c.beginPath();for(const q of [[6,238],[6,112],[125,6],[244,112],[244,238]])c.lineTo(...q);
  c.closePath();c.fill();c.stroke();
  c.fillStyle=ink;
  for(const [u,v,r] of [[83,111,14],[158,82,16]]){
   c.beginPath();c.arc(u,v,r,0,2*PI);c.fill();
   c.lineWidth=12;c.lineCap='round';c.lineJoin='round';
   for(const q of [[[u+8,v+25],[u-5,165],[u+25,211]],[[u-5,165],[u-28,211]],
    [[u+33,142],[u+15,133],[u+9,v+25],[u-9,v+43],[u-26,v+45]]]){
    c.beginPath();for(const a of q)c.lineTo(...a);c.stroke()
   }
  }
 },true);
 for(const [s,side] of [[229.47,-1],[229.68,1]]){
  const pt=mount(s,side*3.852,2.953,2.537);
  g.quad(pt(-.431,-.406),pt(.431,-.406),pt(.431,.05),pt(-.431,.05),0x909897);
  g.quad(pt(-.431,.05),pt(.431,.05),pt(0,.442),pt(0,.442),0x909897);
  g.wall(0,2.114,.061,.896,.874,0xffffff,school);
  const arrow=p.plate('John school arrow '+side,229,112,c=>{
   c.fillStyle='#e6ec3f';c.fillRect(0,0,229,112);
   c.translate(114,56);c.scale(-side,1);c.fillStyle=ink;c.beginPath();
   for(const q of [[-57,-22],[-38,-39],[38,11],[40,-13],[71,37],[8,37],[22,23]])c.lineTo(...q);
   c.closePath();c.fill()
  });
  p.face(arrow,0,1.682,.051,.762,.374,.025)
 }
 g.at();
 for(const [s,d] of [[45.2,3.832],[134.25,-3.875],[220.482,-3.848]]){
  g.streetAsset('hydrant',...at(s,d),face(s),.216)
 }
 g.at();

 // Paired red poles at Leigh. No Entry and a right-facing one-way
 // arrow are on the backs, visible on approach from Birch.
 for(const d of [-3.852,3.852]){
  const [x,z]=at(378.469,d),a=face(378.469);
  g.at(x,z,a);
  g.pole(0,.113,0,.035,2.668,0x8b3028,.034,7);g.trunks.push([x,z,.067]);
  g.wall(0,1.962,.059,.814,.814,0xffffff,p.stopChambers);
  p.face(p.oneWay,0,1.542,.048,.945,.327,.025);
  g.at(x,z,a+PI);
  p.face(p.doNotEnter,0,1.972,.048,.797,.797,.024);
  p.face(p.alleyArrow,0,1.544,.049,.942,.326,.029)
 }
 g.at();
 for(const [s,d] of [[551.4,-5.817],[551.42,3.837],[725.18,3.854]]){
  standard(s,d,p.doNotEnter,.774,.774,1.741)
 }
 // Power follows the right curb. Spans in the residential stretch
 // interpolate between visible poles. No wires cross the school lawn.
 const poles=[30.5,53.9,88.1,110.32,144.53,178.61,215.88,242.74,282.34,305.92,335.42,
  356.89,392.36,420.73,454.228,486.8,517.64,544.88];
 overhead(g,p,poles.map(s=>[...at(s,3.794),10.188,[144.53,392.36,517.64].includes(s)]));
 for(const s of [144.53,282.34,392.36,454.228,517.64]){
  const [x,z]=at(s,3.794),[u,v]=at(s,1.041);
  p.tube([x,6.894,z],[u,7.354,v],.04,post);
  p.tube([x,7.57,z],[u,7.354,v],.026,post);
  g.box(u,7.285,v,.793,.133,.29,post)
 }
 const [x,z]=at(364.37,-3.897);
 g.pole(x,.081,z,.142,9.828,0x704f3c,.119,8);g.trunks.push([x,z,.142]);
 g.at()
}

// Small landscape and street objects use the same profile at both
// ends of a segment, so a long wall follows grade below its cap.
function details(g,p,{at,run}){
 const panel=(a,b,d,e,y,key='concrete',tint=0xf3eee3)=>{
  const scale=key==='asphalt'?11:1.75;
  run(a,b,(s,t)=>{
   const pt=(u,v)=>{const [x,z]=at(u,v);return [x,y,z]};
   const q=[pt(s,d),pt(s,e),pt(t,e),pt(t,d)];
   g.quad(...q,tint,key,1,1,1,q.flatMap(([x,,z])=>[x/scale,-z/scale]))
  })
 };
 const mesh=g.canvas('John wire',200,200,c=>{
  c.lineWidth=2.7;c.strokeStyle='#454845';
  for(const sign of [-1,1])for(let n=-400;n<=400;n+=40){
   c.beginPath();c.moveTo(n,0);c.lineTo(n+sign*200,200);c.stroke()
  }
 },'leaf');
 function fence([x,z],[u,v],kind='mesh',h=1.28){
  const l=hypot(u-x,v-z),n=ceil(l/2.357),w=l/n;
  g.at(x,z,atan2(z-v,u-x));
  const color=kind==='wood'?0xa68d69:dark;
  for(let i=0;i<n;i++){
   const q=(i+.5)*w;
   g.box(i*w,-.082,0,.076,h+.131,.076,color);
   g.box(q,h-.054,0,w,.049,.06,color);
   if(kind==='mesh')g.wall(q,.004,0,w,h-.061,0xdddddd,mesh,w*.822,h);
   if(kind==='wood')for(const y of [.23,.693])g.box(q,y,0,w,.094,.082,color);
   if(kind==='boards'){
    for(let j=0;j<13;j++)g.box(i*w+(j+.5)*w/13,-.026,0,w/13-.007,h-.03,.048,j%2?0x9d9586:0x9b9387)
   }
   if(kind==='iron'){
    g.box(q,-.135,0,w,.423,.181,0xbcb6a8);
    g.box(q,.438,0,w,.034,.05,color);g.box(q,h-.222,0,w,.034,.05,color);
    const count=ceil(w/.133);
    for(let j=0;j<count;j++)g.box((i+(j+.5)/count)*w,.277,0,.023,h-.28,.026,color)
   }
  }
  g.box(l,-.082,0,.076,h+.13,.076,color);
  g.at()
 }
 return {panel,fence}
}

function picnic(g,x,z,a){
 g.at(x,z,a);
 const board=0xab8664;
 g.box(0,.853,0,2.014,.061,.716,board);
 for(const d of [-.666,.666])g.box(0,.526,d,2.011,.065,.321,board);
 for(const u of [-.716,.716]){
  g.box(u,.047,0,.076,.811,.076,post);
  g.box(u,.445,0,.072,.09,1.41,post);
  g.box(u,.07,0,.074,.091,1.18,post)
 }
 g.at()
}

function playground(g,p,{at,panel,fence}){
 // Two gates. One sits at the diagonal corner, the other halfway
 // along John. The sidewalk reaches the black iron fence.
 panel(231.48,269.43,3.486,5.65,.163);
 const corner=at(232.7,5.645),side=at(229.534,8.811);
 fence(side,corner,'iron',1.386);
 fence(corner,at(262.731,5.645),'iron',1.386);
 fence(at(262.731,5.645),at(264.534,5.645),'iron',1.386);
 fence(at(264.534,5.645),at(271.28,5.645),'iron',1.386);
 fence(side,at(230.422,32.269),'iron',1.386);
 fence(at(271.28,5.645),at(271.28,20.166),'iron',1.386);
 const name=p.plate('John playground',704,192,c=>{
  c.fillStyle='#3c5647';c.fillRect(0,0,704,192);
  c.strokeStyle='#e9e5d1';c.lineWidth=5;c.strokeRect(9,9,686,174);
  p.print(c,'Mary B. Moss',352,61,610,81,'#efebd7','Georgia','600');
  p.print(c,'Playground',352,142,510,66,'#efebd7','Georgia','600')
 });
 g.at(...at(229.648,10.883),-.037);
 p.face(name,0,.842,.096,1.844,.491,.028);g.at();
 const rules=p.plate('John rules',296,386,c=>{
  c.fillStyle='#eeeae4';c.fillRect(0,0,296,386);
  p.print(c,'Mary B. Moss Playground',148,24,271,23,'#2e3936');
  p.print(c,'RULES & REGULATIONS',148,52,224,18,'#505944');
  c.fillStyle='#a1a199';
  for(let i=0;i<2;i++)for(let j=0;j<28;j++)c.fillRect(13+i*144,79+10*j,j%5===4?68:123,3)
 });
 g.at(...at(262.364,5.69),-1.517);
 for(const u of [-.358,.358])g.pole(u,.049,0,.025,1.99,dark);
 p.face(rules,0,1.147,.053,.926,1.193,.036);g.at();

 // The low picnic shelter is open underneath. The red play surface
 // and twin slides are visible through the fence from 220 and 226.
 panel(231.47,253.16,11.28,28.78,.071);
 panel(251.39,267.411,6.634,20.719,.078,'asphalt',0xc46249);
 panel(263.183,264.464,5.531,12.23,.104);
 const [x,z]=at(245.126,19.763);
 g.level(x,z,()=>{
  g.at(x,z,.002);
  const a=4.84,b=2.633;
  for(const d of [-1,1]){
   for(const u of [-4.41,0,4.41])g.box(u,-.657,d*2.295,.146,3.625,.154,0x454139);
   g.box(0,2.767,d*2.29,9.318,.192,.182,0x594538);
   g.quad(g.xyz(-a,2.948,d*b),g.xyz(a,2.948,d*b),g.xyz(a,3.664,0),g.xyz(-a,3.664,0),0x595858);
   g.box(0,2.875,d*b,2*a,.102,.082,0x3a3533);
   g.quad(g.xyz(a*d,2.797,-b),g.xyz(a*d,2.797,b),g.xyz(a*d,3.66,0),g.xyz(a*d,3.66,0),0x614940)
  }
 });
 for(const n of [-2.878,0,2.878])picnic(g,x+n,z,0);
 g.at(...at(255.538,20.198),-.03);
 for(const u of [-.531,.531]){
  const pt=(v,y,d)=>g.xyz(u+v,y,d);
  g.quad(pt(-.439,.173,-1.475),pt(.439,.173,-1.475),pt(.439,1.421,1.573),pt(-.439,1.421,1.573),0xb8c1c2);
  for(const v of [-.437,.437]){
   g.quad(pt(v,.155,-1.475),pt(v,.334,-1.475),pt(v,1.617,1.573),pt(v,1.421,1.573),0x868783)
  }
 }
 for(const u of [-1.178,1.178])g.box(u,-.102,1.344,.229,2.15,1.796,0x479059);
 g.box(0,-.149,1.84,2.268,1.558,.666,0x756a4b);
 // Swing frame, back from the street gate.
 g.at(...at(261.822,12.81),0);
 for(const u of [-2.39,2.39])for(const v of [-1.33,1.33]){
  p.tube([u,.037,v],[u,2.61,0],.044,dark,5)
 }
 g.box(0,2.571,0,4.85,.099,.092,dark);
 for(const u of [-1.29,0,1.29]){
  for(const v of [-.221,.221])g.box(u+v,.468,0,.023,2.124,.021,dark);
  g.box(u,.456,0,.583,.062,.31,dark)
 }
 g.at();
 // Brick wall and piers opposite the entrance. Leave both gate
 // openings clear and keep the planting behind the public path.
 for(const [a,b] of [[205.38,216.52],[218.51,222.08]]){
  const [x,z]=at(a,-5.599),[u,v]=at(b,-5.599);
  g.at(x,z,atan2(z-v,u-x));g.box((b-a)/2,-.189,0,b-a,1.52,.234,0xbc7961,'redbrick',1.751);
  for(const t of [0,b-a])g.box(t,-.162,0,.359,1.71,.338,0xbc7961,'redbrick',1.751)
 }
 g.at()
}

// The street by the school has parking pads facing the service yard
// and the lawn. Keep the mapped kerb line and walking limits. Insets
// retain the slight lip at the edge of the underlying raised sidewalk.
function courts(g,p,mark,{at,run,panel,fence}){
 function pad(a,b,d){
  panel(a,b,3.498,d,.166,'asphalt',0xbab9b7);
  const point=(s,t,y)=>{const [x,z]=at(s,t);return [x,y,z]};
  function edge(m,u,n,v){
   g.quad(point(m,u,-.114),point(n,v,-.114),point(n,v,.166),point(m,u,.166),0x847e77)
  }
  run(a,b,(s,t)=>{edge(s,d,t,d);edge(s,3.498,t,3.498)});
  edge(a,3.498,a,d);edge(b,3.498,b,d)
 }
 pad(508.36,545.63,13.81);
 pad(583.94,648.11,9.179);
 pad(657.98,720.35,8.627);
 const divider=(s,u,v,c=p.white)=>mark(at(s,u),at(s,v),.097,c,.183);
 for(let i=0;i<23;i++)divider(585.48+2.76*i,3.799,9.058);
 for(let i=0;i<5;i++)divider(659.17+2.634*i,3.543,8.474);
 for(let i=1;i<=16;i++)divider(674.38+2.829*i,3.543,8.474);
 for(const d of [672.34,674.38])divider(d,3.504,8.494,0x417bb7);
 for(let d=3.51;d<7.565;d+=.981)mark(at(672.34,d),at(674.38,d+.895),.1,0x417bb7,.183);
 // Fences separate the parking from the yard and the open courts.
 fence(at(585.2,9.33),at(647.27,9.33),'mesh',1.916);
 fence(at(568.63,-5.514),at(630.88,-5.514));
 fence(at(630.88,-5.514),at(630.88,-18.448));
 panel(567.79,641.05,-5.316,-3.492,.163);
 // Low field shed on the grass inside the curve.
 const x=-148.61,z=-987.846;
 g.level(x,z,()=>{
  g.at(x,z,.016);
  g.box(0,-.42,0,5.324,2.668,3.58,0xa0927b);
  for(const d of [-1,1]){
   g.quad(g.xyz(-2.76,2.269,d*1.93),g.xyz(2.76,2.269,d*1.93),g.xyz(2.76,2.917,0),g.xyz(-2.76,2.917,0),0x655c53);
   g.quad(g.xyz(d*2.662,2.227,-1.834),g.xyz(d*2.662,2.227,1.834),g.xyz(d*2.662,2.916,0),g.xyz(d*2.662,2.916,0),0xa29279)
  }
 });
 g.at()
}

function street(g,{at,fence,panel}){
 // Hydrants and poles occupy the planting strip. Leave a clear line
 // along both outer walk edges and keep the gaps at the driveways.
 const rows=[[41.181,-3.878,13.43],[49.37,3.902,13.37],[68.218,-3.944,10.156],
  [82.45,3.887,9.817],[102.09,-3.837,8.548],[121.62,-3.859,6.12],[132.223,-3.817,9.645],
  [149.05,-3.844,10.33],[160.37,-3.852,8.046],[191.73,3.844,7.21],[212.3,3.867,12.54],
  [225.6,-7.518,9.31],[234.12,9.481,6.682],[246.032,10.72,7.482],[254.64,7.952,9.825],
  [268.11,7.221,6.957],[276.23,-3.884,5.774],[288.24,-3.827,6.173],
  [304.31,3.857,8.441],[323.735,3.864,7.962],[345.933,-3.826,5.759],
  [403.609,-3.824,7.81],[441.871,3.877,7.629],[454.92,-7.459,9.767]];
 for(const [s,d,h] of rows){
  const [x,z]=at(s,d);
  g.tree(x,z,h,.908);
  g.trunks.push([x,z,h*.018])
 }
 for(const [a,b,d,h] of [[115.52,133.09,-5.871,1.17],[220.782,223.08,-6.17,.622],
  [238.334,247.05,7.77,.639],[286.919,295.07,6.151,.631],[438.36,454.6,6.023,1.284],
  [487.37,509.21,-6.533,2.213]]){
  for(let s=a;s<b;s+=1.186)g.plant(...at(s,d),h*.72,.92*h,0x85965f,9)
 }
 fence(at(77.24,-5.667),at(100.87,-5.667),'iron',1.279);
 fence(at(398.85,-6.193),at(419.661,-6.193),'boards',1.416);
 fence(at(421.85,5.91),at(450.562,5.91),'wood',.948);
 // The short frontage along John is paved continuously at Leigh.
 panel(366.78,379.73,-5.321,-3.501,.164);
 panel(397.67,414.87,3.516,8.526,.163);
 g.at();
 // Two tables in the recess along the ochre shop, off the Leigh walk.
 g.floor(-180.56,.083,-811.816,23.644,4.869,0xe2dccd,'concrete',13.51,2.78);
 for(const x of [-177.038,-181.093])picnic(g,x,-811.938,.021);
 for(const x of [-174.881,-179.463,-184.218]){
  g.tree(x,-812.23,7.891,.813);g.trunks.push([x,-812.23,.143])
 }
 g.at()
}

export function johnReview(g,p,mark){
 const line=axis(g.town.network.roads);
 const helpers={...line,...details(g,p,line)};
 g.at();
 markings(g,p,mark,line);
 equipment(g,p,line);
 playground(g,p,helpers);
 courts(g,p,mark,helpers);
 street(g,helpers);
 g.at()
}
