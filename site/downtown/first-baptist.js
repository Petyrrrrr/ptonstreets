// First Baptist Church of Princeton. The core faces John Street.
// For the adjoining house on the same tax lot see green-street.js.
// Positions, dates and limits are documented in evidence/west-returns.md.
import {bayardFrontage} from './bayard-lane.js';

const {PI,sin,cos,hypot}=Math;
const snow=0xfffdf4,white=0xf7f6ef,cream=0xe1dacb,slate=0x54585b;
const timber=0x46342b,iron=0x23272a,stone=0xc8bcab,bronze=0x46756a;
const origin=[-166.826,-313.069,-PI/2-.0448];
const landing=1.563;

// A shallow fascia and a second set of brackets cover the projecting
// end of each ridge. The larger entrances have exposed timber knees.
function gable(h,set,u,f,w,d,eave,ridge,shadow=false){
 const {xyz,quad,rake,box,boards,slates}=h;
 set(u,f);
 const a=w/2+.31,b=ridge-eave,tint=shadow?cream:white;
 for(const v of [0,-d]){
  const pt=(x,y)=>xyz(x,y,v);
  const width=w/1.473,height=b/1.473;
  quad(pt(-w/2,eave),pt(w/2,eave),pt(0,ridge),pt(0,ridge),tint,boards,1,1,1,
   [0,0,width,0,width/2,height,width/2,height])
 }
 for(const k of [-1,1]){
  const x=k*a;
  quad(xyz(x,eave,.521),xyz(0,ridge,.521),xyz(0,ridge,-d-.235),
   xyz(x,eave,-d-.235),slate,slates,hypot(a,b)/1.96,(d+.756)/1.96);
  box(x,eave-.085,-d/2+.141,.144,.149,d+.756,timber);
  rake(x,eave-.017,0,ridge-.017,.525,.164,timber);
  rake(x,eave+.033,0,ridge+.033,.535,.064,snow);
  rake(x*.973,eave-.023,0,ridge-.065,-d-.24,.118,timber)
 }
 for(let k of [-1,0,1]){
  const x=k*(w/2-.283),top=ridge-b*Math.abs(x)/a;
  box(x,top-.167,.211,.157,.178,.826,timber);
  box(x,top-.661,.048,.138,.611,.148,timber);
  // Diagonal strut meets the projecting rafter underneath its end.
  const p=(s,y,v)=>xyz(x+s,y+top,v);
  for(let s of [-.061,.061]){
   quad(p(s,-.643,.081),p(s,-.526,.081),p(s,-.14,.471),p(s,-.14,.362),timber)
  }
  quad(p(-.061,-.643,.081),p(.061,-.643,.081),p(.061,-.14,.362),p(-.061,-.14,.362),timber)
 }
 set()
}

function belfry(h){
 const {at,box,pole,wall}=h;
 const x=-163.183,z=-313.018;
 at(x,z,-.0448);
 box(0,10.685,0,2.817,2.105,2.882,white);
 box(0,12.614,0,3.037,.159,3.109,cream);
 box(0,12.763,0,3.201,.134,3.211,snow);
 // Octagonal louvred enclosure above the square base.
 for(let j=0;j<8;j++){
  at(x,z,j*PI/4-.0448);
  wall(0,12.879,1.167,.973,2.373,snow);
  wall(0,13.18,1.179,.705,1.824,0x9f9e99,'Bayard louvers');
  box(.434,12.97,1.169,.127,2.166,.134,white)
 }
 at(x,z,-.0448+PI/8);
 for(const [y,r,t,q,color] of [
   [12.873,1.398,.151,1.316,snow],[15.091,1.288,.176,1.472,cream],
   [15.257,1.473,.116,1.482,snow],[15.363,1.481,.233,1.352,bronze],
   [15.592,1.352,.461,1.187,bronze],[16.053,1.187,.427,.694,0x568471],
   [16.48,.694,.238,.171,0x628773],[16.717,.184,.129,.113,bronze]
 ])pole(0,y,0,r,t,color,q,8);
 at(x,z,origin[2]);
 box(0,16.808,0,.087,1.266,.087,0x474e43);
 box(0,17.493,0,.763,.085,.087,0x474e43);
 at()
}

