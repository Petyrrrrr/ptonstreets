// Paul Robeson Center for the Arts at 102 Witherspoon. See the June 2026
// views in evidence/sections/arts.json. Here s increases north along -Z.
const {PI,cos,sin}=Math;
const red=0x993f35,brick=0xf3b699,cap=0x99523e,metal=0x42434b,
 stone=0xb8b9b7,rail=0xc7c6bc,glass=0x8ca7af,cream=0xf5f1dc;
const landing=.859,ground=.157;
const sides=[-1,1];

// Flat concrete tops are registered explicitly. The terrain index ignores
// all other high surfaces, in particular the walls around the planting.
function terrace(g,l,a,r,b,y){
 g.at();
 g.box((l+r)/2,.018,-(a+b)/2,r-l,y-.018,b-a,stone,'concrete',2.31);
 g.steps.push([l,-b,r,-a,y+.001]);
 g.walks.push([l,-b,r,-a])
}

function steps(g,end,s,width,count,y){
 const run=.369,edge=end+count*run;
 for(let i=0;i<count;i++){
  const x=edge-run*i,h=ground+(y-ground)*(i+1)/count;
  terrace(g,x-run,s-width/2,x,s+width/2,h);
  g.floor(x-.034,h+.003,-s,.068,width,0x949595);
  // Crisp dark tactile step-nosing reveal along each riser face
  g.box(x-.005,h-.032,-s,.016,.028,width-.04,0x5a5d5b)
 }
 // Square steel stems, pitched top & mid rails and level returns on both ends.
 for(const d of sides){
  const z=-s+d*(width/2-.09);
  const rise=y-ground;
  for(const x of [end-.443,end,edge,edge+.196]){
   g.box(x,x<=end?y:ground,z,.042,.86,.042,0x8d5943);
   g.box(x,x<=end?y:ground,z,.09,.028,.09,0x52362a)
  }
  const line=(x,a,u,b,off=.858,thick=.024)=>{
   const pt=(k,h,t)=>[k,h+off,z+t];
   for(const side of sides){
    const t=thick*side;
    g.quad(pt(x,a,t),pt(u,b,t),pt(u,b+thick*2,t),pt(x,a+thick*2,t),rail);
    const h=thick+t;
    g.quad(pt(x,a+h,-thick),pt(u,b+h,-thick),pt(u,b+h,thick),pt(x,a+h,thick),rail)
   }
  };
  for(const [off,th] of [[.858,.024],[.47,.014]]){
   line(edge+.196,ground,edge,ground,off,th);
   line(edge,ground,end,ground+rise,off,th);
   line(end,y,end-.443,y,off,th)
  }
  g.solids.push([end-.44,z-.021,edge+.197,z+.021])
 }
}

function bed(g,l,a,r,b,y=1.021){
 const u=(l+r)/2,v=-(a+b)/2;
 g.at();
 g.box(u,.027,v,r-l,y-.027,b-a,brick,'redbrick',2.171);
 g.box(u,.027,v,r-l+.03,.11,b-a+.03,0x826252);
 g.box(u,y,v,r-l+.075,.075,b-a+.075,cap);
 g.box(u,y+.072,v,r-l+.04,.022,b-a+.04,0xb56950);
 g.floor(u,y+.078,v,r-l-.303,b-a-.303,0x443932);
 g.solids.push([l,-b,r,-a])
}

