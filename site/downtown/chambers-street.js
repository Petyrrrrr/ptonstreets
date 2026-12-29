// The two sides of Chambers have different property lines. Keep the
// driveways and steps separate from the continuous public footways.
const {PI}=Math;
const chalk=0xf2eee6,buff=0xe0c59e,stone=0xc6b6a5,
 iron=0x313134,brass=0xb69565,cherry=0x9e4b42;

function east(h){
 const {at,box,pole,wall,shadow,solids,mark,directory,streetAsset,floor,
  shell,sash,fanlight,rake}=h;

 // 11 Chambers. Raised stone office with a separate basement restaurant.
 shell(-235.28,-215.78,-77.569,-70.654,7.916,0xe8dabb,'stucco');
 at(-235.28,-74.111,-PI/2);
 box(0,.139,.057,6.953,.878,.154,stone,'masonry',1.35);
 for(let j=0;j<13;j++)wall(0,1.192+j*.496,.011,6.908,.011,0xb9a589);
 for(const [y,t,d] of [[1.037,.117,.242],[3.849,.168,.222],[4.024,.109,.286],
    [4.255,.146,.218],[7.425,.157,.264],[7.613,.203,.358],[7.863,.124,.494]]){
  box(0,y,d/2-.017,6.92+d,t,d,0xe6d6b9)
 }
 for(const s of [-1,1]){
  box(s*3.262,.181,.043,.309,7.493,.132,buff);
  box(s*3.262,7.168,.131,.403,.269,.298,chalk)
 }
 for(let j=-1;j<=1;j++){
  const u=j*2.167;
  for(const y of [1.503,4.882]){
   if(j===-1&&y<2)continue;
   sash(u,y,1.106,1.776,.049,{rows:4,shade:j===1?.36:.21});
   box(u,y+1.896,.123,1.457,.147,.271,0xf0dfc5);
   box(u,y+2.025,.142,1.552,.061,.324,chalk)
  }
 }
 const x=-2.167;
 box(x,1.016,.068,1.753,2.671,.159,chalk);
 wall(x,1.019,.164,1.337,2.516,iron);
 wall(x,1.176,.179,1.116,1.959,0x574f48,'glazing');
 box(x,1.04,.185,1.22,.16,.035,brass,'brass');
 for(const s of [-1,1]){
  box(x+s*.98,2.64,.14,.14,.32,.16,iron);
  box(x+s*.98,2.70,.17,.09,.18,.10,0xffe4ad)
 }
 mark('eleven',x,3.258,.207,.372,.211);
 box(x+.424,1.941,.226,.041,.393,.056,brass,'brass');
 for(let i=0;i<5;i++)box(x,.143,1.307-i*.266,1.63,.182*(i+1),.275,stone,'concrete',1.31);
 for(let s of [-1,1]){
  const u=x+s*.829;
  for(let j=0;j<6;j++)box(u,.176,.205+j*.227,.039,1.728-j*.147,.043,iron);
  const p=(y,f)=>h.xyz(u,y,f);
  h.quad(p(1.043,1.39),p(1.112,1.39),p(1.958,.125),p(1.887,.125),iron)
 }
 solids.push([-236.733,-77.186,-235.28,-75.425]);
 for(const u of [.245,2.056])wall(u,.344,.172,1.203,.489,0x564744,'lite');
 box(1.124,.513,.231,1.446,.418,.104,0xac312d);
 mark('ajiten',1.124,.559,.302,1.197,.299);
 directory.push({name:'Ajiten Japanese Restaurant',aliases:['Ajihei'],address:'11 Chambers St',
  x:-235.584,z:-72.987,nx:-1,nz:0,width:3.482});
 at();
 floor(-223.336,.037,-79.249,27.14,3.402,0x9b9488,'asphalt',4.87,.612);
 // A taller cream brick building with arched display openings and a
 // wrought balcony over the mauve door on the right.
 shell(-234.559,-221.705,-96.975,-81.412,11.998,0xf2dfc2,'brickwork');
 at(-234.559,-89.194,-PI/2);
 box(0,.105,.094,15.553,.631,.187,stone,'masonry',1.36);
 box(0,4.144,.088,15.624,.177,.273,buff);
 for(const [y,d,col] of [[11.372,.21,0x8c473b],[11.586,.292,0xb4624b],[11.792,.397,cherry],[11.967,.457,0xb97e66]]){
  box(0,y,d/2,15.669+d,.143,d,col)
 }
 for(let j=0;j<29;j++)box((j-14)*.535,11.471,.112,.163,.194,.24,0x965647);
 for(let i=-2;i<=2;i++){
  const u=i*3.036;
  for(const y of [4.916,8.065]){
   sash(u,y,1.315,2.161,.016,{shade:i%2===0?.273:0,rows:4,cols:2});
   box(u,y+2.324,.098,1.684,.155,.194,buff)
  }
  const door=i===2;
  const radius=door?1.096:1.304;
  fanlight(u,2.865,.176,radius,.863,0xe8d2ad,5);
  box(u,2.865+.863+.02,.18,.19,.24,.14,stone);
  const y=door?.249:.703;
  box(u,y,.068,radius*2,2.824-y,.138,iron);
  if(door){
   box(u,y,.147,1.242,2.565,.091,0xa45c60);
   box(u,y+.02,.202,1.14,.16,.03,brass,'brass');
   wall(u,1.203,.207,.978,1.423,0x694849,'glazing');
   wall(u,.526,.211,.917,.577,0xc07d80);
   box(u-.429,1.052,.255,.053,.313,.063,brass);
   for(const ls of [-1,1]){
    box(u+ls*.88,2.24,.18,.13,.30,.15,iron);
    box(u+ls*.88,2.29,.21,.08,.17,.09,0xffe4ad)
   }
   box(u,3.785,.512,3.184,.179,1.116,stone);
   for(let j=-10;j<=10;j++)wall(u+j*.148,3.912,1.016,.044,1.055,iron);
   for(let y of [3.933,4.704,4.937])box(u,y,1.013,3.044,.046,.065,iron)
  }else{
   wall(u,.745,.151,2.398,2.005,0xcabf9c,'glazing');
   for(let j=-1;j<=1;j++)wall(u+j*.615,.745,.164,.056,2.004,iron);
   box(u,.639,.189,2.728,.106,.328,stone)
  }
  for(const s of [-1,1])box(u+s*(radius+.063),y,.116,.159,2.834-y,.204,buff)
 }
 streetAsset('bench',-235.748,-85.749,-PI/2,.712);
 streetAsset('hydrant',-238.246,-83.238,0,.263);
 // The remaining low shop sits behind the same sidewalk as its taller
 // neighbor. The service wing at the back meets the garage.
 shell(-233.674,-205.576,-112.383,-96.975,4.799,0xd1a387,'brickwork');
 h.roof(-219.625,-104.679,28.115,15.437,4.757,.711,0x545759);
 at(-233.674,-104.679,-PI/2);
 box(0,4.445,.131,15.588,.211,.315,stone);
 box(0,4.692,.104,15.688,.118,.435,iron);
 for(let j=0;j<5;j++){
  const u=3.039*(j-2);
  box(u,.168,.043,2.818,3.737,.126,0x4a413a);
  wall(u,j===2?.346:.691,.123,2.686,j===2?2.842:2.497,0x9b9182,'glazing');
  box(u,j===2?.243:.594,.176,2.88,.113,.252,stone);
  for(let k=-1;k<=1;k++)wall(u+k*.676,.674,.163,k?.033:.062,2.515,0x353630);
  for(let k=1;k<=3;k++)wall(u,.674+k*.623,.17,2.704,.042,0x353630);
  if(j===2)for(let s of [-1,1])box(u+s*.124,1.132,.196,.039,.502,.064,brass);
  box(u,3.285,.141,2.864,.451,.275,0x493f39)
 }
 shadow(0,.144,.672,15.113,1.29);
 at()
}

