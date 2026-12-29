// Franklin Avenue between Witherspoon and North Harrison. Paired field
// notes F01–F09 (June 2026, except F02/F03 October 2019 and F04 June
// 2023). Run lengths, setbacks and mounting heights are visual estimates
// in metres. The junction corners at Witherspoon, Pauline, Jefferson,
// Moore, Linden and Harrison belong to their own sections.
import {along} from './nassau-boundaries.js';
import {wireMesh} from './east-parks.js';

const {PI,sin,cos,atan2,hypot,min,max,floor,abs,sign}=Math;
const grey=0x8f948e,steel=0x969b97,dark=0x2b2f2e;
const WEST=[11646398,342759076,342759077,342759080],EAST=[11639515,11638684];
// Albert Way's mapped way ends at its mouth on Franklin (95.4, -732.24).
const ALBERT=687266944;
// Baseball footprint among the landscape courts: centre, bearing and
// half sizes. landscape.js keeps it as grass, without a diamond.
export const diamond=[826.241,-833.954,-1.233,16.715,15.189];

// Join the mapped ways end to end. Chainage starts at the first vertex.
// Positive offsets are right of travel: south on the east–west reaches,
// west on the leg that runs south from the bend.
export function franklinAxis(paths){
 const path=[...paths[0]];
 for(const next of paths.slice(1)){
  const [x,z]=path.at(-1);
  const run=next[0][0]===x&&next[0][1]===z?next:[...next].reverse();
  path.push(...run.slice(1))
 }
 const nodes=[0];
 for(let i=1;i<path.length;i++)nodes.push(nodes[i-1]+hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const last=path.length-1,length=nodes[last];
 const dir=i=>{const [x,z]=path[i-1],[u,v]=path[i],l=nodes[i]-nodes[i-1];return [(u-x)/l,(v-z)/l]};
 // Miter the offsets at each vertex to keep parallel runs continuous.
 function joint(i,d){
  const [a,b]=dir(max(1,i)),[c,e]=dir(min(last,i+1)),s=d/(1+a*c+b*e);
  return [path[i][0]-s*(b+e),path[i][1]+s*(a+c)]
 }
 const clamp=m=>max(0,min(length,m));
 const index=m=>{let i=1;while(i<last&&nodes[i]<clamp(m))i++;return i};
 function at(m,d=0){
  const i=index(m),t=(clamp(m)-nodes[i-1])/(nodes[i]-nodes[i-1]);
  const [x,z]=joint(i-1,d),[u,v]=joint(i,d);
  return [x+t*(u-x),z+t*(v-z)]
 }
 // Local +Z of g.at() then faces traffic moving in the path direction.
 const facing=m=>{const [a,b]=dir(index(m));return atan2(-a,-b)};
 function span(lo,hi,draw){
  const cuts=[clamp(lo),...nodes.filter(m=>m>lo&&m<hi),clamp(hi)];
  for(let i=1;i<cuts.length;i++)if(cuts[i]>cuts[i-1])draw(cuts[i-1],cuts[i])
 }
 // Both chains advance monotonically in x, slowly on the southward leg.
 function byX(x){
  for(let i=1;i<=last;i++){
   const p=path[i-1][0],u=path[i][0];
   if(u!==p&&(x-p)*(x-u)<=0)return nodes[i-1]+(nodes[i]-nodes[i-1])*(x-p)/(u-p)
  }
  return x<path[0][0]?0:length
 }
 function station(x,z){
  let best=[Infinity,0];
  for(let i=1;i<=last;i++){
   const [a,b]=dir(i),[p,q]=path[i-1];
   const t=max(0,min(nodes[i]-nodes[i-1],(x-p)*a+(z-q)*b));
   const e=hypot(p+a*t-x,q+b*t-z);
   if(e<best[0])best=[e,nodes[i-1]+t]
  }
  return best[1]
 }
 const line=(lo,hi,d)=>{const pts=[at(lo,d)];span(lo,hi,(a,b)=>pts.push(at(b,d)));return pts};
 return {at,facing,span,byX,station,line,length}
}

// A post `side` metres right of a side street's way, read from its
// mouth a on Franklin toward its next vertex b, where it crosses the
// Franklin offset d (same sign convention as F.at).
export function cornerPost(F,a,b,side,d){
 const l=hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];
 const m=F.station(...a),c=F.at(m),o=F.at(m,sign(d));
 const k=hypot(o[0]-c[0],o[1]-c[1]),n=[(o[0]-c[0])/k,(o[1]-c[1])/k];
 const q=[a[0]-side*u[1],a[1]+side*u[0]];
 const t=(abs(d)-((q[0]-c[0])*n[0]+(q[1]-c[1])*n[1]))/(u[0]*n[0]+u[1]*n[1]);
 return [q[0]+t*u[0],q[1]+t*u[1]]
}

