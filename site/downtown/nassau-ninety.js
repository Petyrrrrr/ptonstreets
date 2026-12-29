// The former bank at 90 Nassau turns onto Witherspoon Street.
// See evidence/nassau-middle.md for the upper window count, the
// stepped return, and the distinction between approved and seen doors.
const {PI,cos,sin,hypot,atan2}=Math;
const white=0xf7f4ed,cream=0xeae1cf,shadow=0x9e9589,pink=0xcfb6a2,
 trim=0xe4d3b8,stone=0xd8c4a7,brick=0xe2cede,brass=0xd3ad68,
 soot=0x353533,iron=0x292d2c,bronze=0x545148,copper=0x75807b;
const both=[-1,1],a=-24.7,b=-9.55,s=14.4,n=37.82;

function details({xyz,quad,wall,box}){
 // All points are local to the façade. The visible side of the
 // curved stone reveal is connected to the inset pane behind it.
 function band(x,y,r,t,f,c,back=null,fill=null,rise=1,count=12){
  const point=(i,d,z=f)=>xyz(x+d*cos(i*PI/count),y+d*rise*sin(i*PI/count),z);
  for(let i=0;i<count;i++){
   quad(point(i,r),point(i,r+t),point(i+1,r+t),point(i+1,r),c);
   if(back!==null){
    quad(point(i,r),point(i+1,r),point(i+1,r,back),point(i,r,back),c,'base',1,1,.59);
    if(fill){
     const center=xyz(x,y,back);
     quad(center,point(i,r,back),point(i+1,r,back),center,fill,'lite')
    }
   }
  }
 }
 function stroke(x,y,u,v,f,w,c){
  const d=w/(2*hypot(u-x,v-y)),p=(v-y)*d,q=(x-u)*d;
  quad(xyz(x+p,y+q,f),xyz(u+p,v+q,f),xyz(u-p,v-q,f),xyz(x-p,y-q,f),c)
 }
 function window(x,y,w,h,f,c,shade=0){
  wall(x,y,f,w,h,iron);
  wall(x,y+.063,f+.008,w-.105,h-.128,c,'lite');
  wall(x,y+.067,f+.012,w-.113,h-.139,0x88a0b3,'west pane');
  if(shade)wall(x,y+h*(1-shade),f+.016,w-.105,shade*h-.063,0xb2ad9f,'lite');
  wall(x,y+h*.449,f+.023,w,.063,cream);
  if(w>.7){
   wall(x,y+.05,f+.023,.036,h-.10,cream);
   wall(x,y+h*.72,f+.023,w-.08,.032,cream)
  }
  for(const d of both)wall(x+d*(w/2-.041),y,f+.021,.052,h,cream)
 }
 return {band,stroke,window}
}

