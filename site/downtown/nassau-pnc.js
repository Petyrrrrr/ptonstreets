// PNC Bank, 76 Nassau Street. Six openings face Nassau in each of the
// three masonry floors (E24, E25). A separate clerestory tucks beneath
// the existing green roof in campus-returns.js. See evidence/nassau-middle.md.
const {PI}=Math,side=[-1,1];
const trim=0xe1d6c4,sill=0xd3c8b5,marble=0xddd3bf,shadow=0x857968,
 brass=0xb49053,iron=0x333434,bronze=0x423d36;

function graphics({canvas,xyz,quad}){
 const office=canvas('Nassau bank lobby',384,448,(c,w,h)=>{
   const panel=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
   const glow=c.createLinearGradient(0,0,0,h);
   glow.addColorStop(0,'#323739');glow.addColorStop(.49,'#737068');glow.addColorStop(1,'#2e3437');
   panel(0,0,w,h,glow);panel(0,117,w,141,'#192527');
   for(let j=0;j<4;j++){
    panel(j*121,40,92,6,'#e2d5b7');panel(j*121,126,102,106,'#556062');
    panel(j*121+14,261,72,45,'#23292a');panel(j*121+39,294,14,32,'#26282a')
   }
   panel(0,314,w,122,'#4a3930');panel(0,314,w,9,'#edddbe');
   panel(0,0,w,h,'#38526065');panel(0,84,w,122,'#8db4c336');
   c.fillStyle='#c7d8dc24';c.beginPath();c.moveTo(0,0);c.lineTo(157,0);c.lineTo(294,448);c.lineTo(137,448);c.fill()
 });
 const signs=canvas('PNC fascia',512,192,(c,w,h)=>{
  const badge=(x,y,r,fill)=>{
   c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill();
   c.fillStyle='#f9f5e8';c.beginPath();
   for(let i=0;i<3;i++){
    const a=i*PI*2/3;
    c.lineTo(x+r*.83*Math.cos(a),y+r*.83*Math.sin(a))
   }
   c.fill()
  };
  for(const i of [0,1]){
   const y=i*h/2;
   c.fillStyle=i?'#254982':'#242424';
   c.fillRect(0,y,w,h/2);
   badge(62,y+48,31,i?'#e69b36':'#cac6bf');
   c.fillStyle='#f6f2e9';c.font='bold 72px Georgia';
   c.fillText('PNC BANK',112,y+72,369)
  }
 });
 function sign(x,y,z,w,h,blue=false){
  const u=x-w/2,v=u+w,t=blue?0:.5;
  quad(xyz(u,y,z),xyz(v,y,z),xyz(v,y+h,z),xyz(u,y+h,z),0xffffff,
   signs,1,1,1,[0,t,1,t,1,t+.5,0,t+.5])
 }
 return {office,sign}
}

