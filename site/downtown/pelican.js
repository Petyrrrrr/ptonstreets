import * as T from '../streets/three.js';

const {sin,cos,PI,sqrt,max}=Math;
const sides=[-1,1],up=new T.Vector3(0,1,0);
const tire=0x20292c,steel=0xabb6b6,paint=0x116659,saddle=0x734227,brass=0xd49844;
const white=0xf3f1e4,cream=0xe6dec9,slate=0x33404a,black=0x202a30,orange=0xe98427;
export const wheelRadius=.34,axle=.545;

// Merge each rigid part once. Spokes, feathers and frame details use the
// same material and buffers as their parent. Only whole parts move.
function part(parent,name,draw){
 const positions=[],normals=[],colors=[],indices=[];
 function add(geo,tint){
  const {position,normal}=geo.attributes,offset=positions.length/3;
  const {r,g,b}=new T.Color(tint);
  for(let i=0;i<position.count;i++){
   positions.push(position.getX(i),position.getY(i),position.getZ(i));
   normals.push(normal.getX(i),normal.getY(i),normal.getZ(i));
   colors.push(r,g,b)
  }
  for(const i of geo.index.array)indices.push(offset+i);
  geo.dispose()
 }
 function oval(x,y,z,w,h,d,tint,tilt=0,turn=0){
  add(new T.SphereGeometry(1,12,8).scale(w,h,d).rotateX(tilt).rotateY(turn).translate(x,y,z),tint)
 }
 function rod(a,b,r,tint,tip=r){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),dir=end.clone().sub(start);
  const center=start.lerp(end,.5),tube=new T.CylinderGeometry(tip,r,dir.length(),8);
  tube.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
  add(tube.translate(center.x,center.y,center.z),tint)
 }
 function ring(x,y,z,r,t,tint,arc=PI*2,angle=0){
  add(new T.TorusGeometry(r,t,6,32,arc).rotateY(PI/2).rotateX(angle).translate(x,y,z),tint)
 }
 draw({add,oval,rod,ring});
 const geo=new T.BufferGeometry();
 for(const [key,data] of [['position',positions],['normal',normals],['color',colors]]){
  geo.setAttribute(key,new T.Float32BufferAttribute(data,3))
 }
 geo.setIndex(indices);
 const mesh=new T.Mesh(geo,parent.material);
 mesh.name=name;mesh.receiveShadow=true;
 parent.add(mesh);
 return mesh
}

function bicycle(frame){
 const front=[0,wheelRadius,-axle];
 const seat=[0,.82,.136],bottom=[0,.33,.016],stem=[0,.785,-.403];
 const wheel=part(frame,'Front wheel',({rod,ring})=>{
  ring(0,0,0,.308,.032,tire);
  ring(0,0,0,.275,.012,steel);
  for(const s of sides)ring(.022*s,0,0,.293,.006,0xe0c18a);
  for(let i=0;i<18;i++){
   const a=i*PI/9;
   rod([i%2 ? .026 : -.026,0,0],[0,.27*cos(a),.27*sin(a)],.0036,steel)
  }
  rod([-.056,0,0],[.056,0,0],.029,tire);
  rod([0,.17,0],[0,.234,0],.01,brass)
 });
 wheel.position.set(...front);
 const back=wheel.clone();back.name='Back wheel';back.position.set(0,wheelRadius,axle);frame.add(back);
 part(frame,'Bicycle',({rod,ring,oval})=>{
  rod(bottom,seat,.026,paint);rod(bottom,stem,.03,paint);
  rod(seat,[0,.879,-.38],.024,paint);
  rod([0,.718,-.423],[0,.948,-.36],.032,paint);
  for(const s of sides){
   const edge=[s*.055,wheelRadius,axle];
   rod(edge,seat,.013,paint);rod(edge,bottom,.016,paint);
   rod([s*.055,wheelRadius,-axle],[s*.038,.73,-.421],.014,paint,.023);
   for(const z of [-axle,axle]){
    const d=Math.sign(z);
    rod([s*.05,.34,z],[s*.046,.53,z+d*.285],.006,steel)
   }
   rod([.092,.34+s*.046,axle],[.092,.33+s*.096,.016],.0065,tire)
  }
  ring(.091,.34,axle,.046,.009,tire);
  ring(0,.34,axle,.343,.026,paint,2.57,.21);
  ring(0,.34,-axle,.343,.025,paint,2.18,.59);
  // Saddle, swept handlebars, grips and bell.
  rod(seat,[0,.92,.166],.02,steel);
  oval(0,.921,.145,.157,.052,.183,saddle);
  rod([0,.94,-.36],[0,1.11,-.384],.019,steel);
  rod([-.199,1.11,-.384],[.199,1.11,-.384],.017,steel);
  for(const s of sides){
   rod([.195*s,1.11,-.384],[.338*s,1.133,-.31],.017,steel);
   rod([.338*s,1.133,-.31],[.348*s,1.116,-.167],.024,saddle);
   rod([.338*s,1.133,-.31],[.34*s,1.13,-.284],.026,brass)
  }
  oval(.22,1.139,-.367,.038,.031,.038,brass);
  oval(0,.815,-.465,.071,.071,.076,steel);
  oval(0,.815,-.518,.058,.058,.033,0xffdf94);
  // The rack and tail light are visible under the bird’s tail.
  for(const s of sides){
   rod([s*.063,.34,axle],[s*.089,.741,.706],.009,steel);
   rod([s*.089,.741,.706],[s*.089,.741,.129],.01,steel)
  }
  rod([-.091,.741,.706],[.091,.741,.706],.012,steel);
  oval(0,.696,.74,.062,.049,.04,tire);
  oval(0,.7,.766,.051,.038,.031,0xe43726)
 });
 const crank=part(frame,'Crank',({rod,ring})=>{
  ring(.093,0,0,.096,.012,brass);
  for(const s of sides){
   rod([s*.112,0,0],[s*.112,s*.166,0],.016,steel);
   rod([s*.12,s*.166,0],[s*.233,s*.166,0],.023,tire)
  }
 });
 crank.position.set(...bottom);
 return {wheels:[wheel,back],crank}
}

