// Courtyard paths, two lawns, fountain and clock tower. See the sheet
// registration and photographic limits in evidence/shopping-center-green.md.
import {anchor,pave} from './east-houses.js';
import {flowers} from './east-arcade.js';
import {clocktower} from './east-clocktower.js';

const {PI,cos,sin,hypot,atan2}=Math;
const angle=-1.407,white=0xfbf9f1,iron=0x353b3b;
const turf=0x9bbd73,walk=0xe1dace,gravel=0xd5c6ae;
const tower=[-26.34,-42.83],pool=[4.68,-57.17];

// Small gravel bands separate the concrete from the lawn. Draw the
// pebbles once so the long strips do not add thousands of meshes.
function riverStone(h){
 return h.canvas('Shopping garden gravel',512,512,c=>{
  c.fillStyle='#786b5c';
  c.fillRect(0,0,512,512);
  let seed=172;
  const pick=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<3600;i++){
   const x=pick()*512,y=pick()*512,r=3+pick()*6,t=pick()*PI;
   for(const [dx,dy] of [[0,0],[x<10?512:-512,0],[0,y<10?512:-512]]){
    if(x+dx>522||x+dx<-10||y+dy>522||y+dy<-10)continue;
    c.fillStyle=['#ded7c7','#ab9a85','#dbcebb','#efe9dc','#938b80','#b9b4a7'][i%6];
    c.beginPath();
    c.ellipse(x+dx,y+dy,r,r*.73,t,0,2*PI);
    c.fill();
   }
  }
 });
}

// Keep the five outside rectangles that determine where the courtyard
// can be entered. Its interior paths are all inside this existing walk.
function grounds(h,e,w,m){
 const pebbles=riverStone(h);
 const base=[1222,-1155,-1.409];
 w.deck(...base,-98,96,-22,22,.095,turf,'grass',true,.45);
 w.deck(...base,-96,96,15.5,23,.142,walk,'concrete',true,.35);
 w.deck(...base,-96,96,-23,-15.5,.141,walk,'concrete',true,.35);
 w.deck(...base,-97,-82,-22,22,.144,gravel,'concrete',true,.35);
 w.deck(...base,82,96,-22,22,.144,gravel,'concrete',true,.35);
 m.move();
 // The east arcade bends towards the market. Keep a constant margin
 // at its feet. A long straight strip would pave over the north lawn.
 function patch(l,r,near,farL,farR){
  e.paving([l,.154,near],[r,.154,near],[r,.154,farR],[l,.154,farL],turf,'grass',1,1);
 }
 patch(-97,-34,-35.62,-56.01,-64.5);
 patch(-34,97.34,-35.62,-64.5,-64.2);
 function strip(u,v,x,z,width,y,tint=walk){
  const a=atan2(v-z,x-u),len=hypot(x-u,z-v);
  m.move(u,v,a);
  pave(e,0,len,-width/2,width/2,y,tint,'concrete');
  if(tint===gravel){
   h.floor(len/2,y+.0023,0,len,width,0xffffff,pebbles,len/1.22,width/1.22);
  }else{
   const step=len/Math.ceil(len/1.91);
   for(let u=step;u<len-.07;u+=step){
    h.floor(u,y+.0011,0,.014,width,0xada596);
   }
  }
 }
 // Gravel edging and the tapered corner crossings in C-01. These
 // diagonals run between the arcade aprons.
 strip(-96,-56.03,-34,-64.5,1.04,.158,gravel);
 strip(-34,-64.5,97.8,-64.2,1.04,.158,gravel);
 strip(-96,-35.62,97.8,-35.62,1.04,.158,gravel);
 strip(-99.6,-53.98,-79.65,-34.45,1.77,.162);
 strip(-62.95,-32.75,-34.3,-58.25,1.79,.162);
 strip(56.2,-66.07,96.77,-32.9,1.84,.162);
 strip(79.3,-32.33,97.68,-49.04,1.72,.165);
 // The western passage opens onto a Y. Its northern leg meets the
 // second passage between buildings B and C, clear of the kiosk.
 strip(-32.92,-65.53,-.38,-32.99,6.81,.161);
 strip(-23.05,-65.87,-31.95,-56.97,8.58,.164);
 strip(-11.28,-66.87,13.51,-42.08,5.4,.163);
 strip(4.25,-35.27,35.7,-66.72,4.85,.166);
 strip(1.45,-33.63,11.74,-43.92,10.08,.164);
 strip(-22.86,-46.42,-11.88,-46.42,3.12,.165);
 m.move();
 pave(e,.16,8.27,-42.05,-31.05,.167,walk,'concrete');
 // The three contours at the little masonry building are its core,
 // overhanging canopy and paved apron. The summer tables occupy the
 // triangle towards the shops, below the diagonal walk.
 m.move(...tower,PI/4);
 pave(e,-6.04,6.04,-6.04,6.04,.17,walk,'concrete');
 m.move();
 pave(e,-29.93,-8.45,-45.59,-35.02,.168,walk,'concrete');
}

