// Local coordinates in each front elevation are measured from its center at
// street level. Positive depth projects toward the observer. See NASSAU-EAST.md.
import {eastFinishes,stone,tiles,hedgeLeaves,shutterSlats,roomKey} from './east-finishes.js';
export {stone};
const {PI,cos,sin}=Math;
const cream=0xebe5d4, iron=0x29302e, slate=0x53565b, glass=0x697d86;

export function eastDetails(h) {
 const {buff,lap,painted,displayKey}=eastFinishes(h);
 const {at,xyz,quad,wall,floor,box,pole,shadow,plant,tree,models,solids,directory}=h;

 // Put small signs on one atlas. The background and type are illustrative.
 // Build after assembling all fronts, while the material batches are still open.
 // Retain the lettering proportions on a denser sheet. The same 1792 px
 // width keeps long captions readable and the height stays below 2048 px.
 const signs=new Map(), key='Nassau East lettering', cols=4, rows=18, W=448, H=128, cellH=112;
 function legend(text,x,y,z,w,height,bg='#133c36',ink='#fff5de',font='600',face='Georgia',onFloor=false){
  const name=[text,bg,ink,font,face].join('|');
  if(!signs.has(name)) signs.set(name,{n:signs.size,text,bg,ink,font,face});
  const {n}=signs.get(name);
  if(n>=rows*cols)throw Error('Nassau East sign atlas full');
  const x0=((n%cols)*W+4)/(W*cols),x1=x0+(W-8)/(W*cols);
  const y1=1-(Math.floor(n/cols)*H+4)/(rows*H),y0=y1-(H-8)/(rows*H);
  const p=(s,t)=>onFloor?xyz(x+s*w,y,z+height*(.5-t)):xyz(x+s*w,y+height*t,z);
  quad(p(-.5,0),p(.5,0),p(.5,1),p(-.5,1),0xffffff,key,1,1,1,[x0,y0,x1,y0,x1,y1,x0,y1]);
 }
 function finish(){
  if(signs.size)h.canvas(key,W*cols,cellH*rows,g=>{
   g.scale(1,cellH/H);
   for(const {n,text,bg,ink,font,face} of signs.values()){
    const x=(n%cols)*W,y=Math.floor(n/cols)*H;
    if(bg){g.fillStyle=bg;g.fillRect(x,y,W,H)}
    const lines=text.split('|');
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;
    g.font=font+' '+(lines.length===1?86:52)+'px '+face;
    for(const [i,line] of lines.entries()){
     const baseline=y+H*.53+(i-(lines.length-1)/2)*53;
     g.fillText(line,x+W/2,baseline,W-31);
    }
   }
  },'leaf');
  at();
 }

 function visit(name,address,x,z,width,view){
  directory.push({name,address:address+' Nassau St',x,z,nx:0,nz:z>0?-1:1,width,...(view?{view}:{})});
 }
 // A bay's glazing sits behind the jambs, with a separate lower panel and
 // transom bar. Keep the sign independent of the bay proportions.
 function display(x,y,z,w,height,frame,style=0,n=2,sill=.38,panel=frame){
  const X=x-w/2,b=y+sill,t=y+height;
  const styles=Array.isArray(style)?style:[style];
  // Join adjacent panels behind mullions so the display keeps its proportions
  // across a wide opening. The sign can span more than one window.
  const jamb=i=>X+w*Math.round(n*i/styles.length)/n;
  for(const [j,k] of styles.entries()){
   const u=(k%4)/4+.003,v=Math.floor(k/4)/3+.004;
   const u1=u+1/4-.006,v1=v+1/3-.008;
   quad(xyz(jamb(j),b,z-.083),xyz(jamb(j+1),b,z-.083),xyz(jamb(j+1),t,z-.083),xyz(jamb(j),t,z-.083),
        0xffffff,displayKey,1,1,.91,[u,1-v1,u1,1-v1,u1,1-v,u,1-v]);
  }
  // A display head is level across a storefront, but the pavement may
  // fall away below the lower end of its sill. Continue low bases below it.
  const bottom=y<.301?-.141:y;
  if(sill>0)box(x,bottom,z-.034,w,y+sill-bottom,.136,panel);
  for(let i=0;i<=n;i++)box(X+i*w/n,y+sill,z-.014,.067,height-sill,.17,frame);
  box(x,b-.044,z,w,.073,.235,frame);
  box(x,t-.055,z,w,.077,.213,frame);
  wall(x,b+(height-sill)*.67,z,w,.047,frame);
 }
 function face(a,b,c,d,color,key='base',u=1,v=1,ao=1,edge=false){
  // Long pavements follow the same ground as the adjacent streets. Keep
  // UVs continuous across the subdivisions of the local quadrilateral.
  const grass=key==='grass';
  if(grass||(a[1]<.18&&a[1]===b[1]&&a[1]===c[1]&&a[1]===d[1]&&
     ['masonry','concrete','asphalt'].includes(key))){
   const distance=(p,q)=>Math.hypot(p[0]-q[0],p[2]-q[2]);
   const cols=Math.ceil(Math.max(distance(a,b),distance(c,d))/5.67);
   const rows=Math.ceil(Math.max(distance(a,d),distance(b,c))/5.67);
   if(grass||cols>1||rows>1||edge){
    const p=(s,t)=>xyz(...a.map((x,j)=>(x*(1-s)+b[j]*s)*(1-t)+(d[j]*(1-s)+c[j]*s)*t));
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     const l=i/cols,r=(i+1)/cols,front=j/rows,back=(j+1)/rows;
     const points=[p(l,front),p(r,front),p(r,back),p(l,back)];
     // Match the rotated ground grain in build.js, including on raised
     // turf and angled patches at the outer edges of public parks.
     const uv=grass?points.flatMap(([x,,z])=>[(.919*x+.394*z)/10.5,(.394*x-.919*z)/10.5]):
      [u*l,v*front,u*r,v*front,u*r,v*back,u*l,v*back];
     quad(...points,color,key,1,1,ao,uv);
    }
    // Give paths a shallow vertical edge down to the lawn. Reuse the
    // pavement vertices so the two surfaces stay joined on a slope.
    if(edge){
     const shade=grass?0x74694e:key==='asphalt'?0x706964:0xb8ad9f;
     const skirt=(a,b)=>{
      const low=q=>[q[0],-.164,q[2]];
      quad(low(a),low(b),b,a,shade,'base',1,1,.88);
     };
     for(let i=0;i<cols;i++){
      skirt(p(i/cols,0),p((i+1)/cols,0));
      skirt(p((i+1)/cols,1),p(i/cols,1));
     }
     for(let i=0;i<rows;i++){
      skirt(p(0,(i+1)/rows),p(0,i/rows));
      skirt(p(1,i/rows),p(1,(i+1)/rows));
     }
    }
    return;
   }
  }
  quad(xyz(...a),xyz(...b),xyz(...c),xyz(...d),color,key,u,v,ao);
 }
 function paving(a,b,c,d,color,key,u,v){
  face(a,b,c,d,color,key,u,v,1,true);
 }
 // Shells with open ground floors have two full-depth jamb walls. Individual
 // bays can then be inset without drawing shop textures over a solid brick box.
 function shell(a,b,z,d,y,tint,k='stucco',open=0,scale=k==='brickwork'?2.15:2.6){
  at((a+b)/2,z);
  mass(b-a,d,y,tint,k,open,scale);
 }
 function mass(w,d,y,tint,k='stucco',open=0,scale=k==='brickwork'?2.15:2.6,inset=0,slice='front'){
  // The relief mesh sits 8 cm below the road datum. Carry walls past
  // it so the lower edge cannot expose sky under a house from across
  // an open lawn. No additional faces or collision spans are needed.
  const foundation=-.227;
  if(open>0){
   for(const side of [-1,1])box(side*(w/2-.062),foundation,-d/2,.115,open-foundation,d,tint,k,scale);
   wall(0,foundation,-d+.016,w,open-foundation,tint,k,w/scale,(open-foundation)/scale);
  }
  const start=open>0?open:foundation;
  box(0,start,-d/2,w-.004,y-start,d,tint,k,scale);
  // Approximate mildly angled walls with short axis-aligned collision spans.
  // A single enclosing rectangle could otherwise extend across a side walk.
  const origin=xyz(0,0,0),u=xyz(1,0,0);
  const cx=Math.abs(u[0]-origin[0]),sx=Math.abs(u[2]-origin[2]);
  // Keep the strips parallel to the most constrained public approach.
  // A lane beside the building follows its depth instead of its front.
  const across=slice!=='side'&&(cx<sx||inset>0);
  const drift=across?w*Math.min(cx,sx):d*sx;
  const n=Math.max(1,Math.ceil(drift/(inset?.264:.432)));
  const width=w-2*inset,depth=d-2*inset;
  for(let i=0;i<n;i++){
   const p=[];
   for(const t of [0,1])for(const j of [i,i+1])p.push(
    across?xyz(width*(j/n-.5),0,-depth*t-inset):xyz(width*(t-.5),0,-depth*j/n-inset));
   const xs=p.map(a=>a[0]),zs=p.map(a=>a[2]);
   solids.push([Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]);
  }
 }
 function turf(a,b,front=-9.55,back=-42){
  apron(a,b,back,front,0xc8d398,'grass',.085);
 }
 function apron(a,b,back,front=-9.55,tint=0xf6ede1,k='concrete',y=.136){
  at();
  const scale=k==='grass'?5:k==='asphalt'?9.85:1.77;
  paving([a,y,front],[b,y,front],[b,y,back],[a,y,back],tint,k,(b-a)/scale,(front-back)/scale);
 }
 function hedge(a,b,z,h=.85,d=.83,tint=0xd4dfaa){
  at();
  const n=Math.max(2,Math.ceil((b-a)/Math.max(.55,d*.8)));
  box((a+b)/2,.065,z,(b-a)*.993,h*.82,d*.726,tint,hedgeLeaves,1.157);
  for(let i=0;i<n;i++){
   const x=a+(i+.5)*(b-a)/n;
   plant(x,z,h*.607,.561*d,tint===0xd4dfaa?0x8ca356:tint,5);
   plant(x-.106,z+.337*d,h*(.541+.15*sin(i*1.47)),.331*d,tint===0xd4dfaa?0x879752:tint,4);
  }
  shadow((a+b)/2,.142,z,b-a+1.1,d*1.45);
 }
 // A few high crowns inside the properties help frame the recessed fronts.
 // Street trees and their sidewalk clearance belong to the corridor.
 function gardenTree(x,z,height,width=1,tint=0x87975e){
  tree(x,z,height,width);
  h.trunks.push([x,z,height*.018]);
  const r=height*.311*width;
  for(let i=0;i<4;i++){
   const a=i*2.379+height;
   plant(x+cos(a)*r*.589,z+sin(a)*r*.589,height*(.644+.092*(i%2)),r*.573,tint,7);
  }
  at();
  shadow(x,.096,z,r*2.185,r*1.735);
  shadow(x,.098,z,1.84,1.84);
 }
 function railFence(a,b,z,height=1.105,y=.099){
  const k='Garden railings';
  h.canvas(k,384,256,g=>{
   g.fillStyle='#272a2a';
   for(let j=0;j<12;j++){
    const u=j*32+16;
    // Keep the vertical bars distinct when seen across the carriageway.
    g.fillRect(u-3,17,6,239);
    g.beginPath();g.moveTo(u,0);g.lineTo(u-5,17);g.lineTo(u,26);g.lineTo(u+5,17);
    g.closePath();g.fill();
    g.fillRect(u-5,25,10,5);
   }
  },'leaf');
  at();
  const n=Math.ceil((b-a)/2.443),w=(b-a)/n;
  wall((a+b)/2,y+.051,z,b-a,height,0xffffff,k,n,1);
  for(const q of [.139,.861])box((a+b)/2,y+q*height,z,b-a,.041,.058,iron);
  for(let j=0;j<=n;j++){
   const x=a+j*w;
   box(x,y,z,.078,height+.128,.081,iron);
   box(x,y+height+.058,z,.111,.062,.113,iron);
   pole(x,y+height+.117,z,.062,.113,iron,.014,4);
  }
 }
 // Thin balusters and fence pales share a small cutout texture. Substantial
 // wood rails and corner posts retain depth in grazing views down a porch.
 function balusters(a,b,y,z,wood=cream,height=.871,picket=false){
  const k=picket?'Picket pales':'Porch balusters';
  h.canvas(k,128,192,g=>{
   g.fillStyle='#ffffff';
   for(let j=0;j<4;j++){
    const u=j*32+16;
    if(picket){
     g.beginPath();g.moveTo(u,0);g.lineTo(u-10,17);g.lineTo(u-10,192);g.lineTo(u+10,192);g.lineTo(u+10,17);
     g.closePath();g.fill();
    }else{
     g.fillRect(u-4,11,8,172);
     for(const v of [13,149])g.fillRect(u-6,v,12,34);
     for(const v of [42,54,139])g.fillRect(u-7,v,14,8);
    }
   }
  },'leaf');
  const w=b-a,mid=(a+b)*.5;
  wall(mid,y,z,w,height,wood,k,Math.max(1,Math.round(w/(picket?.566:.558))),1);
  for(const t of picket?[.178,.714]:[.092,.917]){
   box(mid,y+t*height,picket?z-.071:z,w,.073,.11,wood);
  }
 }
 function post(x,y,z,height,wood=cream,w=.148,turned=true){
  if(!turned){
   box(x,y,z,w,height,w,wood);
  }else{
   box(x,y,z,w,height*.334,w,wood);
   pole(x,y+height*.33,z,w*.435,height*.43,wood,w*.338,6);
   box(x,y+height*.75,z,w,height*.25,w,wood);
   for(const f of [.327,.753])box(x,y+height*f,z,w*1.166,.07,w*1.166,wood);
  }
  box(x,y+.024,z,w*1.34,.127,w*1.34,wood);
  box(x,y+height-.139,z,w*1.48,.158,w*1.48,wood);
 }
 function pickets(a,b,z,y=.112,height=1.156,wood=cream){
  at();
  balusters(a,b,y,z,wood,height,true);
  const n=Math.max(1,Math.ceil((b-a)/2.478));
  for(let j=0;j<=n;j++){
   const x=a+j*(b-a)/n;
   box(x,y,z-.049,.123,height+.062,.126,wood);
   box(x,y+height+.036,z-.049,.154,.073,.149,wood);
   pole(x,y+height+.099,z-.049,.098,.109,wood,.014,4);
  }
 }
 function planter(x,z,s=.46,y=.135){
  at();
  pole(x,y,z,s*.53,s*1.2,0xded6bf,s*.83,7);
  pole(x,y+s*1.08,z,s*.88,s*.17,0xbaaf98,s*.87,7);
  plant(x,z,y+s*1.85,s*.91,0x6e924d,7);
  shadow(x,y+.004,z,s*2.9,s*2.9);
 }
 function patio(x,z,y=.145,rotation=0){
  models.push(['cafe',x,y,z,rotation,0xffffff]);
  at();shadow(x,y+.008,z,2.25,1.67);
 }
 function umbrella(x,z,y,color,r=1.1,folded=false){
  at();
  pole(x,y,z,.023,2.48,0x6e523e,.023,6);
  const edge=folded?1.03:1.96, shade=folded?.23:r;
  for(let i=0;i<8;i++){
   const a=i*PI/4,b=(i+1)*PI/4;
   const pt=(t,h,v)=>[x+v*cos(t),y+h,z+v*sin(t)];
   face(pt(a,edge,shade),pt(a,2.48,.028),pt(b,2.48,.028),pt(b,edge,shade),color);
   if(!folded)face(pt(b,edge-.12,shade),pt(a,edge-.12,shade),pt(a,edge,shade),pt(b,edge,shade),color);
  }
 }

 // Glazing is inset between the jambs. A projecting sill and the shadow on
 // both reveals are more legible in motion than a regular grid of white lines.
 function sash(x,y,w=1.05,height=1.55,trim=cream,z=0,panes=1,rows=2,tint=glass,shutter=0,flat=false){
  wall(x,y-.066,z+.019,w+.155,height+.144,trim);
  const v=xyz(x,y,z),i=Math.abs(Math.floor(v[0]*3.769+v[2]*5.171+y*11.827))%6;
  const u=(i%3)/3+.004,t=1-Math.floor(i/3)*.5-.006;
  const a=u+1/3-.008,b=t-.488;
  const c=s=>Math.round(164+((tint>>s)&255)*.352);
  const tone=(c(16)<<16)|(c(8)<<8)|c(0);
  const p=(s,h)=>xyz(x+s*w/2,y+h*height,z+.034);
  quad(p(-1,0),p(1,0),p(1,1),p(-1,1),tone,roomKey,1,1,.87,[u,b,a,b,a,t,u,t]);
  const side=w/2;
  for(const s of [-1,1]){
   const a=x+s*side;
   if(flat){
    if(shutter){
     const sw=Math.min(.406,.389*w);
     wall(a+s*(sw/2+.089),y-.059,z+.053,sw,height+.125,shutter,shutterSlats,1,2);
    }
    continue;
   }
   face([a,y,z+.032],[a,y,z+.105],[a,y+height,z+.105],[a,y+height,z+.032],0x8d8880);
   wall(a+s*.035,y-.055,z+.106,.07,height+.12,trim);
   if(shutter){
    const sw=Math.min(.39,w*.39),sx=a+s*(sw/2+.088);
    box(sx,y-.06,z+.044,sw,height+.123,.075,shutter);
    for(const t of [.23,.76])wall(sx,y+height*(t-.19),z+.088,sw*.817,height*.409,shutter,shutterSlats);
   }
  }
  for(let i=1;i<panes;i++)wall(x-side+i*w/panes,y,z+.063,.03,height,trim);
  for(let j=1;j<rows;j++)wall(x,y+j*height/rows-.022,z+.065,w,j*2===rows?.062:.027,trim);
  if(flat){
   wall(x,y-.105,z+.08,w+.241,.085,trim);
  }else{
   box(x,y-.105,z+.09,w+.27,.095,.245,trim);
   box(x,y+height,z+.064,w+.2,.088,.118,trim);
  }
 }
 // Small high and rear windows share the same glazing, with a painted
 // surround to keep the cost of the less visible elevations down.
 function rearSash(x,y,w,h,trim,z,n=2,m=2,tint,shutter){
  sash(x,y,w,h,trim,z,n,m,tint,shutter,true);
 }
 function oldSash(x,y,w,height,z=0,tint=0xfaefda){
  wall(x,y,z+.022,w,height,tint,'window');
  box(x,y-.06,z+.093,w+.135,.101,.24,tint);
  box(x,y+height-.055,z+.055,w+.055,.085,.122,tint);
 }
 function arc(x,y,z,radius,thickness,stone=cream,glassColor=glass,count=12,aspect=1){
  const point=(a,r,d)=>[x+r*cos(a),y+aspect*r*sin(a),z+d];
  for(let i=0;i<count;i++){
   const a=PI*i/count,b=a+PI/count;
   face(point(a,0,.012),point(a,radius,.012),point(b,radius,.012),point(b,0,.012),glassColor,'lite');
   face(point(a,radius,.032),point(a,radius+thickness,.032),point(b,radius+thickness,.032),point(b,radius,.032),stone);
   if(i%3===0&&i)face(point(a,0,.023),point(a-.03,radius,.023),point(a+.03,radius,.023),point(a,0,.023),stone);
  }
 }
 function door(x,y,z,w=1.07,height=2.23,color=iron,glassKey='glazing',pane=.72){
  wall(x,y,z,w+.12,height+.059,color);
  wall(x,y+.29,z+.017,w*pane,height-.49,0xc4ced2,glassKey,1,1,.67);
  wall(x,y+.047,z+.014,w*.81,.055,0xafa799);
  box(x+w*.39,y+.77,z+.082,.042,.36,.09,0xb5a571,'brass');
  const bottom=y<.282?-.12:y-.06;
  box(x,bottom,z+.093,w+.2,y+.02-bottom,.34,0xb4aa98);
 }
 function light(x,y,z,shade=iron){
  box(x,y,z,.088,.165,.21,shade);
  pole(x,y-.05,z+.138,.078,.235,0xf6dfaa,.102,5);
  pole(x,y+.184,z+.138,.143,.13,shade,.023,5);
 }
 function stair(x,z,y,n,w,step=.3,rise=.161,tint=0xe2dad0){
  // Continue low risers into the terrain beneath fixed thresholds.
  const base=y<.233?-.124:y-.11;
  for(let j=0;j<n;j++)box(x,base,z-(j+.5)*step,w,y-base+rise*(j+1),step+.006,tint,'concrete',1.4);
  for(const s of [-1,1]){
   const X=x+(w/2-.098)*s;
   for(const j of [0,n-1]) pole(X,y+rise*(j+1),z-(j+.5)*step,.025,.84,iron,.025,5);
   for(const dy of [0,.48]){
    const p=(t,h)=>[X,y+rise*(t+1)+.84+dy-.48+h,z-(t+.5)*step];
    face(p(-.22,0),p(n-.72,0),p(n-.72,.041),p(-.22,.041),iron);
   }
  }
 }

 // Use the ridge's horizontal position in texture space. A collapsed
 // rectangular UV would otherwise pull every course toward one corner.
 function triangle(l,r,tip,color,k,u,v){
  const p=xyz(...tip);
  quad(xyz(...l),xyz(...r),p,p,color,k,1,1,1,[0,0,u,0,u/2,v,u/2,v]);
 }
 // A front gable has a real ridge and two roof planes. The front triangle,
 // its barge boards and overhanging roof are separate from the body.
 function gable(x,z,w,d,y,rise,color,k='stucco',roof=slate,trim=cream,over=.19){
  const w2=w/2,r=w2+over, eave=y-rise*over/w2;
  for(const side of [-1,1]){
   const X=x+side*r,Y=y+rise;
   face([X,eave,z+over],[X,eave,z-d-over],[x,Y,z-d-over],[x,Y,z+over],roof,tiles,d/3.57,Math.hypot(r,Y-eave)/1.786);
   face([X,eave-.115,z+over],[X,eave,z+over],[x,Y,z+over],[x,Y-.115,z+over],trim);
   face([X,eave-.135,z+over],[X,eave,z+over],[X,eave,z-d-over],[X,eave-.135,z-d-over],trim);
  }
  for(const Z of [z,z-d]){
   triangle([x-w2,y,Z],[x+w2,y,Z],[x,y+rise,Z],color,k,w/2.6,rise/2.6);
  }
 }
 function pitched(x,z,w,d,y,rise,color,k='stucco',roof=slate,trim=cream,cover=tiles){
  const l=x-w/2,r=x+w/2,mid=z-d/2;
  for(const Z of [z+.21,z-d-.21]){
   const sh=y-rise*.21/(d/2);
   face([l-.23,sh,Z],[r+.23,sh,Z],[r+.23,y+rise,mid],[l-.23,y+rise,mid],roof,cover,w/3.57,Math.hypot(rise,d/2)/1.786);
   face([l-.23,sh-.149,Z],[r+.23,sh-.149,Z],[r+.23,sh,Z],[l-.23,sh,Z],trim);
   for(const X of [l-.23,r+.23]){
    face([X,sh-.125,Z],[X,sh,Z],[X,y+rise,mid],[X,y+rise-.125,mid],trim);
   }
  }
  for(const X of [l,r]){
   triangle([X,y,z],[X,y,z-d],[X,y+rise,mid],color,k,d/2.6,rise/2.6);
  }
 }
 function dormer(x,z,y,w=1.45,height=1.43,rise=.49,tint=0xefebdc){
  box(x,y,z-1.05,w,height,2.1,tint,'stucco',2.1);
  gable(x,z,w,2.12,y+height,rise,tint,'stucco',slate,cream,.133);
  sash(x,y+.166,w-.36,height-.35,cream,z,2,2);
 }
 return {legend,finish,visit,display,face,paving,shell,mass,turf,apron,hedge,gardenTree,buff,lap,painted,railFence,planter,patio,umbrella,
  balusters,post,pickets,sash,rearSash,oldSash,arc,door,light,stair,gable,pitched,dormer};
}