// One sheet for every face and stencil. Each cell is drawn in its own
// proportions and stretched back by the quad it is mapped to.
export const cells=['chevron','stop ahead','sharp right','10 mph','speed 25','plate','bicycle','blvd',
 'chevrons','stop ahead words','do not enter','one way'];
function sheet(p){
 const ink='#1f2224',amber='#f1c232',paper='#f7f6ee',white='#fffdf4';
 const warning=c=>{
  c.fillStyle=amber;c.strokeStyle=ink;c.lineWidth=5;c.beginPath();
  for(const q of [[128,5],[251,128],[128,251],[5,128]])c.lineTo(...q);
  c.closePath();c.fill();c.stroke();c.lineWidth=3;c.beginPath();
  for(const q of [[128,17],[239,128],[128,239],[17,128]])c.lineTo(...q);
  c.closePath();c.stroke()
 };
 const fill=(c,pts)=>{c.beginPath();for(const q of pts)c.lineTo(...q);c.closePath();c.fill()};
 const framed=(c,W,H,bg)=>{
  c.fillStyle=bg;c.fillRect(0,0,W,H);c.lineWidth=6;c.strokeStyle=ink;c.strokeRect(10,10,W-20,H-20)
 };
 const draw={
  chevron:[240,320,(c,W,H)=>{
   c.fillStyle=amber;c.fillRect(0,0,W,H);c.fillStyle=ink;
   fill(c,[[52,28],[160,160],[52,292],[112,292],[220,160],[112,28]])
  }],
  // Same symbol as the Mount Lucas warning: octagon and a short arrow.
  'stop ahead':[256,256,c=>{
   warning(c);c.fillStyle='#bb312b';
   fill(c,Array.from({length:8},(_,j)=>[128+56*cos((j+.5)*PI/4),151+56*sin((j+.5)*PI/4)]));
   c.fillStyle=ink;c.fillRect(119,56,18,27);fill(c,[[93,62],[128,28],[163,62]])
  }],
  'sharp right':[256,256,c=>{
   warning(c);c.fillStyle=ink;
   fill(c,[[104,206],[104,92],[160,92],[160,66],[206,112],[160,158],[160,132],[144,132],[144,206]])
  }],
  '10 mph':[256,256,(c,W,H)=>{
   framed(c,W,H,amber);p.print(c,'10',128,100,200,118,ink);p.print(c,'MPH',128,196,190,62,ink)
  }],
  'speed 25':[240,300,(c,W,H)=>{
   framed(c,W,H,paper);
   for(const [word,y,h] of [['SPEED',56,52],['LIMIT',113,52],['25',214,140]])p.print(c,word,120,y,200,h,ink)
  }],
  // Regulatory plates and notices whose wording is not legible.
  plate:[200,300,(c,W,H)=>{
   framed(c,W,H,paper);c.fillStyle='#8a8a86';
   for(let i=0;i<6;i++)for(let j=0;j<3;j++)c.fillRect(34+j*46,44+i*40,30+(5*i+3*j)%14,18)
  }],
  bicycle:[336,344,c=>{
   c.strokeStyle=white;c.lineCap='round';c.lineJoin='round';c.lineWidth=14;
   for(const x of [72,264]){c.beginPath();c.arc(x,227,55,0,2*PI);c.stroke()}
   for(const row of [[[72,227],[154,227],[227,128],[126,128],[72,227]],
                     [[154,227],[111,90]],[[86,90],[135,90]],[[264,227],[212,73],[256,73]]]){
    c.beginPath();for(const q of row)c.lineTo(...q);c.stroke()
   }
  }],
  blvd:[240,512,c=>{c.scale(1,2.4);p.print(c,'BLVD',120,107,226,86,white)}],
  // F07: two left-pointing chevrons stacked on one tall board, drawn
  // pointing left so the face needs no mirrored mapping.
  chevrons:[240,480,(c,W,H)=>{
   c.fillStyle=amber;c.fillRect(0,0,W,H);c.fillStyle=ink;
   for(const y of [0,240])fill(c,[[188,y+20],[80,y+120],[188,y+220],[128,y+220],[20,y+120],[128,y+20]])
  }],
  // F03 (October 2019): the worded warning, STOP over AHEAD.
  'stop ahead words':[256,256,c=>{
   warning(c);p.print(c,'STOP',128,106,134,44,ink);p.print(c,'AHEAD',128,154,140,40,ink)
  }],
  // F01: red disc, white bar, small white wording above and below.
  'do not enter':[256,256,c=>{
   c.fillStyle=white;c.beginPath();c.arc(128,128,126,0,2*PI);c.fill();
   c.fillStyle='#bb312b';c.beginPath();c.arc(128,128,119,0,2*PI);c.fill();
   c.fillStyle=white;c.fillRect(38,111,180,34);
   p.print(c,'DO NOT',128,78,118,30,white);p.print(c,'ENTER',128,180,118,30,white)
  }],
  // F01: black plate, white left arrow carrying the black wording.
  'one way':[360,120,(c,W,H)=>{
   c.fillStyle=ink;c.fillRect(0,0,W,H);c.strokeStyle=white;c.lineWidth=4;c.strokeRect(5,5,W-10,H-10);
   c.fillStyle=white;fill(c,[[22,60],[92,16],[92,36],[336,36],[336,84],[92,84],[92,104]]);
   p.print(c,'ONE WAY',212,61,226,38,ink)
  }]
 };
 const key=p.plate('Franklin signs',1024,768,c=>{
  cells.forEach((name,i)=>{
   const [W,H,paint]=draw[name];
   c.save();c.translate(i%4*256,floor(i/4)*256);c.scale(256/W,256/H);paint(c,W,H);c.restore()
  })
 },true);
 // Three rows of four cells.
 const uv=(name,mirror=false)=>{
  const i=cells.indexOf(name),a=i%4/4+.002,b=(i%4+1)/4-.002;
  const top=1-floor(i/4)/3-.004,low=top-1/3+.008;
  const [l,r]=mirror?[b,a]:[a,b];
  return [l,low,r,low,r,top,l,top]
 };
 return {key,uv}
}

