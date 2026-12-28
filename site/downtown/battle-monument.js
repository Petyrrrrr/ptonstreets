// Static limestone landmark at the foot of Monument Drive. The roof grid
// resolves the changes of plane on the east, with the strongest relief
// near mid-height. This is an original, deliberately simplified relief.
const {PI,sin,cos,hypot}=Math;
const chalk=0xeee5d3,light=0xe7deca,pale=0xdbd1be,buff=0xccc0ab,
 shade=0xb8af9e;
const X=-559.617,Z=-2.733;

function sculpture(h){
 const {xyz,quad,box}=h;
 // A section [u,y,f,half width,projection] is perpendicular to its
 // neighbours in the front plane. The final radius is the stone depth.
 function band(points,col=light,sides=7){
  const rings=points.map(([x,y,z,r,t],i)=>{
   const a=points[i-1]||points[i],b=points[i+1]||points[i];
   const dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy)||1;
   const ring=[];
   for(let j=0;j<sides;j++){
    const u=cos(j*2*PI/sides)*r;
    ring.push(xyz(x+dy*u/d,y-dx*u/d,z+sin(j*2*PI/sides)*(t??r)))
   }
   return ring
  });
  for(let i=1;i<rings.length;i++)for(let j=0;j<sides;j++){
   const k=(j+1)%sides;
   quad(rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j],col,'base',1,1,.868)
  }
 }
 // Deliberately faceted forms read as a single carving from the walk.
 function oval(x,y,f,w,h,t,col=light,n=7){
  band([[-1,.017],[-.617,.797],[.066,1],[.736,.761],[1,.014]]
   .map(([a,k])=>[x,y+h*a,f,w*k,t*k]),col,n)
 }
 const p=(x,y,z)=>xyz(x,y,z);
 // A carved ledge and the solid stone behind the foreground figures
 // keep this a relief instead of a detached group on the plaza.
 box(0,.862,.597,8.179,.537,1.475,buff);
 band([[0,1.126,.871,1.594,1.067],[.089,3.613,.861,1.361,1.079],[.581,6.496,.389,.738,.716]],shade);
 // Billowing standard across the upper field. The edge folds move
 // toward the viewer in the shallow, recessed surround.
 for(let j=0;j<16;j++){
  const point=(k,a)=>{
   const r=k/16;
   return p(-3.434+6.688*r,9.454+.492*sin(7*r)+.963*r-a*(1.193+.5*sin(3*r)),
    .212+.278*sin(17*r+.68*a)+a*.116)
  };
  quad(point(j,0),point(j+1,0),point(j+1,1),point(j,1),light,'base',1,1,.71)
 }
 band([[-3.024,3.106,.447,.103],[-3.577,9.863,.387,.081]],pale);
 for(let s of [-1,1])for(let i=0;i<3;i++){
  const x=(1.54+i*.886)*s,y=6.102+.547*cos(i*2.318+s);
  oval(x,y,.207,.355,.436,.291,buff);
  band([[x-.123,y-2.541,.058,.764,.443],[x,y-.628,.084,.462,.39],[x,y-.34,.137,.218]],buff,6);
  band([[x+.26,y-1.341,.112,.053],[x+.383*s,y+1.268,.303,.05]],pale,5)
 }
 // The high central projection includes a horse, a rider and a
 // diagonal sweep of drapery. No portrait details are modeled.
 oval(.771,5.578,.842,1.961,1.134,.766,pale,11);
 oval(1.961,5.62,.821,.908,1.166,.741,light,9);
 band([[-.219,5.221,.862,.672,.589],[-.533,6.272,1.079,.911,.612],[-1.091,7.173,1.21,.617,.491],
  [-1.588,7.693,1.07,.389,.416],[-1.822,7.648,1.083,.367,.311]],light,10);
 band([[-1.364,7.463,1.114,.353,.387],[-1.814,7.006,1.292,.386,.381],
  [-2.34,6.683,1.411,.267,.29],[-2.463,6.712,1.422,.106,.141]],chalk,8);
 for(let k of [0,.294]){
  band([[-1.524-k,7.443,1.156,.149],[-1.655-k,8.018,1.109,.015]],light,6)
 }
 for(let i=0;i<6;i++){
  const t=i/6;
  band([[-1.049+t*.882,7.371-.931*t,.763,.14],[-.846+t*.797,7.617-t,.681,.124],
   [-.54+t*.99,7.478-t,.537,.018]],pale,5)
 }
 for(const [u,k,s] of [[1.984,.028,1],[1.281,.227,1],[-.424,.192,-1],[-.788,-.104,-1]]){
  band([[u,5.42,.851+k,.469,.348],[u+.337*s,4.204,.96+k,.237],
   [u+.08*s,3.427,.974+k,.131],[u+.257*s,2.883,.986+k,.148],
   [u+.302*s,2.724,1.055+k,.203]],light,7)
 }
 band([[2.513,6.206,.973,.253],[2.94,5.301,.906,.304],[3.296,4.926,.809,.256],[3.281,4.139,.802,.041]],pale,6);
 band([[.792,6.278,.752,.653,.394],[.408,7.429,.825,.538,.524],[.188,8.939,.787,.629,.416],
  [.051,9.133,.768,.263,.249]],chalk,9);
 oval(-.047,9.441,.914,.344,.428,.319,light);
 band([[-.62,9.729,.91,.043],[-.123,9.822,.925,.212,.361],[.617,9.766,.747,.064]],light);
 band([[.43,7.057,1.312,.411,.299],[.801,6.037,1.497,.317],[.454,5.264,1.521,.202],[.237,4.881,1.575,.157]],chalk);
 for(let d of [0,.102]){
  band([[-2.187,6.915,1.53,.038],[-1.306,6.584+d,1.574,.034],
   [-.524,6.873+d,1.61,.042],[.038,7.619+d,1.321,.043]],buff,5)
 }
 band([[.128,8.611,1.029,.227],[.66,7.877,1.248,.212],[.083,7.552,1.324,.166]],light);
 // Two vertical groupings flank the deeper central mass. Their cut
 // facets continue into an irregular plinth and a rolled lower edge.
 for(let s of [-1,1]){
  const u=s*2.337,v=s>0?4.178:4.879;
  oval(u,v,1.561,.402,.471,.343,light);
  band([[u-s*.218,1.49,1.298,.834,.531],[u+s*.281,v-.949,1.467,.67,.862],
   [u,v-.317,1.555,.407,.32]],light,8);
  band([[u+s*.63,v-.82,1.572,.178],[u+s*.751,v-1.505,1.856,.223],
   [u-.141*s,v-1.219,2.114,.111]],chalk);
  for(let j=0;j<4;j++){
   const x=u+s*(.367-j*.221);
   band([[x,v-.737,1.975,.077],[x+s*.087,v-1.742,2.021,.092],[x-.318*s,1.878,1.838,.022]],pale,5)
  }
 }
 for(let j=-6;j<=6;j++){
  oval(j*.578,1.684+.102*cos(1.91*j),1.123,.759,.632+.351*cos(j),.828, j%2?light:pale)
 }
 oval(-.17,2.911,1.553,.761,1.673,.654,pale);
 band([[-.42,1.414,1.851,.71],[-.358,2.477,2.034,.671],[.115,3.962,2.141,.693],[.318,5.054,2.083,.36]],chalk,8);
 oval(.114,5.403,2.118,.361,.427,.341,chalk,8);
 band([[-.327,4.692,2.182,.216],[-1.09,5.067,2.244,.174],[-1.835,5.979,1.948,.142]],light);
 band([[.719,4.433,2.161,.224],[1.377,3.922,2.098,.232],[1.999,3.474,1.931,.166]],light);
 for(let j=-2;j<=2;j++){
  band([[.088+j*.243,3.879,2.623,.112],[j*.277-.183,2.704,2.661,.111],
    [-.551+j*.33,1.509,2.165,.044]],pale,5)
 }
}

