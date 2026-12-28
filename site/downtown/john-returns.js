// Shop backs along John Street Alley. The street-facing shops and roofs
// on the other side of these walls remain in west-garden and palmer-west.
const {PI,atan2}=Math;
const chalk=0xf4eee4,stone=0xb9ad99,iron=0x393b3c,slate=0x626764,
 lead=0x989791,amber=0xf3c738;
const center=z=>z<=-111?-173.15:z>=-52?-177.49:-177.49-(z+52)*4.34/59;

function eastWall(h){
 const {at,xyz,box,pole,wall,floor,quad,solids,trunks,sash,rake,mark}=h;
 // The lane is skew to the original street grid. Respect the party walls
 // and existing rear limits rather than extruding a second row of shops.
 const reaches=[
  // First and last z, exposed face, back of existing shop, eave.
  [-59.32,-49.304,-173.805,-158.63,10.876],
  [-68.56,-59.32,-172.934,-171.43,6.7],
  [-77.85,-68.56,-172.038,-169.54,6.36],
  [-90.09,-77.85,-171.163,-168.7,6.62],
  [-106.92,-90.09,-169.861,-167.92,6.126],
  [-112.104,-106.92,-169.64,-167.46,7.092],
  [-126.15,-120.97,-169.839,-167.9,7.092],
  [-139.98,-126.15,-169.9,-169.9,6.02],
  [-151.15,-139.98,-169.9,-169.9,6.53],
  [-157.94,-151.15,-169.9,-169.9,6.15],
  [-173.4,-157.94,-169.9,-169.9,9.8]
 ];
 function serviceDoor(u,tint){
  box(u,.129,.077,1.117,2.299,.132,0x887f70);
  wall(u,.173,.157,.971,2.144,tint);
  box(u-.335,1.102,.191,.053,.226,.029,lead);
  wall(u,.431,.169,.781,.323,0xa0a29b);
  box(u,2.462,.156,.319,.133,.197,iron);
  wall(u,2.476,.262,.241,.09,0xffedbf)
 }
 function airUnit(x,y){
  box(x,y,.301,.757,.456,.588,0xd1c8b8);
  wall(x,y+.029,.613,.677,.384,slate);
  for(let i=0;i<6;i++)wall(x,y+.054+i*.061,.623,.683,.019,0xd4cfc5)
 }
 function steps(u,side){
  const a=u-1.756*side,b=u+1.756*side;
  const p=(x,y,f)=>xyz(x,y,f);
  for(const f of [.226,1.029]){
   rake(a,.165,b,3.128,f,.109,iron);
   rake(a,1.083,b,4.046,f,.055,iron)
  }
  for(let j=0;j<17;j++){
   const t=(j+.5)/17,x=a+(b-a)*t,y=.176+2.971*t;
   floor(x,y,.629,.213,.824,iron);
   wall(x,y,1.028,.039,.928,iron)
  }
  quad(p(a,.079,.233),p(a,.146,.233),p(a,.146,1.022),p(a,.079,1.022),iron)
 }
 for(const [j,[n,s,x,rear,eave]] of reaches.entries()){
  const length=s-n,z=(n+s)/2;
  const plaster=[0xe2dccd,0xd8cdbb,0xeaddc7,0xe9dfcd,0xdad1c1][j%5];
  at(x,z,-PI/2);
  const d=Math.max(.061,rear-x);
  box(0,.047,-d/2+.011,length,eave-.092,d,plaster,'stucco',2.544);
  box(0,.081,.052,length,.353,.166,stone,'masonry',1.834);
  if(x!==rear)solids.push([x,n,rear,s]);
  box(0,eave-.243,.052,length,.177,.241,chalk);
  const len=length-.165;
  box(0,3.075,.532,len,.144,1.088,0x797874);
  for(const y of [3.206,3.977,4.209])box(0,y,1.041,len,.059,.059,iron);
  for(let i=0;i<Math.floor(len/.163);i++)wall(i*.163-len/2+.071,3.19,1.069,.032,1.038,iron);
  const count=Math.round(length/3.113);
  for(let i=0;i<count;i++){
   const u=length*((i+.5)/count-.5);
   sash(u,3.83,1.046,1.698,.026,{cols:2,rows:4,col:chalk,shade:(i+j)%3*.106});
   if((i+j)%3===1)airUnit(u,3.578);
   if(eave>8)sash(u,6.936,1.064,1.711,.026,{cols:2,rows:4,col:chalk});
   if(i===count-1||i===1&&j===4)serviceDoor(u,j%2?0x657465:0xa09381);
   else{
    box(u,1.082,.086,.861,1.135,.133,stone);
    wall(u,1.145,.172,.738,.951,0x5b5c59,'lite');
    for(let v of [-1,0,1])wall(u+v*.202,1.145,.191,.031,.949,iron);
    if((i+j)%2)airUnit(u,1.095)
   }
   box(u+1.181,.153,.132,.064,2.918,.092,slate)
  }
  for(const u of [-length/2+.122,length/2-.135])box(u,.14,.143,.092,eave-.303,.149,iron);
  if([1,3,7].includes(j)){
   steps(-.111,j===3?-1:1);
   solids.push([x-1.058,z-1.877,x,z+1.678])
  }
  if(j===3){
   box(-1.126,2.314,.21,1.373,.482,.077,0x295342);
   mark('psw',-1.126,2.388,.258,1.288,.268)
  }
  for(const u of [-length/2+.373,length/2-.46]){
   const projection=.662;
   pole(u,.111,projection,.072,1.137,amber,.067,7);
   const p=xyz(u,.126,projection);
   trunks.push([p[0],p[2],.09])
  }
  // The apron stops short of the through lane and follows its bend.
  const bend=t=>center(t)+2.252;
  const a=[x,.083,n],b=[x,.083,s],c=[bend(s),.083,s],e=[bend(n),.083,n];
  quad(a,b,c,e,0xbeb5a8,'concrete',length/1.813,1.103)
 }
 at()
}