function entrance(g){
 const {at,box,wall,pole,floor,text,xyz,quad}=g;
 // Glazed cobalt-indigo masonry wrapping the rotunda with subtle sheen variation.
 const glaze=g.canvas('Arts blue brick',384,384,(c,w,h)=>{
  c.fillStyle='#6d7079';c.fillRect(0,0,w,h);
  for(let i=0;i<32;i++)for(let j=-1;j<11;j++){
   const k=(i+j*11+13)%7;
   c.fillStyle='rgb('+(24+k*3)+','+(45+k*3)+','+(74+k*4)+')';
   c.fillRect(j*38.4+i%2*19.2,12*i,37.1,10.8);
   c.fillStyle='rgba(175,205,235,'+(0.05+(k%3)*0.035)+')';
   c.fillRect(j*38.4+i%2*19.2+1,12*i+1,35.1,2.6)
  }
 });
 const cx=-9.583,cs=291.595,r=3.55,rot=.812;
 // The back of the cylinder intersects the two brick blocks.
 const bays=32,delta=2*PI/bays,w=2*r*sin(delta/2),z=r*cos(delta/2);
 for(let i=-16;i<16;i++){
  const a=rot+i*delta;
  at(cx,-cs,a);
  if(i<-2||i>2){
   wall(0,.036,z,w+.006,10.13,0xffffff,glaze,w/2.096,4.837);
   box(0,.036,z+.02,w+.01,.18,.06,0x585c62)
  }else{
   wall(0,.858,z,w+.008,9.292,red);
   wall(0,1.267,z+.013,w-.048,2.809,0x2c3b40,'lite');
   // Warm interior atrium ceiling bands & gallery glow behind the curved glass
   wall(0,3.62,z+.016,w-.08,.22,0xf0ddb0);
   for(let j=0;j<4;j++){
    wall(0,4.131+j*1.492,z+.022,w-.059,1.431,j%2?0x849aa3:glass,'lite');
    if(j===1||j===3)wall(0,4.131+j*1.492+1.16,z+.026,w-.12,.14,0xefe0ba)
   }
   for(const h of [3.175,4.021,5.587,7.079,8.571])box(0,h,z+.044,w,.068,.085,red);
   box(-w/2,.841,z+.048,.078,9.286,.092,red)
  }
  box(0,10.115,z+.02,w+.065,.155,.11,metal);
  box(0,10.26,z+.04,w+.07,.04,.13,0x7d838a);
  quad(xyz(0,10.156,0),xyz(-w/2,10.156,z),xyz(w/2,10.156,z),xyz(0,10.156,0),metal)
 }
 // Inscribed strips give the curved wall the same clearance as
 // an ordinary facade, including the outside edges of the door leaves.
 for(let j=-5;j<=5;j++){
  const a=j*r/5.5,u=Math.sqrt(r*r-a*a);
  g.solids.push([cx-u,-cs+a-r/11,cx+u,-cs+a+r/11])
 }
 at(cx,-cs,rot);
 // Crisp aluminum threshold & flanking vertical architectural entry sconces
 box(0,.858,3.63,2.08,.045,.26,0x8e9296);
 for(const d of sides){
  const x=d*.47;
  box(x,.86,3.581,.936,2.499,.127,red);
  wall(x,1.132,3.651,.762,2.104,0x384240,'lite',1,1,.7);
  box(x,.88,3.662,.82,.22,.02,0xa2a6a8);
  box(x,1.901,3.672,.766,.061,.03,red);
  box(.134*d,1.56,3.73,.028,.742,.042,rail);
  for(const y of [1.639,2.238])box(.134*d,y,3.697,.03,.035,.108,rail);
  // Flanking brushed-steel entry wall sconces on the rotunda piers
  box(d*1.12,2.15,3.63,.11,.46,.12,metal);
  wall(d*1.12,2.21,3.695,.075,.34,0xfff0cc)
 }
 box(0,3.38,3.61,.74,.34,.06,0x2c3035);
 text('102',0,3.431,3.655,.546,.241);
 floor(0,landing+.007,4.219,2.23,.938,0x393b38);
 at(-5.79,-286.028,.543);
 // Sculpted flat canopy with metallic drip flashing, structural soffit beams & downlights
 box(0,10.436,-1.882,3.838,.274,4.486,metal);
 box(0,10.70,-1.882,3.92,.055,4.56,0x7e848c);
 box(0,10.421,-1.873,3.724,.058,4.316,0x615557);
 for(const rz of [-3.3,-1.9,-.5])box(0,10.38,rz,3.68,.06,.11,0x383a40);
 for(const [lx,lz] of [[-.85,-2.5],[.85,-2.5],[-.85,-1.1],[.85,-1.1]])
  floor(lx,10.415,lz,.22,-.22,0xfff1cc);
 // Red signature column with bolted steel base plate, collar and capital bracket
 pole(1.43,landing,.022,.23,.09,0x522520,.21,10);
 pole(1.43,landing+.09,.022,.148,9.52,red,.136,12);
 box(1.43,10.30,.022,.44,.16,.44,0x7c2f27);
 const [px,,pz]=xyz(1.43,0,.022);
 g.trunks.push([px,pz,.177]);
 // The entrance faces the intersection. The finder stands back along
 // Witherspoon to show the canopy and both approaches in the same view.
 at(-6.731,0,PI/2);
 g.addShop('Arts Council of Princeton','102 Witherspoon St',286.45,293.67)
}