function west(h){
 const {at,xyz,wall,quad,floor,box,shell,sash,mark,solids,rake,boards,slates}=h;
 // 16 Chambers and the drive to the offices behind it.
 shell(-277.563,-249.946,-99.04,-88.668,9.454,0xdbaf8b,'brickwork');
 at(-249.946,-93.854,PI/2);
 box(0,8.981,.114,10.624,.267,.389,stone);
 box(0,9.235,.111,10.74,.231,.524,chalk);
 for(let i=-1;i<=1;i++){
  const x=3.294*i;
  sash(x,5.345,1.988,2.317,.019,{rows:4,cols:3,shade:.244});
  if(i)sash(x,1.229,1.836,2.487,.029,{rows:4,shade:.39});
  else{
   box(0,.143,.094,2.275,3.951,.211,stone);
   wall(0,.23,.218,1.83,3.417,0x746758,'glazing');
   box(0,.251,.224,.083,3.413,.069,iron)
  }
 }
 at();
 floor(-264.944,.047,-101.531,27.188,4.931,0x9a948b,'asphalt',4.838,.94);
 // The long part of 22 Chambers parallel to the street and a taller,
 // recessed west wing to the rear. Preserve the two open courts.
 shell(-262.349,-250.994,-130.176,-104.316,13.264,0xe3cdb0,'brickwork');
 shell(-268.837,-262.349,-123.651,-116.199,13.016,0xb6a28e,'brickwork');
 shell(-282.748,-268.837,-138.586,-111.904,16.961,0xd0b59f,'brickwork');
 at(-250.994,-117.246,PI/2);
 box(0,.106,.107,25.871,.972,.237,stone,'masonry',1.577);
 for(const y of [4.013,10.048,12.978])box(0,y,.118,26.122,.217,.336,chalk);
 box(0,13.177,.107,26.189,.188,.464,0x6c716d);
 for(let j=-4;j<=4;j++){
  const u=j*2.837;
  for(const y of [1.23,4.447,7.533,10.575]){
   if(j===0&&y<2)continue;
   sash(u,y,1.451,1.99,.023,{cols:2,rows:4,col:chalk,shade:Math.abs(j+y)%1*.524});
   wall(u,y+2.071,.026,1.699,.147,0xd4c1ae)
  }
 }
 box(0,.161,.034,2.403,3.756,.204,iron);
 wall(0,.249,.148,2.213,2.997,0xb8ac98,'glazing');
 box(0,.238,.161,.069,3.016,.066,brass);
 box(0,.24,.168,2.08,.16,.035,brass,'brass');
 box(0,3.104,.72,3.728,.215,1.62,0x383c3e);
 for(const dl of [-1.1,0,1.1])box(dl,3.08,.82,.22,.025,.22,0xffe6b3);
 mark('twentytwo',0,3.43,.164,.689,.335);
 at();
 floor(-259.586,.034,-139.139,23.941,17.737,0x989283,'asphalt',3.94,3.153);

 // White three-bay gable and pale blue rake facing the garage.
 const center=-153.45,front=-247.367;
 shell(-260.721,front,-157.857,-149.043,6.842,0xeeeae1,boards,1.436);
 shell(-265.894,-260.721,-158.529,-153.214,5.983,0xeeeae1,boards,1.436);
 at(front,center,PI/2);
 const point=(x,y,f)=>xyz(x,y,f);
 quad(point(-4.414,6.81,.027),point(4.414,6.81,.027),point(0,10.088,.027),point(0,10.088,.027),
  0xbacbd3,boards,5.887,2.251);
 for(const s of [-1,1]){
  const x=s*4.617;
  quad(point(x,6.78,.309),point(0,10.29,.309),point(0,10.29,-13.497),point(x,6.78,-13.497),
   0x4c4f4e,slates,3.523,8.192);
  rake(x,6.78,0,10.29,.313,.21,chalk)
 }
 box(0,6.675,.114,9.142,.214,.319,chalk);
 sash(0,7.319,1.003,1.595,.056,{cols:2,rows:4});
 for(const u of [-2.786,0,2.786]){
  sash(u,4.262,1.135,1.842,.016,{shutter:0x245443});
  if(u)sash(u,1.501,1.131,1.823,.028,{shutter:0x245443})
 }
 box(0,.944,.099,1.655,2.571,.233,chalk);
 wall(0,.985,.228,1.244,2.213,0x344e46);
 box(0,1.02,.242,1.12,.15,.03,brass,'brass');
 box(.42,1.72,.252,.045,.20,.05,brass,'brass');
 wall(0,1.746,.239,.951,1.338,0x747671,'glazing');
 box(0,3.346,.204,1.807,.156,.486,chalk);
 for(const ls of [-1,1]){
  box(ls*.96,2.54,.16,.13,.30,.15,iron);
  box(ls*.96,2.59,.19,.08,.17,.09,0xffe4ad)
 }
 for(let i=0;i<5;i++)box(0,.132,1.531-i*.307,1.982,.173*(i+1),.321,stone,'concrete',1.646);
 for(const s of [-1,1]){
  for(let j=0;j<7;j++)box(s,.157,1.501-j*.219,.042,1.094+j*.121,.042,iron);
  const p=(y,f)=>xyz(s,y,f);
  quad(p(1.162,1.584),p(1.225,1.584),p(1.98,.185),p(1.921,.185),iron)
 }
 solids.push([front,-154.474,front+1.68,-152.436]);
 // 34 Chambers, long wall facing Bank beyond the curved intersection.
 shell(-285.216,-247.838,-173.519,-160.994,7.84,0xbc9884,'brickwork');
 shell(-290.716,-285.216,-169.22,-165.116,4.07,0xd3cabe,'stucco');
 for(const [x,z,a,w,n] of [[-266.527,-173.519,PI,37.378,11],[-247.838,-167.257,PI/2,12.525,4]]){
  at(x,z,a);
  box(0,7.617,.093,w+.154,.236,.338,stone);
  for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5);
   for(const y of [.966,4.459]){
    const entry=i===1&&y<1,bw=w/n-.477,bh=entry?3.119:2.233;
    box(u,entry?.172:y,.049,bw,bh,.13,0x544f49);
    if(!entry)box(u,y-.095,.11,bw+.18,.105,.24,stone);
    box(u,(entry?.172:y)+bh-.02,.09,bw+.18,.12,.20,stone);
    wall(u,entry?.253:y+.073,.123,w/n-.592,entry?2.888:2.085,0x716f66,'glazing');
    const blind=!entry?[0,.26,.42,.18][(i+Math.round(y))%4]:0;
    if(blind)wall(u,y+.073+2.085*(1-blind),.129,w/n-.592,2.085*blind,0xb8b3a6,'lite');
    box(u,entry?.202:y,.146,.056,entry?3.021:2.214,.05,iron);
    box(u,y+1.653,.148,w/n-.545,.068,.05,iron);
    if(entry){
     box(u,.22,.16,w/n-.62,.16,.035,brass,'brass');
     box(u+.18,1.12,.18,.04,.38,.06,brass,'brass');
     box(u+bw*.5+.20,2.42,.12,.14,.32,.16,iron);
     box(u+bw*.5+.20,2.48,.15,.09,.18,.10,0xffe4ad)
    }
   }
  }
 }
 at()
}

export function chambersStreet(h){
 east(h);west(h)
}
