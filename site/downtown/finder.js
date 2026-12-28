// These are pedestrian sightlines in the model. Leave each dated
// review station and its higher panorama camera independent of the finder.
// At corners, a position on the walk often clears both a lamp and a tree.
const approaches=new Map([
 ['lululemon',[-200.9,-4.5,-0.6142,0.104]],
 ['KUNG FU TEA',[-44.97,-10.39,-0.0199,0.079]],
 ['REFORMATION',[-89.39,-181.149,0.191,0.131]],
 ['BRANDY MELVILLE',[-77.3,-181.68,-0.3299,0.114]],
 ['HALO FÊTE',[-43.22,-183.586,-1.0094,0.112]],
 ['OLSSON’S FINE FOODS',[-147.92,-124.325,1.03,0.116]],
 ['NIC + ZOE',[-149.22,-172.6,1.9661,0.127]],
 ['URBAN OUTFITTERS',[-167.972,-10.5745,-0.0244,0.086]],
 ['LE LABO',[-152.29,-86.93,1.5127,0.062]],
 ['Jammin’ Crepes',[-274.296,-10.008,0.7986,0.127]],
 ['Starbucks Coffee',[34.665,-10.41,-0.0069,0.102]],
 ['H1912',[50.79,-11.125,0.0318,0.091]],
 ['Labyrinth Books',[92.1765,-6.644,0.1123,0.127]],
 ['The UPS Store',[341.868,-1.449,0.5862,0.13]],
 ['Citizens',[375.9925,-4.46,0.5227,0.175]],
 ['Tipple & Rose',[476.448,-3.045,-0.0268,0.137]],
 ['Witherspoon Grill',[38.854,-185.84,-1.467,0.121]],
 ['D’Angelo Italian Market',[111.52,-143.067,2.697,0.212]],
 ['Hedy Shepard, Ltd.',[347.04,1.06,2.897,0.185]],
 ['Moneybag',[13.6459,-467.3611,1.095,0.156]],
 ['Chez Alice',[-3.971,-75.5885,1.3139,0.081]],
 ['Mandalay Trading Co.',[-4.649,-106.9595,1.2641,0.034]],
 ['Purinsu Ramen',[-0.44,-131.2215,2.0828,0.145]]
]);

export function shopEntries(directory){
 const named=new Map();
 for(const row of directory){
  const {name}=row;
  if(!name||name==='ARHAUS STUDIO'||name==='PRINCETON UNIVERSITY ART MUSEUM')continue;
  const view=approaches.get(name);
  named.set(name,view?{...row,view}:row)
 }
 return [...named.values()]
}

export const cleanName=value=>value.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
export function namedShop(entries,name){
 const key=cleanName(name);
 if(!key)return;
 return entries.find(d=>cleanName(d.name)===key)||
   entries.find(d=>d.aliases?.some(alias=>cleanName(alias)===key))
}

export function shopView(d,allowed,trunks,solids){
 if(d.view&&allowed(...d.view))return d.view;
 const {x:a,z:b,nx:n,nz:m}=d;
 let rating=Infinity,best=null;
 for(const l of [10.3,8.3,12.4,6.8,5,4,3])for(const t of [0,1.5,-1.5,2.5,-2.5,4,-4]){
  const u=a+l*n+t*m,v=b+l*m-t*n;
  if(!allowed(u,v))continue;
  let score=Math.abs(l-10.3)*.48+Math.abs(t)*.28;
  // Choose a sightline between poles and trees and avoid the sides of parked cars.
  const du=u-a,dv=v-b;
  for(const [x0,z0,r] of trunks){
   const p=((x0-a)*du+(z0-b)*dv)/(du*du+dv*dv);
   if(p<=0||p>=1)continue;
   const sep=Math.hypot(x0-a-p*du,z0-b-p*dv);
   const gap=r===1.27?1.63:r<.31?r+.333:r*.62;
   if(sep<gap)score+=(1-sep/gap)*(r===1.27?6:3)
  }
  for(let q=.13;q<.98;q+=.073){
   const x0=a+du*q,z0=b+dv*q;
   if(solids.some(([L,N,R,S])=>x0>L&&x0<R&&z0>N&&z0<S)){score+=80;break}
  }
  if(score<rating){best=[u,v,Math.atan2(du,dv),.121];rating=score}
 }
 return best
}
