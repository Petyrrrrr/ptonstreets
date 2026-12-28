import {bayardX,harrisonX,junctions} from './nassau-corridor.js';

// Distances refer to the rectified street axis, or the original photo
// chainage. Westbound progress counts up from Harrison, including skips.
const crossings=[
 ...junctions.filter(row=>row[3]||row[4]&&row[0]!==-354.66)
  .map(([x,,,north,south])=>[x,north||south]),
 [-243.65,'Chambers St'],[-177.49,'John St Alley'],[-121,'Palmer Sq W'],
 [-95,'Palmer Sq E'],[0,'Witherspoon St']
].sort((a,b)=>a[0]-b[0]);
const east=crossings.map(([x,name])=>[x-bayardX,name]);
const west=crossings.map(([x,name])=>[harrisonX-x,name]).reverse();
const square=[[0,'Nassau St'],[40,'Chambers St'],[106,'John St Alley'],
 [163,'Palmer Sq W'],[188,'The Green'],[253,'Palmer Sq S'],
 [284,'Palmer Sq E'],[324,'Nassau Inn'],[396,'Hulfish St']];

export function itinerary(reverse){
 return reverse===null?square:reverse?west:east
}

export function waypoint(route,position,direction){
 const i=route.findIndex(([d])=>d>position+.01);
 if(direction>0)return route[i<0?route.length-1:i];
 for(let j=i<0?route.length-1:i-1;j>=0;j--)if(route[j][0]<position-.01)return route[j];
 return route[0]
}

export function tourControls(toggle,pause,seek,end){
 const $=id=>document.getElementById(id);
 const panel=$('journey'),play=$('playWalk'),bar=$('walkSeek');
 const back=$('walkBack'),next=$('walkNext'),text=$('walkReadout'),label=$('nextBlock');
 let route,position=0,reverse,photos,limit,lastTick;
 function action(button,callback){
  button.onclick=()=>{callback();button.blur()}
 }
 action(play,toggle);
 action($('endWalk'),end);
 for(const [btn,d] of [[back,-1],[next,1]])
  action(btn,()=>seek(waypoint(route,position,d)[0]));
 // Pause before moving the playhead. Scrubbing is also available via
 // keyboard, including Home, End and the full native slider controls.
 bar.onpointerdown=pause;
 bar.onpointerup=()=>bar.blur();
 bar.oninput=()=>{pause();seek(bar.valueAsNumber)};
 bar.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End','PageDown','PageUp'].includes(e.key))return;
  e.stopPropagation();
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();pause();
   seek(position+(e.key==='ArrowRight'?5:-5))
  }
 };
 function progress(meters){
  position=meters;
  const bucket=Math.round(position*10);
  if(bucket===lastTick)return;
  lastTick=bucket;
  const finish=position>=limit-.001;
  const distance=Math.round(meters)+' m';
  const [,name]=waypoint(route,meters,1);
  const heading=reverse===null?photos?'Photos':'Palmer Square':reverse?'West':'East';
  const destination=finish?route.at(-1)[1]:name;
  label.textContent=finish?destination+' · End':heading+' → '+destination;
  text.textContent=distance+' / '+(limit>1000?(limit/1000).toFixed(2)+' km':limit+' m');
  bar.value=position;
  bar.setAttribute('aria-valuetext',distance+', '+(finish?'at ':'toward ')+destination);
  back.disabled=position<=0;next.disabled=finish;
  back.title='Back to '+waypoint(route,meters,-1)[1];next.title='Ahead to '+name
 }
 function show(active,playing,westbound,mode,meters){
  panel.hidden=!active;
  if(!active)return;
  reverse=westbound;photos=mode;route=itinerary(reverse);limit=route.at(-1)[0];
  bar.max=limit;
  const restart=meters>=limit-.001;
  play.title=playing?'Pause walk':restart?'Replay walk':'Resume walk';
  play.setAttribute('aria-label',play.title);
  play.querySelector('path').setAttribute('d',playing?'M8 5v14M16 5v14':'M7 4l12 8-12 8Z');
  play.classList.toggle('paused',!playing);
  lastTick=null;progress(meters)
 }
 return {show,progress}
}