function relief(h){
 const {at,wall,box,quad,xyz,rake}=h;
 const a=PI/2;
 at(X,Z,a);
 // The upper pylon steps back above the projecting cornice at 11.4 m.
 for(let [y,w,d,t,col] of [
  [.06,11.264,7.672,.244,shade],[.303,10.941,7.344,.211,pale],
  [.51,10.442,6.938,.254,light],[.763,10.085,6.553,.398,pale],
  [1.149,9.843,5.791,.303,light],[1.451,9.272,4.523,9.433,0xd3c9b6],
  [10.871,9.729,4.964,.217,pale],[11.087,10.303,5.654,.325,light],
  [11.411,9.203,4.544,1.751,pale],[13.152,9.407,4.732,.328,chalk]
 ])box(0,y,0,w,t,d,col,'stucco',2.433);
 for(let y=2.14;y<10.87;y+=.927)wall(0,y,2.268,9.242,.018,shade);
 for(let s of [-1,1]){
  box(s*4.359,1.377,2.307,.599,9.314,.233,light);
  box(s*4.357,2.162,2.448,.406,7.873,.111,pale)
 }
 at(X+2.282,Z,a);
 sculpture(h);
 // The side panels carry tapering forms, a shield and vertical bands.
 for(const s of [-1,1]){
  at(X,Z+s*4.636,s>0?0:PI);
  for(let k of [-1,1]){
   box(k*1.927,1.449,.062,.384,9.424,.262,light);
   rake(k*1.157,3.114,k*.567,8.942,.19,.079,buff)
  }
  box(0,2.011,.102,3.225,.646,.231,pale);
  box(0,2.631,.139,3.456,.184,.427,light);
  const p=(u,y,f)=>xyz(u,y,f);
  quad(p(-1.078,2.811,.126),p(1.078,2.811,.126),p(.557,8.982,.126),p(-.557,8.982,.126),light);
  for(let j=0;j<4;j++){
   const y=3.126+j*1.428;
   for(let k of [-1,1]){
    const x=k*.422;
    quad(p(x-.273,y+.845,.169),p(x+.273,y+.845,.169),p(x+.264,y+.224,.217),p(x-.264,y+.224,.217),pale);
    quad(p(x-.264,y+.224,.217),p(x+.264,y+.224,.217),p(x,y,.236),p(x,y,.236),buff)
   }
  }
  box(0,9.017,.133,1.633,.398,.276,light)
 }
 at(X,Z,-a);
 wall(0,3.291,2.289,6.838,6.056,light);
 // Incised back panel. Small inscription lines dissolve at the end of
 // the public walk, so retain their layout without transcribing them.
 for(let j=0;j<13;j++){
  wall(0,8.449-j*.377,2.31,[4.1,2.658,3.981,4.15,3.866,5.849,4.233,4.844,4.419,3.998,3.462,5.919,3.934][j],.065,buff)
 }
 at()
}

