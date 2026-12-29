// Public terrace between 1 Palmer Square East and 76 Nassau Street.
// The count of the long stair is visible from the drive. The smaller
// flight is visible in R1457. The slope and landings are estimates.
// See evidence/nassau-middle.md for the junctions and dated views.
const {PI,cos,sin}=Math;
const paving=0xe1daca,stone=0xd7ccb8,marble=0xe3d8c3,iron=0x292928,
 white=0xf7f3e7,teak=0xb48a60,honey=0xcc9e68,oak=0xa77a53;
const street=.145,low=.631,high=1.437;
const west=-87.58,east=-71.594,landing=-32.556,south=-16.978;

export function bench(g,x,y,z,a){
 const {at,box,shadow,trunks}=g;
 at(x,z,a);
 for(const t of [-.826,.826]){
  box(t,y-.119,.208,.089,.808,.091,oak);
  box(t,y-.119,-.213,.093,1.112,.095,oak);
  box(t,y+.371,0,.092,.107,.559,teak);
  box(t,y+.661,0,.101,.075,.592,honey)
 }
 for(let i=0;i<5;i++){
  const t=(i-2)*.399;
  trunks.push([x+cos(a)*t,z-sin(a)*t,.319]);
  box(0,y+.462,-.208+i*.108,1.68,.056,.097,i%2?teak:honey)
 }
 box(0,y+.567,-.217,1.674,.083,.076,teak);
 box(0,y+.939,-.217,1.806,.104,.121,honey);
 for(let i=-7;i<=7;i++)box(i*.096,y+.639,-.221,.047,.325,.036,teak);
 if(y<.19)shadow(0,.16,0,2.582,1.322);
 at()
}

function promenade({quad,floor,steps,walks}){
 // A level bay between the two slopes lets the shorter stair land
 // without a half-step at either end. Stitch the joints explicitly,
 // including the edge behind the angled kiosk.
 const rect=(l,r,n,s,a,b,c,k='base',u=1,v=1)=>{
  quad([l,a,s],[r,a,s],[r,b,n],[l,b,n],c,k,u,v)
 };
 const strips=(s,n,b,t,count)=>{
  for(let i=0;i<count;i++){
   const start=s+(n-s)*i/count,end=s+(n-s)*(i+1)/count;
   const a=b+(t-b)*i/count,c=b+(t-b)*(i+1)/count;
   rect(west,east,end,start,a,c,paving,'concrete',9.995,(start-end)/1.632);
   if(i%2===0)rect(west,east,start-.016,start,a+.006,a+.006,0xb6b1a5)
  }
  for(let i=1;i<10;i++){
   const x=west+(east-west)*i/10;
   rect(x-.008,x+.008,n,s,b+.004,t+.004,0xbcb5a7)
  }
 };
 strips(south,-22.4,.157,low,6);
 strips(-22.4,-24.533,low,low,2);
 strips(-24.533,landing,low,high,10);
 strips(landing,-37.5,high,high,6);
 steps.push([west-.013,-37.508,east+.017,south+.014,1.44,.092]);
 walks.push([west+.064,-36.892,east-.563,-13.172],
  [-91.284,-22.271,west+.224,-13.172]);
 // The landing sits behind a stone base on its north edge and
 // meets the bank's high sill on the east, with no hidden gap.
 floor(-86.589,.156,-15.02,8.136,3.922,paving,'concrete',5,2.4)
}

