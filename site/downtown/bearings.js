// Station coordinates use the street grid. The external links use true bearings.
const compassNames={
 N:'north',NE:'northeast',E:'east',SE:'southeast',
 S:'south',SW:'southwest',W:'west',NW:'northwest'
};
const compassPoints=Object.keys(compassNames);
export function compassHeading(yaw){
 // Grid north is 340° in the survey. Yaw increases when turning left.
 const degrees=(Math.round(340-yaw*180/Math.PI)%360+360)%360;
 return {degrees,point:compassPoints[Math.round(degrees/45)%8]}
}

export function compassLabel(point,degrees){
 return 'Facing '+compassNames[point]+', '+degrees+(degrees===1?' degree':' degrees')
}

// Keep the photo in Google Maps. No external requests until a user opens a link.
// On the desktop web panorama the query's FOV sets the vertical angle.
// The inherited horizontalFov field is the number in the source URL.
// Keep a second calibration for narrower viewers and original renders.
export function reviewLens(degrees,ratio,original=false){
 // A request for a wider field still displays 90° in Maps on desktop.
 if(!original)return Math.min(90,degrees);
 return Math.min(79,2*Math.atan(Math.tan(degrees*Math.PI/360)/ratio)*180/Math.PI)
}

export function reviewBar(areas,visit,exit){
 const bar=document.createElement('div'),notes=document.createElement('details');
 bar.id='bearings';
 bar.innerHTML='<select aria-label="Section"></select><button></button><button></button><a target="_blank" rel="noopener">Street View ↗</a><button aria-label="Return to walk" title="Return to walk (Esc)">×</button>';
 notes.id='stationNotes';
 notes.innerHTML='<summary></summary><p></p><strong>In the model</strong><p></p><strong>Still to check</strong><p></p><label><input type="checkbox"> Use original camera framing</label>';
 const lens=notes.querySelector('input');
 lens.checked=new URLSearchParams(location.search).get('lens')==='original';
 lens.onchange=()=>show(current.id,index);
 const select=bar.firstElementChild,[a,b,close]=bar.querySelectorAll('button'),link=bar.querySelector('a');
 const text=notes.querySelectorAll('p');
 for(const area of areas)select.add(new Option(area.name,area.id));
 let current,index;
 function show(id,reverse=0){
  const area=areas.find(s=>s.id===id)||areas[0],p=area.pair[reverse];
  current=area;index=reverse;select.value=area.id;
  for(const [i,btn] of [a,b].entries()){
   btn.dataset.off='0';btn.title='';btn.textContent=area.pair[i].dir;
   btn.setAttribute('aria-pressed',i===reverse);
   btn.onclick=()=>{btn.blur();show(id,i)}
  }
  notes.hidden=false;link.href=p.url;link.hidden=!p.url;
  link.title='Open '+area.name+' facing '+p.dir.toLowerCase()+' in Google Street View';
  notes.querySelector('summary').textContent='Field notes  ·  '+(p.date||'Street View')+'  ·  '+p.dir;
  text[0].textContent=p.observation||area.scope;
  text[1].textContent=area.changes||area.scope;
  text[2].textContent=area.remaining;
  if(!bar.isConnected)document.body.append(bar,notes);
  visit(p.pose,p.horizontalFov||88,lens.checked);
  history.replaceState(null,'','?review='+area.id+(reverse?'&reverse=1':'')+(lens.checked?'&lens=original':''));
 }
 function quit(){
  if(!bar.isConnected)return;
  notes.open=false;bar.remove();notes.remove();
  history.replaceState(null,'','./');exit()
 }
 select.onchange=()=>{select.blur();show(select.value)};
 close.onclick=quit;
 function track(x,z,yaw,pitch){
  if(!bar.isConnected)return;
  const pose=current.pair[index].pose;
  const changed=Math.hypot(x-pose[0],z-pose[1])>.25||Math.cos(yaw-pose[2])<.992||Math.abs(pitch-pose[3])>.1;
  const button=index?b:a;
  if(changed!==(button.dataset.off==='1')){
   button.dataset.off=changed?'1':'0';
   button.textContent=(changed?'↺ ':'')+current.pair[index].dir;
   button.setAttribute('aria-pressed',!changed);
   button.title=changed?'Reset camera':'';
   notes.hidden=changed;
  }
 }
 return {show,quit,track,get current(){return bar.isConnected?current.id:null}};
}
