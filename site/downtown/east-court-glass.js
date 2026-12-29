// Original, low-resolution window illustrations for the east court.
// They suggest the trade behind the glass without modeling an interior.
export function courtDisplays(h){
 const names=['pets','soccer','lacrosse','tools','paint','laundry','gym','math','pottery'];
 const key=h.canvas('Shopping Center east window displays',1152,960,c=>{
  const colors=['#d27258','#447499','#e2b256','#d7d5c5','#57947f'];
  const dark='#292628',white='#efebd7',steel='#9caaa9';
  const rect=(x,y,w,t,k)=>{c.fillStyle=k;c.fillRect(x,y,w,t)};
  const oval=(x,y,w,t,k)=>{
   c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,t,0,0,2*Math.PI);c.fill();
  };
  function line(x,y,u,v,width,color){
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke();
  }
  function shelf(y){
   rect(0,y,384,12,dark);rect(0,y,384,5,'#b59272');
  }
  for(const [index,kind] of names.entries()){
   c.save();c.translate(index%3*384,Math.floor(index/3)*320);
   c.beginPath();c.rect(0,0,384,320);c.clip();
   rect(0,0,384,320,'#373638');rect(0,70,384,180,'#786756');
   rect(0,250,384,70,'#413935');
   if(kind==='pets'){
    for(let j=0;j<2;j++){
     const y=171+j*82;
     for(let i=0;i<7;i++){
      const x=7+i*54,k=colors[(i+j*2)%5];
      rect(x,y-69,45,68,k);rect(x,y-64,45,7,white);
      line(x+2,y-57,x+2,y-6,5,'#33323559');
      oval(x+24,y-28,17,21,white);oval(x+23,y-24,8,6,dark);
      for(let p=-1;p<=1;p++)oval(x+23+7*p,y-35+3*Math.abs(p),3,4,dark);
     }
     shelf(y);
    }
   }else if(kind==='soccer'){
    rect(0,71,384,179,'#c9d6c4');rect(0,187,384,63,'#306884');
    rect(0,239,384,81,'#528663');line(0,297,384,297,4,white);
    for(let i=0;i<=10;i++)line(109+16*i,151,109+16*i,244,1.43,steel);
    for(let i=0;i<=6;i++)line(109,152+i*15,269,152+i*15,1.43,steel);
    for(const x of [109,269])rect(x-3,149,6,96,white);
    rect(106,147,166,6,white);
    for(const x of [73,131,280]){
     oval(x,274,16,16,white);oval(x,273,6,6,dark);
     for(const r of [0,2,4])oval(x+14*Math.sin(r),274+14*Math.cos(r),3.5,3.5,dark);
    }
   }else if(kind==='lacrosse'){
    rect(0,70,384,211,'#344053');
    for(const y of [122,217,262])rect(0,y,384,9,dark);
    for(let i=0;i<6;i++){
     const x=31+63*i,color=colors[(2*i)%5],y=i%2?121:104;
     line(x,y+24,x,273,7,color);rect(x-5,251,10,23,white);
     for(const s of [-1,1]){
      line(x+s*20,y-22,x+s*10,y+16,6,white);
      line(x+s*10,y+16,x,y+24,5,white);
      for(let k=0;k<5;k++)line(x+s*(17-k*2),y-16+k*7,x-s*(11-k),y-5+k*6,2,steel);
     }
     line(x-22,y-23,x+22,y-23,7,white);
    }
   }else if(kind==='tools'){
    rect(0,71,384,185,'#ad885c');
    for(let x=7;x<384;x+=12)for(let y=77;y<256;y+=12)oval(x,y,1.9,1.9,'#523c29');
    for(let i=0;i<5;i++){
     const x=36+75*i,y=106+(i%2)*55;
     c.save();c.translate(x,y);c.rotate(i%2?.14:-.14);
     rect(-5,0,10,79,white);rect(-9,44,18,43,colors[i]);
     if(i%2){
      rect(-5,-16,10,26,steel);oval(0,-19,16,16,steel);
      rect(-8,-37,16,21,'#ad885c');
     }else{
      rect(-26,-8,51,16,dark);rect(-29,-11,8,23,steel);
      line(20,0,32,9,8,dark);
     }
     c.restore();
    }
    shelf(251);
   }else if(kind==='paint'){
    for(let j=0;j<3;j++){
     const y=133+65*j;
     for(let i=0;i<7;i++){
      const x=31+54*i;
      rect(x-22,y-49,44,49,steel);rect(x-22,y-42,44,34,colors[(i+j)%5]);
      rect(x-13,y-36,26,19,white);rect(x-19,y-47,4,46,'#ffffff53');
      oval(x,y-48,22,4,white);oval(x,y-48,19,2,'#5d5045');
     }
     shelf(y);
    }
   }else if(kind==='laundry'){
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){
     const x=48+96*i,y=109+103*j;
     rect(x-46,y-50,92,101,steel);rect(x-42,y-44,84,14,dark);
     rect(x+13,y-41,19,7,colors[4]);
     oval(x,y+9,35,36,white);oval(x,y+9,30,31,dark);oval(x-6,y+1,19,14,'#586771');
    }
   }else if(kind==='gym'){
    rect(0,69,384,181,'#426677');
    for(let i=0;i<6;i++){
     const x=35+61*i,y=125+32*(i%2);
     rect(x-3,39,6,y-39,dark);oval(x,y+11,14,15,colors[i%5]);oval(x,y+11,9,10,'#426677');
     rect(x-27,207+11*(i%3),53,63-11*(i%3),colors[(i+3)%5]);
    }
    rect(0,270,384,26,'#303d4e');
   }else if(kind==='math'){
    rect(0,70,384,184,'#ccc2a5');rect(31,94,322,118,'#35595b');
    for(const [x,y,u,v] of [[75,182,139,123],[139,123,139,182],[139,182,75,182],
     [193,137,193,169],[177,153,209,153],[229,153,277,153],[253,129,253,177]])line(x,y,u,v,3,white);
    oval(253,153,26,26,white);oval(253,153,22,22,'#35595b');
    for(const x of [64,194,323]){
     for(const k of [-41,41])rect(x+k,233,6,59,dark);
     rect(x-55,223,110,12,'#a06e44');rect(x-26,213,52,6,colors[2]);
    }
   }else{
    for(let j=0;j<3;j++){
     const y=139+66*j;
     for(let i=0;i<6;i++){
      const x=32+64*i,k=colors[(3*i+j)%5];
      oval(x,y-21,23,21,k);rect(x-9,y-51,18,23,k);oval(x,y-50,12,4,k);
      oval(x-11,y-29,3,6,'#ffffff99');
     }
     shelf(y);
    }
   }
   // Warm pendants behind a reflected band of sky.
   for(const x of [88,291]){
    rect(x,0,2,45,dark);rect(x-24,44,48,6,'#ffe3ae');
    const glow=c.createRadialGradient(x,48,1,x,48,81);
    glow.addColorStop(0,'#ffdf9e9a');glow.addColorStop(1,'#ffdf9e00');
    rect(x-82,0,164,140,glow);
   }
   const light=c.createLinearGradient(0,0,0,320);
   light.addColorStop(0,'#96aec477');light.addColorStop(.41,'#60727d33');light.addColorStop(1,'#171f26cc');
   rect(0,0,384,320,light);
   line(310,-30,112,344,41,'#ffffff17');
   c.restore();
  }
 });
 return Object.fromEntries(names.map((name,i)=>[name,(_,a,b,y,t)=>{
  const l=i%3/3+.002,r=l+.329,v=1-Math.floor(i/3)/3-.003;
  const p=(x,height)=>h.xyz(x,height,.077);
  h.quad(p(a,y),p(b,y),p(b,t),p(a,t),0xffffff,key,1,1,.98,[l,v-.327,r,v-.327,r,v,l,v]);
 }]));
}
