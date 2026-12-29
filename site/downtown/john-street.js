import {nassauBlock,nassauFace} from './palmer-front.js';
import {centralBuildings} from './nassau-central-buildings.js';

// John Street Alley at Nassau. June 2026 views at the mouth and in the lane.
// The service lane continues to Hulfish. Holder Hall is in west-campus.js.
export function johnStreet(g){
 const {at,xyz,wall,floor,box,pole,quad,arch,beam,badge,awn,flowers,bush,interior,canvas,tree,bay,shadow,directory}=g;
 const chalk=0xf8f3e9,grey=0xbdb5a5,metal=0x413f39,brick=0xffe9d2;
 const {cos,sin,PI}=Math;
 const mid=-177.49;
 at();
 // Each side of the crossing climbs slightly to meet the two existing kerbs.
 const paved=canvas('John Street setts',512,512,(c,w,h)=>{
  c.fillStyle='#544f47';c.fillRect(0,0,w,h);
  for(let i=0;i<16;i++)for(let j=-1;j<8;j++){
   const x=j*64+i%2*32,y=i*32,k=Math.abs(sin(i*23.6+j*173));
   c.fillStyle='hsl(40,5%,'+(k<.085?34:52+13*k)+'%)';c.fillRect(x+1,y+1,62,30);
   c.fillStyle='#ffffff35';c.fillRect(x+1,y+1,62,1);
   c.fillStyle='#2b2b2b22';c.fillRect(x+1,y+28,62,3)
  }
 });
 for(const sign of [-1,1]){
  const a=mid+sign*1.43,b=mid+sign*2.25;
  const poly=[[a,.036,-9.24],[b,.144,-9.24],[b,.144,-11.98],[a,.036,-11.98]];
  quad(...poly,0xffffff,paved,.53,1.72);
  quad([a,.03,-9.24],[b,.03,-9.24],poly[1],poly[0],grey);
  quad([a,.03,-11.98],[b,.03,-11.98],poly[2],poly[3],grey);
  floor(b+sign*.33,.152,-10.57,.61,2.09,0xc58274,'concrete',.42,1.46);
  for(let j=0;j<6;j++)for(let i=0;i<22;i++)floor(b+sign*(.112+j*.089),.157,-11.545+.093*i,.039,.039,0xab6657)
 }
 floor(mid,.036,-10.61,2.86,2.74,0xffffff,paved,1.79,1.72);
 for(const z of [-9.087,-12.133])floor(mid,.037,z,4.36,.229,0xf8f6e7);
 for(const v of [-.451,.451])for(const z of [-8.9,-12.31])floor(mid+v,.04,z,.3,.033,0x7c796e);
 function window(x,w,y,h,key,i){
  box(x,y-.05,.042,w+.241,h+.216,.178,chalk);
  wall(x,y,.138,w,h,0xddd7ca,key);
  box(x,y-.095,.113,w+.308,.147,.379,chalk);
  for(let d of [-1,1])box(x+d*(w/2+.059),y-.01,.186,.104,h+.08,.119,chalk);
  if(i)box(x,y+h*.784,.181,w,.045,.074,chalk)
 }
 function light(x,y,w,h,cols){
  box(x,y-.064,.061,w+.168,h+.146,.142,chalk);
  wall(x,y,.143,w,h,0x4b5456,'lite');
  for(let i=1;i<cols;i++)wall(x+w*(i/cols-.5),y,.154,.026,h,chalk);
  for(let j=1;j<4;j++)wall(x,y+h*j/4,.158,w,j===2?.061:.027,chalk);
  box(x,y-.138,.134,w+.319,.113,.275,chalk)
 }
 function fan(x,door=false){
  const y=2.326,r=1.064;
  window(x,2*r,.175,y-.175,interior(1,1),false);
  if(door){
   wall(x,.161,.156,2.128,2.164,chalk);
   box(x,.159,.191,1.516,2.162,.103,metal);
   wall(x,.424,.253,1.361,1.825,0xb2aea3,'glazing');
   box(x-.519,1.018,.292,.047,.319,.076,0xd0bd8c,'brass')
  }
  arch(x,y,r,.132,.143,.227,chalk,0x443d39);
  // The narrow inset arch and soldier course lie against the wall.
  for(const [rad,t,z,col] of [[r+.16,.213,.084,0xc89378],[.32,.041,.238,chalk]]){
   const p=(i,d)=>xyz(x+d*cos(PI*i/20),y+d*sin(PI*i/20),z);
   for(let i=0;i<20;i++){
    const j=i+(rad>1?.966:1);
    quad(p(i,rad),p(i,rad+t),p(j,rad+t),p(j,rad),col)
   }
  }
  for(let n=1;n<4;n++){
   const a=PI*n/4;
   beam(x+.32*cos(a),y+.32*sin(a),x+r*cos(a),y+r*sin(a),.232,.039,.058,chalk)
  }
  box(x,y-.04,.203,2.24,.104,.121,chalk)
 }
 // Madewell. The June view across Nassau shows the glass angling
 // back into a shallow entry. Keep the walk outside the full footprint.
 at(-184.52,-12.32);
 const cream=0xf6ecdc;
 box(0,0,-6.109,9.56,10.287,10.618,cream);
 box(0,2.437,-.4,9.56,7.85,.8,cream);
 for(const s of [-1,1])box(s*3.25,0,-.4,3.06,2.437,.8,cream);
 box(0,10.117,-5.709,9.88,.24,11.738,0xccc2aa);
 box(0,10.347,-5.709,10.02,.14,11.878,0x5b5447);
 g.solids.push([-189.30,-23.738,-179.74,-12.32]);
 directory.push({name:'Madewell',x:-184.52,z:-12.32,nx:0,nz:1,width:9.56});
 // Reuse the illustrated Nassau display glass and splayed doorway.
 const {display,entry}=centralBuildings(g);
 function shopWindow(x,z,glass){
  display(x-1.224,x+1.224,2.79,chalk,{glass,z,panes:1,rail:2.27});
  box(x,.361,z+.095,2.544,.091,.195,chalk)
 }
 function lintel(x,w,y,f){
  box(x,y,f,w,.113,.218,chalk);
  box(x,y+.107,f+.032,w+.103,.091,.284,chalk);
  box(x,y+.194,f+.061,w+.187,.054,.347,chalk)
 }
 for(let s of [-1,1]){
  let u=3.172*s;
  shopWindow(u,.062,'clothing');
  lintel(u,2.487,2.947,.122);
  awn(u,2.367,.118,2.477,1.075,.667,'#e9e4d8','Madewell','#312e29','italic 78px Georgia');
  box(1.725*s,.138,.142,.415,2.878,.35,chalk);
  box(1.587*s,1.812,.407,.118,.434,.128,grey);
  box(1.587*s,1.845,.471,.108,.369,.056,0xfff1ce);
  const p=s*2.178;
  box(p,.154,.823,.66,.512,.647,chalk);box(p,.592,.825,.716,.098,.696,0xeee7d7);
  bush(p,.825,.77,.413,0xb5b482);flowers(p,.826,.85,.312,26);
  shadow(p,.151,.837,1.47,1.51);
  g.trunks.push([-184.52+p,-11.497,.338])
 }
 box(0,.119,-.265,3.44,.052,1.07,0xbcb4a5);
 entry(0,3.114,2.405,chalk,{z:-.646,flare:1.004,transom:0});
 box(0,2.38,-.255,3.44,.062,1.102,chalk);
 box(0,2.437,.146,3.314,.59,.312,chalk);
 badge('Madewell',0,2.504,.316,2.298,.43,'#f8f4eb','#28231e','italic bold 104px Georgia');
 for(const s of [-1,1])box(s*1.169,2.467,.307,.059,.513,.087,chalk);
 lintel(0,3.383,2.947,.219);
 box(0,10.116,.09,9.647,.148,.398,chalk);
 for(let i=-7;i<=7;i++)box(.588*i,9.875,.093,.139,.246,.216,chalk);
 for(let i=-1;i<=1;i++)for(let y of [4.157,7.478])bay(i*3.061,y,1.142,1.874);
 // The cornice turns the corner above the side display. Meet the
 // two runs on the front wall plane so the end of the cap stays closed.
 for(const [y,h,f] of [[3.49,.068,.23],[3.558,.164,.274],[3.722,.062,.351]]){
  at(-184.52,-12.32);
  box(f/2,y,f/2,9.56+f,h,f,chalk);
  at(-179.74,-14.163,PI/2);
  box(0,y,f/2,3.686,h,f,chalk)
 }
 at(-184.52,-12.32);
 for(let i=-31;i<=31;i++)box(.152*i,3.404,.129,.073,.086,.166,chalk);
 at(-179.74,-14.163,PI/2);
 for(let i=-12;i<=12;i++)box(.148*i,3.404,.165,.068,.086,.121,chalk);
 box(0,.035,.069,3.614,3.455,.158,chalk);
 shopWindow(0,.085,'dress');
 box(0,2.704,.181,2.481,.359,.076,chalk);
 badge('Madewell',0,2.754,.226,1.681,.254,'#f8f4eb','#28231e','italic bold 104px Georgia');
 lintel(0,2.535,3.063,.182);
 // B1415–16 show the sloping run above the sign. From inside the
 // lane the pipe drops behind the whole case, then a blank wall
 // continues to the lower wing, without an intervening service door.
 pole(-1.754,5.146,.076,.053,4.984,chalk);
 beam(-1.785,5.124,2.005,3.988,.127,.102,.099,chalk);
 pole(2.005,.218,.076,.059,3.862,chalk);
 for(const y of [.637,3.084,3.159,3.966])pole(2.005,y,.076,.071,.036,grey);
 beam(1.96,.23,2.16,.021,.132,.112,.11,chalk);
 at(-179.74,-18.029,PI/2);
 box(0,10.116,.091,11.514,.157,.416,chalk);
 for(let i=-9;i<=9;i++)box(.588*i,9.875,.093,.139,.246,.216,chalk);
 for(const u of [.892,4.278])light(u,4.67,1.056,1.87,3);
 light(1.096,7.69,.939,1.667,3);
 box(0,.027,-.021,11.417,.236,.126,grey);
 at(-179.74,-26.529,PI/2);
 box(0,0,-4.781,5.582,7.451,9.562,0xefe6d5,'base');
 g.solids.push([-189.302,-29.32,-179.74,-23.738]);
 box(0,7.331,-4.746,5.724,.196,9.817,grey);
 for(const u of [-1.369,1.369])light(u,4.29,1.056,1.744,3);
 window(-1.369,2.113,.487,2.466,interior(1,1),false);
 box(-1.369,3.027,.178,2.555,.143,.558,chalk);
 box(1.369,1.047,.037,1.896,1.947,.098,grey);
 wall(1.369,1.166,.096,1.738,1.748,0xe0d5c3,'base');
 box(1.369,.957,.078,2.014,.104,.274,chalk);
 // The flat parapet hides most of the central roof. The mass rises back
 // from all sides in the 2015 grid. Treat the high center as an enclosure,
 // without inferring an extra row of windows or roof access from returns.
 const a=-175.24,b=-160.5,m=(a+b)/2,top=16.986;
 nassauBlock(g,a,b,-30,top,brick,{doors:true});
 for(const [base,lip,t] of [[16.327,.138,.133],[16.618,.285,.241],[16.821,.445,.256]]){
  nassauBlock(g,a,b,-30,base+t,chalk,{base,lip})
 }
 at(m,-22.573);
 for(const [r,h] of [[.65,18.403],[1.93,20.276],[3.677,21.916]]){
  box(0,top,-.082,b-a-.106-2*r,h-top,14.596-2*r,0x797368)
 }
 nassauFace(g,m,'URBAN OUTFITTERS',b-a);
 // Seven openings estimated from B1419–22. Larger casings at the ends,
 // pale band above the shop and a shorter row above the second band.
 for(let j=-3;j<=3;j++){
  const wide=Math.abs(j)===3,x=j*1.948;
  for(const y of [4.592,7.875,11.047]){
   if(wide)light(x,y,1.289,1.978,3);
   else bay(x,y,1.017,1.969,false,2,4);
   if(y===7.875||wide&&y===4.592){
    wall(x,y-.524,.057,.911,.319,0x72614d);
    for(let i=0;i<4;i++)wall(x,y-.474+i*.069,.066,.847,.032,0x998971)
   }
  }
  light(x,14.416,wide?1.378:1.098,1.548,wide?3:2);
  if(wide)fan(x,j>0)
 }
 box(0,14.223,.066,14.949,.146,.274,chalk);
 // Two deep displays flank the dark recessed double doors. The two
 // fanlights belong to the flanking openings and a third turns the corner.
 for(const s of [-1,1]){
  window(s*2.963,2.702,.266,2.692,interior(1,1+s),false);
  box(s*1.493,.146,.096,.275,2.933,.296,chalk);
  box(s*1.353,.15,-.273,.059,2.903,.842,chalk);
  wall(s*1.038,.24,-.611,.407,2.603,0xc4c1b9,'glazing');
  box(s*.401,.219,-.611,.797,2.652,.093,metal);
  wall(s*.401,.51,-.557,.688,2.221,0x9d9584,'glazing');
  box(s*.078,1.013,-.487,.042,.346,.051,0xcbb588,'brass')
 }
 box(0,.112,-.259,2.699,.089,.971,0xb3a998);
 box(0,2.879,-.239,2.709,.148,.977,chalk);
 box(0,2.986,.111,8.997,.469,.326,chalk);
 box(0,3.451,.146,9.169,.116,.536,chalk);
 badge('URBAN OUTFITTERS',0,3.024,.287,5.489,.372,'#faf4e9','#524c40','500 98px Helvetica');
 box(0,3.967,.051,14.842,.216,.26,0xe0d4ba);
 at(-175.24,-22.551,-PI/2);fan(5.391);
 box(0,3.967,.052,14.898,.216,.265,0xd9cdb3);
 box(0,14.223,.066,15.015,.146,.274,chalk);
 for(let i=-2;i<=2;i++)light(i*2.824,14.416,1.102,1.548,2);
 // From the alley looking south, four blocked windows and four narrow
 // vents sit above the stone lip on the Urban Outfitters return.
 box(0,.024,.051,14.898,.329,.177,grey);
 for(let j=0;j<4;j++){
  const u=-5.916+j*2.842;
  box(u,1.844,.032,1.746,1.309,.083,chalk);
  wall(u,1.917,.082,1.606,1.169,0xd0ccc1);
  wall(u,1.928,.093,1.557,1.104,0xefece4);
  box(u,3.049,.118,1.701,.091,.091,chalk);
  box(u,1.763,.108,1.883,.119,.342,chalk);
  box(u,3.387,.04,1.187,.264,.128,metal);
  for(let k=0;k<4;k++)wall(u,3.431+k*.053,.111,1.116,.022,0x64625c)
 }
 // 1 John Street Alley, June 2026. The low rear of Madewell has blind
 // recesses. End it at the parking lot instead of spanning the opening.
 const l=-179.74,r=-175.24;
 at(l,-38.914,PI/2);
 box(0,0,-4.85,19.188,5.106,9.7,0xe1d5c3,'stucco',2.57);
 box(0,.026,.043,19.186,.167,.104,grey);
 box(0,4.935,.023,19.276,.212,.296,chalk);
 for(const u of [-5.977,.089,5.954]){
  wall(u,1.043,.028,2.361,2.217,0x9e9686);
  wall(u,1.146,.047,2.203,2.089,0xd4c9ba,'stucco');
  box(u,.924,.093,2.497,.172,.347,grey)
 }
 box(4.18,5.028,-1.276,1.013,2.631,.777,brick,'redbrick',2.17);
 box(4.18,7.586,-1.276,1.172,.142,.894,grey);
 pole(-8.771,.116,.09,.062,4.841,metal);
 g.solids.push([-189.44,-48.508,l,-29.32]);

 // Three rows of pale-framed sash, a wide dark grille and exposed pipes
 // across from the low wing. Both walls meet the asphalt.
 at(r,-39.652,-PI/2);
 box(0,0,-6.166,19.304,12.611,12.332,brick,'brickwork',2.44);
 box(0,.004,.042,19.304,.354,.211,grey);
 box(0,12.383,.029,19.398,.291,.316,chalk);
 for(let j=0;j<6;j++){
  const u=(j-2.5)*3.105;
  for(const y of [2.151,5.658,9.139])bay(u,y,1.239,1.973)
 }
 box(.131,.683,.026,4.116,.846,.11,metal);
 for(let k=0;k<11;k++)wall(.131,.724+k*.069,.089,3.998,.024,0x666664);
 for(let u of [-8.986,5.976]){
  pole(u,.139,.079,.067,12.283,metal);
  for(let j=0;j<5;j++)box(u,.527+2.737*j,.078,.179,.061,.188,0x595955)
 }
 g.solids.push([r,-49.304,-162.908,-30]);
 // The network supplies the alley paving. Keep both trees on the lot
 // side, clear of the bend and the later west shop returns.
 tree(-181.28,-62,8.3,1.39);tree(-188.79,-68.4,12.3,1.1);
 // Keep the lower row and hedge on the lawn short of the stone wall.
 at();floor(-187.41,.026,19.77,45.7,7.431,0xa7b973,'grass',7,1.42);
 for(const x of [-203.44,-192.91,-170.11])tree(x,17.942,13.16+sin(x)*3,.704);
 for(let i=0;i<16;i++)if(i<6||i>12)bush(-191+i*.92,20.212,.707,.96,0x7c905c,7);
 at()
}
