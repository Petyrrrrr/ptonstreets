// The tower is beside the open stair passage. W609 shows the distant
// eastern silhouette and W615 places the high oriel on the *west* side.
const {PI,sin,cos,hypot}=Math;
const gate=-208.091,north=21.833,south=32.118;
const tx=-213.967,tz=25.612;

function tower(g){
 const {at,box,pole,wall,xyz,quad,mass,stone,ash,scale,cut,light,edge,pointed,lights,pin}=g;
 mass(-217.64,-210.294,21.813,29.411,34.646);
 for(let k=0;k<4;k++){
  const a=k*PI/2,b=k%2?3.673:3.799,w=k%2?7.598:7.346;
  at(tx+b*sin(a),tz+b*cos(a),a);
  // The large transomed opening sits over a solid stone plinth.
  if(k===2){
   box(0,.021,.158,w,.665,.507,ash,stone,scale);
   lights(0,4.214,.093,2.613,3.759,2,.707);
   wall(0,2.364,.087,.738,.93,0x726459)
  }
  if(k!==0){
   for(const y of [9.317,13.506])lights(0,y,.055,1.558,1.85,2,.7,0x918974)
  }
  for(const [y,r,t] of [[.717,.16,.184],[8.56,.105,.195],[13.083,.074,.164],
    [15.857,.106,.273],[24.732,.082,.215],[33.516,.187,.233],[34.299,.272,.267]]){
   box(0,y,r*.47,w+.139,t,r+.21,cut)
  }
  for(let u of [-1.016,1.016]){
   pointed(u,25.498,.081,1.427,32.661,1.301,
    {paned:true,color:0x827d6c,border:.135,tone:light});
   for(let v of [-.341,.341])wall(u+v,25.543,.108,.058,5.928,edge);
   wall(u,29.747,.116,1.496,.179,light);
   box(u,25.138,.114,1.713,.21,.286,cut)
  }
  for(let s of [-1,1]){
   const u=s*2.513;
   box(u,14.666,.124,.284,19.778,.373,ash,stone,scale);
   box(u,17.133,.332,.089,16.63,.118,edge);
   wall(s*1.764,18.294,.047,.287,2.748,0x5a5040);
   wall(s*1.764,22.078,.047,.287,1.386,0x52463d)
  }
  // Recessed parapet with pierced intervals between the crenels.
  box(0,34.574,-.056,w,.198,.555,cut);
  box(0,35.34,-.027,w,.173,.447,cut);
  for(let j=-6;j<=6;j++){
   const u=j*.457;
   box(u,34.752,-.042,.148,.588,.332,ash,stone,scale);
   if(j%2===0){
    box(u,35.508,-.05,.524,.46,.404,ash,stone,scale);
    box(u,35.934,-.004,.546,.083,.495,cut)
   }
  }
  for(let u of [-2.112,0,2.112]){
   const h=u===0?1.551:1.137;
   pole(u,35.54,0,.212,h,edge,.039,4);
   pole(u,35.437,0,.232,.32,cut,.223,4)
  }
 }
 // The corners rise above the central battlements. Four distinct peaks
 // appear at 42.6 to 42.9 m in the 2015 height grid.
 at();
 for(let i of [-1,1])for(let j of [-1,1]){
  const x=tx+3.471*i,z=tz+3.58*j;
  // Eight ashlar faces meet the vertical rolls and taper in two stages.
  for(let [base,top,r,t] of [[.031,22.09,.816,.678],[22.09,34.574,.678,.651],
    [34.432,38.439,.664,.523]]){
   const p=(k,y,q)=>[x+q*cos(k*PI/4),y,z+q*sin(k*PI/4)];
   const width=.383*(r+t)/scale;
   for(let k=0;k<8;k++){
    const u=k*width;
    quad(p(k+1,base,r),p(k,base,r),p(k,top,t),p(k+1,top,t),ash,stone,1,1,.952,
     [u,base/scale,u+width,base/scale,u+width,top/scale,u,top/scale])
   }
  }
  for(let [y,b] of [[.69,.861],[8.55,.838],[13.082,.796],[15.859,.777],[24.727,.754],
    [33.541,.785],[34.322,.857],[35.83,.722],[38.207,.621]]){
   pole(x,y,z,b,.211,edge,b-.018,8)
  }
  for(let k=0;k<4;k++){
   const a=k*PI/2,X=x+.567*sin(a),Z=z+.567*cos(a);
   at(X,Z,a);
   box(0,.04,0,.352,34.338,.471,ash,stone,scale);
   box(0,34.45,0,.204,2.751,.175,cut);
   pole(0,37.18,0,.181,1.839,edge,.015,5)
  }
  at();
  pole(x,38.382,z,.62,3.47,0x726456,.119,6);
  pole(x,41.763,z,.178,1.039,edge,.018,5);
  for(let k=0;k<4;k++){
   const y=38.701+k*.702,r=.661-k*.097;
   pole(x,y,z,r,.176,edge,r-.069,6)
  }
 }
 pin('Holder Memorial Tower','55 Nassau St',tx,21.813,7.346,-219.68,-10.13,.431,['Holder Tower'])
}

