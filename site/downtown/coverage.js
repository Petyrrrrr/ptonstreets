// Streets are rectified local model metres. The review status follows the
// nearest marked street, never the underlying OSM building or the whole block.
const palette={audited:'#68e2ba',partial:'#ffd18b',base:'#a4b8c1'};
const X=x=>600+2*x,Y=z=>394+2*z;
const point=([x,z])=>X(x)+','+Y(z);
const $=id=>document.getElementById(id);
function svg(parent,type,attrs,text){
 const e=document.createElementNS('http://www.w3.org/2000/svg',type);
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
 if(text)e.textContent=text;
 parent.append(e);return e
}
export function locateArea(areas,x,z){
 let best,dist=Infinity;
 for(const area of areas)for(const line of area.segments){
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[u,v]=line[i],dx=u-a,dz=v-b;
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
   const d=Math.hypot(a+t*dx-x,b+t*dz-z);
   if(d<dist&&d<=area.radius){dist=d;best=area}
  }
 }
 return best
}
// A match is local to a camera, including its heading and pitch.
export function viewLevel(area,x,z,yaw,pitch=0){
 if(!area)return 'base';
 if(area.level!=='audited')return area.level;
 return area.views.some(([u,v,a,p])=>Math.hypot(x-u,z-v)<1.9&&Math.cos(yaw-a)>.953&&Math.abs(pitch-p)<.22)?'audited':'partial'
}
export function coverage(data,town,visit,ground,review){
 const dialog=$('coverage'),map=$('auditMap'),select=$('auditSelect');
 const {areas,levels}=data;
 const context={name:'Unmarked scenery',id:'context',level:'base',photos:[],
  scope:'This point lies outside the marked street sections. The surrounding scenery provides context for the walk.',
  remaining:'Collect photos in both directions and mark the limits of a new section before starting a review.'};
 let current,selected;
 const marks=new Map();
 const base=svg(map,'g',{'aria-hidden':true});
 for(const [,rings] of town.buildings){
  const pts=rings[0];
  if(!pts.some(([x,z])=>x>-320&&x<45&&z>-225&&z<45))continue;
  svg(base,'polygon',{points:pts.map(point).join(' '),fill:'#354649'})
 }
 for(const [width,pts,,kind] of town.roads){
  if(width<4||kind==='footway')continue;
  svg(base,'polyline',{points:pts.map(point).join(' '),'stroke-width':width*1.5,stroke:'#435559'})
 }
 svg(base,'rect',{x:X(-115),y:Y(-56),width:28,height:72,rx:5,fill:'#4a715a'});
 svg(base,'path',{d:'M 36 107 L 36 70 M 26 88 L 36 70 L 46 88',stroke:'#e4e9db','stroke-width':2.3});
 svg(base,'text',{x:36,y:55},'N');
 svg(base,'path',{d:'M 32 224 v 7 h 100 v -7',stroke:'#bdc9bf','stroke-width':2});
 svg(base,'text',{x:82,y:217},'50 m');
 const streets=svg(map,'g',{}),names=svg(map,'g',{});
 for(const area of areas){
  const option=new Option(area.name,area.id);select.add(option);
  const grp=svg(streets,'g',{'class':'auditArea','data-level':area.level});
  const color=palette[area.level==='audited'?'partial':area.level];
  for(const segment of area.segments){
   const points=segment.map(point).join(' ');
   svg(grp,'polyline',{points,class:'auditHalo',stroke:color});
   svg(grp,'polyline',{points,class:'auditRoute',stroke:color});
   svg(grp,'polyline',{points,stroke:'transparent','stroke-width':25})
  }
  const [x,z]=area.marker,lx=X(x)+area.offset[0],ly=Y(z)+area.offset[1];
  for(const [u,v,yaw] of area.views||[]){
   const arrow=svg(grp,'g',{transform:'translate('+X(u)+','+Y(v)+') rotate('+(-yaw*180/Math.PI)+')'});
   svg(arrow,'path',{d:'M0 -14 L9 6 L0 3 L-9 6 Z',fill:palette.audited,stroke:'#193630','stroke-width':1.6});
  }
  const tag=svg(names,'g',{class:'auditTag'}),w=area.label.length*8.72+22;
  svg(tag,'path',{d:'M'+point(area.marker)+' L'+lx+','+ly,stroke:color,'stroke-width':1.5});
  svg(tag,'circle',{cx:X(x),cy:Y(z),r:4.8,stroke:'#17272b','stroke-width':2,fill:color});
  svg(tag,'rect',{x:lx-w/2,y:ly-14.5,rx:8,width:w,height:29,fill:'#152629',stroke:palette[area.level],'stroke-width':1});
  svg(tag,'text',{x:lx,y:ly+5.1},area.label);
  for(const node of [grp,tag]){
   svg(node,'title',{},area.name+' · '+levels[area.level]);
   node.onclick=()=>choose(area)
  }
  marks.set(area.id,{grp,tag})
 }
 const elsewhere=new Option(context.name,context.id);
 elsewhere.hidden=true;select.add(elsewhere);
 const here=svg(map,'g',{'pointer-events':'none'});
 svg(here,'circle',{r:12,fill:'#121b20',opacity:.68});
 svg(here,'path',{d:'M0 -10 L7 7 L0 4 L-7 7 Z',fill:'#ffffff'});
 function choose(area){
  selected=area;
  for(const [id,{grp,tag}] of marks){
   grp.classList.toggle('chosen',id===area.id);
   tag.classList.toggle('chosen',id===area.id)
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
  for(const ref of area.panoramas||(area.id==='inn'?[{url:town.survey.inn.panorama.url,label:'Inn'}]:[])){
   const a=document.createElement('a');
   a.href=ref.url;a.target='_blank';a.rel='noopener';
   a.title=ref.label+' · Google Street View, June 2026';
   a.className='auditPanorama';a.textContent=ref.label+' ↗';
   const note=document.createElement('small');note.textContent='360° · Jun 2026';a.append(note);
   strip.append(a)
  }
  strip.hidden=!strip.childElementCount;
  $('auditCredit').hidden=strip.hidden;
  $('auditCredit').textContent=area.panoramas?(area.photos.length?'© Grab and KartaView Contributors · CC BY-SA 4.0 · Google Street View':'Google Street View · Opens a new tab'):area.photos[0]?.credit||'© Grab and KartaView Contributors · CC BY-SA 4.0';
  $('auditCompare').hidden=area.level!=='audited'
 }
 function step(n){
  const index=selected===context&&n<0?0:areas.indexOf(selected);
  choose(areas[(index+n+areas.length)%areas.length])
 }
 $('auditPrev').onclick=()=>step(-1);
 $('auditNext').onclick=()=>step(1);
 select.onchange=()=>choose(areas[select.selectedIndex]||context);
 $('auditJump').onclick=()=>{dialog.close();if(selected!==context)visit(selected)};
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 });
 return {
  open(x,z,yaw,id){
   const area=areas.find(a=>a.id===id)||locateArea(areas,x,z)||context;
   choose(area);
   here.setAttribute('transform','translate('+X(x)+','+Y(z)+') rotate('+(-yaw*180/Math.PI)+')');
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