// The site plan shows a paved apron outside two smaller concentric rings.
// A July 2012 photo shows the low buff rim and a single plume in the middle.
function fountain(h,m){
 const {xyz,quad,shadow,trunks}=h;
 const [x,z]=m.point(...pool);
 m.move(...pool);
 const count=40;
 function ring(inner,r,y,top,color,key='base'){
  const at=(i,R,Y)=>xyz(R*cos(i*2*PI/count),Y,R*sin(i*2*PI/count));
  for(let j=0;j<count;j++){
   quad(at(j,inner,y),at(j+1,inner,y),at(j+1,r,top),at(j,r,top),color,key);
  }
 }
 ring(.01,5.11,.17,.17,0xe2d9c6,'concrete');
 ring(5.11,5.11,.17,.133,0x908579);
 ring(2.61,2.61,.16,.55,0x665448);
 ring(2.61,2.97,.55,.55,0xc2a086);
 ring(2.97,2.97,.55,.13,0xb3997e);
 ring(2.57,3.01,.64,.64,0xe2c5a4);
 ring(2.57,2.57,.54,.64,0xb59b83);
 ring(3.01,3.01,.64,.54,0xc3a78a);
 shadow(0,.176,0,8.55,8.55);
 trunks.push([x,z,3.014]);
 h.level(x,z,()=>{
  ring(.001,2.622,.465,.465,0x54757a);
  for(const [i,r] of [.29,.38,.51,.67,.85,1.17].entries()){
   ring(r,r+.016,.469+i*.001,.469+i*.001,0x97b4b3);
  }
  // Broken, tapered strips keep the narrow spray legible from the lawn.
  for(let i=0;i<19;i++){
   const angle=i*2.4,dx=cos(angle),dz=sin(angle);
   const height=1.33+.79*(1+cos(i*4.7))*.5,reach=.36+.45*(1+sin(i*2.13))*.5;
   function jet(t,s){
    const r=.052+t*reach,w=s*(.024-.02*t);
    return xyz(dx*r-dz*w,.471+4*height*t*(1-t),dz*r+dx*w);
   }
   for(let j=0;j<12;j++){
    const a=j/12,b=a+(j<4?1:.66)/12;
    quad(jet(a,-1),jet(a,1),jet(b,1),jet(b,-1),j%3?0xcfedec:0x9bbfc9);
   }
  }
 });
}

// Portable summer seating, two-tone parasols and white picnic tables.
// The café fittings are movable. Keep the passage beyond them continuous.
function tables(h,m,flower){
 const {box,pole,quad,xyz,shadow}=h;
 for(const [u,v,a] of [
  [-20.04,-40.64,.01],[-15.61,-40.42,-.03],[-11.37,-40.56,.03],
  [-16.04,-36.95,.044],[-11.84,-37.04,-.05],[-20.57,-36.92,-.03]
 ]){
  const [x,z]=m.point(u,v);
  m.move(u,v,a);
  h.level(x,z,()=>{
   for(const side of [-1,1]){
    box(side*.69,.166,0,.106,.722,.721,white);
    box(side*.69,.483,0,.129,.107,1.78,white);
    box(0,.594,side*.758,1.962,.083,.33,white);
   }
   for(let j=-2;j<=2;j++)box(0,.89,j*.165,2.01,.079,.154,white);
   pole(0,.963,0,.029,1.839,white);
   for(let i=0;i<12;i++){
    const p=(j,r,y)=>xyz(r*cos(j*PI/6),y,r*sin(j*PI/6));
    const tint=i%2?0xb3bec3:white;
    quad(p(i,1.475,2.222),p(i,.064,2.74),p(i+1,.064,2.74),p(i+1,1.475,2.222),tint);
    quad(p(i+1,1.475,2.102),p(i,1.475,2.102),p(i,1.475,2.222),p(i+1,1.475,2.222),tint);
   }
  });
  shadow(0,.178,0,3.62,3.49);
  for(const du of [-.62,.62])for(const dv of [-.423,.423])h.trunks.push([...m.point(u+du,v+dv),.571]);
 }
 // Corners of the seating court are marked by floral boxes. Their painted
 // panels are original patterns. The sign and queue ropes vary by event.
 for(const [u,v,b] of [[-24.15,-35.83,0],[-18.17,-35.78,0],[-9.54,-38.38,PI/2],[-13.7,-42.58,0]]){
  m.move(u,v,b);
  box(0,.135,0,1.87,.521,.592,0xf4dfc9);
  box(0,.644,0,1.78,.032,.5,0x5a4435);
  for(let j=0;j<6;j++){
   const x=j*.299-.75;
   const tint=[0xd47873,0x789595,0xe7b862,0xa6b56c][j%4];
   for(const z of [-.299,.299])h.wall(x,.2,z,.236,.24+.113*cos(j*4),tint);
   h.plant(...m.point(u+x*cos(b),v-x*sin(b)),.77,.23,0x8c964e,8);
   for(let i=0;i<3;i++)flower(x,.831+.084*cos(j*7),0,.14,i*2.09+j,j%3);
  }
  for(const du of [-.63,0,.63])h.trunks.push([...m.point(u+du*cos(b),v-du*sin(b)),.342]);
 }
}

