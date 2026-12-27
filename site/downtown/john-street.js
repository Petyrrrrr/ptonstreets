// John Street Alley at Nassau. Based on the two June 2026 views at the mouth.
// The service lane and the campus silhouette continue beyond the walking area.
export function johnStreet(g){
 const {at,xyz,wall,floor,box,pole,quad,arch,beam,badge,awn,flowers,bush,chimney,pitchRoof,dormer,field,block,interior,canvas,tree,bay,shadow,directory}=g;
 const chalk=0xf8f3e9,grey=0xbdb5a5,metal=0x413f39,brick=0xeac2b1;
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
 function fan(x){
  const y=2.326,r=1.064;
  window(x,2*r,.175,y-.175,interior(1,1),false);
  arch(x,y,r,.132,.143,.227,chalk,0x443d39);
  arch(x,y,r+.16,.22,.046,.084,0xb9896c);
  arch(x,y,.32,.038,.143,.238,chalk);
  for(let n=1;n<4;n++){
   const a=PI*n/4;
   beam(x+.32*cos(a),y+.32*sin(a),x+r*cos(a),y+r*sin(a),.232,.039,.058,chalk)
  }
  box(x,y-.04,.203,2.24,.104,.121,chalk)
 }
 // White-painted corner shop with a paired set of pale canvas awnings.
 block(-184.52,-20.82,9.56,17,10.87,0xf6ecdc,'base');
 at(-184.52,-12.32);
 directory.push({name:'Madewell',x:-184.52,z:-12.32,nx:0,nz:1,width:9.56});
 for(let s of [-1,1]){
  let u=3.172*s;
  window(u,2.309,.487,2.403,interior(1,s+1),false);
  box(u,2.932,.122,2.632,.154,.28,chalk);
  awn(u,2.367,.118,2.477,1.075,.667,'#e9e4d8','Madewell','#312e29','italic 78px Georgia');
  box(1.725*s,.138,.142,.415,2.878,.35,chalk);
  box(1.587*s,1.812,.407,.118,.434,.128,grey);
  box(1.587*s,1.845,.471,.108,.369,.056,0xfff1ce);
  const p=s*2.178;
  box(p,.154,.823,.66,.512,.647,chalk);box(p,.592,.825,.716,.098,.696,0xeee7d7);
  bush(p,.825,.77,.413,0xb5b482);flowers(p,.826,.85,.312,26);
  shadow(p,.151,.837,1.47,1.51);
  window(s*.949,.973,.403,1.99,interior(1,1),false)
 }
 box(0,.143,.174,1.075,2.338,.285,chalk);
 wall(0,.427,.323,.837,1.829,0xc4c2b9,'display');
 box(.354,1.14,.362,.04,.31,.054,metal);
 box(0,2.437,.146,3.064,.664,.312,chalk);
 badge('Madewell',0,2.526,.315,2.214,.44,'#f8f4eb','#28231e','italic bold 104px Georgia');
 for(let y of [3.486,3.635,10.686])box(0,y,.09,9.647,.148,.398,chalk);
 for(let i=-1;i<=1;i++)for(let y of [4.157,7.478])bay(i*3.061,y,1.142,1.874);
 at(-179.74,-20.82,PI/2);
 for(let y of [3.486,3.635])box(0,y,.072,17,.146,.324,chalk);
 // Arched lights on both faces of the brick corner, plus a flat central window.
 block(-167.57,-21.5,15.34,17,14.095,brick,'brickwork');
 at(-167.57,-13);
 directory.push({name:'URBAN OUTFITTERS',x:-167.57,z:-13,nx:0,nz:1,width:15.34});
 for(let i=-2;i<=2;i++){
  const x=i*3.028;
  if(Math.abs(i)===2)fan(x);
  for(let y of [4.592,7.875,11.047]){
   bay(x,y,1.292,1.969);
   box(x,y+2.087,.057,.263,.292,.16,0xd8c7ac)
  }
  if(Math.abs(i)===1)window(x,2.617,.244,2.714,interior(1,1+i),false)
 }
 window(0,2.633,.203,2.78,'display',true);
 box(0,.255,.19,.067,2.643,.083,chalk);
 box(0,3.046,.12,8.997,.451,.326,chalk);
 badge('URBAN OUTFITTERS',0,3.084,.295,5.876,.386,'#faf4e9','#524c40','500 98px Helvetica');
 box(0,3.967,.051,15.43,.216,.26,0xe0d4ba);
 at(-175.24,-21.5,-PI/2);fan(6.395);
 box(0,3.967,.052,17,.216,.265,0xd9cdb3);
 for(let j=-1;j<=1;j++)window(3.04*j,1.316,.809,1.69,'lite',true);
 // Receding walls replace the visible strips of grass behind each return.
 for(const s of [-1,1]){
  const x=mid+s*2.3;
  at(x,-46.4,-s*PI/2);
  box(0,0,-3.813,34.3,s<0?5.11:10.273,7.62,s<0?0xeadfcf:brick,s<0?'stucco':'brickwork',2.63);
  box(0,.005,.037,34.284,.148,.092,grey);
  for(let j=-4;j<=4;j++){
   const u=j*3.62;
   if(j%3!==0)window(u,1.034,1.209,1.495,'lite',true);
   if(s>0)for(const y of [4.45,7.66])bay(u,y,1.153,1.875);
   if(j%3===0)pole(u,0,.061,.064,s>0?10.21:5.13,metal)
  }
 }
 at();floor(mid,.005,-69.66,4.72,18.4,0xa7a09a,'asphalt',.52,1.47);
 tree(-181,-62,8.3,1.39);tree(-174.53,-68.4,12.3,1.1);
 // Plot 54 faces the alley. A recessed lawn, grouped mullions, projecting
 // dormers and chimney stacks give this edge its lower stone silhouette.
 const cx=-187.41,z=23.63;
 at(cx,z,PI);
 box(0,0,-5.46,45.41,8.437,10.92,0xd9d2ba,field,2.89);
 pitchRoof(0,8.437,-5.46,45.59,11.32,4.675,0xb2b1a4);
 for(let j=-4;j<=4;j++){
  const u=j*4.84;
  for(const y of [1.33,5.03]){
   box(u,y,.07,2.942,2.113,.257,0xc6bca4);
   for(let i=-1;i<2;i++){
    wall(u+i*.86,y+.18,.211,.739,1.717,0x545959,'lite');
    box(u+i*.86,y+.18,.224,.036,1.712,.061,grey)
   }
   box(u,y+1.536,.23,2.64,.075,.047,0xdfd1b5);
   box(u,y-.14,.175,3.078,.174,.424,0xcbbfa9)
  }
  if(j>-4&&j<4)dormer(u,8.03,.112,2.208,1.954)
 }
 for(let u of [-21.375,-8,6.88,21.461])chimney(u,-5.55,14.05,1.33,0);
 box(0,.483,.106,45.39,.153,.392,0xbdb098);
 at();floor(cx,.026,19.77,45.7,7.431,0xa7b973,'grass',7,1.42);
 for(const x of [-204.34,-194.59,-167.93])tree(x,18.966,13.16+sin(x)*3,1.23);
 for(let i=0;i<16;i++)if(i<6||i>12)bush(-191+i*.92,22,.707,.96,0x7c905c,7);
 at()
}
