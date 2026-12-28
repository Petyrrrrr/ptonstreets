// Public approaches to the west campus on Nassau. Dimensions, dates and
// the distinction between the surveyed fronts and scenery behind them
// are documented in evidence/west-campus.md.
import {collegeStone} from './college-stone.js';
import {madisonHall} from './madison-hall.js';
import {holderHall} from './holder-hall.js';
import {nassauChurch} from './nassau-presbyterian.js';
import {macleanHouse} from './maclean-house.js';

const {ceil,atan2}=Math;
const iron=0x292e2e,paving=0xddd7c8;

function approaches({at,box,quad,pole,trunks,walks,steps,directory}){
 function pin(name,address,x,z,w,u,v,pitch,aliases){
  const d={name,address,x,z,nx:0,nz:-1,width:w,view:[u,v,atan2(u-x,v-z),pitch]};
  if(aliases)d.aliases=aliases;
  directory.push(d)
 }
 function path(x,n,s,w,y=.157,tint=paving,open=true){
  at();box(x,.012,(n+s)/2,w,y-.012,s-n,tint,'concrete',1.913);
  if(open)walks?.push([x-w/2+.063,n,x+w/2-.063,s])
 }
 // Slim black rails are drawn continuously over the stair nosings.
 // The collision follows the full run, including the horizontal ends.
 function rail(x,n,s,a,b,end,open=true,height=.923){
  at();
  const count=Math.max(1,ceil((s-n)/1.34));
  for(let i=0;i<=count;i++){
   pole(x,a+(b-a)*i/count-.105,n+(s-n)*i/count,.028,height+.116,iron,.028,5)
  }
  for(let side of [-1,1]){
   const p=(z,y)=>[x+side*.029,y,z];
   quad(p(n,a+height-.03),p(n,a+height+.03),p(s,b+height+.03),p(s,b+height-.03),iron);
   const q=(u,z,y)=>[x+u,y+height+side*.03,z];
   quad(q(-.029,n,a),q(.029,n,a),q(.029,s,b),q(-.029,s,b),iron)
  }
  pole(x,b-.03,end,.03,height+.043,iron,.03,5);
  box(x,b+height-.031,(s+end)/2,.061,.062,end-s,iron);
  box(x,a+height-.031,n-.128,.061,.062,.269,iron);
  pole(x,a+height-.197,n-.25,.029,.184,iron,.029,5);
  if(open){
   const start=n-.25,count=ceil((end-start)/.423);
   for(let j=0;j<=count;j++)trunks.push([x,start+(end-start)*j/count,.047])
  }
 }
 // n to s is the flight itself. Flat landings and treads above the
 // ordinary terrain cap are explicitly registered only at public doors.
 function stairs(x,n,s,end,w,num,low,high,posts,open=true,landingReturn=.856){
  at();
  const d=(s-n)/num;
  for(let i=0;i<num;i++){
   const y=low+(high-low)*(i+1)/num,z=n+d*(i+.5);
   box(x,.024,z,w,y-.024,d+.003,i%2?paving:0xd5cec0,'concrete',1.526);
   box(x,y-.067,z-d/2-.011,w+.024,.062,.037,0xc3bbae)
  }
  path(x,s,end,w,high+.002,0xe5ddd1,false);
  if(open){
   walks?.push([x-w/2+.187,n,x+w/2-.187,end]);
   steps?.push([x-w/2-.02,n-.02,x+w/2+.02,end+.02,high+.02])
  }
  for(let dx of posts)rail(x+dx,n,s,low,high,Math.min(s+landingReturn,end-.08),open)
 }
 return {pin,path,rail,stairs}
}

export function westCampus(h){
 const g={...h,...approaches(h)},stone=collegeStone(g);
 madisonHall(stone);
 holderHall(stone);
 nassauChurch(g);
 macleanHouse(g);
 h.at()
}