function above({box,wall},width,clerestoryOnly=false){
 // Small offsets at the joints read as shallow bands in raking light.
 for(const y of clerestoryOnly?[13.852]:[4.426,7.632,10.72,13.852]){
  box(0,y,.012,width+.033,.051,.076,shadow);
  box(0,y+.046,.009,width+.021,.068,.099,0xd2b38d)
 }
 const pitch=(width-.451)/6;
 for(let i=0;i<6;i++){
  const x=(i-2.5)*pitch;
  if(!clerestoryOnly)for(let j=0;j<3;j++){
   const y=5.062+3.093*j;
   box(x,y-.042,.019,1.53,2.058,.104,0x908471);
   wall(x,y+.033,.079,1.425,1.948,0x363632);
   wall(x,y+.09,.089,1.319,1.847,[0x4b535a,0x494844,0x61676b][(i+4*j)%3],'lite');
   const blind=[0,.28,.44,.18,.36,0][(i+2*j)%6];
   if(blind)wall(x,y+.09+1.847*(1-blind),.093,1.319,1.847*blind,0xb8b3a4,'lite');
   wall(x,y+.09,.096,1.319,1.847,0x9eb3be,'west pane');
   // Projecting bronze mullions, transom bar, stone sill and header lintel.
   box(x,y+.09,.106,.052,1.85,.046,bronze);
   box(x,y+1.26,.108,1.34,.048,.048,bronze);
   for(const d of side)wall(x+d*.733,y,.103,.041,1.994,sill);
   box(x,y-.054,.09,1.598,.088,.206,sill);
   box(x,y+1.98,.072,1.598,.108,.165,sill)
  }
  for(const d of side){
   const u=x+d*pitch/4;
   wall(u,14.621,-.164,pitch*.5-.053,2.714,0x42413b);
   wall(u,14.688,-.157,pitch*.5-.146,2.519,i%3?0x677378:0x596460,'lite');
   wall(u,14.688,-.143,pitch*.5-.146,2.519,0x9fb5c2,'west pane');
   box(u,16.12,-.136,pitch*.5-.12,.05,.05,bronze)
  }
  box(x,14.649,-.133,.065,2.567,.093,bronze);
  box(x-pitch/2,14.643,-.089,.341,2.762,.484,marble)
 }
 box(3*pitch,14.643,-.089,.341,2.762,.484,marble);
 box(0,13.966,.036,width+.157,.742,.215,marble);
 const n=Math.round(width/.131);
 for(let i=0;i<n;i++){
  const x=width*((i+.5)/n-.5);
  wall(x,14.036,.151,.021,.595,0xb9a78e)
 }
 box(0,14.64,.129,width+.384,.104,.283,trim)
}

function lobby({box,floor,wall,office,sign},square){
 // Side windows follow the rise from the kiosk to the terrace.
 function bay(left,right,sillY,entrance=false){
  const x=(left+right)/2,w=right-left,door=entrance?2.114:0;
  const head=square?4.016:3.861,transom=square?3.491:2.909;
  const back=entrance?(square?-.27:-.577):-.097;
  const post=square&&!entrance?0xe2dfd2:bronze;
  box(x,.021,-.196,w,sillY-.021,.482,sill);
  box(x,sillY-.086,.031,w+.069,.084,.203,trim);
  box(x,head-.015,-.149,w,4.501-head,.421,marble);
  if(entrance){
   floor(x,sillY+.006,.5*back,w,.134-back,sill);
   // Opaque sides and soffit close the vestibule from oblique views.
   for(const d of side)box(x+d*(w/2-.007),sillY,back*.5,.04,head-sillY,.102-back,bronze);
   box(x,head-.061,back*.5,w,.075,.12-back,bronze);
   wall(x,sillY,back,w,head-sillY,0x5f6261,'glazing')
  }else{
   wall(x,sillY,back,w,head-sillY,0xf4ede0,office)
  }
  wall(x,sillY+.009,back+.014,w,head-sillY-.023,0x94adb4,'west pane');
  for(const y of [sillY,transom,head-.072])box(x,y,back+.057,w,.089,.114,post);
  const grid=entrance?[-w/2,-door/2,0,door/2,w/2]:[-w/2,-w/4,0,w/4,w/2];
  for(const t of grid)box(x+t,sillY,back+.063,.081,head-sillY,.114,post);
  if(!entrance)return;
  const height=square?.476:.61;
  box(x,transom+.022,.185,square?2.658:4.912,height,.463,square?0x203d69:iron);
  sign(x,transom+.044,.424,square?2.27:3.157,height-.041,square);
  if(!square){
   box(x,transom-.069,.245,4.893,.118,1.589,iron);
   box(x,transom-.098,1.047,4.894,.114,.127,bronze);
   for(const d of [-1,0,1])box(x+d*1.35,transom-.11,.66,.26,.024,.14,0xffe8ba)
  }
  box(x,sillY+.013,back+.032,door,.185,.145,iron);
  box(x,sillY+.02,back+.092,door-.10,.17,.035,brass,'brass');
  for(const d of side){
   box(x+d*.171,sillY+.676,back+.154,.027,.773,.031,brass,'brass');
   for(const h of [.715,1.419])box(x+d*.171,sillY+h,back+.099,.04,.024,.111,brass,'brass')
  }
 }
 function mullion(x,w){
  box(x,.01,-.258,w,4.395,.619,marble);
  box(x,.11,.056,w-.043,4.257,.098,trim);
  box(x,.015,.077,w+.041,.382,.111,0x9a8c78)
 }
 if(square){
  // Absolute z along the return. The signed doorway is at the
  // raised north end, visible behind the projecting J.Crew blade.
  for(const u of [-37.259,-31.188,-25.528,-19.872,-14.658])mullion(u,.507);
  bay(-37.011,-31.436,1.445,true);
  bay(-30.94,-25.776,1.788);
  bay(-25.28,-20.12,1.333);
  bay(-19.624,-14.906,.895);
  box(-25.962,4.256,.108,23.148,.197,.232,sill)
 }else{
  for(const u of [-10.84,-3.613,3.613,10.84])mullion(u,.519);
  bay(-10.585,-3.868,.847);
  bay(-3.358,3.358,.171,true);
  bay(3.868,10.585,.847);
  box(0,4.256,.108,22.249,.197,.232,sill)
 }
}