function studio(g){
 const {at,box,wall,solids,sash}=g;
 function volume(l,a,r,b,h){
  at();box((l+r)/2,0,-(b+a)/2,r-l,h,b-a,brick,'redbrick',2.12);
  box((l+r)/2,h,-(b+a)/2,r-l+.157,.096,b-a+.164,metal);
  solids.push([l,-b,r,-a])
 }
 volume(-20.899,289.838,-12.611,311.724,9.948);
 volume(-13.03,294.708,-7.652,311.782,9.562);
 volume(-12.721,295.812,-4.787,302.579,9.816);
 volume(-9.027,302.579,-7.201,311.929,8.139);
 volume(-20.217,311.835,-9.543,328.694,7.694);
 volume(-27.86,323.816,-19.123,330.19,6.863);
 at(-9.543,0,PI/2);
 g.pitched(311.827,328.711,7.782,9.265,10.712,0x5e5d5a,
  {key:'asphalt',endKey:'redbrick',end:brick,over:.156});
 for(let i=0;i<6;i++){
  const s=313.319+i*2.437;
  sash(s,2.417,1.998,1.689,{frame:0x8a3b30,glass:0x243135,cols:4,rows:2,sill:0x9f6147});
  sash(s,1.144,1.636,.528,{frame:0x592821,cols:2,rows:1,blind:.69,sill:0x94543b})
 }
 at(-7.201,0,PI/2);
 for(let i=0;i<5;i++)sash(303.521+i*1.721,4.681,1.479,1.686,{frame:red,cols:3,rows:2});
 wall(308.094,.919,.054,7.526,3.296,0x29363a,'lite');
 for(let i=0;i<7;i++)box(304.31+i*1.26,.853,.084,.116,3.46,.141,red);
 box(308.08,3.089,.124,7.643,.111,.091,red);
 box(308.08,4.236,.264,7.929,.292,.814,0x68342f);
 at(-4.787,0,PI/2);
 box(299.163,5.692,.099,6.927,.159,.442,0x9d3a34);
 // Wide outer piers and five rows of narrow lights. Glazing continues
 // around the short return beside the blue rotunda.
 function glassWall(start,end,n){
  const width=(end-start)/n;
  wall((start+end)/2,5.821,.063,end-start,3.991,glass,'lite');
  for(let i=0;i<=n;i++){
   box(start+i*width,5.842,.092,i%2?.053:.169,3.992,.189,red);
   if(i<n)wall(start+(i+.5)*width,5.844,.082,width-.119,3.979,
    i%3?0x9eacae:0x849ba3,'lite',1,1,.711)
  }
  for(let j=1;j<=5;j++)box((start+end)/2,5.812+.776*j,.117,end-start,.065,.067,red)
 }
 glassWall(295.879,302.521,8);
 box(299.164,9.823,-.872,7.271,.281,3.73,metal);
 box(299.164,10.09,-.872,7.35,.055,3.82,0x7d838a);
 // Exhibition banners with steel hanging rods, standoffs and gallery spotlights.
 for(let i=0;i<3;i++){
  const s=297.842+1.282*i;
  box(s,2.636,.053,.939,2.313,.081,0x533f35);
  for(const by of [2.61,4.96])box(s,by,.095,1.06,.042,.07,metal);
  // Gallery gooseneck spotlight above each exhibition banner
  box(s,5.16,.18,.045,.045,.34,metal);
  g.pole(s,5.08,.34,.08,.09,metal,.035,7);
  g.floor(s,5.075,.34,.09,-.09,0xfff2cf);
  wall(s,2.667,.102,.879,2.253,[0xd3aa90,0x243451,0xd1c9af][i]);
  for(let j=0;j<5;j++){
   const x=s+.159*cos(2*j+.4*i),y=2.726+j*.361;
   g.stroke(x-.22,y,x+.156,y+.412,.111+j*.002,.362,
    [0x8e333a,0x92a354,0xe0ba69,0x455379,0xe4ddc9][(j+2*i)%5])
  }
 }
 at(-4.787,-295.812);
 glassWall(-2.56,-.024,4);
 box(-1.288,5.692,.069,2.754,.159,.298,red);
 box(-2.17,.82,.069,1.479,2.466,.136,red);
 box(-2.17,3.28,.16,1.66,.12,.38,metal);
 wall(-2.17,1.081,.154,1.272,2.083,0x373531,'lite');
 box(-1.66,1.82,.18,.035,.52,.06,rail);
 box(-1.25,2.28,.11,.10,.34,.10,metal);
 wall(-1.25,2.34,.165,.065,.22,0xfff0cc);
 at(-20.895,-289.839);
 for(let i=0;i<3;i++){
  const x=1.35+i*2.481;
  sash(x,4.986,1.914,2.084,{frame:red,cols:3,rows:3});
  sash(x,1.675,1.899,1.915,{frame:red,cols:3,rows:3})
 }
 at()
}