function halls(h,g){
 const {box,sash,wall}=h,{set,block,window}=g;
 // The lower north addition meets the main roof in a long valley.
 // A small cross-gable projects toward Paul Robeson Place in the east.
 block(-10.197,-.054,8.244,24.729,5.107,white,h.limewash,2.107,.93);
 gable(h,set,-10.197,-.054,8.244,24.729,5.087,7.852);
 block(0,0,12.226,24.781,7.381,white,h.limewash,2.107,1.114);
 gable(h,set,0,0,12.226,24.781,7.352,12.314);
 block(-.117,1.86,8.715,2.591,6.331,snow,h.limewash,2.107,1.122);
 gable(h,set,-.117,1.86,8.715,2.591,6.301,10.312);
 // A lower gable breaks the street side at the east corner.
 const x=6.386,z=-21.761;
 set(x,z,PI/2);
 box(0,.032,.302,6.007,6.172,2.215,white,h.limewash,2.107);
 const [a,,b]=h.xyz(0,0,1.409);
 const side=bayardFrontage(h,a,b,origin[2]+PI/2);
 gable(h,side.set,0,0,6.007,3.02,6.201,8.473);
 for(let u of [-1.327,1.327])sash(u,1.92,1.075,2.98,.012,{cols:2,rows:6});
 set(6.113,-9.392,PI/2);
 for(let i=-2;i<=2;i++){
  const u=i*3.353;
  sash(u,2.028,1.082,3.813,.014,{cols:2,rows:6,tone:0x526365});
  box(u,5.981,.092,1.486,.169,.296,snow);
  wall(u,.393,.024,.921,.443,0xc9c6b7);
  wall(u,.442,.037,.817,.339,0x4c5552,'lite')
 }
 set(-14.319,-12.472,-PI/2);
 for(let j=-3;j<=3;j++){
  const u=j*3.44;
  wall(u,.388,.022,1.116,.429,cream);
  wall(u,.43,.031,1.015,.349,0x51585e,'lite');
  window(u,2.255,1.025,1.409)
 }
 set();
 box(-4.938,6.775,-2.654,1.042,4.127,1.109,0xd1cbc1,h.limewash,1.84);
 box(-4.938,10.842,-2.654,1.237,.207,1.305,cream);
 for(let k of [-1,1]){
  window(k*5.191,2.175,.887,3.185,0);
  sash(k*3.087,2.935,.893,2.367,1.864,{cols:2,rows:4})
 }
 belfry(h)
}

function entrance(h,set){
 const {box,wall,pole,at,mark,solids,trunks,xyz}=h;
 set();
 // The glazed door on the lower addition is almost level with the walk.
 const left=-10.73;
 box(left,.038,.838,3.648,3.026,1.789,white,h.limewash,1.952);
 box(left,.234,1.776,2.184,2.571,.203,timber);
 for(let x of [-.485,.485]){
  wall(left+x,.401,1.893,.874,1.905,0x64615a,'lite');
  box(left+x*.339,1.157,1.934,.038,.328,.057,0xc0a36b)
 }
 wall(left,2.469,1.898,1.828,.256,0x5b5a56,'lite');
 for(const s of [-1,1]){
  box(left+s*1.26,2.04,1.82,.14,.32,.14,iron);
  wall(left+s*1.26,2.1,1.9,.09,.2,0xffe4a8)
 }
 box(left,.021,2.221,2.659,.24,1.041,stone,'concrete',1.773);
 gable(h,set,left,1.78,4.146,2.398,3.023,4.171,true);
 // The main door sits well behind its bracketed hood.
 const u=.807,b=landing+.135;
 box(u,landing,2.104,2.761,.135,.906,0x4b443e);
 box(u,b,1.948,2.947,2.734,.226,timber);
 wall(u,b+.069,2.08,2.663,2.592,0x302d2c);
 for(let k of [-1,1]){
  const x=u+k*.473;
  wall(x,b+.066,2.096,.925,2.176,0x554339);
  wall(x,b+.187,2.115,.714,.674,0x3f342e);
  wall(x,b+.964,2.115,.719,1.172,0x475455,'lite');
  wall(u+k*1.131,b+.966,2.099,.284,1.173,0x737875,'lite');
  box(u+k*.157,b+.979,2.156,.04,.331,.041,0xb28d5d)
 }
 for(let j=-2;j<=2;j++)wall(u+j*.516,b+2.332,2.097,.471,.266,0x555953,'lite');
 for(const s of [-1,1]){
  box(u+s*1.64,b+1.82,2.03,.14,.34,.14,iron);
  wall(u+s*1.64,b+1.88,2.11,.09,.22,0xffe4a8)
 }
 box(u,4.781,2.604,4.306,.174,1.779,timber);
 gable(h,set,u,3.14,4.132,1.356,4.951,6.619,true);
 for(let k of [-1,1]){
  const x=u+k*1.777;
  box(x,landing,3.286,.277,3.236,.277,timber);
  box(x,landing,3.286,.438,.575,.439,cream);
  box(x,landing+.573,3.286,.483,.11,.493,snow);
  h.rake(x,4.11,x-k*.756,4.855,3.397,.144,timber);
  const [a,,v]=xyz(x,0,3.286);
  trunks.push([a,v,.243])
 }
 pole(u,4.476,2.787,.117,.277,0xf1d399,.141,6);
 pole(u,4.75,2.787,.181,.082,iron,.066,6);
 // Notice board at the north corner. Only the church name is inferred.
 at(-167.631,-329.882,-1.74);
 box(0,0,0,2.64,.16,.44,stone,'masonry',1.6);
 box(0,.417,0,2.426,1.634,.236,0x473d35);
 box(0,2.05,0,2.58,.09,.36,timber);
 for(const s of [-1,1]){
  box(s*.68,1.94,.16,.05,.05,.24,iron);
  box(s*.68,1.89,.28,.16,.08,.12,iron);
  wall(s*.68,1.87,.3,.1,.04,0xffe4a8)
 }
 wall(0,.561,.133,2.139,1.324,0xcecabd);
 wall(0,.632,.146,2.002,1.169,0x2b322f);
 mark('baptist',0,1.468,.16,1.757,.184,snow);
 for(let i=0;i<5;i++)wall(0,1.223-i*.118,.157,1.638-i%3*.314,.039,0xf1efde);
 for(let i of [-1,1])box(i*1.115,.026,0,.147,.437,.149,timber);
 solids.push([-168.031,-331.19,-167.234,-328.541]);
 at()
}