function lamps(h,m){
 for(const [u,v,a] of [[-33.02,-53,.8],[-15.86,-43.95,2.4],[-1.44,-37.36,1.56],
  [14.81,-49.25,-.71],[-7.45,-60.29,.74]]){
  m.move(u,v,a);
  const steel=0xaeb2b2;
  h.pole(0,.144,0,.056,3.58,steel);
  h.box(.317,3.665,0,.744,.071,.075,steel);
  h.pole(.646,3.285,0,.221,.199,steel,.087);
  h.pole(.646,3.481,0,.028,.192,steel);
  h.pole(.646,3.194,0,.126,.097,0xfff1d8,.177);
  h.trunks.push([...m.point(u,v),.099]);
 }
}

function seats(h,m){
 // East and west edge benches face the garden. The shorter run near
 // the southernmost fork follows the angle of the path.
 for(const [u,v,turn] of [
  [-72.22,-35.33,PI],[-43.73,-35.33,PI],[15.15,-35.33,PI],[47.07,-35.33,PI],
  [-74.86,-59.44,.13],[-49.87,-63.41,.13],[-11.97,-64.23,0],[30.34,-64.54,0],
  [64.1,-64.36,0],[81.41,-56.9,.67],[17.59,-42.72,.78],[20.66,-45.86,.78],
  [-32.4,-56.57,.78],[9.31,-52.83,2.388]
 ]){
  const [x,z]=m.point(u,v);
  h.models.push(['bench',x,.169,z,angle+turn,iron]);
  for(const b of [-.57,0,.57])h.trunks.push([...m.point(u+b*cos(turn),v-b*sin(turn)),.342]);
  m.move(u,v,turn);
  h.shadow(0,.177,0,2.64,1.434);
 }
}

// The paired symbols in C-01 indicate existing tree groups. Stagger the
// crowns within them and leave both large lawn interiors and crossings open.
function garden(h,m,flower){
 const groves=[
  [-91.87,-38.92,10.53],[-90.05,-46.77,12.68],[-86.36,-39.22,8.2],
  [-51.66,-60.78,9.62],[-42.24,-60.34,10.94],[-38.19,-57.27,9.1],
  [-42.81,-54.67,13.12],[-31.12,-51.26,12.66],[-37.64,-46.58,9.45],
  [-39.41,-38.55,12.74],[-33.41,-37.35,11.86],
  [-18.9,-59.65,8.95],[-16.21,-55.88,10.25],[-11.35,-53.1,10.75],
  [-10.32,-50.46,12.41],[-1.98,-62.31,10.94],[10.97,-60.54,11.17],
  [21.08,-62.32,9.74],[10.12,-49.38,9.86],[25.8,-52.21,11.8],
  [15.19,-40.86,10.04],[24.36,-43.76,11.45],[27.91,-39.12,8.46],
  [74.83,-58.43,10.43],[88.45,-46.07,10.99],[81.43,-55.15,8.8],[94.11,-39.12,9.36]
 ];
 for(const [i,[u,v,height]] of groves.entries()){
  const [x,z]=m.point(u,v),tint=[0x819d57,0x93a665,0x799456,0x6d8853][i%4];
  h.tree(x,z,height,.81+.14*sin(i*3.21),tint);
  h.plant(x+.91*cos(i),z+.91*sin(i),height*.655,height*.183,tint,8);
  h.trunks.push([x,z,.018*height]);
  m.move(u,v);
  h.shadow(0,.179,0,height*.58,height*.62);
  h.shadow(0,.182,0,1.58,1.42);
 }
 function bed(u,v,x,z,width,ht,bloom){
  const len=hypot(x-u,z-v),a=atan2(v-z,x-u),steps=Math.ceil(len/.443);
  m.move((u+x)/2,(v+z)/2,a);
  h.floor(0,.16,0,len,width,0x665443,'concrete',len/1.76,width/1.76);
  for(let j=0;j<steps;j++){
   const t=(j+.5)/steps,b=len*(t-.5),w=width*.368,y=ht+.083*sin(j*.79);
   for(const side of [-1,1]){
    const d=side*width*.245;
    h.plant(...m.point(u+t*(x-u)+sin(a)*d,v+t*(z-v)+cos(a)*d),
      y,d>0?w:w*.826,d>0?0x799449:0xa0ad61,7);
    if(bloom&&j%3!==2)flower(b,y+.19,d,.153,j+side*PI/2,j%4);
   }
   if(ht>.44)h.trunks.push([...m.point(u+t*(x-u),v+t*(z-v)),w]);
  }
 }
 // Hedges follow the inside corners of the lawns. Material and clipping
 // heights are estimates. Low perennial beds have no hard collision.
 bed(-92.29,-39.72,-90.23,-38.33,1.24,.59,true);
 bed(-90.23,-38.33,-88.91,-41.03,1.11,.6,true);
 bed(-53.91,-61.42,-49.94,-61.93,1.25,.53,false);
 bed(-42.52,-59.93,-39.49,-56.57,1.03,.47,true);
 bed(-38.77,-51.53,-35.06,-50.18,1.31,.61,true);
 bed(-40.37,-37.96,-34.75,-37.52,1.06,.52,true);
 bed(-34.75,-37.52,-32.9,-39.02,.98,.51,true);
 bed(-16.64,-56.38,-12.45,-52.34,1.21,.61,true);
 bed(-10.86,-54.23,-8.77,-56.71,1.12,.46,false);
 bed(-7.39,-60.47,-5.15,-58.13,1.02,.45,true);
 bed(8.51,-49.8,10.02,-51.42,.88,.39,true);
 bed(10.99,-56.38,11.53,-59.7,1.04,.49,true);
 bed(18.64,-60.11,21.98,-57.84,1.31,.54,false);
 bed(13.75,-40.15,20.07,-40.35,1.15,.6,true);
 bed(21.18,-40.17,26.61,-44.23,1.19,.58,true);
 bed(73.4,-58.64,79.12,-55.28,1.21,.47,false);
 bed(81.46,-54.13,88.94,-47.24,1.07,.56,true);
 bed(85.6,-36.86,89.97,-36.91,1.17,.54,true);
}