function oriel(g){
 const {at,box,wall,quad,xyz,cut,light,edge,stone,ash,scale,lights,rake,stack}=g;
 const x=-222.332,z=18.504;
 stack(-227.12,26.482,9.841,17.156,1.107,2.073);
 at(x,z,PI);
 for(let k of [-1,1]){
  rake(k*4.889,10.039,0,15.437,.082,.178,light);
  const u=k*4.212;
  box(u,.03,.186,.658,12.003,.446,ash,stone,scale);
  for(let y of [.548,4.75,9.81,11.93])box(u,y,.18,.78,.204,.627,cut);
  box(u,12.042,.137,.49,.768,.402,ash,stone,scale);
  lights(k*3.546,2.012,.013,.553,1.744,1,0);
  lights(k*3.546,6.878,.013,.553,1.68,1,0)
 }
 // Three glazed planes share a polygonal plinth and projecting ledges.
 const verts=[[-2.833,0],[-1.817,1.171],[1.817,1.171],[2.833,0]];
 for(let i=0;i<3;i++){
  const [u,f]=verts[i],[v,o]=verts[i+1],d=hypot(v-u,o-f);
  const a=PI-Math.atan2(o-f,v-u);
  at(x-(u+v)/2,z-(f+o)/2,a);
  wall(0,.013,0,d,10.919,ash,stone,d/scale,10.919/scale);
  for(let y of [1.456,5.771]){
   lights(0,y,.027,d-.259,3.032,i===1?4:2,.684)
  }
  for(let y of [.554,1.165,4.956,5.483,9.157,10.654]){
   box(0,y,.057,d+.081,.151,.239,cut)
  }
  for(let k of [-1,1])box(k*(d/2-.062),.748,.028,.146,9.908,.263,edge)
 }
 at(x,z,PI);
 for(let j=1;j<3;j++){
  const p=k=>xyz(verts[k][0],10.932,verts[k][1]);
  quad(p(0),p(j),p(j+1),p(j+1),cut)
 }
 lights(0,11.324,.046,2.67,1.796,3,.683);
 box(0,13.418,.089,.226,2.007,.233,cut)
}

function passage(g){
 const {at,box,quad,xyz,pole,wall,light,cut,mass,pitched,lights,pointed,path,stairs,pin}=g;
 const r=1.603;
 // Cut the entire opening from the ground-level wall. Both arch heads
 // are below the solid upper floor and the intrados spans the real gap.
 mass(-210.294,gate-r,north,south,7.786);
 mass(gate+r,-164.949,north,south,7.786);
 mass(gate-r,gate+r,north,south,7.786,4.563);
 pitched(-210.296,-164.949,north,south,7.786,12.784);
 at(gate,north,PI);
 pointed(0,.661,.017,r*2,4.5,1.691,{depth:south-north+.034,border:.215,tone:light,soffit:0xb6a88f});
 lights(0,5.127,.011,1.81,1.761,2,.685);
 for(let i of [-1,1]){
  box(i*(r+.302),.026,.109,.173,2.813,.32,cut);
  box(i*(r+.245),2.718,.133,.457,.228,.421,light);
  box(i*(r+.249),.151,.105,.49,.617,.468,cut)
 }
 // The far light is the actual courtyard, seen between the ribs.
 for(let z of [22.247,25.171,28.436,31.62]){
  at(gate,z,PI);
  for(let k of [-1,1]){
   const pt=(j,q)=>{
    const a=j*PI/12;
    return xyz(k*(r-q)*cos(a),2.815+(1.693-q)*sin(a),0)
   };
   // A low central rib follows the pointed soffit.
   for(let j=0;j<6;j++)quad(pt(j,0),pt(j,.095),pt(j+1,.095),pt(j+1,0),0xddceb2);
   box(k*(r-.051),.646,0,.102,2.198,.179,cut);
   box(k*(r-.062),2.713,0,.164,.136,.324,light)
  }
 }
 at();
 for(let z of [23.811,29.988]){
  pole(gate,3.912,z,.043,.571,0x392f23,.043,5);
  pole(gate,3.771,z,.144,.24,0xffe4b6,.192,6)
 }
 path(gate,15.625,19.319,2.836);
 stairs(gate,19.319,20.446,21.819,2.836,3,.157,.667,[-1.196,1.196]);
 path(gate,21.82,32.113,3.206,.668,0xd8c7a9,false);
 path(gate,32.108,36.004,2.715,.635,0xcebd9d,false);
 at();
 for(let k of [-1,1]){
  box(gate+k*1.529,.714,26.976,.163,.153,10.261,0xb8a78c);
  box(gate+k*1.506,1.583,26.976,.054,.059,10.24,0x36352c)
 }
 pin('Holder Hall','55 Nassau St',gate,north,45.344,gate+.018,10.359,.215)
}