function ground(g,front){
 const {box,wall,floor,pole,quad,xyz,band,stroke}=g;
 const lo=front?a:s,hi=front?b:n,mid=(lo+hi)/2,w=hi-lo,top=5.046;
 // The lighter ashlar wraps across both elevations. The sandstone
 // plinth stops at each entry rather than crossing the door glass.
 function pier(l,r){
  const x=(l+r)/2,d=r-l;
  box(x,.012,-.464,d,top-.012,1.048,white);
  box(x,.034,.011,d,1.064,.216,pink);
  box(x,1.087,.062,d,.133,.214,cream);
  for(let i=0;i<9;i++)wall(x,1.267+i*.426,.068,d,.013,0xafa8a0);
  for(let i=0;i<2;i++)wall(x,.432+i*.331,.126,d,.017,0xa48872)
 }
 function light(x,r,kind){
  const door=kind==='lobby'||kind==='center',sash=kind==='flat',R=r+.003;
  const y=sash?3.501:front?3.142:3.838;
  const z=kind==='center'?-.641:door?-.143:front?-.109:-.106;
  const bottom=door?.18:front?.695:sash?1.285:1.744;
  const bars=front?bronze:white,glass=front?0x6f9088:0x566266;
  if(sash){
   box(x,y,-.406,r*2,top-y,.928,white);
   for(let i=0;i<3;i++)wall(x,3.823+i*.426,.068,2*r,.013,0xafa8a0);
   box(x,y-.067,.058,2*r+.163,.128,.192,cream)
  }else{
   // The triangular infill follows the arch itself. This keeps the
   // lobby visibly hollow when viewed along Nassau from the corner.
   for(let i=0;i<16;i++){
    const p=(j,t)=>{
     const k=j*PI/16;
     return xyz(x+r*cos(k),t?top:y+r*sin(k),.058)
    };
    quad(p(i,0),p(i,1),p(i+1,1),p(i+1,0),white)
   }
   band(x,y,R,.177,.109,white,z,glass,1,16);
   band(x,y,R+.117,.049,.157,cream,null,null,1,16);
   band(x,y,r-.059,.064,z+.031,bars,null,null,1,16);
   const cut=front?0:r*.419,spokes=front?6:4;
   if(!front)band(x,y,cut-.027,.058,z+.038,white);
   for(let i=1;i<spokes;i++){
    const c=cos(i*PI/spokes),s=sin(i*PI/spokes);
    stroke(x+cut*c,y+cut*s,x+(r-.037)*c,y+(r-.037)*s,z+.043,front?.034:.051,bars)
   }
   box(x,y+r+.069,.095,.266,.183,.157,cream)
  }
  if(door){
   floor(x,.159,z*.52,2*r+.02,.238-z,cream);
   wall(x,.183,z,2*r,y-.183,0x9fa6a2,'glazing');
   wall(x,.193,z+.013,2*r,y-.203,0x90b4b8,'west pane');
   // The outer panes stay fixed. Slim rails distinguish the pair
   // of central leaves and cast shadows onto the transom.
   const jamb=kind==='center'?0xbabdb9:bronze;
   for(const u of [-1.024,0,1.024])box(x+u,.194,z+.031,.051,2.237,.081,jamb);
   for(const u of [-.129,.129]){
    box(x+u,1.023,z+.152,.029,.672,.029,brass,'brass');
    for(const y of [1.041,1.647])box(x+u,y,z+.113,.031,.027,.082,brass,'brass')
   }
   box(x,.153,z+.024,2*r,.126,.082,jamb);
   box(x,.18,z+.058,2.04,.16,.035,brass,'brass');
   box(x,2.361,z+.04,2*r,.093,.089,jamb);
   if(front){
    pole(x,2.82,z*.48,.018,.34,bronze,.018,6);
    pole(x,2.64,z*.48,.11,.16,0xffe6b3,.11,8)
   }
  }else{
   box(x,.032,-.406,2*r,bottom-.032,.931,pink);
   box(x,bottom-.178,.034,2*r+.206,.163,.288,front?cream:white);
   if(!front&&!sash){
    box(x,.35,.068,1.123,.541,.047,0xa8917e);
    box(x,.407,.096,1.025,.409,.021,0xbda38b)
   }
   wall(x,bottom,z,2*r,y-bottom,glass,'lite');
   wall(x,bottom,z+.013,2*r,y-bottom,0x89a6b5,'west pane');
   if(!sash)for(const d of both)box(x+d*r*.37,bottom,z+.042,.058,y-bottom,.061,bars);
   if(front)box(x,2.378,z+.048,2*r,.063,.063,bars)
  }
  box(x,y-.073,z+.027,2*r,.091,.129,bars);
  for(const d of both){
   box(x+d*(r-.032),bottom,z+.041,.075,y-bottom,.075,bars);
   box(x+d*(r+.076),bottom,.042,.165,y-bottom,.142,cream);
   box(x+d*(r+.042),y-.084,.094,.301,.129,.219,white)
  }
 }
 const openings=front?
  [[-22.008,1.642,'lobby'],[-17.125,1.649,'center'],[-12.243,1.642,'display']]:
  [[16.158,.691,'flat'],[18.957,.691,'flat'],[22.617,1.189,'fan'],[26.271,1.191,'fan'],
   [29.928,1.189,'fan'],[33.634,.691,'flat'],[36.326,.691,'flat']];
 let l=lo;
 for(const [x,r,k] of openings){
  pier(l,x-r);light(x,r,k);l=x+r
 }
 pier(l,hi);
 if(front){
  // A short rail by the central reveal. No stair has been added
  // under the obscured left display.
  for(const f of [-.462,.061,.584]){
   pole(-18.638,.143,f,.024,.895,iron);
   g.trunks.push([-18.638,f-s,.036])
  }
  box(-18.638,1.017,.061,.052,.043,1.151,iron);
  for(const x of [-24.297,-19.556,-14.69,-9.97]){
   pole(x,.411,.242,.236,4.169,white,.194,12);
   for(const [y,r,h] of [[.148,.338,.328],[.453,.299,.081],[4.45,.267,.176],[4.611,.341,.093],[4.702,.396,.11]]){
    box(x,y,.226,r*2,h,r*2,white)
   }
   for(let i=0;i<4;i++){
    const u=x+(i-1.5)*.117;
    box(u,4.232,.428,.048,.239,.068,cream)
   }
  }
 }else{
  for(const x of [20.648,24.425,28.094,31.875]){
   box(x,.916,.078,.324,3.874,.331,white);
   for(const y of [.842,1.106,4.673,4.803])box(x,y,.097,.517,.131,.48,cream)
  }
 }
 for(const [y,h,d,c] of [[4.851,.113,.22,cream],[4.945,.221,.431,white],[5.16,.171,.213,cream],[5.321,.145,.337,white],[5.466,.076,.445,cream]]){
  box(mid,y,(d-.043)/2,w+.008,h,d+.043,c)
 }
 for(let i=.19;i<w;i+=.277)box(lo+i,5.147,.214,.15,.165,.204,white)
}