// A face in the current g.at() frame, with a plain back of the same outline.
function panel(g,{key,uv},name,x,y,z,w,h,shape,mirror){
 const pt=(u,v,d)=>g.xyz(x+u*w/2,y+v*h/2,d);
 if(shape==='disc'){
  // A 16-sided back, so no grey corners show beside the round face.
  const rim=j=>pt(cos(j*PI/8),sin(j*PI/8),z-.015);
  for(let j=0;j<16;j+=2)g.quad(pt(0,0,z-.015),rim(j),rim(j+1),rim(j+2),steel)
 }else{
  const outline=shape==='diamond'?[[0,-1],[1,0],[0,1],[-1,0]]:[[-1,-1],[1,-1],[1,1],[-1,1]];
  g.quad(...outline.map(([u,v])=>pt(u,v,z-.015)),steel)
 }
 g.quad(pt(-1,-1,z),pt(1,-1,z),pt(1,1,z),pt(-1,1,z),0xffffff,key,1,1,1,uv(name,mirror))
}

// Panels are [cell, centre height, width, height, outline, mirrored].
function signpost(g,s,[x,z],angle,base,top,panels){
 g.at(x,z,angle);
 g.pole(0,base,0,.031,top-base,grey,.029,6);
 for(const [name,y,w,h,shape,mirror] of panels)panel(g,s,name,0,y,.052,w,h,shape,mirror);
 g.trunks.push([x,z,.06]);
 g.at()
}

