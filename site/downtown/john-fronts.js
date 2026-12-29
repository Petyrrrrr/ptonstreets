// Two shops facing Leigh from either side of John. Work from the
// surveyed lot rings, on the neighborhood tile's local grade. The
// stepped plan at the northeast corner includes a taller house behind
// the flat shop. Window depths and the division of the roof are estimates.
import {entrance} from './entrances.js';
const {hypot,ceil}=Math;
const chalk=0xeee9dd,ink=0x35393c,glass=0x354751;

export function johnFronts(g,row,near){
 const id=row.id;
 // June 2026 views from 207, 220 and 226 look straight through this
 // inferred house into Mary B. Moss Playground. The open shelter and
 // play area are drawn with the street furniture in john-review.js.
 if(id==='f86389852')return true;
 if(id!==970258829&&id!==297185545&&id!==1020094205)return false;
 const [ring]=row.plan;
 // A local facade frame. Measure right from the viewer's left, with
 // positive depth toward the street. Use the same sill for both returns.
 function face(a,b,site){
  const len=hypot(b[0]-a[0],b[1]-a[1]),c=(a[0]-b[0])/len,s=(a[1]-b[1])/len;
  const pt=(u,y,d)=>[b[0]+u*c-d*s,site+y,b[1]+u*s+d*c];
  function panel(u,y,d,w,h,color){
   const p=u-w/2,q=u+w/2;
   g.quad(pt(p,y,d),pt(q,y,d),pt(q,y+h,d),pt(p,y+h,d),color)
  }
  function pane(u,y,w,h,trim,columns=1,rows=1,door=false){
   panel(u,y,.041,w,h,trim);
   panel(u,y+.107,.066,w-.216,h-(door?.31:.214),glass);
   const top=y+h-(door?.203:.107);
   panel(u,top-.047,.07,w-.235,.042,0x546974);
   for(let i=1;i<columns;i++)panel(u+(i/columns-.5)*(w-.217),y+.107,.085,.046,top-y-.107,trim);
   for(let i=1;i<rows;i++)panel(u,y+.107+(top-y-.107)*i/rows,.085,w-.198,.041,trim);
   if(door)panel(u+w*.34,y+1.075,.094,.044,.216,0xbbab7d)
  }
  return {len,panel,pt,pane}
 }
 function shop(plan,h,color,site){
  for(let i=0;i<plan.length;i++){
   const a=plan[i],b=plan[(i+1)%plan.length];
   const {len,panel}=face(a,b,site);
   panel(len/2,-1.35,0,len,h+1.35,color);
   panel(len/2,h-.117,.019,len,.117,0xddd7c8)
  }
  g.quad(...plan.map(([x,z])=>[x,site+h,z]),0x777474)
 }
 // At 145 the pink canopies straddle the two glazed entries. Keep
 // the generated roof, upper windows and returns. The sill of the
 // generic ground-floor window projects 14 cm from the original wall.
 if(id===1020094205){
  const site=entrance(row,g.grade).site;
  const {len,panel,pt}=face(ring[1],ring[2],site);
  const mid=len/2,rose=0xcd897c;
  panel(mid,-.133,.149,len-.23,2.787,0xdbd5c8);
  for(const u of [.115,len-.115]){
   g.quad(pt(u,-.133,0),pt(u,-.133,.149),pt(u,2.654,.149),pt(u,2.654,0),0xafa69e)
  }
  for(const k of [-1,1]){
   const door=mid+k*.536;
   panel(door,.148,.172,1.073,2.221,chalk);
   panel(door,.441,.186,.887,1.843,glass);
   if(near)panel(door-k*.349,1.023,.2,.041,.212,ink);
   const win=mid+k*2.816;
   panel(win,.596,.176,2.457,1.695,chalk);
   panel(win,.695,.199,2.261,1.478,glass);
   panel(win,.695,.219,.054,1.478,chalk)
  }
  for(const [u,w,y,d] of [[mid,2.771,2.598,1.224],[mid-2.817,2.713,2.301,.994],[mid+2.817,2.713,2.301,.994]]){
   const a=u-w/2,b=u+w/2;
   g.quad(pt(a,2.668,0),pt(b,2.668,0),pt(b,y,d),pt(a,y,d),0xe5aa9b);
   panel(u,y-.143,d,w,.145,rose);
   for(const v of [a,b])g.quad(pt(v,y-.143,.145),pt(v,2.645,.145),pt(v,y,d),pt(v,y-.143,d),rose)
  }
  return false
 }
 if(id===970258829){
  const h=row.roof[0],site=g.grade(-169,-809);
  shop(ring,h,0xcf985c,site);
  const trim=0xaa6958;
  const front=face(ring[0],ring[1],site);
  const side=face(ring[1],ring[2],site);
  // The long blue side wall has painted artwork. Represent the ground
  // colour only. There are no display windows facing John.
  side.panel(side.len/2,-1.31,.018,side.len,h+1.14,0x426b9b);
  for(const {panel,len} of [front,side]){
   panel(len/2,h-.414,.038,len,.393,trim);
   panel(len/2,h-.066,.059,len,.074,chalk);
   if(near)for(let t=.32;t<len;t+=1.487)panel(t,h-.361,.062,.128,.228,0x804735)
  }
  front.pane(1.57,.128,1.198,2.75,trim,3,6,true);
  for(const [u,w] of [[3.93,1.94],[7.72,2.31],[11.44,2.4],[16.34,2.456],[20.69,2.21]]){
   front.pane(u,.732,w,2.126,trim,3,4);
   front.panel(u,.674,.086,w+.23,.079,0x744334)
  }
  return true
 }

 // The low west portion has a single door and two two-light windows
 // with turquoise frames on Leigh. Three much smaller lights face John.
 const [a,b,c,d,e,f,,k]=ring;
 const site=g.grade(...k),turquoise=0x85bdb2;
 const j=[f[0],k[1]];
 shop([a,b,j,k],4.17,0x596e82,site);
 const front=face(j,k,site),side=face(k,a,site),rear=face(a,b,site);
 for(const [u,w] of [[2.02,2.07],[4.95,1.703]])front.pane(u,1.013,w,1.53,turquoise,2);
 front.pane(3.57,.135,.974,2.402,ink,1,1,true);
 front.panel(3.57,2.57,.115,1.025,.465,0x55524c);
 for(const y of [2.656,2.787,2.914])front.panel(3.57,y,.132,.77,.063,0xdfddc7);
 for(const u of [8.84,12.462,15.39])side.pane(u,1.473,1.19,1.431,turquoise);
 rear.pane(2.306,.742,1.139,2.23,turquoise,1,1,true);
 if(near){
  for(const u of [1.91,3.563,5.07])front.panel(u,3.106,.174,.38,.116,ink);
  for(const u of [3.669,7.029,10.39,13.75,16.992])side.panel(u,3.307,.096,.261,.078,ink)
 }
 // Retain the attached gabled volume. The angled public front faces
 // Leigh, with the ridge running back perpendicular to the street.
 const home=[c,d,e,f],base=g.grade(...f),h=6.379;
 for(let i=0;i<4;i++){
  const {panel,len,pane}=face(home[i],home[(i+1)%4],base);
  panel(len/2,-1.1,0,len,h+1.1,0xe1e2d9);
  const n=ceil(len/3.2);
  for(let t=0;t<n;t++)pane((t+.5)*len/n,4.29,1.02,1.474,chalk,1,2);
  if(i===2)for(let t=0;t<3;t++)pane((t+.5)*len/3,.847,1.874,1.72,ink,2)
 }
 const at=([x,z])=>[x,base+h,z];
 const ridge=([x,z],[u,v])=>[(x+u)/2,base+h+2.612,(z+v)/2];
 const n=ridge(c,d),s=ridge(e,f);
 g.quad(at(c),at(d),n,n,0xdadcd8);
 g.quad(at(e),at(f),s,s,0xdadcd8);
 g.quad(at(c),n,s,at(f),0x656461,'slates',3.25,1.28);
 g.quad(at(d),at(e),s,n,0x696462,'slates',3.25,1.28);
 return true
}