// A small relief between the top sashes is repeated on both faces.
// The ring and ribbons represent the lighter patches visible in E28.
function wreath({canvas}){
 return canvas('Bank wreaths',128,256,c=>{
  const path=(x,y,w,h,t,angle=0)=>{
   c.fillStyle=t;c.beginPath();c.ellipse(x,y,w,h,angle,0,2*PI);c.fill()
  };
  for(const d of [1,0]){
   c.save();c.translate(64+d*3,84+d*6);
   const light=d?'#614535':'#f6e5cc',dark=d?'#614535':'#b89c80';
   for(const s of both){
    c.save();c.scale(s,1);
    path(31,103,11,48,dark,-.196);
    path(21,53,9,37,light,-.549);
    path(41,126,11,23,light,-.387);
    path(19,-41,11,22,light,.803);c.restore()
   }
   for(let i=0;i<20;i++){
    const k=i*PI*.1;
    path(41*cos(k),41*sin(k),17,9,i%2?light:dark,k+.86)
   }
   path(0,57,14,19,light);path(0,-57,12,18,dark);
   path(0,-61,8,11,light);c.restore()
  }
 },'cutout')
}

function upper(g,front){
 const {at,box,wall,quad,xyz,band,window,wreath}=g;
 const l=front?a:s,r=front?b:n,mid=(l+r)/2,w=r-l;
 const upper=front?Array.from({length:6},(_,i)=>-23.393+i*2.506):
   [16.081,19.207,22.454,30.012,31.913,33.678,36.241];
 const lintel=(x,y,w)=>{
  for(let i=-1;i<=1;i++){
   const p=(d,t)=>xyz(x+(w+(t?.335:.023))*(i+d*.463)/3,y+t*(i?.279:.397),.169);
   quad(p(-1,0),p(1,0),p(1,1),p(-1,1),i?stone:trim);
   quad(p(-1,0),xyz(x+w*(i-.46)/3,y-.033,.029),xyz(x+w*(i+.46)/3,y-.033,.029),p(1,0),shadow)
  }
 };
 for(const x of upper){
  const thin=x===31.913,ww=thin?.392:1.116;
  for(const [j,y] of [5.823,8.537,11.624,14.809].entries()){
   const arch=j===2,tall=j===3,h=arch?1.508:tall?2.088:1.915;
   const index=Math.round(Math.abs(x)*7)+j;
   window(x,y,ww,h,.023,[0x596564,0x536166,0x4d565b,0x59666a][index%4],index%3?.16:0);
   box(x,y-.089,.077,ww+.22,.087,.214,stone);
   if(arch){
    const radius=ww/2;
    band(x,y+h,radius,.14,.123,cream,.023,0x596268);
    band(x,y+h,radius+.142,.103,.136,stone);
    band(x,y+h,radius+.245,.05,.149,cream);
    wall(x,y+h-.047,.167,ww,.057,cream);
    for(const d of both)box(x+d*(radius+.135),y+h-.102,.091,.359,.116,.257,cream)
   }else if(tall){
    for(const d of both)box(x+d*(ww/2+.074),y-.021,.071,.136,h+.114,.149,trim);
    box(x,y+h+.028,.09,ww+.582,.125,.236,cream);
    box(x,y+h+.121,.047,.424,.12,.13,stone)
   }else lintel(x,y+h-.04,ww)
  }
 }
 const floral=front?Array.from({length:7},(_,i)=>-24.435+i*2.441):
   [14.944,17.635,20.821,23.865,28.738,32.694,34.955,37.422];
 for(const u of floral)wall(u,14.985,.174,.681,1.817,0xfff7eb,wreath);
 // Thin stone spring course crosses the fourth-storey arches.
 for(const [y,h,d,c] of [[13.049,.061,.057,trim],[13.24,.081,.096,cream],
  [14.476,.087,.157,stone],[14.561,.116,.234,cream],[17.321,.091,.188,0x755a4b],
  [17.427,.136,.227,0x934846]]){
  if(y<14){
   let head=l;
   for(const x of upper){
    const r=x===31.913?.482:.863;
    if(x-r>head)box((x-r+head)/2,y,d/2,x-r-head,h,d,c);
    head=x+r
   }
   if(head<r)box((head+r)/2,y,d/2,r-head,h,d,c)
  }else box(mid,y,d/2,w+.018,h,d,c)
 }
 if(!front)oriel(g);
 // A deep, flat metal cornice silhouettes the crown. Its projecting
 // soffit and folded lip are visible in the lower sidewalk views.
 if(front)at(0,-s);else at(b,0,PI/2);
 for(const [y,h,d,c] of [[17.837,.13,.28,soot],[18.258,.246,.46,0x48443f],[18.501,.132,.514,soot],[18.64,.176,.989,iron],[18.809,.365,.891,0x343836],[19.162,.101,1.016,iron],[19.254,.148,1.193,0x4b504c],[19.398,.119,1.224,iron]]){
  box(mid,y,d/2,w+.034,h,d,c)
 }
 for(let i=.396;i<w-.1;i+=.769)box(l+i,18.146,.239,.203,.541,.579,soot)
}