function forecourt(g){
 const {at,quad,box,pole,floor,text,solids,plant,tree}=g;
 function paving(l,a,r,b){
  const path=[[l,ground,-a],[r,ground,-a],[r,ground,-b],[l,ground,-b]];
  quad(...path,0xe8e7e5,'Witherspoon setts',1,1,1,path.flatMap(([x,,z])=>[x/2.58,z/2.58]));
  g.walks.push([l,-b,r,-a])
 }
 paving(-11.228,275.123,3.838,285.986);
 paving(-3.56,285.986,3.945,297.75);
 paving(-1.334,297.75,4.288,313.873);
 at();
 floor(2.052,ground,-323.973,4.725,20.2,0xe7dfcf,'concrete',2.625,10.6);
 g.walks.push([-.309,-334.07,4.414,-313.873]);
 terrace(g,-12.81,285.819,-1.721,296.363,landing);
 terrace(g,-7.342,296.363,-1.721,311.619,landing);
 steps(g,-1.721,287.022,2.219,4,landing);
 steps(g,-1.721,294.173,2.202,4,landing);
 // The bow-front bed fills the space between the two stairs.
 const half=2.499,start=290.63;
 const point=(a,y,d)=>[-.338+.547*(1-a*a)+d,y,-start-a*half];
 const n=12;
 for(let i=0;i<n;i++){
  const a=2*i/n-1,b=2*(i+1)/n-1;
  const edge=(k,y)=>point(k,y,0);
  const back=(k,y)=>[-2.092,y,-start-k*half];
  quad(edge(a,.148),edge(b,.148),edge(b,.926),edge(a,.926),brick,'redbrick',.214,.394);
  quad(edge(a,.921),edge(b,.921),edge(b,.982),edge(a,.982),cap);
  quad(edge(a,.982),edge(b,.982),point(b,.982,-.255),point(a,.982,-.255),cap);
  quad(point(a,.952,-.239),point(b,.952,-.239),back(b,.952),back(a,.952),0x45342f);
  solids.push([-2.092,-start-b*half,edge((a+b)/2,0)[0],-start-a*half])
 }
 for(const d of sides){
  box(-1.224,.037,-start-d*(half-.124),1.879,.928,.253,brick,'redbrick',2.07);
  box(-1.224,.952,-start-d*(half-.124),1.937,.046,.287,cap)
 }
 box(-2.038,.097,-start,.19,.879,5.043,cap);
 for(let j=0;j<12;j++)plant(-1.292+.282*sin(j),-start+(j-5.5)*.366,1.03,.309,j%3?0x677950:0x7e955d,7);
 for(let j=0;j<6;j++)box(-1.12+.24*sin(j*1.7),1.18,-start+(j-2.5)*.68,.09,.09,.09,j%2?0xb886c4:0xf2e4c8);
 tree(-1.266,-290.368,6.047,.78);
 // The inscribed plinth and a simple bronze volume mark the southwest
 // corner. The sculpture and the exhibition panels are approximations.
 bed(g,-4.62,284.846,-1.933,285.874,.924);
 at();
 box(-3.158,.995,-285.366,.58,.08,.56,0xa89b8d);
 box(-3.158,1.075,-285.366,.486,1.01,.473,0xbeafa1,'concrete',.714);
 box(-2.91,1.52,-285.366,.024,.18,.26,0x4f3f30);
 pole(-3.158,2.085,-285.366,.178,.316,0x514b43,.236,10);
 pole(-3.158,2.40,-285.366,.231,.251,0x655949,.044,9);
 bed(g,-13.9,280.923,-5.63,284.842,.626);
 for(let i=0;i<22;i++)plant(-12.975+(i%11)*.635,-282.064-Math.floor(i/11)*1.894,1.039,.649,0x859551,8);
 tree(-7.956,-283.65,9.67,.89);
 at(-5.661,-282.673,.946);
 box(0,.915,0,2.63,1.76,.135,metal);
 box(0,.947,0,2.534,1.691,.15,0xa72e22);
 for(const [i,t] of ['ARTS','COUNCIL','OF PRINCETON'].entries())text(t,0,2.016-.397*i,.085,i===2?2.095:1.776,i===2?.294:.428);
 for(const d of sides){
  box(1.043*d,.67,0,.068,.341,.068,metal);
  pole(.68*d,.69,.32,.045,.12,metal,.038,7)
 }
 bed(g,-4.771,295.348,-.623,302.383,.929);
 bed(g,-5.512,302.44,-.705,310.492,.965);
 for(let j=0;j<20;j++){
  const s=296.098+j*.701;
  plant(-1.396-.273*sin(j),-s,1.343+.164*cos(j*1.1),.549,0xa0ac6b,8)
 }
 tree(-2.382,-301.289,7.624,.858);
 tree(-2.074,-305.007,8.939,.934);
 at()
}