function markings(p,mark,W,E){
 // F01b, F04b and F04a: a short double yellow line leading to the
 // Witherspoon, Jefferson and Moore crossings, clear of their bars.
 for(const [lo,hi] of [[32.1,46],[388.1,402],[467,481]]){
  W.span(W.byX(lo),W.byX(hi),(a,b)=>{
   for(const d of [-.116,.116])mark(W.at(a,d),W.at(b,d),.107,p.yellow)
  })
 }
 // F05a/b: a worn white line in the south half toward the Walnut stop,
 // inside the parked cars. Its eastern end is not seen in the notes.
 E.span(E.byX(741),E.byX(862),(a,b)=>mark(E.at(a,1.25),E.at(b,1.25),.1,0xd8d5c8))
}

// F08a bicycle and BLVD east of Linden, F09a the bicycle before
// Harrison. Both are in the eastbound lane and read in that direction.
function stencils(g,{key,uv},E){
 for(const [x,name,w,h] of [[1015.5,'bicycle',.83,1.94],[1018.6,'blvd',.9,2],[1146,'bicycle',.83,1.94]]){
  const m=E.byX(x);
  g.at(...E.at(m,.95),E.facing(m));
  const pt=(u,v)=>g.xyz(u*w/2,.029,v*h/2);
  g.quad(pt(-1,1),pt(1,1),pt(1,-1),pt(-1,-1),0xe5e2d9,key,1,1,1,uv(name))
 }
 g.at()
}

// F01 (June 2026, both headings): DO NOT ENTER under a ONE WAY plate
// with its arrow to the left, facing westbound Franklin traffic from the
// north-east corner of Albert Way. The post keeps the 3.87 m curb setback
// from Albert and stands 5.9 m north of Franklin's centreline, behind the
// north walk. Sizes and heights are visual estimates.
export const albertSign={side:3.87,d:-5.9,top:3.26,plate:3.09,disc:2.5};

function signs(g,s,W,E,albert){
 const verge=3.87,behind=5.7;
 const put=(F,x,d,back,top,panels)=>{
  const m=F.byX(x);
  signpost(g,s,F.at(m,d),F.facing(m)+(back?PI:0),.12,top,panels)
 };
 {
  const {side,d,top,plate,disc}=albertSign,post=cornerPost(W,albert.at(-1),albert.at(-2),side,d);
  signpost(g,s,post,W.facing(W.station(...post))+PI,.12,top,
   [['one way',plate,.91,.3,'rect'],['do not enter',disc,.76,.76,'disc']])
 }
 // October 2019, eastbound: a white plate, then the worded STOP AHEAD
 // warning, both on the right before Jefferson. F04b (June 2023) shows
 // the westbound symbol warning partly behind foliage. The stop signs
 // belong to the junction.
 put(W,345.5,verge,false,2.38,[['plate',2.05,.42,.6]]);
 put(W,351,verge,false,2.86,[['stop ahead words',2.33,1.06,1.06,'diamond']]);
 put(W,413,-verge,true,2.86,[['stop ahead',2.33,1.06,1.06,'diamond']]);
 // F05a: regulation post in the south verge beside the parking.
 put(E,818,verge,false,2.32,[['plate',2.05,.3,.45]]);
 // F06a: right-pointing chevron behind the walk on the outer bend.
 const chevron=['chevron',1.76,.46,.61,'rect'];
 signpost(g,s,E.at(E.station(925.8,-788.06),-behind),E.facing(E.byX(890)),0,2.07,[chevron]);
 // F07a and the second June 2026 view: two tall boards on the outside
 // of the corner toward Linden, each with two stacked left chevrons.
 // Board height is a visual estimate; its top stays at the F06 height.
 for(const [x,z] of [[950.98,-677.87],[955.67,-675.17]]){
  signpost(g,s,E.at(E.station(x,z),behind),E.facing(E.station(944.4,-725)),0,2.07,[['chevrons',1.605,.46,.92,'rect']])
 }
 // F08b: sharp right over a 10 MPH advisory for westbound traffic.
 put(E,988,-verge,true,2.98,[['sharp right',2.45,1.06,1.06,'diamond'],['10 mph',1.62,.46,.46]]);
 // F09b: speed limit facing westbound traffic on the north verge.
 put(E,1113,-verge,true,2.5,[['speed 25',2.1,.61,.76]])
}