function plaza(h){
 const {at,box,floor,solids,walks,directory}=h;
 at();
 // A low, discontinuous limestone wall encloses the flagged court.
 // The intervals and the return at the back follow one-metre returns.
 const l=-565.172,r=-542.32,n=-13.711,s=8.464;
 floor((l+r)/2,.101,(n+s)/2,r-l,s-n,0xe0d4bf,'concrete',11.698,11.412);
 for(let j=1;j<19;j++){
  floor(l+j*(r-l)/19,.102,(n+s)/2,.012,s-n,0xb3a795)
 }
 for(let i=1;i<21;i++){
  floor((l+r)/2,.1025,n+i*(s-n)/21,r-l,.013,0xb3a795)
 }
 walks.push([l+.132,n+.084,r-.12,s-.081]);
 solids.push([X-3.854,Z-5.634,X+3.918,Z+5.634],[X+3.912,Z-1.813,X+4.971,Z+1.766]);
 for(const [x,z,w,d] of [[-564.589,-9.016,.402,9.633],[-564.589,4.145,.403,8.609],
  [-558.773,-13.497,11.731,.407],[-558.733,8.179,11.965,.396],
  [-553.069,-11.167,.402,4.497],[-553.019,5.637,.417,5.124]]){
  box(x,.094,z,w,.938,d,pale,'stucco',1.79);
  box(x,.976,z,w+.144,.137,d+.143,chalk);
  solids.push([x-w/2,z-d/2,x+w/2,z+d/2])
 }
 // The historic drive provides enough distance to read the full height.
 directory.push({name:'Princeton Battle Monument',address:'Monument Dr at Stockton St',
  x:X+2.28,z:Z,nx:1,nz:0,width:10.303,view:[-538.721,-2.131,1.538,.254]})
}

export function battleMonument(h){
 plaza(h);relief(h);h.at()
}
