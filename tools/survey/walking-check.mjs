import fs from 'node:fs';
import assert from 'node:assert/strict';
import {compassHeading,compassLabel} from '../../site/downtown/bearings.js';
// Survey grid axes, all eight points, sector boundaries and turns through north.
for(const [yaw,degrees,point] of [
 [0,340,'N'],[-90,70,'E'],[180,160,'S'],[90,250,'W'],
 [-65,45,'NE'],[-155,135,'SE'],[115,225,'SW'],[25,315,'NW'],
 [-42,22,'N'],[-43,23,'NE'],[3,337,'NW'],[2,338,'N'],
 [-19,359,'N'],[-19.6,0,'N'],[-21,1,'N'],[700,0,'N'],[-740,0,'N']
])assert.deepEqual(compassHeading(yaw*Math.PI/180),{degrees,point});
// Screen readers announce the full direction as well as the dial's bearing.
for(const [i,name] of ['north','northeast','east','southeast','south','southwest','west','northwest'].entries()){
 const {point,degrees}=compassHeading((340-45*i)*Math.PI/180);
 assert.equal(compassLabel(point,degrees),'Facing '+name+', '+(45*i)+' degrees')
}
assert.equal(compassLabel('N',1),'Facing north, 1 degree');
console.log('Walking compass bearings, direction changes and spoken labels checked.');

const src=fs.readFileSync('main.js','utf8');
const logic=src.slice(src.indexOf('const held='),src.indexOf('let last=performance.now()'));
const simulate=new Function('keys','dt','frames','edge','pace=1','input={}',`
 const {cos,sin,hypot,abs,max,min}=Math;
 let x=0,z=0,yaw=0,stride=0,bob=0,elevation=0,joyX=0;
 let {goal=null,joyY=0,mode=false,tour=false}=input;
 const tourStep=elapsed=>{x+=elapsed};
 const allowed=(u,v)=>!(v< -edge&&v> -edge-.19),sidewalk=()=>0,redraw=()=>{};
 ${logic}
 for(let i=0;i<frames;i++)update();
 return Math.hypot(x,z)
`);
for(const rate of [15,30,60,120]){
 for(const key of ['w','a','s','d','wa','wd','sa','sd','arrowup','arrowdown']){
  for(const run of [true,false]){
   const keys=new Set(key.startsWith('arrow')?[key]:[...key]);
   if(run)keys.add('shift');
   const meters=simulate(keys,1/rate,rate,Infinity);
   assert.ok(Math.abs(meters-(run?7.1:2.73)*(key.startsWith('arrow')?1:2))<1e-6,key+' '+meters)
  }
 }
}
for(const pace of [.25,.5,.75,1,1.25,1.5,2])for(const sprint of [false,true]){
 const keys=new Set(sprint?['shift']:[]);
 const rate=pace*(sprint?7.1/2.73:1);
 for(const [input,speed] of [[{joyY:-1},2.73],[{goal:[0,-40]},3.55],[{tour:true},1]]){
  const d=simulate(keys,1/60,60,Infinity,pace,input);
  assert.ok(Math.abs(d-speed*rate)<1e-6,'Pace mismatch at '+pace+'×')
 }
 assert.ok(Math.abs(simulate(keys,1/60,60,Infinity,pace,{tour:true,mode:true})-1)<1e-6);
 keys.add('w');
 assert.ok(Math.abs(simulate(keys,1/60,60,Infinity,pace)-5.46*rate)<1e-6)
}
for(const pace of [1,2])for(let edge=.06;edge<1.2;edge+=.01){
 const d=simulate(new Set(['w','shift']),.082,4,edge,pace);
 assert.ok(d<=edge&&edge-d<=.091,'Passed through a thin blocker at '+edge)
}
console.log('Keyboard speed and collision checks passed. WASD 5.46 m/s, Shift + WASD 14.20 m/s. Diagonals and arrow speed checked.');

import {walkTarget} from '../../site/downtown/walking.js';
// At low elevations the old global plane sent a click behind the camera.
// Use the analytic intersection on a slope, with a raised sidewalk.
for(const offset of [-23,0,17])for(const gx of [-.14,0,.11]){
 const origin={x:11,z:-53,y:offset+1.63+.144},d={x:.8,y:-.6,z:0};
 const [x,z]=walkTarget(origin,d,u=>offset+gx*(u-11),()=>.144);
 assert.ok(Math.abs(x-11-.8*1.63/(.6+.8*gx))<.001&&z===-53,'Tap on hill sent player to '+x);
}
assert.deepEqual(walkTarget({x:12,y:-15,z:2},{x:0,y:-.04,z:-1},()=>-18,()=>-Infinity),[12,-26]);
assert.equal(walkTarget({},{y:.05}),null);
console.log('Tap to walk checked above and below the original street elevation.');

import {itinerary,waypoint} from '../../site/downtown/tour.js';
import {avenueLength,avenuePose} from '../../site/downtown/streets.js';
for(const reverse of [null,true,false]){
 const route=itinerary(reverse),end=route.at(-1)[0];
 assert.equal(end,reverse===null?396:avenueLength);
 assert.equal(waypoint(route,0,-1)[0],0);
 assert.equal(waypoint(route,end,1)[0],end);
 for(let i=1;i<route.length;i++){
  const prev=route[i-1][0],now=route[i][0];
  assert.ok(now>prev);
  assert.equal(waypoint(route,prev,1)[0],now);
  assert.equal(waypoint(route,now,-1)[0],prev);
  if(reverse!==null){
   const [x]=avenuePose(now,reverse);
   const opposite=itinerary(!reverse).find(([,name])=>name===route[i][1]);
   assert.ok(Math.abs(x-avenuePose(opposite[0],!reverse)[0])<.001)
  }
 }
}
console.log('Forward, reverse and Palmer Square intersection skips checked.');