function chainLink(g,mesh,route,height){
 along(g,route,(w,last)=>{
  g.wall(0,.035,0,w,height-.035,dark,mesh,w,height);
  g.wall(0,height-.025,.018,w,.042,dark);
  for(const x of last?[-w/2,w/2]:[-w/2]){
   g.wall(x,0,.03,.052,height+.04,dark);
   g.quad(g.xyz(x,0,0),g.xyz(x,0,.06),g.xyz(x,height+.04,.06),g.xyz(x,height+.04,0),dark)
  }
 },3.05)
}

// F05a/b, F06b: low black chain-link behind the north walk, a closed
// gate with two pale notices west of F05, then the school field.
function fieldEdge(g,s,E,mesh){
 const d=-5.85,gate=E.byX(792),half=.8;
 // The western end closes on the mapped field fence at its corner.
 chainLink(g,mesh,[[745.314,-822.416],...E.line(E.byX(744.903),gate-half,d)],1.22);
 chainLink(g,mesh,E.line(gate+half,E.byX(900),d),1.22);
 const [l,r]=[E.at(gate-half,d),E.at(gate+half,d)];
 g.at((l[0]+r[0])/2,(l[1]+r[1])/2,atan2(l[1]-r[1],r[0]-l[0]));
 for(const k of [-1,1])g.box(k*half,0,0,.085,1.42,.085,dark);
 g.wall(0,.08,0,2*half-.16,1.05,dark,mesh,2*half-.16,1.05);
 for(const y of [.06,1.11])g.box(0,y,0,2*half-.14,.04,.04,dark);
 for(const k of [-1,1])g.box(k*(half-.1),.06,0,.04,1.09,.04,dark);
 // Local +Z faces the street.
 for(const k of [-1,1])panel(g,s,'plate',k*(half+.85),.98,.035,.26,.36);
 g.at()
}

// F05 and the two oblique eastern views place the tall screen on the
// street-facing side of the infield. The curve is in elevation. Retain
// the measured rectangle, estimate the frame and seating from sightlines.
function ballfield(g,mesh){
 const [x,z,t,a,b]=diamond,c=cos(t),s=sin(t);
 const pt=(u,v)=>[x+u*c-v*s,.021,z+u*s+v*c];
 const q=[pt(-a,b),pt(a,b),pt(a,-b),pt(-a,-b)];
 g.quad(...q,0xc99d6c,'concrete',1,1,1,q.flatMap(([u,,v])=>[u/1.9,-v/1.9]));

 // Local +X follows the field edge and -Z points into the diamond.
 const silver=0xadb4b4;
 g.at(815.7,-818.4,-(t+PI/2));
 const profile=[[.04,0],[2.8,0]];
 for(let i=1;i<=5;i++){
  const u=PI*i/10;
  profile.push([2.8+1.95*sin(u),1.95*(cos(u)-1)])
 }
 for(let i=1;i<profile.length;i++){
  const [h,d]=profile[i-1],[y,v]=profile[i];
  const strip=(x,w,color,key)=>g.quad(g.xyz(x,h,d),g.xyz(x+w,h,d),
    g.xyz(x+w,y,v),g.xyz(x,y,v),color,key,w,hypot(y-h,v-d));
  strip(-4.6,9.2,0xc8cdcc,mesh);
  for(let k=-2;k<=2;k++){
   const pos=k*2.3;
   strip(pos-.036,.072,silver);
   g.quad(g.xyz(pos,h,d-.038),g.xyz(pos,h,d+.038),
          g.xyz(pos,y,v+.038),g.xyz(pos,y,v-.038),silver)
  }
  if(i===1||i===3||i===6)g.box(0,y-.035,v,9.28,.07,.07,silver)
 }
 // A lower safety screen separates the team bench from play.
 g.wall(9.15,.03,0,8.8,1.75,0xccd1d1,mesh,8.8,1.75);
 g.box(9.15,1.74,0,8.8,.055,.055,silver);
 for(const u of [4.75,6.95,9.15,11.35,13.55])g.box(u,0,0,.054,1.8,.054,silver);
 const seat=(x,y,z,w)=>{
  g.box(x,y,z,w,.075,.34,0xd2d5d0);
  for(const d of [-.4,0,.4])g.box(x+w*d,0,z,.08,y,.14,steel)
 };
 seat(9.15,.44,.8,4.65);
 g.at(844,-812.9,-.07);
 for(let j=0;j<3;j++)seat(0,.42+j*.28,.54*j,4.96);
 g.at()
}

