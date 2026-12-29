// Original illustrations for the wide glass bays at the Shopping Center.
// They distinguish kinds of shops from the walk. The displays and furniture
// do not attempt to document the interiors of individual leases.
const displays=['gowns','clothes','workshop','frames','studio','golf','reception','bakery','devices'];
const {PI}=Math;

export function showrooms(h){
 const key=h.canvas('Shopping Center displays',1152,960,c=>{
  function rect(x,y,w,d,color){
   c.fillStyle=color;c.fillRect(x,y,w,d);
  }
  function oval(x,y,w,d,color){
   c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,d,0,0,PI*2);c.fill();
  }
  function polygon(color,...points){
   c.fillStyle=color;c.beginPath();
   for(const [i,p] of points.entries())if(i)c.lineTo(...p);else c.moveTo(...p);
   c.closePath();c.fill();
  }
  let state=723;
  const random=()=>((state=state*16807%2147483647)/2147483647);
  const cloth=['#b66442','#454f55','#dcbf90','#b9c9b8','#5a7980','#dfb458','#d1b19c'];
  for(const [i,kind] of displays.entries()){
   c.save();c.translate(i%3*384,Math.floor(i/3)*320);
   c.beginPath();c.rect(0,0,384,320);c.clip();
   const back=c.createLinearGradient(0,0,0,285);
   back.addColorStop(0,'#34322f');back.addColorStop(.5,i>3?'#475158':'#958571');
   back.addColorStop(1,'#413c37');
   rect(0,0,384,320,back);rect(0,226,384,94,'#493e34');
   if(kind==='gowns'||kind==='clothes'){
    rect(0,84,384,4,'#c9b28b');
    const gowns=kind==='gowns';
    for(let j=0;j<18;j++){
     const x=j*23-8,y=99+random()*9;
     rect(x+6,82,2,23,'#342d2a');
     const fabric=gowns?(j%3?'#d5c4ac':'#c1b29e'):cloth[j%7];
     polygon(fabric,[x-3,y+8],[x+6,y],[x+20,y+7],[x+21,181+random()*27],[x-9,178]);
     rect(x+9,y+9,4,57,'#41322444');
    }
    for(const [j,x] of [81,196,302].entries()){
     const y=76+j%2*11;
     rect(x-3,y+90,6,120,'#302724');oval(x,288,29,5,'#292622');
     oval(x,y-7,13,17,'#b29978');
     const tone=gowns?['#efe5db','#f8f3e4','#e6d1b4'][j]:[cloth[3],cloth[1],cloth[5]][j];
     polygon(tone,[x-27,y+9],[x-12,y+2],[x,y+14],[x+12,y+2],[x+26,y+8],
      [x+18,y+52],[x+46,gowns?264:192],[x-49,gowns?265:194],[x-17,y+49]);
     rect(x-17,y+47,35,6,'#947a62');
     for(let k=-2;k<3;k++)polygon('#71584738',[x+k*6,y+54],[x+15*k,gowns?264:190],[x+k*16+6,gowns?264:190]);
    }
   }else if(kind==='workshop'||kind==='bakery'){
    const bake=kind==='bakery';
    for(const x of [0,132,264]){
     rect(x,67,126,147,'#282522');rect(x+4,72,118,137,'#544738');
     for(let y=113;y<210;y+=42){
      rect(x,y,126,5,'#ae8861');
      for(let j=0;j<6;j++){
       const height=16+13*random();
       rect(x+5+j*19,y-height,15,height,bake?'#d2bc94':cloth[j]);
       rect(x+5+j*19,y-height*.76,15,6,'#fff8e3');
      }
     }
    }
    rect(0,223,384,97,'#906545');
    for(let x=0;x<384;x+=9)rect(x,223,2,97,'#4630218c');
    if(bake){
     rect(9,148,321,115,'#3e3931');rect(15,156,308,99,'#857662');
     for(let y=178;y<261;y+=33){
      for(let x=29;x<317;x+=33){
       oval(x,y-8,14,9,'#b66830');oval(x,y-8,10,7,'#e5b970');
       oval(x,y-11,7,3,'#f3c17e');
      }
      rect(15,y,308,6,'#e7d5ba');
     }
     rect(15,155,308,95,'#aac1bb36');
     for(const x of [116,224])rect(x,156,4,104,'#50463a');
    }else{
     for(const x of [37,142,252]){
      oval(x,218,37,13,'#c1bbac');rect(x-27,183,54,28,'#e2d5ba');
      oval(x,184,27,6,'#766e60');rect(x-30,198,60,4,'#818179');
      for(const s of [-1,1])rect(x+s*34-8,193,16,4,'#302c29');
     }
     rect(0,221,384,11,'#dfc6a0');
    }
   }else if(kind==='frames'||kind==='reception'){
    const frames=kind==='frames';
    rect(0,67,384,178,frames?'#5b5144':'#bcae9d');
    for(let j=0;j<(frames?7:3);j++){
     const x=frames?3+j*55:44+j*106,y=79+(j%3)*7;
     rect(x,y,53,69,'#372a24');rect(x+2,y+2,49,65,'#d9c6a5');
     rect(x+8,y+9,37,52,cloth[j]);
     oval(x+35,y+23,6,6,'#efd4a3');
     polygon('#343f38',[x+8,y+52],[x+28,y+25],[x+45,y+47],[x+45,y+61],[x+8,y+61]);
    }
    if(frames){
     for(let j=0;j<25;j++){
      const x=j*16,y=203+random()*36;
      polygon(cloth[j%7],[x-14,164],[x-7,164],[x+10,y],[x+4,y]);
     }
    }else{
     for(const x of [36,180,306]){
      rect(x,226,74,37,'#343c38');rect(x+24,258,4,29,'#292826');
      rect(x+3,183,59,56,'#617f7e');rect(x+5,234,66,13,'#8aa3a3');
     }
    }
    rect(0,212,frames?384:150,108,'#896846');rect(0,212,frames?384:150,10,'#ded1b4');
   }else if(kind==='devices'){
    // Table displays below the bright panels along a phone shop wall.
    const palette=['#a8b1c2','#986c71','#465c63','#576492'];
    for(let j=0;j<4;j++){
     const x=6+j*94;
     rect(x,83,87,115,'#ddd8d1');
     rect(x,83,87,6,j%2?'#b63d43':'#797a7f');
     rect(x+20,95,47,80,'#292829');
     rect(x+23,99,41,73,palette[j]);
     oval(x+49,126,13,19,'#d6d4dc');
     rect(x+14,182,61,3,'#998b82');
    }
    rect(35,251,316,10,'#cbc2b3');
    rect(47,261,11,59,'#988b78');rect(326,261,11,59,'#988b78');
    for(let i=0;i<6;i++){
     const x=53+50*i;
     rect(x,242,28,9,'#ded8d1');rect(x+4,212,21,37,'#18191e');
     rect(x+6,214,17,32,palette[(i+2)%4]);
    }
   }else if(kind==='studio'){
    rect(12,55,362,182,'#7e8987');
    for(const x of [48,161,274]){
     rect(x,73,8,191,'#272824');rect(x+67,73,8,191,'#272824');
     rect(x,78,68,5,'#272825');rect(x-13,164,96,5,'#cec5b0');
     for(const s of [-8,72]){
      rect(x+s,140,9,51,'#202020');rect(x+s,182,9,4,'#c98332');
     }
     rect(x+8,229,50,12,'#302f2a');rect(x+29,241,9,41,'#272722');
    }
   }else{
    rect(28,69,324,172,'#232b29');rect(43,78,295,150,'#a7c4c7');
    rect(43,140,295,88,'#54744e');
    for(let j=0;j<55;j++)oval(50+j*5.2,132,7,6+random()*21,'#35503a');
    polygon('#a6b36b',[53,228],[216,148],[240,148],[311,228]);
    rect(230,117,3,55,'#eff4d5');
    polygon('#b8613f',[233,118],[247,123],[233,128]);
    rect(129,261,140,32,'#27543d');
   }
   // Ceiling lights and the reflected band of sky are continuous in each bay.
   for(const x of [41,186,334]){
    const y=39+random()*23;
    rect(x,0,2,y,'#141314');rect(x-14,y,30,6,'#ffdf9f');
    const light=c.createRadialGradient(x,y,2,x,y,74);
    light.addColorStop(0,'#ffe4af80');light.addColorStop(1,'#fff4b800');
    rect(x-74,y-74,148,148,light);
   }
   const sky=c.createLinearGradient(0,0,0,320);
   sky.addColorStop(0,'#859db68c');sky.addColorStop(.48,'#71868727');sky.addColorStop(1,'#0c1619ad');
   rect(0,0,384,320,sky);
   polygon('#dae6ec1f',[298,0],[375,0],[124,320],[62,320]);
   c.restore();
  }
 });
 return function display(kind,a,b,y,t){
  const i=displays.indexOf(kind);
  if(i<0)throw Error('Unknown display '+kind);
  const u=(i%3)/3+.002,v=1-Math.floor(i/3)/3-.003;
  const p=(x,y)=>h.xyz(x,y,.077);
  h.quad(p(a,y),p(b,y),p(b,t),p(a,t),0xffffff,key,1,1,.98,
   [u,v-.327,u+.329,v-.327,u+.329,v,u,v]);
 };
}