function courtyard(g){
 const {at,box,solids,streetAsset,plant}=g;
 terrace(g,-9.78,311.549,-2.431,328.192,landing);
 steps(g,-2.431,311.941,2.513,5,landing);
 // The lower bed continues behind the pair of wood benches. Seats
 // on the gallery terrace face the courtyard.
 bed(g,-2.472,313.312,.014,326.54,.313);
 bed(g,-9.454,328.205,-2.459,329.176,landing);
 for(let i=0;i<9;i++)plant(-1.149,-314.089-i*1.408,.746,.512,0x869c60,8);
 for(const s of [318.307,324.981]){
  streetAsset('bench',.448,-s,PI/2,.647);
  solids.push([.074,-s-1.042,.71,-s+1.042])
 }
 for(const [s,x,h] of [[314.134,-1.031,8.977],[320.87,-1.392,9.211],[327.926,-1.52,9.553]]){
  g.tree(x,-s,h,.856)
 }
 for(const [s,x] of [[314.4,-4.44],[320.11,-4.826],[327.35,-6.232]]){
  at(x,-s,PI/2);
  g.pot(0,0,.434,{base:landing,foliage:0x749058,tub:0x626363})
 }
 at();
 for(const s of [317.499,323.157]){
  for(const d of sides){
   box(-4.352,landing,-s+d*.677,.481,.423,.069,metal);
   box(-4.534,landing,-s+d*.677,.056,.899,.059,metal)
  }
  for(let j=0;j<5;j++)box(-4.583+j*.107,1.27,-s,.094,.056,1.79,0x8e7d5f);
  for(let j=0;j<3;j++)box(-4.584,1.391+j*.124,-s,.054,.094,1.79,0x907f66);
  solids.push([-4.633,-s-.882,-4.126,-s+.882])
 }
 box(-3.465,landing,-326.678,.937,.245,.977,0x8d8275);
 for(let i=0;i<5;i++){
  at(-3.465,-326.678,i*.692);
  box(0,1.068+i*.22,0,.71,.239,.341,0x4f5147)
 }
 g.trunks.push([-3.465,-326.678,.413]);
 at()
}

export function artsCouncil(g){
 forecourt(g);
 studio(g);
 entrance(g);
 courtyard(g);
 g.lamp(2.192,-290.641);
 g.lamp(2.936,-321.929);
 g.lamp(3.212,-335.51);
 // The corresponding pair along the Princeton Cemetery fence.
 g.lamp(13.46,-310.15);
 g.lamp(13.4,-293.25);
 g.streetAsset('litter',3.117,-324.802);
 // Planted extension of the sidewalk at the mouth of Green Street.
 // The stalks use local coordinates. Leave the bin's frame before
 // drawing them at the same world positions as the foliage.
 g.at();
 const xy=(a,b)=>[a,.164,-b];
 g.quad(xy(2.925,323.421),xy(4.539,323.421),xy(4.535,332.698),xy(2.717,332.698),0x4c3e32);
 for(let i=0;i<15;i++){
  const x=3.589+.36*sin(i*2.1),s=325.845+.424*i;
  g.plant(x,-s,.422,.446,0x99aa78,7);
  for(let j=0;j<3;j++)g.pole(x+sin(j*2.4)*.171,.451,-s+.212*cos(j*2.4),.036,.268+.056*sin(i+j),0xab90ad,.006,4)
 }
 g.solids.push([2.83,-332.682,4.41,-325.557]);
 g.at()
}
