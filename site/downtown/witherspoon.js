// View north/south and toward the bank from 5 Witherspoon, June 2026.
// The grey unit paving and one through lane supersede older road markings.
export function witherspoon({at,xyz,quad,wall,box,floor,bay,sash,badge,plant,flowers,trunks,solids,models,tree,pole,shadow,canvas,streetAsset,interior}){
const {PI,cos,sin}=Math,white=0xf9f8f1,iron=0x2b2f2e;
const stone=canvas('Witherspoon setts',768,768,(c,w,h)=>{
 c.fillStyle='#655f59';c.fillRect(0,0,w,h);
 for(let i=0;i<20;i++)for(let j=-1;j<10;j++){
  let x=(j+i%2*.5)*76.8,y=i*38.4;
  c.fillStyle='hsl(33,3%,'+(64+4.48*sin(j*951+i*43))+'%)';c.fillRect(x+.7,y+.7,75.4,37);
  c.fillStyle='#dfdfdf88';c.fillRect(x+2,y+1,74,1);
  c.fillStyle='#44433e1b';for(let k=0;k<71;k++)c.fillRect(x+37+36*sin(38*k+j*i),y+18.5+17*sin(k*1.1+i),1.58,1.83)
 }
});
at();
floor(0,.021,-56.82,10.61,90.78,0xe4e5ec,stone,4.09,34.91);
floor(-1.68,.028,-55.64,.106,88.194,0xd7d7d1);
for(let [l,r] of [[-9.55,-4.126],[2.081,10.2]]){
 const x=(l+r)/2,w=r-l,z=-56.82;
 box(x,0,z,w,.138,90.78,0xbdbab4);floor(x,.149,z,w,90.78,white,stone,w/2.28,39.8);
 const u=l<0?r-.076:l+.076;
 box(u,0,z,.145,.154,90.78,0xd7d3c7);
 for(let j=0;j<76;j++)floor(u,.156,-11.566-j*1.2,.145,.021,0x979485)
}
for(let j=0;j<5;j++)floor(-3.61+1.353*j,.029,-10.13,.611,2.56,0xe8e6dd);
// June 2026, 5 Witherspoon. The two smaller crowns are below the oriel.
for(const [x,z,h=7.607,spread=.858] of [[2.894,-24.47],[-4.979,-25.323,5.53,.682],[3.1,-31.32],
 [-5.2,-34.39,4.819,.643],[3.02,-43.42],[-5.06,-53.71,6.528,.628],
 [3.2,-54.74],[-5.31,-64.25,6.953,.612],[3.7,-69.49],[4.021,-80.52]]){
 tree(x,z,h,spread);at();
 floor(x,.153,z,1.68,2.90,0xd5cec0,'concrete',1,1.7);
 floor(x,.157,z,1.46,2.68,0x5f5240,'concrete',1,1.64);
 for(let j=0;j<12;j++)plant(x+.564*cos(j*2.43),z+1.04*sin(j*2.43),.237,.207,0x98ae67,5)
}
for(let [z,c] of [[-31.19,0x3c4046],[-37.58,0x555959],[-43.51,0xbabab7],[-51.64,0xdfdace],[-57.55,0x263b58],[-64.4,0x6f6866],[-72.08,0x999ea3],[-79.14,0x313237]]){
 models.push([c===0x555959||c===0xdfdace?'sedan':'estate',-2.92,.023,z,0,c]);solids.push([-3.859,z-2.1,-1.981,z+2.1]);
 at();shadow(-2.92,.042,z,3.516,6.22);shadow(-2.92,.045,z,2.687,5.34)
}
// Low cycle bays on the parking side with a slanted amber wheel stop.
at(-2.893,-21.101,PI/2);
for(let x of [-1.7,-.566,.566,1.7]){
 box(x,.634,0,.047,.054,1.334,iron);
 for(let j of [-1,1]){
  pole(x,.029,.682*j,.033,.639,iron);
  box(x,.026,.673*j,.178,.047,.174,iron)
 }
}
models.push(['bike',-2.934,.025,-21.052,PI/2,white]);solids.push([-3.65,-23.33,-2.127,-18.87]);
at(-2.89,-23.28,.137);box(0,.031,0,1.91,.114,.204,0xe5a42f);
at();pole(-2.837,.027,-17.947,.322,.891,0x787570,.613,16);
plant(-2.837,-17.947,1.056,.61,0x8c9f78);flowers(-2.837,-17.947,1.169,.513,76,[0xc55363,white,0x794c9a]);
trunks.push([-2.837,-17.947,.62]);trunks.push([-4.79,-23.266,.08]);
at(-4.79,-23.31,PI);pole(0,.144,-.044,.036,2.52,iron);box(0,1.731,0,.457,.856,.065,white);
badge('PARKING',0,2.21,.042,.449,.247,'#317043','#f5f8ec');badge('6097',0,1.779,.042,.436,.203,'#fefaf4','#282927');
// The three fanlights, oriel and adjoining office on the west side
// are part of the 90 Nassau elevation in nassau-ninety.js.
// The Hamilton return changes from a tall display to short inset openings.
at(10.2,-23.1,-PI/2);
for(let i of [-2,-1,0,1,2]){
 const x=i*3.35;
 if(i>0){
  box(x,.15,.303,3.352,3.591,.228,0xc89a8a,'brickwork',2.02);
  sash(x,2.2,1.908,.779,.41,1,1,'lite',iron);
  box(x,1.82,.492,2.547,.104,.293,0xdfd2b9);
 }else sash(x,2.806,.436,2.232,.261,3,2,'glazing',iron);
 badge(i<0?'R O L E X':i===1?'EST. 1912':'HAMILTON',x,2.804,1.137,2.488,.194,'#194638','#fdf4e5','600 91px Georgia')
}
at(10.2,-23.1,-PI/2);
// Street wall north of the Hamilton corner. The near portico and restaurant
// are visible in the June view. Farther bays provide unlabelled depth only.
const evergreen=0x213d33,pale=0xebdac4;
for(let j=-2;j<=0;j++){
 const u=j*3.35;
 box(u,.146,.112,3.348,.682,.432,0xffd8ca,'redbrick',2.08);
 box(u,.784,.472,3.341,.118,.618,pale);
 box(u,.241,.343,.913,.338,.05,iron);
 for(let k=0;k<6;k++)box(u,.268+k*.052,.37,.827,.018,.032,0x847972);
 sash(u,2.749,.937,1.741,.355,3,1,'glazing',evergreen)
}
for(let i=0;i<3;i++)box(-8.83,.146,.696+i*.32,1.5,.45-.15*i,.388,pale);
for(let x of [-9.56,-8.1]){
 for(let i=0;i<6;i++)box(x,.45,.566+i*.19,.042,.968-.064*i,.042,iron);
 for(let i=0;i<12;i++)box(x,1.409-i*.036,.51+i*.096,.07,.082,.122,iron)
}
// Detailed western shops and their passage to Palmer Square East are
// built in witherspoon-west.js. The original corner and blade stay here.
// Projecting sign for the light, shuttered restaurant north of Hamilton.
const blade=canvas('Witherspoon projecting sign',128,1024,c=>{
 c.fillStyle='#232622';c.fillRect(0,0,128,1024);
 c.font='bold 86px Georgia';c.textAlign='center';c.fillStyle='#fbecc5';
 [...'RESTAURANT'].forEach((s,i)=>c.fillText(s,64,91+99*i))
});
at(8.352,-39.4);
box(0,3.271,0,.555,4.281,.197,iron);
for(let y of [3.61,7.09])box(.722,y,0,1.076,.09,.101,iron);
for(let i of [-1,1]){at(8.352,-39.4,i>0?0:PI);wall(0,3.307,.104,.518,4.19,white,blade)}
at();
for(let [x,z] of [[3.89,-38.62],[-5.33,-42.72],[3.81,-50.14],[-5.2,-60.8]]){
 pole(x,.151,z,.302,.653,0x8e8881,.546,12);
 plant(x,z,.96,.61,0x91ac6f,9);flowers(x,z,1.1,.51,42);
 if(z===-42.72)trunks.push([x,z,.513]);
}
for(let [x,z] of [[5.4,-54.69],[-6.12,-63.28]]){
 at(x,z,x<0?PI/2:-PI/2);
 for(let i=0;i<4;i++){
  box(0,.565,.144*i,1.87,.067,.121,white);box(0,.704+i*.134,-.068,1.87,.116,.078,white)
 }
 for(let j of [-1,1])box(j*.705,.15,.16,.109,.44,.41,white)
}
streetAsset('hydrant',2.742,-13.91,0,.232);
at();pole(-3.87,.058,-23.754,.183,.71,0xed7731,.046,9);pole(-3.87,.3,-23.754,.142,.144,white,.111,9);
box(-3.87,.025,-23.754,.397,.076,.387,iron);
// Former tree backdrop now opens onto the pedestrian alley.
at()
}