function flight(g,left,north,south,count,rise,step,full){
 const {box,quad,pole,walks,trunks,steps}=g;
 const right=left+count*step,ctr=(north+south)/2,height=street+count*rise;
 for(let i=0;i<count;i++){
  const x=left+(i+.5)*step;
  box(x,street-.024,ctr,step,.024+rise*(i+1),south-north,paving,'concrete',1.987);
  // Shadow under the nosing remains legible when looking down the stairs.
  box(x-step*.499,street+(i+1)*rise-.052,ctr,.017,.024,south-north-.029,0x867a6d)
 }
 if(!full)box((right+west)/2,street-.021,ctr,west-right,height-street+.021,south-north,paving,'concrete',1.793);
 const bands=full?[north+.087,ctr,south-.087]:[north+.096,south-.096];
 for(const z of bands){
  const start=left+.125,end=right-.048;
  const bars=full?3:2;
  for(let i=0;i<bars;i++){
   const t=i/(bars-1);
   // Each upright starts just inside its own tread.
   pole(start+(end-start)*t,street+(height-street)*t-.019,z,.026,.974,iron)
  }
  const rail=(x,y,u,v)=>{
   const r=.027;
   quad([x,y-r,z+r],[u,v-r,z+r],[u,v+r,z+r],[x,y+r,z+r],iron);
   quad([x,y-r,z-r],[u,v-r,z-r],[u,v+r,z-r],[x,y+r,z-r],iron);
   quad([x,y+r,z-r],[x,y+r,z+r],[u,v+r,z+r],[u,v+r,z-r],iron)
  };
  rail(start,street+.947,end,height+.947);
  // Return the tube into each end post.
  for(const [x,y,d] of [[start,street+.947,-1],[end,height+.947,1]]){
   rail(x,y,x+.086*d,y-.049);
   rail(x+.086*d,y-.049,x+.086*d,y-.144);
   rail(x+.086*d,y-.144,x,y-.194)
  }
  for(let j=0;j<=count;j++)trunks.push([left+j*step,z,.043]);
  if(!full){
   rail(end,height+.947,west,height+.947);
   pole(west,height-.021,z,.026,.977,iron);
   for(let x=right;x<=west+.126;x+=.325)trunks.push([x,z,.045])
  }
 }
 walks.push([-91.274,north+.069,west+.429,south-.069]);
 steps.push([left-.054,north-.021,west+.016,south+.021,height+.002])
}

// The dark blade hangs just over the terrace. The old generic display
// band cut through the doors at eye height when seen from the steps.
function entry(g){
 const {at,box,wall,quad,xyz,title,interior,directory}=g;
 const x=-85.092;
 at(0,-37.5);
 const left=-90.498,right=-71.619;
 box((left+right)/2,high-.024,.038,right-left,5.161,.095,iron);
 const posts=[left+.19,-87.864,-82.302,-78.323,-74.796,right-.187];
 const glass=(u,y,w,h,i,f=.129)=>{
  wall(u,y,f,w,h,0xf2e8d8,interior(1,i%3));
  wall(u,y,f+.014,w,h,0x85a4af,'west pane')
 };
 for(let i=1;i<posts.length;i++){
  const l=posts[i-1],r=posts[i],w=r-l-.211,u=(l+r)/2;
  const n=i===2?4:3;
  wall(u,4.447,.129,w,1.997,0x6a777c,'lite');
  wall(u,4.447,.143,w,1.997,0xa1bac6,'west pane');
  for(let j=1;j<n;j++)box(u+w*(j/n-.5),4.428,.177,.041,2.058,.071,iron);
  box(u,5.907,.166,w,.044,.076,iron);
  if(i===2)continue;
  box(u,high,.166,w,.317,.148,iron);
  for(let j=0;j<n;j++){
   const a=u+w*((j+.5)/n-.5);
   glass(a,high+.28,w/n-.043,2.357,j);
   box(a-w/(2*n),high+.176,.166,.045,2.487,.104,iron)
  }
  box(u,3.611,.172,w,.057,.133,iron)
 }
 for(const p of posts){
  box(p,high-.015,.165,.264,5.15,.28,stone);
  box(p,high-.015,.191,.317,.338,.351,marble)
 }
 for(const y of [4.095,6.448])box((left+right)/2,y,.161,right-left,.216,.379,stone);
 const w=5.37;
 box(x,high,.124,w,.114,.227,marble);
 for(const d of [-1,1]){
  glass(x+d*1.88,high+.216,1.481,2.431,1);
  box(x+d*1.888,high+.127,.183,1.522,.171,.111,white);
  box(x+d*1.888,3.563,.178,1.506,.072,.119,white);
  box(x+d*1.109,high+.025,.202,.135,2.749,.169,white);
  box(x+d*1.109,high+1.94,.31,.13,.28,.12,iron);
  wall(x+d*1.109,high+1.975,.375,.08,.19,0xffe4b3);
  const u=x+d*.52;
  wall(u,high+.097,.109,1.013,2.431,0x777a6c,'glazing');
  wall(u,high+.097,.124,1.013,2.431,0x84a6a7,'west pane');
  for(const a of [-.487,0,.487])box(u+a,high+.09,.168,a?.069:.035,2.036,.114,white);
  for(const y of [1.732,2.345,2.961,3.563])box(u,y,.169,1.026,.039,.105,white);
  box(u,high+.058,.18,1.022,.284,.124,white);
  box(u,high+.065,.248,.92,.17,.022,0xc5a268,'brass');
  box(x+d*.176,high+.797,.289,.033,.519,.036,iron);
  for(const y of [2.281,2.706])box(x+d*.176,y,.249,.037,.035,.099,iron)
 }
 box(x,3.561,.19,2.213,.097,.127,white);
 box(x,3.645,.169,.074,.477,.095,white);
 // Straight black fabric hood with a short valance.
 const e=w/2+.173;
 quad(xyz(x-e,4.127,1.063),xyz(x+e,4.127,1.063),xyz(x+e,4.544,.109),xyz(x-e,4.544,.109),iron);
 box(x,3.969,1.053,e*2,.177,.038,iron);
 for(const d of [-1,1]){
  const u=x+e*d;
  quad(xyz(u,4.034,.127),xyz(u,4.034,1.056),xyz(u,4.13,1.056),xyz(u,4.546,.127),iron)
 }
 for(const dir of [1,-1]){
  at(-87.857,-36.878,dir*PI/2);
  if(dir===1){
   box(0,3.424,0,1.066,.464,.102,iron);
   for(const u of [-.391,.388])box(u,3.87,0,.03,.325,.032,iron)
  }
  title('J.CREW',0,3.455,.064,1.039,.399,'#211e1d','#faf6ed',500,'Georgia')
 }
 directory.push({name:'J.CREW',x,z:-37.314,nx:0,nz:1,width:w,view:[-81.373,-29.638,.451,.072]});
 at()
}