// Eight risers around the angled landing. Construct the treads from
// corresponding corners so adjacent flights meet along a single seam.
function stairs(h,set){
 const {xyz,quad,wall,trunks,walks,steps}=h;
 set();
 const back=1.856;
 const low=[[-5.408,back],[-5.408,4.774],[-1.082,7.036],[3.677,7.036],[5.891,4.874],[5.891,back]];
 const high=[[-2.919,back],[-2.919,3.106],[-1.037,4.811],[2.131,4.811],[3.816,3.251],[3.816,back]];
 const n=8,rise=(landing-.143)/n;
 const vertex=(i,t)=>low[i].map((v,j)=>v+t*(high[i][j]-v));
 const corner=(i,t,y)=>{
  const [u,f]=vertex(i,t);
  return xyz(u,y,f)
 };
 const grey=0xaaa398;
 for(let j=0;j<n;j++){
  const a=j/n,b=(j+1)/n,y=.143+j*rise,top=y+rise;
  for(let i=0;i<5;i++){
   const p=(t,h)=>corner(i,t,h),q=(t,h)=>corner(i+1,t,h);
   quad(p(a,y),q(a,y),q(a,top),p(a,top),grey);
   quad(p(a,top),q(a,top),q(b,top),p(b,top),stone,'concrete',1.871,.231)
  }
 }
 // Fill the landing with a fan, using only horizontal concrete.
 const centre=xyz(.66,landing,3.271);
 for(let i=0;i<6;i++){
  quad(centre,corner(i,1,landing),corner((i+1)%6,1,landing),centre,
   stone,'concrete',1,1)
 }
 // Angled rail at each change in direction, with one central handrail.
 function rail(a,b){
  const pos=(t,y)=>xyz(a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t);
  for(let dh of [.203,.831]){
   const start=.143+rise+dh,end=landing+dh;
   quad(pos(0,start),pos(1,end),pos(1,end+.039),pos(0,start+.039),iron);
   const p=(i,y,d)=>xyz((i?b:a)[0]+d,y,(i?b:a)[1]+d);
   quad(p(0,start+.039,-.014),p(1,end+.039,-.014),
    p(1,end+.039,.014),p(0,start+.039,.014),iron)
  }
  for(let j=0;j<=n;j++){
   const t=j/n;
   const [x,,z]=pos(t,0),y=.143+rise*Math.min(j+1,n);
   trunks.push([x,z,.033]);
   const u=a[0]+(b[0]-a[0])*t,f=a[1]+(b[1]-a[1])*t;
   const top=landing+.865-(1-t)*rise*(n-1);
   wall(u,y,f,.033,top-y,iron);
   const p=(v,h)=>xyz(u,h,f+v);
   quad(p(-.017,y),p(.017,y),p(.017,top),p(-.017,top),iron)
  }
 }
 for(let k of [1,2,3,4])rail(low[k],high[k]);
 rail([.978,7.036],[.643,4.811]);
 steps?.push([-174.28,-318.71,-168.35,-307.18,1.585]);
 // Preserve the near and oblique approaches, stopping at the threshold.
 walks?.push([-175.133,-314.263,-169.328,-311.397],
  [-174.78,-311.551,-170.412,-310.423]);
 h.at()
}

