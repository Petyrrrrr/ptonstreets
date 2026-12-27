// View north/south and toward the bank from 5 Witherspoon, June 2026.
// The grey unit paving and one through lane supersede older road markings.
export function witherspoon({at,xyz,quad,wall,box,floor,bay,sash,arch,beam,badge,plant,flowers,trunks,solids,models,tree,pole,shadow,canvas,streetAsset,interior}){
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
for(const [x,z] of [[2.894,-24.47],[-4.979,-25.323],[3.1,-31.32],[-5.2,-36.9],[3.02,-43.42],[-5.06,-53.71],[3.2,-54.74],[-5.31,-64.25],[3.7,-69.49],[4.021,-80.52]]){
 tree(x,z,7.607,.858);at();floor(x,.155,z,1.5,2.713,0x645744,'concrete',1,1.64);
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
trunks.push([-2.837,-17.947,.62]);trunks.push([-4.79,-23.31,.08]);
at(-4.79,-23.31,PI);pole(0,.144,0,.036,2.52,iron);box(0,1.731,0,.457,.856,.065,white);
badge('PARKING',0,2.21,.042,.449,.247,'#317043','#f5f8ec');badge('6097',0,1.779,.042,.436,.203,'#fefaf4','#282927');
// Three arched bays under an oriel and a stone string course.
at(-9.55,-24.316,PI/2);
box(0,.151,.28,9.716,4.451,.234,white,'stucco',2.36);
for(let i of [-1,0,1]){
 const x=3.061*i;
 sash(x,2.102,1.303,1.634,.391,3,1,'lite',white);
 arch(x,2.927,1.031,.162,.427,.661,white,0x2e3437);
 arch(x,2.927,.453,.061,.49,.624,white);
 for(let k=1;k<4;k++)beam(x+.496*cos(k*PI/4),2.927+.496*sin(k*PI/4),x+1.026*cos(k*PI/4),2.927+1.026*sin(k*PI/4),.618,.047,.041,white);
 box(x,1.112,.452,2.384,.163,.456,white);
 box(x,.222,.475,1.031,.499,.066,0x938571)
}
for(let j of [-1.5,-.5,.5,1.5]){
 box(3.056*j,.626,.407,.283,3.66,.373,white);
 for(let y of [.638,4.204,4.34])box(3.056*j,y,.421,.467,.112,.53,white)
}
box(0,4.389,.389,9.936,.223,.646,white);
box(0,4.891,.315,2.536,8.934,1.066,0x464843);
for(let i=0;i<3;i++){
 sash(0,1.819,5.374+2.927*i,1.838,.84,2,2,'lite',0x7f7970);
 box(0,4.944+2.927*i,.641,2.652,.117,.802,0x333332);
 for(let j of [-1,1])box(j*.983,5.231+2.927*i,.952,.142,2.208,.231,0x4b4a46)
}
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
// Light brick office and deep, projecting white columned entrance.
at(-8.95,-41.341,PI/2);
box(0,0,-5.9,21.882,10.84,11.8,0xf3dec3,'brickwork',2.45);
for(let i=-3;i<=3;i++){
 let u=i*3.049;
 box(u-1.486,0,.117,.296,10.67,.361,pale);
 sash(u,1.312,6.912,1.523,.034,2,2,'lite',white);
 if(i!==-1)sash(u,2.275,.969,2.783,.03,3,2,'glazing',0x615847)
}
box(0,10.52,.086,22.25,.38,.621,pale);box(0,5.229,.169,22,.154,.493,white);
box(-3,.151,.339,5.743,4.141,.487,iron);
sash(-3,3.72,.336,3.256,.561,4,2,'glazing',white,true);
for(let x of [-5.43,-4.872,-1.128,-.57]){
 pole(x,.224,1.848,.206,3.77,white,.162,10);
 for(let y of [.163,.43,3.916])box(x,y,1.848,.498,.187,.502,white)
}
box(-3,4.069,1.101,5.895,.389,2.477,white);
box(-3,4.464,1.101,6.082,.113,2.61,white);
// Pale return with operable shutters, a blade sign and deep green shopfronts.
for(const [s,z0,z1,n,h,tint,frame] of [
 [1,35,48.72,4,11.17,0xffedd4,evergreen],[1,48.72,62.44,4,9.76,0xf6ccbc,iron],
 [-1,52.282,65.31,3,8.351,0xf5e8c7,0x413b36],[-1,65.31,78.25,4,10.58,0xe3b3a4,0x293f41],
 [1,62.44,78.58,5,8.634,0xf1ddd3,0x392f2c],[1,78.58,103,7,12.92,0xdebba7,iron],[-1,78.25,103,7,9.764,0xffe3d3,iron]
]){
 const w=z1-z0,near=z0===35;
 at(s*(near?9.12:8.82),-(z0+z1)/2,-s*PI/2);
 box(0,0,-5.94,w,h,11.88,tint,'brickwork',2.407);
 for(let y of [3.555,h-.257,h-.09])box(0,y,.119,w,.18,.571,y===3.555?frame:white);
 for(let j=0;j<n;j++){
  const x=((j+.5)/n-.5)*w,door=j===1;
  for(let y=4.417;y<h-1.92;y+=3.213){
   sash(x,1.295,y,1.91,.022,2,3,'lite',white);
   if(near)for(let side of [-1,1]){
    let a=x+side*.962;
    box(a,y,.083,.486,1.95,.125,frame);
    for(let i=0;i<8;i++)box(a,y+.171+i*.219,.161,.358,.069,.067,0x354f41)
   }
  }
  box(x,.144,.146,w/n-.22,3.4,.323,frame);
  sash(x,w/n-.635,door?.263:.673,door?2.699:2.289,.288,door?2:3,2,door?'glazing':interior(near?0:1,j%3),frame,door);
  if(!near&&h<10)quad(xyz(x-w/n*.49,3.41,.2),xyz(x+w/n*.49,3.41,.2),xyz(x+w/n*.49,2.79,1.217),xyz(x-w/n*.49,2.79,1.217),j%2?0x944742:frame)
 }
}
const blade=canvas('Witherspoon projecting sign',128,1024,c=>{
 c.fillStyle='#232622';c.fillRect(0,0,128,1024);
 c.font='bold 86px Georgia';c.textAlign='center';c.fillStyle='#fbecc5';
 [...'RESTAURANT'].forEach((s,i)=>c.fillText(s,64,91+99*i))
});
at(8.352,-39.4);
box(0,3.271,0,.555,4.281,.197,iron);
for(let y of [3.61,7.09])box(.519,y,0,.66,.09,.101,iron);
for(let i of [-1,1]){at(8.352,-39.4,i>0?0:PI);wall(0,3.307,.104,.518,4.19,white,blade)}
at();
for(let [x,z] of [[3.89,-38.62],[-5.33,-42.72],[3.81,-50.14],[-5.2,-60.8]]){
 pole(x,.151,z,.302,.653,0x8e8881,.546,12);
 plant(x,z,.96,.61,0x91ac6f,9);flowers(x,z,1.1,.51,42);
}
for(let [x,z] of [[-5.6,-38.164],[5.4,-54.69],[-6.12,-63.28]]){
 at(x,z,x<0?PI/2:-PI/2);
 for(let i=0;i<4;i++){
  box(0,.565,.144*i,1.87,.067,.121,white);box(0,.704+i*.134,-.068,1.87,.116,.078,white)
 }
 for(let j of [-1,1])box(j*.705,.15,.16,.109,.44,.41,white)
}
streetAsset('hydrant',2.742,-13.91,0,.232);
at();pole(-3.87,.058,-23.754,.183,.71,0xed7731,.046,9);pole(-3.87,.3,-23.754,.142,.144,white,.111,9);
box(-3.87,.025,-23.754,.397,.076,.387,iron);
for(let i of [-2,-1,1,2])tree(i*6.8,-106+6*cos(i*3),14.6+sin(i)*2,1.53);
at()
}