function vinyl(g,route,height){
 along(g,route,(w,last)=>{
  g.wall(0,.06,0,w-.11,height-.1,0xeeeee6);
  g.box(0,height-.06,0,w-.1,.07,.05,0xf4f4ee);
  for(const x of last?[-w/2,w/2]:[-w/2])g.box(x,0,0,.11,height+.08,.11,0xf2f2ec)
 },1.85)
}

function boards(g,route,height){
 const rail=0x6f6352;
 along(g,route,(w,last)=>{
  const n=max(1,Math.round(w/.19));
  for(let i=0;i<n;i++){
   const tint=[0x8b7d69,0x9a8b74,0x7d705f][floor(g.rnd()*3)];
   g.wall((i+.5-n/2)*w/n,.02,0,w/n-.012,height+.04*(g.rnd()-.5),tint)
  }
  for(const y of [.32,height-.34])g.wall(0,y,-.035,w,.085,rail);
  for(const x of last?[-w/2,w/2]:[-w/2])g.box(x,0,-.09,.09,height-.06,.09,rail)
 },2.44)
}

function pickets(g,route,height){
 const red=0x7b4537,rail=0x6a3c30;
 along(g,route,(w,last)=>{
  const n=max(1,Math.round(w/.145));
  for(let i=0;i<n;i++)g.wall((i+.5-n/2)*w/n,.06,0,.078,height,red);
  for(const y of [.24,height-.2])g.wall(0,y,-.025,w,.07,rail);
  for(const x of last?[-w/2,w/2]:[-w/2])g.box(x,0,-.06,.085,height+.06,.085,rail)
 },2.4)
}

// F06a and F07a/b on the outer side: white vinyl round the bend, then
// weathered boards down to F07 and red-brown pickets beyond it. The
// short opening at F07 is left for the driveway seen in F07b.
function bend(g,E){
 const d=-6.3,corner=E.station(938.93,-768.23);
 vinyl(g,E.line(E.byX(909),corner,d),1.52);
 boards(g,E.line(corner,E.station(944.39,-724.5),d),1.8);
 pickets(g,E.line(E.station(944.76,-721.5),E.station(946.57,-707),d),1.02)
}

function hedges(g,W,E){
 const row=(F,lo,hi,d,h,r,tint)=>{
  for(let m=F.byX(lo);m<F.byX(hi);m+=.62){
   const [x,z]=F.at(m,d+.06*(g.rnd()-.5));
   g.plant(x,z,h+.08*g.rnd(),r*(.94+.12*g.rnd()),tint,9)
  }
 };
 // F02a, October 2019: upright hedge behind the north walk east of
 // Pauline. Nothing on the parking lot opposite is modeled, since that
 // lot predates its redevelopment.
 for(const h of [.42,1.02])row(W,206,224,-5.95,h,.5,0x5f7a45);
 // F08a: close-cut hedge below the raised entry, open at its path.
 for(const [lo,hi] of [[1014,1023.2],[1025,1033]])row(E,lo,hi,6.1,.52,.5,0x6e8652)
}

export function franklinReview(g,p,paint,mark){
 const ways=ids=>ids.map(id=>g.town.network.roads.find(r=>r.id===id).path);
 const W=franklinAxis(ways(WEST)),E=franklinAxis(ways(EAST)),[albert]=ways([ALBERT]);
 const s=sheet(p),mesh=wireMesh(g);
 g.at();
 markings(p,mark,W,E);
 stencils(g,s,E);
 signs(g,s,W,E,albert);
 fieldEdge(g,s,E,mesh);
 ballfield(g,mesh);
 bend(g,E);
 hedges(g,W,E);
 g.at();
 return paint
}
