// Queen Anne twins and detached houses on the narrower, residential part
// of Bank. Centers and eaves follow the front of each mapped building.
// The rear wings and gables that cannot be seen from the street are simple.
import {bankDetails} from './bank-details.js';
const {PI,atan2,hypot}=Math;
const chalk=0xf7f3ea,sand=0xe5dbc5,slate=0x515559,coal=0x353b3b,red=0x873e39;
const bankX=z=>-302.59+(z+45.26)*15.06/131.1;

// Position, width, depth, eave, ridge, siding, trim, porch type.
// A negative type has one door. The others have two central doors.
// West frontages are listed south to north, from 10 to 34–36 Bank.
const west=[
 [-312.31,-70.39,7.03,13.36,7.21,10.17,0x559191,chalk,-1],
 [-313.78,-79.09,7.61,13.07,7.54,9.97,0xf4eee3,chalk,-2],
 [-314.81,-89.31,7.16,12.86,7.16,9.85,0xf2d9a4,red,-1],
 [-316.21,-100.73,11.97,12.07,6.89,9.62,0xb5c6cd,chalk,1],
 [-317.54,-114.39,11.92,12.27,7.64,11.31,0xf2dfb0,sand,2],
 [-318.64,-127.83,11.57,13.39,7.6,11.39,0xbacabb,chalk,2],
 [-320.36,-141.82,11.65,12.72,7.24,9.92,0xe3dccc,chalk,1],
 [-321.45,-156.07,9.41,11.95,6.96,9.87,0xf2ebe0,chalk,-2],
 [-323.33,-169.54,12.88,13.96,7.21,10.51,0xa6b9c4,chalk,1]
];
const east=[
 [-302.8,-79.43,11.04,13.22,6.91,9.64,0xf3eee3,red,1],
 [-304.8,-92.64,11.48,13.62,6.89,9.49,0xf6e0a0,chalk,1],
 [-306.59,-106.25,11.74,13.79,7.22,10.16,0xeee9da,chalk,2],
 [-308.65,-120.5,12.32,13.97,7.76,11.23,0x78aaa6,chalk,2],
 [-309.97,-138.11,13.98,15.94,7.09,10.62,0xd8d3c6,chalk,2],
 [-311.98,-153.46,12.21,16.5,7.21,10.48,0xb8c6cd,chalk,1],
 [-312.37,-167.78,12.13,13.34,7.68,10.32,0xe4bea9,0xf4e5cd,2]
];

function houseFinish({canvas}){
 // Fish-scale and diamond shingles are concentrated in the gables and
 // between the two storeys of the clipped bay windows.
 const shingles=canvas('Bank scalloped shingles',256,256,c=>{
  c.fillStyle='#787878';c.fillRect(0,0,256,256);
  for(let y=8;y>=-2;y--)for(let i=-1;i<8;i++){
   const x=32*i+(y&1)*16+16;
   c.fillStyle=['#dbdbdb','#e6e6e6','#f2f2f2'][(i+12+y+3)%3];
   c.beginPath();c.moveTo(x-15,y*32);c.lineTo(x+15,y*32);
   c.arc(x,y*32+28,15,0,Math.PI);c.closePath();c.fill()
  }
 });
 const diamonds=canvas('Bank diamond shingles',256,256,c=>{
  c.fillStyle='#969696';c.fillRect(0,0,256,256);
  for(let j=7;j>=-1;j--)for(let i=-1;i<8;i++){
   const x=(i+.5)*32+(j&1)*16,y=j*32;
   c.fillStyle=['#e5e5e5','#eeeeee','#dbdbdb'][(i+2*j+9)%3];
   c.beginPath();c.moveTo(x-15,y);c.lineTo(x+15,y);
   c.lineTo(x+15,y+29);c.lineTo(x,y+44);c.lineTo(x-15,y+29);
   c.closePath();c.fill()
  }
 });
 const lattice=canvas('Bank porch lattice',128,128,c=>{
  c.fillStyle='#4c4b47';c.fillRect(0,0,128,128);
  c.lineWidth=7;c.strokeStyle='#d9d8d3';
  for(let sign of [-1,1])for(let j=-4;j<8;j++){
   c.beginPath();c.moveTo(32*j,0);c.lineTo(32*j+128*sign,128);c.stroke()
  }
 });
 // A baked-in frame keeps the rear and alley-facing windows on one
 // plane. Preserve the dark red house's contrasting casing separately.
 const returns=canvas('Bank return sash',112,176,(c,w,h)=>{
  c.fillStyle='#605c55';c.fillRect(0,0,w,h);
  c.fillStyle='#ede6d9';c.fillRect(4,2,w-8,h-4);
  const glass=c.createLinearGradient(0,0,0,h);
  glass.addColorStop(0,'#534f49');glass.addColorStop(1,'#434644');
  c.fillStyle=glass;c.fillRect(11,8,w-22,h-16);
  c.fillStyle='#f7f3ea';c.fillRect(8,85,w-16,5)
 });
 return {shingles,diamonds,lattice,returns}
}