function oriel({at,box,wall,xyz,quad,window}){
 const z=-26.271;
 // Two storeys project over the centre arch. A flush triplet
 // continues the axis through the arched storey and the top band.
 for(const y of [11.692,14.81])for(const d of [-1,0,1]){
  window(-z+d*1.119,y,1.025,2,.046,0x4c5959,.227);
  box(-z+d*1.119,y+1.966,.121,1.114,.155,.268,trim);
  box(-z+d*1.119,y-.092,.115,1.114,.094,.236,trim)
 }
 const p=[[-1.848,.017],[-.81,.991],[.81,.991],[1.848,.017]];
 for(const y of [5.582,11.126]){
  const a=p.map(([u,f])=>xyz(-z+u,y,f));
  quad(...a,soot)
 }
 for(let i=0;i<3;i++){
  const [u,f]=p[i],[v,t]=p[i+1],w=hypot(v-u,t-f);
  at(b+(f+t)/2,z-(u+v)/2,PI/2-atan2(t-f,v-u));
  box(0,5.528,-.076,w+.024,5.603,.157,soot);
  for(const y of [5.812,8.642]){
   window(0,y,w-.211,2.061,.037,0x546469,.171);
   wall(0,y+.061,.069,.051,1.992,soot)
  }
  for(const x of both)box(x*(w/2-.036),5.645,.053,.133,5.373,.138,0x413f39);
  for(const y of [5.562,7.996,8.421,10.852])box(0,y,.048,w+.105,.169,.256,y<6?bronze:iron);
  box(0,11.013,.027,w+.153,.139,.378,copper)
 }
}

