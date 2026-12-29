import {reviewSheets,chartLayout} from './audit-areas.js';
// Streets are rectified local model metres. The review status follows the
// nearest marked street, never the underlying OSM building or the whole block.
const palette={audited:'#68e2ba',partial:'#ffd18b',base:'#a4b8c1'};
const $=id=>document.getElementById(id);
function svg(parent,type,attrs,text){
 const e=document.createElementNS('http://www.w3.org/2000/svg',type);
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
 if(text)e.textContent=text;
 parent.append(e);return e
}
// A full ground audit calls this at 15 cm intervals. Every segment is in
// each cell it could reach. Keep the source order to resolve ties at joins.
const indexes=new WeakMap();
const bucket=v=>Math.floor(v/24),key=(i,j)=>i*65536+j;
function makeIndex(areas){
 const cells=new Map();
 for(const area of areas)for(const line of area.segments){
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[u,v]=line[i],dx=u-a,dz=v-b;
   const r=area.radius,segment={area,a,b,dx,dz,length2:dx*dx+dz*dz};
   for(let l=bucket(Math.min(a,u)-r);l<=bucket(Math.max(a,u)+r);l++){
    for(let n=bucket(Math.min(b,v)-r);n<=bucket(Math.max(b,v)+r);n++){
     const k=key(l,n);
     if(!cells.has(k))cells.set(k,[]);
     cells.get(k).push(segment)
    }
   }
  }
 }
 indexes.set(areas,cells);
 return cells
}
export function locateArea(areas,x,z){
 const index=indexes.get(areas)||makeIndex(areas),near=index.get(key(bucket(x),bucket(z)));
 let best,dist=Infinity;
 if(!near)return;
 for(const {area,a,b,dx,dz,length2} of near){
  const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/length2));
  const d=Math.hypot(a+t*dx-x,b+t*dz-z);
  if(d<dist&&d<=area.radius){dist=d;best=area}
 }
 return best
}
// A match is local to a camera, including its heading and pitch.
export function viewLevel(area,x,z,yaw,pitch=0){
 if(!area)return 'base';
 if(area.level!=='audited')return area.level;
 return area.views.some(([u,v,a,p])=>Math.hypot(x-u,z-v)<1.9&&Math.cos(yaw-a)>.953&&Math.abs(pitch-p)<.22)?'audited':'partial'
}
// Older field notes include the capture month in the label. Keep that
// date with its image, even when a nearby station has newer photography.
export function panoramaCaption(ref,pairs){
 const stamp=/ · ((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4})$/.exec(ref.label);
 const label=stamp?ref.label.slice(0,stamp.index):ref.label;
 if(ref.date||stamp)return {label,date:ref.date||stamp[1]};
 const id=new URL(ref.url).searchParams.get('pano');
 const same=pairs.find(view=>id&&new URL(view.url).searchParams.get('pano')===id);
 return {label,date:same?.date}
}
export function coverage(data,town,visit,ground,review){
 const dialog=$('coverage'),map=$('auditMap'),select=$('auditSelect');
 const {areas,levels}=data;
 $('auditCount').textContent=String(areas.length);
 const context={name:'Unmarked scenery',id:'context',level:'base',photos:[],
  scope:'This point lies outside the marked street sections. The surrounding scenery provides context for the walk.',
  remaining:'Collect photos in both directions and mark the limits of a new section before starting a review.'};
 const sheets=reviewSheets(areas),order=sheets.flatMap(sheet=>sheet.rows);
 const picker=$('auditRegion'),underlay=$('auditBase');
 let current,selected,camera,sheet,framedCamera,backdrop;
 const marks=new Map();
 for(const [index,group] of sheets.entries()){
  picker.add(new Option(group.name,String(index)));
  const list=document.createElement('optgroup');
  list.label=group.name;
  for(const area of group.rows)list.append(new Option(area.name,area.id));
  select.append(list)
 }
 const elsewhere=new Option(context.name,context.id);
 elsewhere.hidden=true;select.add(elsewhere);
 function nearest(){
  const [x,z]=camera;
  const dist=a=>Math.hypot(x-a.marker[0],z-a.marker[1]);
  return areas.reduce((best,a)=>dist(a)<dist(best)?a:best)
 }
 function region(group,includeCamera){
  // Choosing a section from unmarked scenery restores the street's normal scale.
  if(sheet===group&&framedCamera===includeCamera)return;
  sheet=group;framedCamera=includeCamera;picker.value=String(sheets.indexOf(group));
  $('auditTotal').textContent=group.rows.length+(group.rows.length===1?' section':' sections');
  marks.clear();map.replaceChildren();
  const {X,Y,f,cx,cz,labels,meters}=chartLayout(group.rows,includeCamera?[camera]:[],camera);
  const point=([x,z])=>X(x)+','+Y(z);
  // Reuse the atlas paths without loading another copy of the plan.
  const g=underlay.getContext('2d');
  g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,660,450);
  g.save();g.translate(330-cx*f,225-cz*f);g.scale(f,f);
  backdrop(g,cx,cz,660,450,f,true);g.restore();
  const base=svg(map,'g',{'aria-hidden':true});
  svg(base,'path',{d:'M 27 65 L 41 27 L 25 41 M 41 27 L 45 48',stroke:'#e4e9db','stroke-width':2.4});
  svg(base,'text',{x:46,y:20},'N');
  svg(base,'path',{d:'M 18 427 v 6 h '+meters*f+' v -6',stroke:'#bdc9bf','stroke-width':2});
  svg(base,'text',{x:18+meters*f/2,y:419},meters+' m');
  const streets=svg(map,'g',{}),guides=svg(map,'g',{'pointer-events':'none'}),names=svg(map,'g',{});
  for(const {area,x,y,u:lx,v:ly,w} of labels){
   const grp=svg(streets,'g',{class:'auditArea','data-level':area.level});
   const color=palette[area.level==='audited'?'partial':area.level];
   for(const segment of area.segments){
    const points=segment.map(point).join(' ');
    svg(grp,'polyline',{points,class:'auditHalo',stroke:color});
    svg(grp,'polyline',{points,class:'auditRoute',stroke:color});
    svg(grp,'polyline',{points,stroke:'transparent','stroke-width':19})
   }
   for(const [a,b,yaw] of area.views||[]){
    const arrow=svg(grp,'g',{transform:'translate('+X(a)+','+Y(b)+') rotate('+(-yaw*180/Math.PI)+')'});
    svg(arrow,'path',{d:'M0 -14 L9 6 L0 3 L-9 6 Z',fill:palette.audited,stroke:'#193630','stroke-width':1.6});
   }
   const tag=svg(names,'g',{class:'auditTag'});
   const edge=svg(guides,'line',{x1:x,y1:y,x2:lx,y2:ly,stroke:color,'stroke-width':1.5});
   svg(tag,'circle',{cx:x,cy:y,r:4.8,stroke:'#17272b','stroke-width':2,fill:color});
   svg(tag,'rect',{x:lx-w/2,y:ly-14.5,rx:8,width:w,height:29,fill:'#152629',stroke:palette[area.level],'stroke-width':1});
   svg(tag,'text',{x:lx,y:ly+5.1},area.label);
   for(const node of [grp,tag]){
    svg(node,'title',{},area.name+' · '+levels[area.level]);
    node.onclick=()=>choose(area)
   }
   marks.set(area.id,{grp,tag,edge})
  }
  const [x,z,yaw]=camera;
  if(X(x)>0&&X(x)<660&&Y(z)>0&&Y(z)<450){
   const here=svg(map,'g',{'pointer-events':'none',transform:'translate('+X(x)+','+Y(z)+') rotate('+(-yaw*180/Math.PI)+')'});
   svg(here,'circle',{r:12,fill:'#121b20',opacity:.68});
   svg(here,'path',{d:'M0 -10 L7 7 L0 4 L-7 7 Z',fill:'#ffffff'})
  }
 }
 function choose(area){
  selected=area;
  const target=area===context?nearest():area;
  region(sheets.find(s=>s.rows.includes(target)),area===context);
  for(const [id,{grp,tag,edge}] of marks){
   grp.classList.toggle('chosen',id===area.id);
   tag.classList.toggle('chosen',id===area.id);
   edge.setAttribute('stroke-width',id===area.id?3:1.5)
  }
  select.value=area.id;
  $('auditLevel').textContent=levels[area.level];
  $('auditLevel').dataset.level=area.level;
  $('auditScope').textContent=area.changes||area.scope;
  const dirs=$('auditDirections');
  dirs.hidden=!area.pair;
  if(area.pair){
   dirs.firstElementChild.textContent='Model views · '+(area.pair[0].date||'Street View');
   dirs.querySelectorAll('button').forEach((b,i)=>{
    b.textContent=area.pair[i].dir+' →';
    b.onclick=()=>{dialog.close();review(area.id,i)}
   })
  }
  const points=ground?.counts?.[area.id];
  $('auditGround').hidden=!points;
  if(points)$('auditGround').textContent=points.toLocaleString('en-US')+' ground samples · '+(ground.spacing*100).toFixed(0)+' cm grid';
  $('auditRemaining').textContent=area.remaining;
  $('auditJump').textContent=area===context?'Return to walk':area.stop?'Go to stop '+area.stop+'  →':'Walk here  →';
  const strip=$('auditPhotos');
  strip.replaceChildren();
  for(const {src,label} of area.photos){
   const a=document.createElement('a'),photo=new Image(),caption=document.createElement('span');
   a.href=src;a.target='_blank';a.rel='noopener';a.title='Open '+label+' in a new tab';
   photo.src=src;photo.alt=area.name+' reference';caption.textContent=label+' ↗';
   a.append(photo,caption);strip.append(a)
  }
  const panoramas=[...(area.panoramas||[])];
  if(area.id==='inn'&&!panoramas.length)panoramas.push(town.survey.inn.panorama);
  const pairs=(area.pair||[]).filter(d=>d.url?.includes('google.com/maps/'));
  for(const view of pairs)if(!panoramas.some(ref=>ref.url===view.url)){
   panoramas.push({url:view.url,label:view.dir,date:view.date})
  }
  // Keep the local image grid separate from the text-only source links.
  const links=document.createElement('div');
  links.className='auditViews';
  for(const ref of panoramas){
   const a=document.createElement('a');
   a.href=ref.url;a.target='_blank';a.rel='noopener';
   const {label,date}=panoramaCaption(ref,pairs);
   a.title=label+' · Google Street View'+(date?' · '+date:'');
   a.className='auditPanorama';a.textContent=label;
   if(label.length>54)a.classList.add('long');
   const note=document.createElement('small');note.textContent=date?'360° · '+date:'Street View';a.append(note);
   links.append(a)
  }
  if(links.childElementCount)strip.append(links);
  strip.hidden=!strip.childElementCount;
  $('auditCredit').hidden=strip.hidden;
  $('auditCredit').textContent=panoramas.length?(area.photos.length?'© Grab and KartaView Contributors · CC BY-SA 4.0 · Google Street View':'Google Street View · Opens a new tab'):area.photos[0]?.credit||'© Grab and KartaView Contributors · CC BY-SA 4.0';
  $('auditCompare').hidden=area.level!=='audited';
  // A selection made on the sticky map can replace a long list of
  // references while the heading is still above the visible panel.
  if(dialog.open&&select.getBoundingClientRect().top<dialog.getBoundingClientRect().top)dialog.scrollTop=0
 }
 function step(n){
  const index=selected===context&&n<0?0:order.indexOf(selected);
  choose(order[(index+n+order.length)%order.length])
 }
 $('auditPrev').onclick=()=>step(-1);
 $('auditNext').onclick=()=>step(1);
 select.onchange=()=>choose(order.find(a=>a.id===select.value)||context);
 picker.onchange=()=>choose(sheets[Number(picker.value)].rows[0]);
 $('auditJump').onclick=()=>{dialog.close();if(selected!==context)visit(selected)};
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 });
 return {
  useBackdrop(draw){backdrop=draw},
  open(x,z,yaw,id){
   camera=[x,z,yaw];sheet=null;
   const area=areas.find(a=>a.id===id)||locateArea(areas,x,z)||context;
   choose(area);
   dialog.showModal();dialog.scrollTop=0
  },
  draw(g,x,z,yaw,pitch){
   const area=locateArea(areas,x,z)||context;
   const level=viewLevel(area,x,z,yaw,pitch);
   if(current!==area.id+level){
    current=area.id+level;
    $('auditHUD').textContent=levels[level];
    $('auditOpen').style.setProperty('--rating',palette[level]);
    $('auditOpen').title='Audit map (C) · '+(area?.name||'Scenery')+' · '+levels[level]
   }
   g.save();
   for(const {level,segments,views} of areas){
    g.strokeStyle=palette[level==='audited'?'partial':level];g.lineWidth=4.65;
    g.setLineDash(level==='base'?[4,6]:[]);
    for(const pts of segments){
     g.beginPath();for(const [a,b]of pts)g.lineTo(a,b);g.stroke()
    }
    g.fillStyle=palette.audited;
    for(const [u,v] of views||[]){g.beginPath();g.arc(u,v,5.1,0,Math.PI*2);g.fill()}
   }
   g.restore()
  }
 }
}
