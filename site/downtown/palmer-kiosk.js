// Newsstand on the Nassau corner of Palmer Square East.
// F1437 shows the clipped display, two benches, copper-coloured seams
// and small paired snow guards. East glazing follows the older panorama.
import {bench} from './palmer-court.js';
const {PI,cos,sin,abs,hypot,atan2}=Math;
const cream=0xf7f2e5,white=0xfffbf5,joint=0xd8d2c1,ink=0x282825;
const cx=-84.622,cz=-18.782,angle=-.068;

function point(u,v){
 return [cx+cos(angle)*u+sin(angle)*v,cz-sin(angle)*u+cos(angle)*v]
}

// Original notices, with no claim about specific events or stock.
function notices({canvas,box,quad,xyz}){
 const key=canvas('Palmer kiosk notices',768,512,c=>{
  function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function type(x,y,w,text,font,col){
   c.textAlign='center';c.fillStyle=col;c.font=font;
   c.fillText(text,x,y,w)
  }
  const paper='#f6f1df',green='#495850';
  fill(0,0,768,512,paper);
  fill(4,4,182,502,green);
  type(95,68,161,'Kiosk','51px Georgia',paper);
  fill(27,102,136,2,'#e2d3a9');
  for(let j=0;j<7;j++){
   const w=86+31*Math.cos(j*2.4);
   fill(95-w/2,133+34*j,w,7,'#bdbeaf')
  }
  fill(12,383,166,108,paper);
  type(96,423,153,'Palmer','34px Georgia',green);
  type(96,459,153,'Square','34px Georgia',green);
  // Central case with a triptych of the green at different times of day.
  type(382,56,336,'Palmer Square','53px Georgia',green);
  for(let j=0;j<3;j++){
   const x=202+123*j;
   fill(x,77,115,134,['#75a3b5','#6186ac','#bd886a'][j]);
   fill(x,145,115,66,'#5a704b');
   for(let i=0;i<4;i++){
    fill(x+i*25+14,141,4,45,'#442c20');
    c.fillStyle=['#386040','#735446','#425533'][i%3];
    c.beginPath();c.arc(x+17+25*i,141-i*4,16,0,2*PI);c.fill()
   }
   fill(x,193,115,18,'#283931');
   for(let i=0;i<6;i++)fill(x,222+i*8,94+13*Math.sin(i+j),3,'#867660')
  }
  // Three shallow shelves and a mixture of spines and covers.
  fill(194,278,382,233,'#514a3b');
  for(let j=0;j<3;j++){
   for(let i=0;i<8;i++){
    const x=201+i*46,y=289+73*j;
    const bg=['#ddb884','#4d7283','#cc7352','#b59389','#959f8d','#e2d8ba'][(5*j+7*i)%6];
    fill(x,y+i%3*5,40,58,bg);
    fill(x+4,y+12+i%3*5,31,7,paper);fill(x+5,y+27+i%3*5,28,22,'#34463e')
   }
   fill(194,350+73*j,382,8,'#a8875b')
  }
  fill(578,0,190,515,'#e3b66c');
  type(674,169,161,'THE','28px Georgia',green);
  type(674,218,162,'KIOSK','54px Georgia',green);
  fill(606,254,133,2,paper);
  type(673,313,154,'Palmer','41px Georgia',green);
  type(673,356,154,'Square','41px Georgia',green)
 });
 return (x,y,w,h,t,f=.137)=>{
  const [u,v,r,s]=[[1,1,189,511],[195,1,575,276],[195,281,575,511],[579,1,767,511]][t];
  box(x,y-.058,f-.062,w+.118,h+.116,.105,joint);
  box(x,y-.038,f-.038,w+.077,h+.077,.068,white);
  const l=x-w/2,a=l+w;
  quad(xyz(l,y,f),xyz(a,y,f),xyz(a,y+h,f),xyz(l,y+h,f),0xffffff,key,1,1,1,
   [u/768,1-s/512,r/768,1-s/512,r/768,1-v/512,u/768,1-v/512])
 }
}