// Tapered cross sections give the lower pouch a different profile from
// the long, nearly straight upper mandible. Each row is z, y, rx, ry.
function bill(rows){
 const vertices=[],triangles=[],steps=12;
 for(const [i,[z,y,rx,ry]] of rows.entries())for(let j=0;j<steps;j++){
  const a=j*2*PI/steps,k=i*steps+j,n=i*steps+(j+1)%steps;
  vertices.push(rx*cos(a),y+ry*sin(a),z);
  if(i)triangles.push(k-steps,k,n,n,n-steps,k-steps)
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geo.setIndex(triangles);geo.computeVertexNormals();
 return geo
}

function plumage(frame){
 const body=part(frame,'Pelican',({oval,rod})=>{
  oval(0,1.217,.121,.314,.328,.435,white,-.2);
  oval(0,1.292,-.119,.265,.326,.279,cream,.2);
  // Curved neck tucked into the chest. Short crown feathers follow the nape.
  oval(0,1.501,-.073,.184,.309,.204,white,.33);
  oval(0,1.672,-.008,.146,.237,.167,white,-.26);
  for(let j=-2;j<=2;j++)oval(.053*j,1.144,.529,.061,.049,.19-.019*Math.abs(j),cream,.28,j*.166);
  for(const s of sides){
   // Dark primary feathers under the pale coverts taper behind the saddle.
   oval(s*.245,1.249,.118,.108,.222,.353,0xd1d1c7,.18,-.22*s);
   for(let i=0;i<4;i++){
    const z=.344-i*.026;
    oval(s*(.218+i*.023),1.267-.054*i,z,.055,.066,.272-i*.013,
     i%2?slate:black,.43-i*.046,-.36*s)
   }
   for(let i=0;i<4;i++)oval(s*(.253+.023*i),1.355-.046*i,.199-.066*i,
    .062,.098,.249,[white,cream,0xd7d8d2,white][i],.35,-.24*s);
   oval(s*.301,1.247,-.133,.074,.108,.204,white,-.54,-.266*s);
   oval(s*.343,1.133,-.26,.061,.05,.082,slate,-.44);
   // Amber feet emerge from short plumes, clear of the frame.
   oval(s*.161,1.01,.081,.116,.135,.183,cream,-.1)
  }
  // A small rust-red neckerchief and two folded ends.
  oval(0,1.556,-.046,.197,.065,.205,0xab3924,.18);
  oval(.096,1.571,.127,.065,.06,.062,0xd35a35);
  rod([.095,1.563,.151],[.176,1.473,.352],.05,0xb83322,.019);
  rod([.097,1.578,.154],[.047,1.509,.387],.047,0xd3532b,.015)
 });
 const head=part(body,'Head and bill',({add,oval})=>{
  oval(0,.048,-.034,.189,.183,.235,white);
  oval(0,.113,-.033,.175,.128,.203,0xf2e6bd);
  for(let i=-2;i<=2;i++){
   oval(.042*i,.17,.101,.036,.046,.159-.014*Math.abs(i),0xf6e7b2,.31+.027*i,.13*i)
  }
  add(bill([[-.105,-.03,.115,.075],[-.25,-.077,.118,.129],[-.42,-.13,.099,.138],
    [-.618,-.135,.071,.089],[-.775,-.114,.035,.026],[-.806,-.111,.002,.002]]),0xde7222);
  add(bill([[-.15,.032,.131,.062],[-.31,.008,.114,.055],[-.67,-.035,.083,.04],
    [-.795,-.054,.052,.045],[-.82,-.077,.031,.039],[-.819,-.129,.002,.002]]),0xf7ad31);
  for(const s of sides){
   oval(.087*s,-.055,-.486,.012,.012,.306,0x933e23,-.112,.132*s);
   oval(.099*s,.034,-.29,.008,.011,.043,0xb5661c,-.1,.137*s);
   oval(.144*s,.083,-.144,.044,.067,.084,0x9cc0b7);
   oval(.162*s,.09,-.152,.04,.049,.053,0xffbe3e);
   oval(.18*s,.09,-.152,.03,.039,.038,0x131d26);
   oval(.205*s,.106,-.162,.008,.012,.012,0xfffff4)
  }
 });
 head.position.set(0,1.796,-.058);
 return {body,head}
}

function leg(frame,side){
 const x=side*.177;
 const thigh=part(frame,'Thigh',({rod,oval})=>{
  rod([0,0,0],[0,1,0],.047,orange,.032);
  oval(0,.222,0,.077,.368,.074,cream)
 });
 const shin=part(frame,'Shin',({rod,oval})=>{
  rod([0,0,0],[0,1,0],.031,orange,.025);
  oval(0,0,0,.04,.102,.039,orange)
 });
 const foot=part(frame,'Webbed foot',({oval})=>{
  oval(0,-.057,-.071,.075,.037,.13,orange,-.23);
  for(const i of [-1,0,1])oval(i*.042,-.069,-.144,.036,.02,.087,0xf39b27,-.063,-i*.296)
 });
 // Angles are in the wheel plane. The ankle travels with its pedal,
 // and the knee is the forward solution of the two equal-length links.
 return (angle,bob)=>{
  const y=.33+side*.166*cos(angle)+.114,z=.016+side*.166*sin(angle)+.063;
  const hipY=.982+bob,hipZ=.077,dy=y-hipY,dz=z-hipZ;
  const bend=sqrt(max(0,.39**2/(dy*dy+dz*dz)-.25));
  const kneeY=hipY+dy/2-dz*bend,kneeZ=hipZ+dz/2+dy*bend;
  thigh.position.set(x,hipY,hipZ);shin.position.set(x,kneeY,kneeZ);foot.position.set(x,y,z);
  thigh.rotation.x=Math.atan2(kneeZ-hipZ,kneeY-hipY);
  shin.rotation.x=Math.atan2(z-kneeZ,y-kneeY);
  thigh.scale.y=shin.scale.y=.39
 }
}

export function pelican(scene,shade){
 const root=new T.Group(),frame=new T.Group();
 root.name='Pelican rider';scene.add(root);root.add(frame);
 frame.material=new T.MeshLambertMaterial({vertexColors:true});
 const {wheels,crank}=bicycle(frame),{body,head}=plumage(frame);
 const legs=sides.map(s=>leg(frame,s));
 // Use the walk's soft contact texture. A moving cast shadow would
 // otherwise be frozen into the street's cached directional shadow.
 const patch=new T.PlaneGeometry(1,1).rotateX(-PI/2);
 patch.setAttribute('color',new T.Uint8BufferAttribute(new Uint8Array(12).fill(255),3,true));
 for(const [z,w,d] of [[0,1.31,2.32],[-axle,.22,.58],[axle,.22,.58]]){
  const mesh=new T.Mesh(patch,shade);
  mesh.position.set(0,.021,z);mesh.scale.set(w,1,d);mesh.renderOrder=5;root.add(mesh)
 }
 function pose(distance,speed,lean,time){
  const roll=-distance/wheelRadius,angle=roll/2.48+.68;
  for(const wheel of wheels)wheel.rotation.x=roll;
  crank.rotation.x=angle;
  const bob=.009*sin(2*angle)*speed;
  frame.rotation.z=lean;
  body.position.y=bob;
  head.rotation.y=-(1-speed)*.65+.153*sin(time*1.33)+lean*.81;
  head.rotation.x=-.055+.028*cos(time*1.8)+bob;
  for(const step of legs)step(angle,bob)
 }
 pose(0,0,0,0);
 return {root,pose}
}