function northRange(g){
 const {at,box,ash,stone,scale,cut,stack,gable,lights,ridge,mass}=g;
 for(let x of [-197.128,-184.367,-176.218,-166.783])stack(x,29.884,9.4,15.357,1.856,1.388);
 at(0,north,PI);
 for(const [x,n1,n2] of [[-204.486,2,2],[-200.971,4,3],[-196.635,3,3],[-192.52,2,2],
   [-188.913,4,4],[-185.35,2,2],[-181.29,4,3],[-177.322,2,2],[-173.212,5,3],[-167.617,3,3]]){
  for(let [y,n] of [[1.235,n1],[4.642,n2]])lights(-x,y,.028,n*.734,1.896,n,.674)
 }
 for(let x of [-203.04,-197.217,-190.381,-185.44,-178.665,-173.204,-167.514]){
  box(-x,7.211,-.886,2.306,1.936,2.132,ash,stone,scale);
  gable(-x,9.133,.191,2.306,10.591,3.639);
  lights(-x,7.551,.219,1.402,1.328,2,0)
 }
 for(let y of [.57,3.656,7.262])box(185.72,y,.074,41.532,.147,.213,cut);
 // The projecting bay and the 4+4 lights at the east corner.
 ridge(-164.949,-153.576,19.658,32.126,7.943,13.293,true);
 mass(-164.126,-159.815,18.948,19.695,7.563);
 at(-161.971,18.948,PI);
 for(const y of [1.174,4.504])lights(0,y,.021,3.398,2.102,4,.693);
 for(let y of [.728,3.743,7.219])box(0,y,.039,4.488,.173,.416,cut);
 for(let i of [-1,1]){
  at(-161.971+i*2.156,19.307,i*PI/2);
  lights(0,1.232,.018,.457,2.067,1,.667);
  lights(0,4.511,.018,.457,2.067,1,.667)
 }
 at(-156.658,19.658,PI);
 for(let y of [1.174,4.504])lights(0,y,.022,2.683,2.106,3,.7);
 lights(2.718,8.372,.028,2.774,1.949,3,.766)
}

function court(g){
 const {at,box,floor,lights,mass,ridge,stack,cut,ash,scale,stone,privet,lamp}=g;
 ridge(-164.268,-153.041,32.112,93.533,7.896,13.016,true);
 ridge(-209.205,-164.041,81.402,92.558,8.059,13.371);
 mass(-153.591,-151.526,24.836,32.451,7.561);
 mass(-153.083,-150.826,81.384,88.558,7.602);
 for(let z of [35.239,46.116,61.782,77.173])stack(-160.98,z,9.23,15.384,1.298,2.122);
 at(-153.011,56.617,PI/2);
 for(let j=-5;j<=5;j++){
  const u=j*4.111;
  for(let y of [1.179,4.626])lights(u,y,.011,2.385,1.994,3,.67,0xd1cfbe,Math.abs(j)>=4);
  if(j%2===0){
   box(u,7.662,-.922,2.246,1.424,2.129,ash,stone,scale);
   g.gable(u,9.078,.143,2.246,10.546,3.612);
   lights(u,7.843,.146,1.344,1.101,2,0)
  }
 }
 at(-151.514,28.639,PI/2);
 for(let y of [1.268,4.68])for(const u of [-1.735,1.735])lights(u,y,.017,2.263,1.935,3);
 at(-186.626,81.396,PI);
 for(let i=-5;i<=5;i++)for(let y of [1.243,4.834])lights(i*3.936,y,.031,2.224,1.938,3,.7,0xd2d3c3,false);
 box(0,.604,.05,44.84,.125,.247,cut);
 at();
 floor(-186.694,.034,56.751,44.9,49.228,0xc0d88e,'grass',5.51,5.778);
 floor(-188.18,.052,35.429,42.135,2.418,0xd7c9a8,'concrete',25.72,1.474);
 floor(-207.981,.063,58.562,2.479,45.829,0xd6caa9,'concrete',1.512,27.94);
 privet(-148.481,.062,27.886,2.676,.876,10.408);
 lamp(-145.13,17.107);
 at()
}

export function holderHall(g){
 tower(g);
 oriel(g);
 passage(g);
 northRange(g);
 court(g);
 g.at()
}