// The office runs to the Small World party line. Measure u northwards
// along Witherspoon. The June 2026 west view resolves four upper lights
// over an uninterrupted wall, with the glazing concentrated at the stair.
function office({at,box,wall,pole,solids,trunks,window,canvas}){
 const x=-8.16,end=56,depth=x+23.35,width=end-n;
 const key=canvas('Witherspoon buff brick',256,256,c=>{
  c.fillStyle='#bba889';c.fillRect(0,0,256,256);
  for(let j=0;j<24;j++)for(let i=-1;i<8;i++){
   const u=(i+(j%2)*.5)*32,v=j*256/24,t=(i+8)%8+j*8;
   const light=79.5+2.1*sin(41.287*t)+1.32*sin(9.341*t);
   c.fillStyle='hsl('+(36+sin(t*56.7)*1.8)+' 41% '+light+'%)';
   c.fillRect(u+.66,v+.494,30.68,9.68);
   c.fillStyle='#fff9da6a';c.fillRect(u+.8,v+.629,30.18,.65);
   c.fillStyle='#805d452c';
   for(let k=0;k<11;k++)c.fillRect(u+15.5+14.4*cos(8*t+9.617*k),
    v+4.82+3.67*sin(93*k+t*7.39),1.62,1.041)
  }
 });
 at(x,0,PI/2);
 const main=11.075,step=12.27,riser=41.81;
 box((n+end)/2,.012,-depth/2,width,main-.012,depth,0xffffff,key,1.847);
 solids.push([-23.35,-end,x,-n]);
 // The doorway steps up to a taller parapet, followed by a set-back
 // rooftop volume. The depth of the latter is estimated from the roof.
 box((n+riser)/2,main,-depth/2,riser-n,step-main,depth,0xffffff,key,1.847);
 for(const [l,r,y] of [[n,riser,step],[riser,end,main]]){
  box((l+r)/2,y,-depth/2,r-l+.053,.147,depth+.121,trim);
  box((l+r)/2,y+.142,-depth/2,r-l+.078,.081,depth+.193,cream)
 }
 box(41.035,main,-8.21,6.31,3.163,9.593,0xfffef8,key,1.847);
 box(46.626,main,-8.165,5.231,2.718,3.94,0x94938d);
 const start=41.816,c=(start+end)/2,w=end-start;
 box(c,.033,.017,w,.507,.101,0xa39887,'stucco',3.03);
 box(c,.54,.029,w,.115,.165,0xc3b29b);
 // Regular shallow vertical expansion joints and a lower plinth.
 for(const u of [41.816,44.444,47.251,49.94,52.811]){
  wall(u,.66,.012,.072,main-.661,0x967f66);
  wall(u+.033,.66,.017,.023,main-.661,0xf7ebd4);
  wall(u,.081,.079,.016,.463,0x816f5a)
 }
 for(const u of [45.827,48.551,51.281,54.113]){
  for(const d of both)box(u+d*.535,6.987,.019,.068,2.073,.098,0xc7b394);
  window(u,7.055,1.003,1.951,.027,0x49575d,.154);
  box(u,6.933,.074,1.179,.124,.223,0xdecbae);
  wall(u,9.013,.021,1.09,.041,0x938268)
 }
 // One continuous dark reveal joins the vertical stair windows.
 box(38.677,3.349,.018,1.357,step-3.38,.088,0x45403a);
 for(const y of [4.103,6.818,9.554]){
  window(38.677,y,1.061,2.237,.079,0x415058);
  box(38.677,y-.109,.124,1.258,.107,.167,cream)
 }
 // Two slender posts and a white roof frame the glazed entrance.
 const left=38.164,right=41.452,door=(left+right)/2;
 box(door,.112,.087,3.784,3.311,.21,iron);
 wall(door,.274,.204,3.641,3.064,0x68747b,'glazing');
 wall(door,.274,.217,3.633,3.047,0x809799,'west pane');
 for(const dx of [-1.793,-.964,0,.964,1.793])box(door+dx,.209,.233,.067,3.117,.083,soot);
 box(door,2.463,.239,3.693,.087,.091,bronze);
 for(const d of both)box(door+d*.119,.986,.341,.036,.509,.051,brass,'brass');
 for(const u of [left,right]){
  pole(u,.298,1.012,.162,3.059,white,.137,10);
  for(const y of [.142,.317,3.161])box(u,y,1.012,.421,.18,.435,white);
  trunks.push([x+1.012,-u,.237])
 }
 box(door,3.331,.655,3.937,.381,1.483,white);
 box(door,3.706,.681,4.012,.116,1.594,cream);
 box(door,.21,.255,1.92,.16,.035,brass,'brass');
 for(const dl of [-1.1,0,1.1])box(door+dl,3.31,.72,.22,.025,.22,0xffe6b3)
}