// A silver garden marker is visible from the Robeson approach. The
// silhouette here is a schematic arrangement of tapered planes. There
// is no legible title on the view used for placement.
function garden(h){
 const {at,box,xyz,quad,floor,privet}=h;
 at(-184.052,-317.014,-.038);
 box(0,.031,0,1.183,.131,.584,stone,'concrete',1.614);
 box(.061,.157,0,.539,.098,.343,0x716f68);
 const plate=(a,b,c,d,color)=>quad(xyz(...a),xyz(...b),xyz(...c),xyz(...d),color);
 const stem=[[.081,.212,.171],[.098,.761,.104],[-.074,1.499,.132],
  [-.437,2.162,.094],[-.469,2.462,.061]];
 for(let i=0;i<stem.length-1;i++){
  const [x,y,w]=stem[i],[u,v,d]=stem[i+1];
  plate([x-w,y,0],[x+w,y,-.035],[u+d,v,-.035],[u-d,v,0],0xb3bab6);
  plate([x,y,.135],[x+w,y,-.035],[u+d,v,-.035],[u,v,.135],0xd6d5c9)
 }
 for(const [x,y,w,lean] of [[-.549,2.313,.805,-.27],[.121,1.646,.749,.27],[.252,2.413,.871,.229]]){
  const p=(j,k,f)=>[x+w*(j+lean*k),y+k*w,f];
  const a=p(0,-.272,.011),b=p(-.607,.446,.121),c=p(-.288,.896,-.191),
   d=p(.471,1.034,-.027),e=p(.537,.364,.161),m=p(.031,.43,.182);
  plate(a,b,c,m,0xd5d8d3);
  plate(m,c,d,e,0xb0b9b8);
  plate(m,e,a,a,0xe0e4db);
  plate(b,p(-.973,.787,.217),c,c,0xb3bebb)
 }
 floor(1.446,.108,.581,.632,.411,0x7d725c);
 floor(1.446,.114,.581,.562,.344,0x4d4a40);
 at(-184.475,-321.096,-.041);
 privet(0,.033,0,11.583,.857,1.363);
 privet(-.663,.032,-2.059,12.047,.654,1.451);
 privet(-1.715,.032,1.906,9.434,.678,1.157);
 privet(-6.288,.032,3.255,1.113,.692,4.081);
 privet(5.662,.032,-.201,1.147,.871,4.934);
 at()
}

// The two pines are taller and more open below the crown than the
// conifers on US 206. Their lowest limbs clear the entrance sightline.
function pines(h){
 const {at,quad,pole,trunks}=h;
 for(const [x,z,t,r] of [[-178.871,-310.362,17.263,.231],[-177.783,-308.773,16.405,.263]]){
  at();
  pole(x,.036,z,r,t*.923,0x5f5547,r*.317,8);
  trunks.push([x,z,r]);
  for(let i=0;i<31;i++){
   const b=t*(.534+i*.0129),a=i*2.463+x*.626;
   // Old lower limbs are sparse. From the edge of the lawn the
   // cupola must remain visible through the gap below the crown.
   const reach=(2.246+.613*cos(i*1.83))*(1-i*.013)*Math.min(1,.631+i/17);
   const span=reach*.93;
   const p=(s,y,v)=>[x+cos(a)*s+sin(a)*v,y,z+sin(a)*s-cos(a)*v];
   const y=b+1.16+.413*sin(i*1.934);
   quad(p(.075,b-.104,0),p(.075,b+.108,0),p(reach,y+.057,0),p(reach,y-.054,0),0x53483e);
   for(const lean of [-1,1]){
    quad(p(.31,y-.381,lean*.349),p(reach+.947,y-.71,lean*span),
     p(reach+.612,y+.375,-lean*span),p(.185,y+.284,lean*.132),
     i%2?0x4d7548:0x526f45,'Bayard conifer spray',1,1,.956)
   }
  }
 }
 // Low retaining edge beneath both trunks.
 at(-178.77,-309.007,-.934);
 h.box(0,.047,0,3.67,.173,.227,stone,'masonry',1.773);
 at()
}

function paths(h){
 const {at,floor,walks}=h;
 at();
 for(let i=0;i<12;i++){
  floor(-175.172,.141,-326.507+i*1.876,2.894,1.876,0xd6c9b3,'concrete',1.471,1)
 }
 floor(-171.513,.138,-324.005,7.972,1.493,0xd8cbb2,'concrete',4.226,.833);
 walks?.push([-176.344,-327.337,-174.044,-305.131],
  [-175.117,-324.582,-169.665,-323.435]);
 // Only the exterior approach to the church is open.
 h.directory.push({name:'First Baptist Church of Princeton',address:'119 John St',
  x:-168.771,z:-312.358,nx:-cos(.0448),nz:-sin(.0448),width:8.715,
  view:[-185.268,-330.461,-2.271,.232]})
}

export function firstBaptist(h){
 const g=bayardFrontage(h,...origin);
 halls(h,g);
 entrance(h,g.set);
 stairs(h,g.set);
 paths(h);
 pines(h);
 garden(h);
 h.at()
}
