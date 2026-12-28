// Distinctive trees on Hamilton, at Christ Congregation and in Ewing.
// The branches follow the scale of the nearby height returns.
const {PI,sin,cos}=Math;
const pine='Pine bough';
function sequence(k){
 return ()=>((k=k*16807%2147483647)/2147483647);
}

// One cutout for the whole branch, with finer stems forked off the main
// leader. Each bough below also has an opaque, tapered woody core.
function needles(h){
 h.canvas(pine,448,224,g=>{
  const rnd=sequence(1955);
  const stroke=(x,y,u,v,color,w)=>{
   g.lineWidth=w;g.strokeStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
  };
  g.lineCap='round';
  stroke(2,111,440,112,'#685342',5);
  for(let j=0;j<23;j++)for(const side of [-1,1]){
   const f=j/23,x=11+392*f,y=110+12*(rnd()-.5);
   const dx=(77+30*rnd())*(1-f*.77),dy=side*(72+18*rnd())*(.37+.618*sin(PI*f));
   stroke(x,y,x+dx,y+dy,'#545f42',4.1);
   for(let k=0;k<19;k++){
    const t=k/19,xx=x+t*dx,yy=y+t*dy;
    const tint=['#526945','#496748','#376345','#648150','#69844f'][Math.floor(5*rnd())];
    const a=(.79*side+(k%2?-.663:.669))*(.62+rnd()*.7);
    const len=12+19*rnd();
    stroke(xx,yy,xx+len*cos(a),yy+len*sin(a),tint,5.41);
    for(let b=-2;b<=2;b++){
     const q=a+b*.209,L=len*(.72+.6*rnd());
     stroke(xx,yy,xx+L*cos(q),yy+L*sin(q),tint,2.24);
    }
   }
  }
 },'leaf');
}

// Draw a tapered branch between two 3-D points in the current local frame.
function bough(e,a,b,r,t,tint,n=5){
 const [x,y,z]=a,[u,v,w]=b;
 const azimuth=Math.atan2(w-z,u-x),elevation=Math.atan2(v-y,Math.hypot(w-z,u-x));
 const c=cos(azimuth),s=sin(azimuth),k=cos(elevation),m=sin(elevation);
 const p=([X,Y,Z],d,j)=>{
  const a=2*PI*j/n,l=d*cos(a),b=d*sin(a);
  return [X-s*l-m*c*b,Y+k*b,Z+c*l-m*s*b];
 };
 for(let i=0;i<n;i++)e.face(p(a,r,i),p(a,r,i+1),p(b,t,i+1),p(b,t,i),tint);
}

export function choirPines(h,e){
 needles(h);
 // Mature pines leave several metres of air beneath the first whorl.
 for(const [x,z,height,width,seed] of [
  [490.5,-316.5,17.49,4.798,1041],
  [671.5,-385.5,17.62,5.634,1094],
  [806.5,-370.5,18.65,5.827,133],
  [822.5,-368.5,18.683,5.271,359],
  [736.5,-585.5,21.874,6.573,567],
  [748.5,-605.5,13.235,4.609,913],
  // Bend of Ewing. The tall crown is offset from its likely trunk by
  // the curb. Leave clear space on either side of the public walk.
  [1107.136,-520.596,20.572,5.473,933]
 ]){
  h.at(x,z);
  const rnd=sequence(seed),r=.018*height;
  h.pole(0,-.19,0,r,height*.97,0x665744,r*.139,9);
  h.trunks.push([x,z,r]);
  h.shadow(0,.081,0,width*2.36,width*1.818);
  h.shadow(0,.084,0,2.03,2.17);
  for(let j=0;j<10;j++){
   const f=j/10,y=height*(.311+.672*f),n=j>7?5:7;
   for(let i=0;i<n;i++){
    const a=i*2*PI/n+j*2.411+rnd()*.41,u=cos(a),v=sin(a);
    const Y=y+.779*(rnd()-.5);
    const reach=width*(.821+.241*rnd())*(1-.807*f*f);
    const rise=height*(.009+.06*f+.054*(rnd()-.5));
    const t=r*(1-.74*f);
    bough(e,[0,Y,0],[u*reach*.75,Y+rise*.75,v*reach*.75],t*.338,t*.061,0x574937,3);
    for(const a0 of [.052+rnd()*.191,1.128+.455*rnd()]){
     const point=(q,side)=>{
      const b=side*reach*(.253-.103*q),p=b*cos(a0),k=b*sin(a0),D=q*reach*1.146;
      return [D*u-p*v,Y+q*rise+k,D*v+p*u];
     };
     e.face(point(.028,-1),point(1,-1),point(1,1),point(.028,1),j<4?0xa0aca1:0xd3dac0,pine,1,1,.709);
    }
   }
  }
  h.plant(x,z,height*.951,width*.22,0x739776,9);
 }
 h.at();
}

// The mature tree in front of the church leans at its first fork. The
// point cloud locates the crown but cannot resolve individual branches.
export function churchTree(h,e){
 const x=703.5,z=-554.5,tint=0x978975;
 h.at(x,z);
 h.trunks.push([x,z,.538]);
 h.shadow(0,.142,0,11.657,9.859);
 bough(e,[0,-.082,0],[-.351,1.44,.289],.678,.469,tint,9);
 bough(e,[-.351,1.4,.289],[-.691,3.628,1.236],.484,.347,tint,9);
 for(let j=0;j<6;j++){
  const a=j*2.376,u=cos(a),v=sin(a),H=6.51+j*.602;
  const mid=[-.378+2.648*u,H,1.153+2.221*v],tip=[4.724*u,H+1.657,1.033+4.171*v];
  bough(e,[-.69,3.539,1.23],mid,.289,.157,tint);
  bough(e,mid,tip,.166,.05,tint);
  bough(e,mid,[mid[0]+1.005*v,H+3.81,mid[2]-1.403*u],.145,.063,tint);
  h.plant(x+tip[0],z+tip[2],tip[1]+.419,2.889,0x9fb280,11);
  h.plant(x+mid[0],z+mid[2],H+3.116,3.689,0x91a874,15);
 }
 h.plant(x,z,10.329,4.477,0x90a765,19);
 h.at();
}