function garden(g){
 const {box,pole,solids,tree,plant,trunks}=g;
 box(-89.011,.14,-28.745,2.899,1.264,8.431,0xbcae97,'stucco',1.91);
 box(-89.011,1.378,-28.745,3.018,.139,8.52,marble);
 box(-89.011,1.515,-28.745,2.642,.037,8.241,0x624931);
 solids.push([-90.414,-32.907,-87.638,-24.588]);
 // Preserve the sequence used by the existing drive planting.
 tree(-88.179,-27.576,9.832,.975);
 tree(-82.753,-23.757,10.29,1.087);
 for(let i=0;i<11;i++)plant(-89.61,-24.936-.747*i,1.83,.511,0x8ca264,8);
 for(let j=0;j<21;j++){
  const x=j%2?-88.264:-88.975,z=-25.094-.354*j;
  plant(x,z,1.798+.103*cos(4*j),.552,j%3?0x819457:0xb1b071,9)
 }
 // The canopy sample in town.trees falls on the lower incline.
 // Keep the frame horizontal and let its lower edge meet the slope.
 for(const [x,z,y] of [[-82.753,-23.757,low],[-75.94,-18.76,.373]]){
  box(x,y-.122,z,1.247,.312,1.247,teak);
  box(x,y+.179,z,1.116,.021,1.115,0x57442e);
  trunks.push([x,z,.738]);
  for(let j=0;j<14;j++){
   const a=j*PI/7,u=x+cos(a)*.436,v=z+sin(a)*.436;
   pole(u,y+.199,v,.086,.172+.071*cos(a*7),j%2?0x576239:0x738352,.141,5);
   pole(u,y+.381+.072*cos(a*7),v,.063,.083,j%3?0xefe3da:0xba655d,.036,5)
  }
 }
 bench(g,-86.897,1.066,-28.811,PI/2);
 bench(g,-72.439,1.024,-28.451,-PI/2)
}

export function palmerCourt(g){
 g.at();
 promenade(g);
 // A continuous apron joins the original pavement on the west.
 g.walks.push([-91.273,-37.283,-90.466,-13.209]);
 flight(g,-90.284,-37.287,-32.961,8,(high-street)/8,.338,true);
 flight(g,-90.226,-24.533,-22.4,3,(low-street)/3,.358,false);
 garden(g);
 entry(g)
}