function stands(g){
 const {at,box,title,wall}=g;
 const notice=notices(g);
 const cut=[[-.847,3.061],[3.027,3.061],[3.027,-3.061],[-3.027,-3.061],[-3.027,.881]];
 for(let i=0;i<cut.length;i++){
  const [x,z]=cut[i],[u,v]=cut[(i+1)%cut.length],width=hypot(x-u,z-v),w=width/2;
  at(...point((x+u)*.5,(z+v)*.5),angle-atan2(v-z,u-x));
  box(0,.014,-.113,width,3.453,.238,cream);
  for(const y of [.241,.986,1.058,3.004])box(0,y,.026,width+.045,.068,.107,white);
  // Shallow panels and flush square pilasters around the display.
  for(const s of [-1,1]){
   box(s*(w-.111),.144,.033,.207,2.967,.142,white);
   box(s*(w-.111),.147,.073,.247,.202,.132,joint)
  }
  const count=Math.floor(width);
  for(let j=0;j<count;j++)wall(((j+.5)/count-.5)*(width-.489),.348,.013,(width-.489)/count-.074,.549,0xefe9d9);
  if(i===0)notice(.315,1.337,.563,1.47,0);
  if(i===3)notice(.097,1.344,.58,1.463,3);
  if(i===4){
   for(const d of [-1,1])notice(d*.946,1.324,.484,1.498,0);
   notice(0,1.539,1.102,.853,1);
   box(0,1.374,.135,1.298,.076,.192,white)
  }
  if(i===1){
   box(-.686,1.029,.067,3.97,1.883,.085,ink);
   for(const u of [-1.613,.241]){
    notice(u,1.147,1.801,1.335,2,.219);
    wall(u,1.136,.23,1.801,1.35,0xa8bac0,'west pane');
    wall(u,2.547,.168,1.8,.279,0xbad1cf,'lite')
   }
   box(-.685,.976,.19,4.087,.113,.396,joint);
   box(1.992,.621,.071,1.233,2.313,.101,joint);
   wall(1.992,.692,.131,1.079,2.157,0x414141,'glazing');
   box(1.992,.70,.138,.98,.17,.022,0xc29e62,'brass');
   box(2.38,1.46,.16,.04,.34,.055,0xc8a468,'brass');
   // Narrow stone threshold bridges the sloping apron.
   box(1.992,.371,.139,1.242,.322,.226,joint);
   box(1.992,.654,.157,1.267,.045,.281,cream)
  }
  if(i===2){
   for(const d of [-1,1])notice(d*1.956,1.465,.532,1.354,0);
   notice(0,1.49,1.551,1.229,1)
  }
 }
 // The projecting roof and dark fascias keep the original square outline.
 for(let i=0;i<4;i++){
  const v=i%2?3.05:3.087;
  at(cx,cz,angle+i*PI/2);
  box(0,3.088,v,5.992,.319,.222,ink);
  title('Palmer Square',0,3.098,v+.118,2.879,.298,'#232321','#f8f2e8',500,'Georgia')
 }
}

function copperRoof({at,box,xyz,quad}){
 at(cx,cz,angle);
 box(0,3.052,0,6.187,.428,6.197,cream);
 box(0,3.404,0,6.569,.133,6.636,white);
 box(0,3.496,0,6.786,.097,6.846,0xcbbaa1);
 box(0,3.579,0,6.878,.066,6.938,0x906040);
 for(let i=0;i<4;i++){
  at(cx,cz,angle+PI/2*i);
  const w=i%2?3.47:3.44,d=i%2?3.44:3.47;
  const point=(x,t,h=0)=>xyz(x,3.644+t*2.394+h,d*(1-t));
  const a=point(0,1),l=point(-w,0),r=point(w,0);
  quad(l,r,a,a,[0xcf8654,0xb37954,0xc28050,0xd58957][i]);
  // Each standing seam terminates at its intersection with the hip.
  const seam=0x7b4d34;
  for(let j=-8;j<=8;j++){
   const x=j*w/9,tip=1-abs(x)/w;
   quad(point(x-.014,0,.018),point(x+.014,0,.018),point(x+.014,tip,.018),point(x-.014,tip,.018),seam);
   quad(point(x,0),point(x,0,.041),point(x,tip,.041),point(x,tip),0xb6784d)
  }
  quad(point(-w,0,.014),point(-w+.049,0,.014),point(.049,1,.014),point(0,1,.014),seam);
  for(let j=-8;j<8;j++){
   const x=(j+.5)*w/9;
   for(const t of [.061,.111]){
    const v=point(x,t,.006);
    quad(v,v,point(x+.046,t,.101),point(x-.046,t,.101),0x653e31);
    quad(point(x-.046,t,.101),point(x+.046,t,.101),point(x+.028,t+.014,.068),point(x-.028,t+.014,.068),0xae734a)
   }
  }
 }
 box(0,6.009,0,.137,.097,.137,0x86573d);
 box(0,6.10,0,.09,.11,.09,0xc8804e);
 box(0,6.20,0,.038,.14,.038,0x86573d)
}

export function palmerKiosk(g){
 const {at,level,solids,directory}=g;
 level(cx,-15.72,()=>{
  stands(g);
  copperRoof(g)
 });
 const front=point(1.142,3.731),corner=point(-2.381,2.41);
 bench(g,front[0],.151,front[1],angle);
 bench(g,corner[0],.156,corner[1],angle-PI/4);
 // Three rectangles preserve the walk along the clipped corner.
 solids.push([-87.675,-22.037,-81.535,-17.926],[-86.793,-17.938,-81.827,-16.759],
  [-85.678,-16.789,-81.859,-15.656]);
 directory.push({name:'The Kiosk',address:'1 Palmer Square',x:-83.67,z:-15.646,nx:0,nz:1,
  width:3.945,view:[-89.021,-10.875,-.603,.071]});
 at()
}
