// Palmer Square East approach. KartaView F1514, F1522 and F1545 show
// the two unequal trunks and the third tree past the north opening.
export function innTrees({T,at,xyz,quad,box,wall,floor,canvas,shadow,trunks,plant}){
 const {PI,sin,cos}=Math;
 let state=105041;
 const rand=()=>((state=state*16807%2147483647)/2147483647);
 const bark=canvas('Palmer fissured bark',512,1024,(c,w,h)=>{
  c.fillStyle='#675746';c.fillRect(0,0,w,h);
  for(let j=0;j<13000;j++){
   const x=rand()*w,y=rand()*h,l=rand()**3*132+3;
   c.strokeStyle=['#160f0a4b','#dccda43d','#f9f4d31b','#2e1c1269'][j%4];
   c.lineWidth=.8+rand()*2.8;
   c.beginPath();c.moveTo(x,y);c.lineTo(x+4*rand()-1,y+l*.6);
   c.lineTo(x+7*rand()-3,y+l);c.stroke()
  }
  for(let j=0;j<2150;j++){
   c.fillStyle=j%2?'#c8ccb342':'#3a382d44';
   c.fillRect(rand()*w,rand()*h,1+rand()*4,2+rand()*9)
  }
 });
 const soil=canvas('Palmer tree pits',384,384,(c,w,h)=>{
  c.fillStyle='#42362b';c.fillRect(0,0,w,h);
  for(let j=0;j<9000;j++){
   c.fillStyle=['#150e0c6b','#b6957166','#74604579','#13151068'][j%4];
   c.fillRect(rand()*w,rand()*h,1+rand()*5,1+rand()*3)
  }
 });
 // Connected elliptical sections follow the direction of each limb.
 function limb(knots,n,tint){
  const P=knots.map(([x,y,z])=>new T.Vector3(x,y,z));
  let u=new T.Vector3(1,0,0),prev,h=0;
  for(let k=0;k<P.length;k++){
   const p=P[k],d=P[Math.min(k+1,P.length-1)].clone().sub(P[Math.max(k-1,0)]).normalize();
   if(Math.abs(u.dot(d))>.983)u=new T.Vector3(0,0,1);
   u.addScaledVector(d,-u.dot(d)).normalize();
   const v=new T.Vector3().crossVectors(d,u),r=knots[k][3];
   const ring=Array.from({length:n},(_,i)=>{
    const a=i/n*2*PI+.037*k,R=r*(1+.07*sin(a*5+.32*k)+.036*cos(7*a-.26*k));
    const q=p.clone().addScaledVector(u,R*cos(a)).addScaledVector(v,R*sin(a)*.943);
    return xyz(q.x,q.y,q.z)
   });
   if(k){
    const top=h+P[k-1].distanceTo(p)/2.18;
    for(let i=0;i<n;i++){
     const j=(i+1)%n,s=i/n,t=(i+1)/n;
     quad(prev[i],prev[j],ring[j],ring[i],tint,bark,1,1,1,[s,h,t,h,t,top,s,top])
    }
    h=top
   }
   prev=ring
  }
 }
 function tree(x,z,lean,r,reach){
  const dir=Math.sign(lean),curb=dir>0?-68.355:-59.67,tint=dir>0?0xcfc7b9:0xefe4c8;
  at(x,z);trunks.push([x,z,r+.062]);
  const edge=curb-x,w=dir>0?1.49:1.28,d=dir>0?2.25:1.95;
  const cx=edge-dir*(w/2+.097);
  floor(cx,.158,0,w,d,0xe8dfcd,soil,1.4,1.8);
  for(let i of [-1,1]){
   box(cx,.151,d*.5*i,w+.08,.021,.043,0xb8ac97);
   box(cx+w*.5*i,.15,0,.041,.021,d,0xaa9f8e)
  }
  shadow(0,.177,0,1.96,2.66);shadow(0,.174,0,1.12,1.25);
  for(let i=0;i<9;i++){
   const a=i*2*PI/9,c=cos(a),s=sin(a),l=r*(1.66+rand()*.6);
   limb([[0,.336,0,r*.47],[r*c,.196,r*s,r*.322],[l*c,.118,l*s,.022]],6,tint)
  }
  const fork=lean*.41;
  limb([[0,.132,0,r*1.38],[0,.399,.017,r*1.09],[.041*dir,1.53,.013,r],
   [lean*.185,2.84,.018,r*.937],[fork,3.69,.023,r*.94],[lean,4.5,.11,r*.776],
   [lean*1.15,5.39,.08,r*.654],[lean*1.33,7.39,.16,r*.518],
   [lean*.967,8.73,.13,r*.34],[lean*1.28,reach,.103,.021]],15,tint);
  // Keep the crown clear of the portal but let the lower limbs frame it.
  for(let i=0;i<11;i++){
   const a=2.398*i+.078,h=3.69+i*.457;
   const sx=lean*(i===0?.41:i<5?1:1.225),span=2.94+rand()*1.46;
   const vx=dir*cos(a)*span,vz=sin(a)*span,ex=sx+vx,ez=vz+.122;
   const ey=h+2.42+rand()*.75,R=r*(i<3?.608:.424);
   const A=[sx,h,.077,R],B=[sx+.32*vx,h+1.157,.23*vz,R*.72];
   const C=[sx+.72*vx,h+1.825,.71*vz,R*.41],D=[ex,ey,ez,.015];
   limb([A,B,C,D],8,tint);
   for(let k of [-1,1]){
    const X=ex*.854-k*.276*vz,Y=ey+.7+rand(),Z=ez*.88+k*.331*vx;
    limb([[...B.slice(0,3),R*.4],[...C.slice(0,3),R*.32],[X,Y,Z,.012]],6,tint);
    plant(x+X,z+Z,Y,1.342+rand()*.776,k<0?0x9eb386:0x82976a,8)
   }
   plant(x+ex,z+ez,ey,i<2?1.317:2.18,i%3?0x8c996c:0xb7b075,11)
  }
  plant(x+lean,z,reach,3.149,0xacb983,17);
  at()
 }
 tree(-69.33,-95.73,.866,.33,11.45);
 tree(-58.81,-96.79,-.633,.166,10.35);
 tree(-69.14,-119.286,.425,.245,11.96)
}