function parking(h){
 const {at,box,pole,wall,quad,xyz,floor,shell,sash,shadow,solids,trunks,plant,tree}=h;
 // The two historic lots behind the taller Nassau storefronts end before
 // the garage. Keep their rear faces behind the already modeled shops.
 for(const [l,r,n,y,tint] of [[-209,-201.5,-47.47,12.97,0xe9d1b1],[-201.5,-189.44,-45.38,13.798,0xecd7bf]]){
  shell(l,r,n,-29.312,y,tint);
  at((l+r)/2,n,PI);
  const w=r-l,k=Math.round(w/3.263);
  box(0,y-.167,.044,w,.211,.237,chalk);
  for(let j=0;j<k;j++){
   const a=((j+.5)/k-.5)*w;
   for(const H of [4.477,7.571,10.487])sash(a,H,.997,1.763,.031,{cols:2,rows:4});
   box(a,.163,.037,1.46,2.336,.108,0x655e52);
   wall(a,.213,.109,1.192,2.103,slate)
  }
 }
 at();
 floor(-195.245,.023,-62.584,27.042,34.416,0x968e87,'asphalt',3.841,4.968);
 for(let j=0;j<9;j++)floor(-204.532+j*2.755,.027,-52.286,.069,4.836,0xe9e3d2);
 // The narrow gap at the bend changes from blacktop to low planting.
 const side=(x,z)=>[x,.025,z];
 for(const [a,b] of [[-78.632,-52],[-52,-48.51]]){
  quad(side(-182.097,a),side(center(a)-2.261,a),side(center(b)-2.261,b),side(-182.097,b),
   0x918c84,'asphalt',.582,(b-a)/6.361)
 }
 for(const z of [-76.612,-48.805]){
  const x=center(z)-2.581;
  box(x,.031,z,.253,.136,1.031,amber);
  box(x-1.307,.032,z,2.71,.137,.183,amber)
 }
 // Two walls of the garage are visible around the north entrance gap.
 at(-193.466,-79.346,-.066);
 for(let j=0;j<5;j++){
  const x=(j-2)*5.236;
  for(const [y,t] of [[.967,2.278],[4.231,1.499]]){
   wall(x,y,.147,4.931,t,0x3e4440,'lite');
   box(x,y,.165,4.964,.137,.318,stone)
  }
  box(x-2.447,.115,.11,.382,7.566,.219,0xc7ab8d)
 }
 at();
 for(const [a,b] of [[-111.071,-78.661],[-171.491,-114.294]]){
  for(let i=0;i<2;i++){
   const lo=a+(b-a)*i/2,hi=a+(b-a)*(i+1)/2;
   const edge=z=>-179.001-(z+112.743)*.04231;
   const curb=z=>center(z)-2.741;
   const p=(x,y,z)=>[x,y,z];
   quad(p(edge(lo),.094,lo),p(curb(lo),.094,lo),p(curb(hi),.094,hi),p(edge(hi),.094,hi),
    0x806852,'masonry',(hi-lo)/1.681,1.86);
   // A low inner hedge keeps the planting rooted where it meets the
   // paving. Stop short of the walk and both masonry portals.
   const middle=(lo+hi)/2;
   at(edge(middle)+.346,middle,PI/2-.04228);
   h.privet(0,.071,0,hi-lo,.442,.608);
   at();
   for(let j=0;j<Math.floor((hi-lo)/1.023);j++){
    const z=lo+(j+.5)*1.023,x=edge(z)+.421;
    plant(x,z,.663,.67,0x668153,5)
   }
   const k=lo+(hi-lo)*.456,x=edge(k)+.568;
   tree(x,k,8.15+i*1.237,.815)
  }
 }
 at()
}

export function johnReturns(h){
 eastWall(h);parking(h)
}
