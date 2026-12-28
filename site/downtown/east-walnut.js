// West side of Walnut Lane. Only the steep chapel is in the older map
// outline. The side and rear wings follow the flat roof at 3.2 m in the
// height survey. The glazed gable faces a small angle south of east.
import {stone} from './east-details.js';
import {churchTree} from './east-canopy.js';
const {PI,cos,sin}=Math;
const cream=0xf0e4c8,stoneTint=0xffdbaf,glass=0x242c30;
export function eastWalnut(h,e,insert){
 const {box,wall,floor,pole,at}=h;
 const {face,mass}=e;
 const yaw=1.9238,x=694.329,z=-556.909;
 const move=(u=0,v=0,angle=0)=>at(x+u*cos(yaw)+v*sin(yaw),z-u*sin(yaw)+v*cos(yaw),yaw+angle);
 move();
 h.level(x-7.544*cos(yaw),z+7.544*sin(yaw),()=>{
  mass(10.013,20.586,3.134,stoneTint,stone);
  e.gable(0,0,10.01,20.594,3.139,6.367,stoneTint,stone,0x585353,cream,.517);
  // Dark glass runs almost to the ridge. The middle bars have more depth,
  // so the diagonal mullions still read when passing the front on foot.
  const W=4.698,b=3.134,top=9.116;
  wall(0,.391,.076,2*W,b-.389,glass,'lite');
  face([-W,b,.076],[W,b,.076],[0,top,.076],[0,top,.076],glass,'lite');
  const height=u=>top-Math.abs(u)/W*(top-b);
  for(let i=-6;i<=6;i++){
   const u=i*W/6,t=height(u)-.419;
   if(i%3===0)box(u,.421,.133,.095,t,.121,cream);
   else wall(u,.421,.126,.054,t,cream);
  }
  for(const y of [.38,1.339,2.364,b,4.086,5.033,5.976,6.925,7.873,8.789]){
   const u=y<=b?W:W*(top-y)/(top-b);
   wall(0,y,.151,2*u,.075,cream);
  }
  for(const s of [-1,1]){
   box(s*4.841,-.173,.182,.236,b+.226,.394,cream);
   face([s*4.956,b-.133,.399],[s*4.956,b+.027,.399],[0,9.451,.399],[0,9.161,.399],cream);
   for(const y of [4.191,6.154,8.114]){
    const u=W*(y-b)/(top-b);
    face([s*u,b,.156],[s*u,b+.067,.156],[0,y+.067,.156],[0,y,.156],0xbda473);
   }
  }
  box(0,-.161,.124,9.851,.572,.373,stoneTint,stone,2.442);
  box(0,8.413,-10.627,1.195,1.719,1.167,0x494747);
  pole(0,10.071,-10.626,.842,2.413,0x4a4947,.077,4);
  move(5.011,-10.132,PI/2);
  for(let j=-2;j<=2;j++){
   wall(j*3.703,.97,.036,1.258,1.817,glass,'lite');
   wall(j*3.703,1.026,.062,.047,1.716,cream);
   wall(j*3.703,1.873,.064,1.226,.061,cream);
  }
  // The single roof continues around the sanctuary and down to the
  // parking area. Conceal the join under its continuous fascia.
  move(-9.889);
  mass(9.919,32.39,3.163,stoneTint,stone);
  move(.628,-20.523);
  mass(11.596,11.91,3.161,stoneTint,stone);
  move();
  floor(-9.897,3.201,-15.838,10.362,33.936,0x766c62);
  floor(.716,3.209,-26.471,11.958,12.309,0x766c62);
  box(-9.937,2.891,.579,10.482,.342,1.361,cream);
  box(-7.544,.14,.064,3.738,2.832,.177,0x494743);
  for(const s of [-1,1]){
   const u=-7.544+s*.546;
   box(u,.173,.183,1.049,2.248,.084,0xaa3424);
   wall(u,1.181,.234,.303,.927,0x313f46,'lite');
   box(-7.544+s*.134,.944,.267,.069,.396,.073,0xc7ab75);
  }
  for(const s of [-1,1])wall(-7.544+s*1.467,.349,.182,.619,2.203,0x35444b,'glazing');
  wall(-7.542,2.532,.207,3.511,.191,0x41535b,'lite');
  box(-12.037,.097,.139,4.351,2.801,.359,stoneTint,stone,2.418);
  box(-14.706,-.219,1.039,.497,3.119,.516,stoneTint,stone,2.502);
  box(-5.347,-.239,.91,.191,3.136,.19,cream);
  move(-14.887,-15.79,-PI/2);
  for(let i=-4;i<=4;i++)insert(2,i*3.114,.994,.097,1.81,1.479);
  // The two rear elevations step by four centimetres, with the
  // grade rising toward Houghton and its parking court.
  move(-4.462,-32.432,PI);
  for(let i=-2;i<=2;i++)insert(i?4:8,i*4.155,i?.948:.824,i>0?.041:.074,1.963,i?1.734:2.116);
  move();
 });
 face([-8.896,.136,.22],[-6.17,.136,.221],[-6.17,.136,19.433],[-8.896,.136,18.363],0xdaa982,'masonry',1.67,11.819);
 // Low off-white sign by the public walk. Decorative bands and lettering
 // are estimates. No service times or temporary notices are represented.
 at(711.89,-550.256,PI/2+.061);
 for(const s of [-1,1])box(s*1.049,-.206,0,.146,2.062,.153,cream);
 box(0,.422,0,2.365,1.274,.177,0xb35b38);
 e.legend('CHRIST|CONGREGATION',0,.73,.113,2.116,.839,'#eae5d4','#834829','600');
 at();
 churchTree(h,e);
 pole(708.335,-.184,-559.36,.092,2.723,0x554535,.043,6);
 h.plant(708.335,-559.365,2.644,1.362,0xf06c6e,22);
 for(const [x,z] of [[700.128,-547.651],[700.658,-545.644],[701.661,-549.134],[707.537,-552.382],[710.746,-551.561]]){
  h.plant(x,z,.632,.93,0xb2c481,9);
 }
 // Gravel lot served by the short mapped spur off Houghton Road.
 face([643.72,.065,-542.451],[663.123,.065,-543.194],[661.489,.065,-561.082],[644.683,.065,-560.326],0xc9b69e,'concrete',8.627,7.68);
 for(const [x,z,yaw,shade] of [[657.43,-548.06,-PI*.527,0x807767],[657.11,-551.187,-PI*.536,0xd3d0c2],[646.57,-556.935,PI*.475,0x454a54]]){
  h.models.push(['sedan',x,.079,z,yaw,shade]);
 }
}