// Two low loops beside the existing cycle leave the entrance axis free.
function racks({at,pole,quad,shadow,trunks}){
 at();
 const z=-9.527,metal=0x666660,r=.294,y=.691;
 for(const x of [-65.356,-64.517]){
  for(const d of side){
   pole(x,.148,z+d*r,.083,.032,iron,.069,8);
   pole(x,.175,z+d*r,.027,y-.167,metal,.027,6)
  }
  const point=(i,j)=>{
   const a=i*PI/8,b=j*PI/3,u=r+.027*Math.cos(b);
   return [x+.027*Math.sin(b),y+u*Math.sin(a),z+u*Math.cos(a)]
  };
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
   quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),metal)
  }
  shadow(x,.16,z,.714,1.41);
  trunks.push([x,z,.318])
 }
}

export function nassauPnc(g){
 const {at,level,box,solids,directory}=g,kit={...g,...graphics(g)};
 solids.push([-71.6,-33.1,-49.4,-14.4],[-71.6,-37.5,-69.399,-33.1]);
 directory.push({name:'PNC BANK',address:'76 Nassau St',x:-60.5,z:-14.4,nx:0,nz:1,width:22.2});
 racks(g);
 level(-60.5,-14.4,()=>{
  at();
  box(-60.321,.015,-24.061,21.846,4.454,18.078,0x3a3b37);
  box(-70.327,.015,-35.291,1.872,4.448,4.419,0x474848);
  box(-60.5,4.436,-23.75,22.2,9.718,18.7,0xe7cdac,'brickwork',2.15);
  box(-60.5,14.108,-23.75,21.832,3.301,18.334,0x514d44);
  // Return into the existing stair core behind the bank.
  box(-70.49,4.449,-35.305,2.214,12.724,4.426,0xe2c5a3,'brickwork',2.15);
  box(-70.49,17.161,-35.305,2.392,.19,4.542,trim);
  box(-60.5,17.218,-23.9,23.347,.251,20.147,0xbeb29f);
  box(-60.5,17.418,-23.9,23.474,.071,20.274,0x5f5b51);
  at(-60.5,-14.4);
  lobby(kit,false);
  above(kit,22.2);
  // Continue the ribbon beneath the visible eastern eaves.
  at(-49.4,-23.75,PI/2);
  above(kit,18.7,true);
  at(-71.6,0,-PI/2);
  lobby(kit,true);
  at(-71.6,-23.75,-PI/2);
  above(kit,18.7);
  for(let i=0;i<3;i++){
   const y=5.068+3.093*i;
   box(-11.453,y,.031,1.402,2.026,.097,shadow);
   g.wall(-11.453,y+.086,.095,1.291,1.855,0x586263,'lite');
   box(-11.453,y+.09,.106,.048,1.85,.04,bronze);
   box(-11.453,y+1.26,.106,1.30,.046,.04,bronze);
   box(-11.453,y,.088,1.456,.084,.167,sill);
   box(-11.453,y+1.98,.075,1.456,.10,.14,sill)
  }
 });
 at()
}