// Set the metal seat against the west edge of the existing tree bed.
// This leaves the route between the coffee shop and the portico clear.
function officeWalk({at,box,trunks}){
 const x=-5.893,z=-55.024,silver=0xc5c6bf;
 at(x,z,-PI/2);
 for(const t of [-.743,.743]){
  box(t,.146,.093,.091,.439,.317,0x747571);
  box(t,.529,.048,.114,.072,.593,0x858784);
  box(t,.53,-.182,.074,.636,.052,silver);
  box(t,.543,.261,.073,.284,.063,silver);
  box(t,.787,.027,.076,.063,.509,silver)
 }
 for(let i=0;i<6;i++){
  box(0,.594,-.148+.087*i,1.946,.056,.067,silver);
  box(0,.673+.091*i,-.175,1.946,.069,.064,silver)
 }
 for(let i=-2;i<=2;i++)trunks.push([x,z+.406*i,.327]);
 const u=-5.441,v=-50.452,gray=0x5c625d;
 at(u,v,PI/2);
 box(0,.129,0,.774,.118,.601,0x817966);
 box(0,.237,0,.704,1.338,.529,gray);
 box(0,1.575,0,.748,.069,.571,0x454742);
 for(const d of both){
  box(0,.314,d*.272,.633,1.141,.023,0x666b68);
  for(let i=0;i<4;i++)box(0,1.193+i*.048,d*.293,.443,.027,.026,iron)
 }
 trunks.push([u,v,.402]);
 at()
}

function body({at,box,wall,solids,window}){
 const x=(a+b)/2,z=-(n+s)/2,w=b-a,d=n-s;
 at();
 // A flat roof and a deeper return replace the previous shallow hip.
 box(x-.502,.01,z-.502,w-1.004,5.411,d-1.004,cream);
 box(x,5.42,z,w,13.797,d,brick,'redbrick',2.645);
 box(x,19.202,z,w+.085,.263,d+.085,0x54534c);
 box(-15.836,19.458,-19.469,3.229,1.659,3.524,0x978175,'brickwork',2.62);
 box(-15.836,21.041,-19.469,3.371,.162,3.709,0x736e64);
 solids.push([a,-n,b,-s]);
 // Complete the outer corner of the two eaves.
 for(const [y,h,d,c] of [[4.945,.221,.413,white],[5.16,.182,.181,cream],[5.322,.169,.336,white],
  [5.455,.082,.423,cream],[18.216,.444,.463,soot],[18.655,.167,.977,iron],
  [18.816,.393,.891,0x343836],[19.15,.126,1.011,iron],[19.272,.249,1.206,soot]]){
  box(b+d/2,y,-s+d/2,d,h,d,c)
 }
 // E26 looks across the party wall above the oriel next door.
 at(a,0,-PI/2);
 for(const u of [-17.568,-23.178]){
  window(u,14.777,1.043,1.692,.041,0x536667,.355);
  box(u,14.673,.089,1.322,.117,.225,trim);
  box(u,16.451,.068,1.237,.217,.197,stone)
 }
 box(-23.178,17.011,.026,.526,.273,.069,shadow);
 for(let i=0;i<4;i++)wall(-23.178,17.043+.06*i,.071,.471,.03,iron);
 for(const y of [13.029,13.25,14.552,17.326])box(-15.173,y,.056,1.553,.089,.149,trim);
 for(const y of [18.553,19.369])box(-15.498,y,.115,2.194,.147,.31,iron);
 wall(-25.974,18.85,.017,d-.265,.261,soot)
}

export function nassauNinety(g){
 const kit={...g,...details(g),wreath:wreath(g)};
 g.level(-17.125,-s,()=>{
  body(kit);
  for(const front of [true,false]){
   if(front)g.at(0,-s);else g.at(b,0,PI/2);
   ground(kit,front);
   upper(kit,front)
  }
 });
 g.level(-8.16,-39.81,()=>office(kit));
 officeWalk(kit);
 g.at()
}
