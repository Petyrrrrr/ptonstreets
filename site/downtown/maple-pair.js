// 71 and 73 Maple. The 2015 roof sample and the older outline predate
// the paired entrances seen from both June 2026 positions in maple-x-04.
// Keep the atlas footprint, bearing and collision slices of 488899399.
// Projecting bays, panel joints, depth of the roof decks and all private
// steps are estimates. The rear is largely hidden from the public street.
export function maplePair(h,e,lot){
 const [,X,Z,t,w,d]=lot,{at,box,wall,floor}=h;
 const ink=0x282c2c,steel=0xa4acaa,pale=0xe3d7c1,wood=0xc5aa92;
 const glass=0x36464c,glint=0x526266;
 const numbers=h.canvas('Maple pair numbers',256,128,c=>{
  c.fillStyle='#352e29';c.font='104px Arial';c.textAlign='center';c.textBaseline='middle';
  c.fillText('73',64,65,111);c.fillText('71',192,65,111)
 },'leaf');
 function light(x,y,z,w,h,split){
  wall(x,y,z,w,h,ink);
  wall(x,y+.045,z+.012,w-.09,h-.09,glass);
  wall(x-w*.317,y+.051,z+.013,.163*w,h-.102,glint);
  if(split)wall(x,y+.045,z+.018,.066,h-.09,ink);
  else wall(x,y+h*.35,z+.018,w-.09,.06,ink)
 }
 function panel(x,y,z,w,h){
  wall(x,y,z,w,h,0x494f4e);
  const n=Math.ceil(h/.966);
  for(let i=0;i<n;i++)wall(x,y+h*i/n+.013,z+.006,w-.027,h/n-.026,steel)
 }
 // Use the upper lip of the south drive for the floor datum. Setting
 // it at the center of the old lot puts one walk below the grass.
 h.level(X,Z+8,()=>{
  at(X,Z,t);
  // Maintain the original collision envelope even though the front has
  // two deep door reveals and the roof profile has changed.
  e.mass(w,d,6.48,steel,'stucco',0,2.43,.321);
  box(0,6.472,-d*.592,w-.44,2.599,d*.744,wood,e.lap,2.235);
  box(0,9.049,-d*.592,w-.27,.125,d*.757,ink);
  box(0,3.424,-d*.43,6.315,5.84,d*.89+.911,pale);
  box(0,-1.42,-d*.5,w,1.671,d,0x9b9a92);
  box(0,-1.32,.051,w-.092,2.125,.213,0xaca898);
  wall(0,.773,.183,6.322,2.809,wood,e.lap,1.893,1.386);
  box(0,.774,.509,.208,2.826,.753,pale);
  for(const s of [-1,1]){
   const x=s*2.147;
   // Gray side bays under open terrace rails.
   box(s*4.727,.616,.161,3.209,5.85,.866,steel);
   for(const [a,b] of [[3.174,3.844],[3.844,5.28],[5.28,6.322]])panel(s*(a+b)/2,.636,.602,b-a,5.813);
   for(const y of [.959,3.761])light(s*5.594,y,.629,.739,2.062,false);
   box(s*3.41,.58,.664,.071,5.651,.073,ink);
   box(s*3.41,6.031,.666,.226,.248,.145,ink);
   floor(s*4.72,6.493,-.212,3.244,1.73,0x656360);
   for(const u of [3.22,4.78,6.22])box(s*u,6.477,.559,.052,.78,.052,ink);
   for(let i=1;i<=4;i++)box(s*4.719,6.489+i*.185,.561,3.035,.03,.036,ink);
   box(s*6.23,6.478,-1.669,.052,.785,.052,ink);
   for(let i=1;i<=4;i++)box(s*6.23,6.49+i*.185,-.577,.042,.031,2.267,ink);
   // Very dark entrance glazing, narrow companion light, cream soffit.
   wall(x,.783,.223,1.088,2.36,ink);
   light(x,.942,.241,.839,2.043,false);
   box(x+s*.437,1.811,.266,.027,.227,.035,0xbb9a5c);
   light(s*.49,2.018,.214,.449,1.036,false);
   const n=(a,b)=>h.xyz(s*1.149+a,2.143+b,.236);
   h.quad(n(-.304,0),n(.304,0),n(.304,.554),n(-.304,.554),0xfaf5e7,numbers,1,1,1,
    [s<0?0:.5,0,s<0?.5:1,0,s<0?.5:1,1,s<0?0:.5,1]);
   // Low landings and four stepped treads. Keep all rails inside the lot.
   box(x,-1.056,.746,1.99,1.856,1.206,0xc2b7a4);
   for(let i=0;i<4;i++)box(x,-1.075,1.475+i*.283,1.989,1.736-.145*i,.296,0xd5cfc1);
   for(const side of [-1,1]){
    const u=x+side*.958;
    for(const [z,y] of [[.786,.785],[1.319,.785],[2.406,.216]])box(u,y,z,.049,.883,.049,ink);
    box(u,1.657,1.059,.048,.047,.596,ink);
    for(let j=0;j<5;j++){
     const top=1.657-j*.153;
     const q=(z,y)=>h.xyz(u,top-(z-1.319)*.527+y,z);
     h.quad(q(1.319,0),q(2.416,0),q(2.416,j?.015:.05),q(1.319,j?.015:.05),ink)
    }
   }
   // The existing terrain climbs toward number 71. Both short walks
   // turn out to their own drive, with more drop on the north side.
   // The edge of each landing is just below the last porch tread.
   box(x,-1.06,3.54,2.21,1.274,2.252,0xd3cbbc);
   const high=s>0,drop=high?.087:.936;
   const outer=high?7.222:6.992,steps=high?2:6;
   const width=(outer-4.726)/steps;
   box(s*3.986,-1.072,4.116,1.487,1.274,1.097,0xd3cbbc);
   for(let j=0;j<steps;j++){
    const y=.202-drop*(j+1)/steps;
    box(s*(4.726+(j+.5)*width),-1.086,4.116,width+.004,y+1.086,1.097,0xd3cbbc)
   }
   const rail=(x,y)=>h.xyz(s*x,y,4.65);
   for(const d of [0,.5,1]){
    const x=4.72+(outer-4.72)*d,y=.19-drop*d;
    box(s*x,y,4.65,.052,.859,.052,ink)
   }
   h.quad(rail(4.72,1.011),rail(outer,1.011-drop),rail(outer,1.059-drop),rail(4.72,1.059),ink);
   for(const [a,b] of [[0,.286],[.286,1.951],[1.951,3.025]])panel(s*(a+b)/2,3.543,.603,b-a,5.632);
   for(const y of [3.955,6.69])light(s*1.102,y,.637,1.574,1.948,true);
   box(s*.531,3.69,.653,.124,.139,.054,ink);
   box(s*3.077,3.419,.599,.157,5.788,.193,pale);
  }
  box(0,9.154,.117,6.513,.129,1.129,ink);
  for(const s of [-1,1]){
   at(X+s*Math.cos(t)*w/2,Z-s*Math.sin(t)*w/2,t+s*Math.PI/2);
   for(const z of [.927,3.839,6.75]){
    for(const y of [1.062,3.829])light(s*z,y,.022,1.421,1.98,true)
   }
   for(const i of [0,1,2])wall(s*(1.964+2.619*i),.675,.014,.031,5.774,ink);
   for(const y of [.701,1.672,3.063,3.831,5.82])wall(s*d/2,y,.014,d,.028,ink)
  }
 });
 at();
 for(const s of [-1,1])for(const r of [3.514,4.179,4.811,5.437,6.029]){
  h.plant(X+Math.cos(t)*s*r+Math.sin(t)*1.214,Z-Math.sin(t)*s*r+Math.cos(t)*1.214,.283,.361,0x85904d,6)
 }
 at()
}
