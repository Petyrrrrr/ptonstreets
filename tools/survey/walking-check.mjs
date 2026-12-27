import fs from 'node:fs';
import assert from 'node:assert/strict';
const src=fs.readFileSync('main.js','utf8');
const logic=src.slice(src.indexOf('const held='),src.indexOf('let last=performance.now()'));
const simulate=new Function('keys','dt','frames','edge',`
 const {cos,sin,hypot,abs,max,min}=Math;
 let x=0,z=0,yaw=0,stride=0,bob=0,elevation=0,goal=null,joyX=0,joyY=0,mode=false,tour=false;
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
for(let edge=.06;edge<1.2;edge+=.01){
 const d=simulate(new Set(['w','shift']),.082,4,edge);
 assert.ok(d<=edge&&edge-d<=.091,'Passed through a thin blocker at '+edge)
}
console.log('Keyboard speed and collision checks passed. WASD 5.46 m/s, Shift + WASD 14.20 m/s. Diagonals and arrow speed checked.');