// At the foot of the diagonals the planting narrows to a point. Model
// a few clumps of strappy leaves above the soil along each concrete edge.
function edges(h,m){
 const {xyz,quad,pole}=h;
 for(const [u,v,x,z] of [[-57.98,-37.18,-54.17,-40.57],[82.89,-35.59,87.92,-40.16],
   [64.86,-58.99,69.45,-55.24],[-91.34,-45.89,-86.74,-41.38]]){
  const a=atan2(v-z,x-u),len=hypot(x-u,z-v);
  m.move(u,v,a);
  for(const side of [-1,1]){
   const edge=side*1.045;
   const p=(u,z)=>xyz(u,.157,z);
   quad(p(.4,edge),p(len,edge),p(len,side*1.74),p(1.03,side*2.25),
    0x765242,'concrete',2,.8);
   const n=Math.floor(len/.52);
   for(let j=1;j<n;j++){
    const across=edge+side*.224;
    for(let k=0;k<15;k++){
     const t=2.41*k,r=.215+.12*cos(j-k*1.6);
     const blade=(f,width,y)=>xyz(j*len/n+f*r*cos(t)-width*sin(t),y,across+f*r*sin(t)+width*cos(t));
     quad(blade(0,-.029,.156),blade(0,.029,.156),blade(1,.004,.48+.16*sin(k-j)),
      blade(1,-.004,.48+.16*sin(k-j)),[0x78904e,0x64764b,0x98a86b][k%3]);
    }
   }
  }
 }
 for(const [u,v] of [[68.16,-58.9],[-55.35,-42.82],[-30.99,-35.56],[-.16,-51.91]]){
  m.move(u,v);
  pole(0,.146,0,.251,.733,iron,.296,12);
  pole(0,.876,0,.314,.082,0x222626,.317,12);
  pole(0,.958,0,.317,.016,0x111718,.001,12);
  h.trunks.push([...m.point(u,v),.31]);
 }
}

export function courtyard(h,e,w){
 const m=anchor(h,1171.9,-1151,angle),flower=flowers(h);
 grounds(h,e,w,m);
 clocktower(h,...m.point(...tower),angle+PI/4);
 // Finder at the service corner, approached from the opposite arcade.
 const [x,z]=m.point(tower[0],tower[1]-2.876),yaw=angle+PI;
 h.directory.push({name:'Clocktower Cabana',aliases:['Clock tower','Courtyard clock tower'],
  address:'301 N Harrison St',x,z,nx:sin(yaw),nz:cos(yaw),width:4.08,
  view:[...m.point(tower[0],-64),yaw,.269]});
 fountain(h,m);
 tables(h,m,flower);
 lamps(h,m);
 seats(h,m);
 garden(h,m,flower);
 edges(h,m);
 h.at();
}