function house(h,side,row,index){
 const {at,xyz,wall,floor,box,quad,boards,slates,shingles,diamonds,lattice,rake}=h;
 const [start,z,w,length,eave,peak,siding,trim,form]=row;
 const pair=form>0,wide=Math.abs(form)===2;
 const blue=side>0&&index===8,peach=side<0&&index===6;
 const deep=blue||peach||side>0&&index===7;
 const offset=atan2(15.06,131.1),angle=side*PI/2+offset;
 // Leave a path in front of the stoop even where the mapped footprint
 // includes the porch. Hold the position of the back wall fixed.
 const x=bankX(z)-side*Math.max(6.218,(bankX(z)-start)*side);
 const d=length+(x-start)*side;
 const setback=(bankX(z)-x)*side*Math.cos(offset)-3.57;
 const frame=(u=0,f=0,da=0)=>{
  at(x,z,angle);
  const [a,,b]=xyz(u,0,f);
  at(a,b,angle+da)
 };
 const f0=.853+.12*(index%3),sill=f0+.56,f2=(eave+f0)*.5;
 const roofTone=[slate,0x5b5855,0x5a5f5d,0x434b55][index%4];
 const ends=pair?[-1,1]:[form===-1?1:-1];
 const offsetBay=pair?w*.317:w*.204;
 const bayWidth=pair?Math.min(w*.333,4.036):w*.477;
 const porchW=deep?w-.317:pair?w-2*bayWidth-.074:w-bayWidth-.229;
 const porchX=pair||deep?0:-ends[0]*(w-porchW)*.486;
 frame();
 const corners=[xyz(-w/2,0,0),xyz(w/2,0,0),xyz(-w/2,0,-d),xyz(w/2,0,-d)];
 const xs=corners.map(p=>p[0]),zs=corners.map(p=>p[2]);
 h.solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]);
 box(0,.024,-d/2,w,f0-.024,d,0x968474,'masonry',1.48);
 box(0,f0,-d/2,w,eave-f0,d,siding,boards,1.408);
 box(0,eave-.153,-d/2,w+.319,.185,d+.28,trim);
 // Return heights put the long ridge along the street on most paired
 // houses. A short cross gable marks the deep central porch. The three
 // narrow houses at the south turn their ridge through ninety degrees.
 const scales=wide&&pair&&!peach?diamonds:shingles;
 const gable=(u,y,f,r,height)=>{
  const peak=xyz(u,y+height,f),tiles=r/1.143,tall=height/1.21;
  quad(xyz(u-r,y,f),xyz(u+r,y,f),peak,peak,siding,scales,1,1,.873,
   [0,0,2*tiles,0,tiles,tall,tiles,tall]);
  for(const s of [-1,1])rake(u+s*(r+.119),y,u,y+height,f+.163,.147,trim)
 };
 if(pair){
  const a=w/2+.201;
  const ridge=-d*([3,6].includes(index)&&side>0?.321:.456);
  for(const v of [.166,-d-.167]){
   quad(xyz(-a,eave,v),xyz(a,eave,v),xyz(a,peak,ridge),xyz(-a,peak,ridge),
    roofTone,slates,a*2/1.61,hypot(ridge-v,peak-eave)/1.67)
  }
  for(const s of [-1,1]){
   frame(s*w/2,-d/2,s*PI/2);
   const u=-s*(ridge+d/2),r=d/2+.164;
   const top=xyz(u,peak,.016);
   quad(xyz(-r,eave,.016),xyz(r,eave,.016),top,top,siding,boards,1,1,.899,
    [0,0,2*r/1.37,0,(u+r)/1.37,(peak-eave)/1.37,(u+r)/1.37,(peak-eave)/1.37]);
   for(const k of [-1,1])rake(k*r,eave,u,peak,.216,.159,trim);
   smallSash(u,eave+.284,.787,.989,.044,2)
  }
  frame();
  if(wide||blue){
   const r=w*(blue?.212:peach?.127:.151),t=peak-.089;
   gable(0,eave,.274,r,t-eave);
   for(const k of [-1,1]){
    quad(xyz(k*r,eave,.462),xyz(k*r,eave,ridge),xyz(0,t,ridge),xyz(0,t,.462),
     roofTone,slates,(.462-ridge)/1.67,r/1.11)
   }
   smallSash(0,eave+.263,blue?1.144:.931,1.126,.288)
  }
 }else{
  const a=w/2+.222;
  for(const s of [-1,1]){
   quad(xyz(s*a,eave,.188),xyz(s*a,eave,-d-.188),xyz(0,peak,-d-.188),
    xyz(0,peak,.188),roofTone,slates,d/1.61,w/3.43);
   frame(0,s>0?0:-d,s>0?0:PI);
   gable(0,eave,.017,w/2,peak-eave);
   smallSash(0,eave+.34,.701,1.009,.046);
   frame()
  }
 }
 for(const s of [-1,1])wall(s*(w/2-.074),f0,.017,.126,eave-f0,trim);
 // Street-side windows use shallow projecting casings and a square
 // shadow behind each frame. The reveals on the returns use fewer bars.
 function smallSash(u,y,width,height,f,style=0,pane=0){
  if(style===2&&trim!==red){
   wall(u,y-.067,f+.022,width+.207,height+.155,0xffffff,h.returns);
   return
  }
  wall(u,y-.067,f,width+.207,height+.155,0x5e594f);
  wall(u,y-.049,f+.014,width+.127,height+.11,trim);
  const seed=Math.abs(13*index+3*side+Math.round(7*u+5*y)+pane);
  const glass=[0x58646a,0x667377,0x545c5c,0x626a69,0x61615a,0x5b6161][seed%6];
  wall(u,y,f+.028,width,height,glass,'lite',1,1,.716);
  if(style===1){
   const shade=[0,.218,.604,.126,.357,.828,.083,0][seed%8];
   if(shade)wall(u,y+height*(1-shade),f+.034,width,height*shade,seed%3?0xb4afa1:0xd5caba,'lite',1,1,.8);
  }
  wall(u,y+height*.51,f+.044,width,.054,chalk);
  if(style!==2){
   wall(u,y+height*.512,f+.051,.028,height*.488,chalk);
   wall(u,y+height*.743,f+.057,width,.026,chalk);
   wall(u,y-.108,f+.046,width+.284,.081,chalk)
  }
 }
 if(deep&&!pair)for(const y of [sill,f2+.496])smallSash(w*.26,y,1.127,1.673,.038,1);
 // Faceted bays. The side casements turn toward the viewer instead of
 // sitting on a flat row behind the porch.
 for(const s of ends){
  const u=s*offsetBay;
  if(deep&&(!peach||s<0)){
   for(let y of [sill,f2+.496])smallSash(u,y,1.12,1.676,.038,1);
   continue
  }
  const r=bayWidth/2-.142,center=r*.539,reach=wide?1.006:.817;
  const bh=eave-.019;
  const glassH=Math.min(1.794,f2-sill-.434);
  const panes=(f,b,part)=>{
   const bottom=peach?f2:.046;
   // These three panels meet along shared edges. Their backs and
   // thickness are enclosed by the adjacent panels and corner boards.
   wall(0,bottom,.011,b+.017,bh-bottom-.006,siding,boards,b/1.408,(bh-bottom-.006)/1.408,.85);
   if(!peach){
    wall(0,f2-.62,f,b,.693,siding,scales,b/1.01,.68);
    wall(0,f0-.014,f+.015,b,.124,trim)
   }
   wall(0,f2+.028,f+.021,b,.148,trim);
   for(let y of peach?[f2+.496]:[sill,f2+.496])smallSash(0,y,Math.min(1.17,b-.294),glassH,f+.029,1,s+part)
  };
  frame(u,reach);panes(.034,center*2,0);
  for(const k of [-1,1]){
   frame(u+k*(center+r)/2,reach/2,k*atan2(reach,r-center));
   panes(.034,hypot(r-center,reach),k);
   const low=peach?f2:f0;
   box(k*-.5*hypot(r-center,reach),low,.061,.105,bh-low,.114,chalk)
  }
  if(peach){
   frame();
   smallSash(u,sill,1.105,1.62,.038,1)
  }
  if(side>0&&index===2){
   // Flower boxes below the lower red casings on the yellow house.
   for(const k of [-1,0,1]){
    const a=k*(r+center)*.496;
    const len=(k?hypot(r-center,reach):2*center)-.124;
    frame(u+a,k?reach/2:reach,k*atan2(reach,r-center));
    box(0,sill-.382,.182,len,.206,.348,0x805442,boards,.994);
    box(0,sill-.199,.165,len+.044,.076,.386,red);
    for(let i=0;i<6;i++){
     const [x,,z]=xyz(len*((i+.5)/6-.5),0,.247);
     h.plant(x,z,sill-.104,.138,0x749159,4);
     h.plant(x,z,sill-.017,.096,i%2?0xe96583:0xf0c6bb,3)
    }
   }
  }
  frame();
  box(u,bh-.149,reach*.476,bayWidth+.037,.182,reach+.337,trim);
  const y=bh+.018,top=y+(peak-eave)*(pair?.605:.491),b=bayWidth/2+.102;
  gable(u,y,reach+.048,b-.095,top-y);
  for(const k of [-1,1]){
   const a=u+k*b,end=pair?-d*.314:.017;
   quad(xyz(a,y,reach+.19),xyz(a,y,end),xyz(u,top,end),xyz(u,top,reach+.19),
    roofTone,slates,(reach+.19-end)/1.61,1.4)
  }
  if(top-y>1.65)smallSash(u,y+.169,.695,.813,reach+.076,2)
 }
 frame();
 const pw=porchW-.085,deck=wide?1.512:1.346,porchTop=f2-.213;
 box(porchX,.033,deck*.5,pw,f0-.064,deck,0x787570);
 wall(porchX,.131,deck+.014,pw-.082,f0-.164,0xe8e2d4,lattice,pw/1.02,.746);
 box(porchX,f0-.112,deck*.5,pw+.194,.135,deck+.183,chalk);
 box(porchX,porchTop,deck*.5,pw+.362,.167,deck+.476,chalk);
 const roofA=porchX-pw/2-.268,roofB=porchX+pw/2+.268;
 // Close the sloping ends and fascia of each porch roof.
 const sheet=peach?0x9f4d42:roofTone;
 wall(porchX,porchTop+.073,deck+.323,roofB-roofA,.103,sheet);
 for(const edge of [roofA,roofB]){
  const p=(y,f)=>xyz(edge,porchTop+y,f);
  quad(p(.128,deck+.336),p(.167,deck+.336),p(.599,-.067),p(.128,-.067),peach?red:trim)
 }
 quad(xyz(roofA,porchTop+.164,deck+.336),xyz(roofB,porchTop+.164,deck+.336),
      xyz(roofB,porchTop+.599,-.067),xyz(roofA,porchTop+.599,-.067),sheet,slates,pw/1.27,1.2);
 // Twin entrances and transoms, with a central pair of upper sash.
 const doors=pair?[-1,1]:[0];
 const stepW=pair?1.096:1.167;
 for(const k of doors){
  const a=porchX+k*.705;
  smallSash(a,f2+.524,.874,1.672,.057);
  box(a,f0,.038,1.187,2.52,.114,chalk);
  const paint=[0x614730,0x535f55,0xf0e9dd,0x663931,0x635843,0x4c5861];
  const tint=peach?(k<0?0x44688a:chalk):blue||side<0&&index===3?chalk:paint[(index+2+side+k)%paint.length];
  wall(a,f0,.111,1.028,2.161,tint);
  box(a,f0+.016,.119,.92,.16,.022,0xb8965d,'brass');
  wall(a,f0+.986,.125,.799,1.053,0x716960,'glazing');
  wall(a,f0+2.228,.118,.981,.218,0x514941,'glazing');
  box(a+.316,f0+.855,.142,.048,.18,.044,0xc4a168,'brass');
  const lx=a+(k<0?-.67:.67);
  box(lx,f0+1.76,.11,.13,.26,.11,coal);
  wall(lx,f0+1.795,.17,.082,.175,0xffe4b3);
  const start=porchX+(wide?k*(pw/2-stepW*.577):k*.663);
  const count=blue?4:5,run=.938/count,rise=(f0-.126)/count;
  const apron=setback-deck;
  box(start,.034,deck+apron/2,stepW+.104,.114,apron+.022,0xd8cdbb,'concrete',1.001);
  for(let j=0;j<count;j++){
   const y=.147+rise*(j+1),f=deck+.092+run*(count-j);
   floor(start,y,f-run/2,stepW,run+.009,blue?0x738393:0xe7dcca,'concrete');
   wall(start,y-rise,f,stepW,rise,0xc4baac)
  }
  const rails=wide||deep?chalk:coal;
  for(const t of [-1,1]){
   const b=start+t*stepW/2;
   const p=(a,y)=>xyz(b,y,a);
   // Carry the cheek to the projecting edge of each tread.
   const lip=deck+.092+run;
   quad(p(deck+.073,.128),p(lip,.128),p(lip,f0+.023),p(deck+.073,f0+.023),0xbdbbb0);
   quad(p(lip,.128),p(deck+1.036,.128),p(deck+1.036,.159+rise),p(lip,f0+.023),0xbdbbb0);
   const u=deck+.069,v=deck+1.005;
   quad(p(u,f0+.861),p(u,f0+.929),p(v,1.191),p(v,1.122),rails);
   box(b,.139,v,.049,1.025,.048,rails)
  }
 }
 for(const s of [-1,1]){
  const u=porchX+s*(pw/2-.054);
  box(u,f0,deck,.136,porchTop-f0,.136,chalk);
  for(let y of [f0+.639,porchTop-.273])box(u,y,deck,.228,.148,.232,chalk);
  box(u,f0,deck,.222,.583,.225,chalk);
  if(side>0&&index<3||deep){
   for(let y of [f0+.89,porchTop-.609]){
    h.pole(u,y,deck,.081,.117,chalk,.126,6);
    h.pole(u,y+.117,deck,.126,.153,chalk,.081,6)
   }
   for(const t of [-1,1])rake(u,porchTop-.571,u+t*.354,porchTop-.048,deck+.029,.061,chalk)
  }
 }
 if(deep)for(const k of [-1,1]){
  const u=porchX+k*pw*.217;
  box(u,f0,deck,.136,porchTop-f0,.136,chalk);
  box(u,f0,deck,.223,.83,.217,chalk);
  box(u,porchTop-.284,deck,.231,.177,.232,chalk);
  for(let y of [f0+.131,f0+.899])box(porchX+k*(pw/2-.038),y,deck/2,.064,.073,deck,chalk);
  const p=(v,y)=>xyz(porchX+k*(pw/2-.054),y,v);
  for(let j=0;j<10;j++){
   const v=j*deck/10+.058;
   quad(p(v,f0+.15),p(v+.048,f0+.15),p(v+.048,f0+.913),p(v,f0+.913),chalk)
  }
 }
 const rail=(start,end,low,H)=>{
  for(let y of [low,low+H])wall((start+end)/2,y,deck+.046,end-start,.068,chalk);
  const n=Math.ceil((end-start)/.16);
  for(let i=0;i<n;i++)wall(start+(i+.5)*(end-start)/n,low,deck+.042,.046,H,chalk)
 };
 rail(porchX-pw/2,porchX+pw/2,porchTop-.33,.296);
 if(pair&&wide)rail(porchX-pw/2+1.229,porchX+pw/2-1.229,f0+.115,.794);
 else for(const s of [-1,1]){
  const l=pair?1.25:.683,r=pw/2-.066;
  rail(porchX+(s<0?-r:l),porchX+(s<0?-l:r),f0+.115,.794)
 }
 // Side walls are visible through the narrow gaps between the houses.
 for(const s of [-1,1]){
  frame(s*w/2,-d/2,s*PI/2);
  for(const j of [-1,0,1])for(const y of [sill,f2+.505])smallSash(j*d*.293,y,.801,1.592,.029,2)
 }
 // These service elevations show from the long parking aisle. The low
 // return roofs are visible in the height grid, the openings are estimates.
 frame(0,-d,PI);
 const n=pair?4:3,doorIndex=pair?1:2;
 const rearRoof=side>0&&index>2;
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5);
  smallSash(u,f2+.446,.887,1.481,.028,2);
  if(rearRoof&&(i===1||i===2))continue;
  if(i!==doorIndex){
   smallSash(u,sill,.913,1.459,.022,2);
   continue
  }
  wall(u,.401,.027,1.128,2.399,trim);
  wall(u,.413,.042,.977,2.314,coal);
  wall(u,1.327,.057,.724,1.214,0x768084,'lite');
  box(u,.024,.258,1.284,.392,.599,0xbdb5a5,'concrete')
 }
 if(rearRoof){
  const depth=1.168;
  box(0,.033,depth/2,w*.457,3.126,depth,siding,boards,1.407);
  box(0,3.158,depth/2,w*.462,.192,depth+.256,roofTone);
  smallSash(w*.117,1.077,.961,1.479,depth+.024,2);
  wall(-1.092,.289,depth+.025,1.13,2.374,chalk);
  wall(-1.092,.289,depth+.044,.996,2.299,0x725348);
  wall(-1.092,1.193,depth+.061,.754,1.192,0x737773,'lite');
  box(-1.092,.022,depth+.21,1.36,.269,.529,0xbcb5aa,'concrete')
 }
 for(const k of [-1,1])wall(k*(w/2-.071),f0,.025,.138,eave-f0,trim);
 if(side>0&&index<6){
  const u=w*.317;
  h.privet(-u,.071,.661,w*.243,.756+.236*(index%3),.832)
 }
 // Follow the sidewalk from each house's actual setback.
 frame();
 floor(0,.066,(setback-.031)/2,w+.286,setback+.069,0xa2af81,'grass',w/2.8,setback*.357);
 at()
}

export function bankHouses(h){
 const kit={...h,...houseFinish(h)};
 west.forEach((row,i)=>house(kit,1,row,i));
 east.forEach((row,i)=>house(kit,-1,row,i));
 bankDetails(kit);
 h.at()
}
