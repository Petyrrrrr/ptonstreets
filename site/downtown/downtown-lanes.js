// Short returns and side lanes. References and capture dates are
// in the sylvia, witherspoon, paul and bank review records. Fixtures
// and bands are visual estimates on the existing mapped edges.
import {hedgeLeaves} from './east-finishes.js';
const {PI,atan2,hypot,sin,cos,ceil}=Math;
const ink=0x313537,white=0xf6f3e9;

function hedge(g,a,b,w,h,color=0x879d57){
 const [x,z]=a,[u,v]=b,len=hypot(u-x,v-z),n=ceil(len/1.057);
 g.at(x,z,atan2(z-v,u-x));
 g.box(len/2,-.142,0,len,h+.142,w,0xd1dca9,hedgeLeaves,1.04);
 g.at();
 for(let i=0;i<n;i++){
   const t=(i+.5)/n,r=w*(.476+.098*g.rnd());
   g.plant(x+(u-x)*t,z+(v-z)*t,h+.17*r,r,color,7)
 }
}
function fence(g,[x,z],[u,v],h,tint,rail=false){
 const len=hypot(u-x,v-z),n=ceil(len/2.084),step=len/n;
 g.at(x,z,atan2(z-v,u-x));
 for(let i=0;i<=n;i++){
   g.box(i*step,-.12,0,.109,h+.196,.102,tint);
   if(i===n)break;
   if(rail){
     for(const y of [.244,h-.192])g.box((i+.5)*step,y,.048,step,.116,.042,tint)
   }else{
     g.box((i+.5)*step,-.104,0,step,h+.104,.058,tint);
     for(let j=1;j<12;j++)g.box((i+j/12)*step,.049,0,.013,h-.052,.065,0x776557)
   }
 }
 g.at()
}

function sylvia(g,p){
 // The service road passes between the library and a tall utility
 // fence. Preserve the existing fence and the two openings to Wiggins.
 hedge(g,[59.07,-262.85],[59.375,-248.85],1.64,2.104);
 hedge(g,[59.46,-247.11],[60.069,-228.97],1.815,2.147);
 hedge(g,[51.47,-260.062],[51.248,-249.147],.926,1.12);
 hedge(g,[51.23,-247.353],[51.056,-240.884],.911,1.09);
 hedge(g,[88.231,-223.659],[97.397,-224.384],.94,.944);
 // The tall paired yellow enclosures read above the fence when
 // walking back toward the loading bay. Do not infer internal layout.
 for(const x of [70.423,75.363]){
   g.box(x,-.076,-226.396,4.326,3.438,4.121,0xceb979);
   g.box(x,3.342,-226.396,4.448,.149,4.236,0xd8c18d);
   for(let j=0;j<6;j++)g.wall(x,2.908+j*.054,-224.318,3.973,.026,0x686255)
 }
 // Slender white light standards and steel framing behind the fence.
 for(const [x,z] of [[60.345,-250.574],[60.743,-231.81],[100.091,-252.436]]){
   g.pole(x,-.093,z,.096,5.326,0xc5c8c3,.074,8);
   g.pole(x,5.221,z,.096,.162,0xa7aaa8,.362,10);
   g.trunks.push([x,z,.113])
 }
 for(const x of [83.814,95.17]){
   for(const z of [-231.406,-242.561])g.box(x,.01,z,.185,6.815,.185,0xaa9e88);
   g.box(x,6.736,-236.983,.191,.238,11.648,0xb2a994)
 }
 for(const z of [-231.406,-242.561])g.box(89.492,6.96,z,11.547,.186,.235,0xb2a994);
 for(let j=0;j<13;j++)g.plant(81.163+j*.705,-222.88,.702,.392,0x79924d,6);
 const key=p.plate('Sylvia restriction',204,282,c=>{
   c.fillStyle='#fbf7e9';c.fillRect(0,0,204,282);
   c.strokeStyle='#97252d';c.lineWidth=5;c.strokeRect(5,5,194,272);
   for(const [i,t] of ['NO','PARKING','ANY','TIME'].entries())p.print(c,t,102,43+64*i,172,49,'#ad383b')
 });
 for(const [x,z,a] of [[58.665,-235.537,PI],[88.937,-217.991,-PI/2],
    [93.118,-223.205,-PI/2],[99.739,-254.589,0],[104.454,-254.704,0]]){
   p.standard(x,z,a,key,.343,.461,1.681)
 }
 // Stops facing the west descent and the east outlet. The latter
 // already has a separate Do Not Enter facing the main road.
 for(const [x,z,a] of [[59.426,-223.68,PI],[103.778,-263.267,0]]){
   g.at(x,z,a);
   g.pole(0,.088,0,.039,2.697,0x777974,.036,7);
   const point=i=>g.xyz(.397*cos((i+.5)*PI/4),2.323+.397*sin((i+.5)*PI/4),.039);
   for(let i=0;i<8;i+=2)g.quad(g.xyz(0,2.323,.039),point(i),point(i+1),point(i+2),0x919691);
   g.wall(0,1.925,.051,.796,.796,white,p.stopChambers);
   g.trunks.push([x,z,.066])
 }
 g.at()
}

function witherspoonLane(g,mark){
 // The gate posts flank the lane immediately before the yellow
 // row. The right hand side continues as a dense high screen.
 for(const [x,z] of [[77.744,-656.246],[77.959,-650.062]]){
   g.box(x,-.144,z,.628,1.286,.626,0xccad8a,g.ashlar,1.925);
   g.box(x,1.136,z,.764,.086,.766,0xcebea1);
   g.box(x,1.222,z,.66,.067,.661,0xab9f8d)
 }
 hedge(g,[78.475,-649.57],[118.306,-652.678],1.283,3.96,0x677c42);
 hedge(g,[118.455,-652.672],[126.347,-653.074],1.219,1.663,0x7d924d);
 hedge(g,[74.071,-656.709],[77.232,-656.937],1.816,3.248);
 // The opposite lot edge drops to an open two-rail fence. Leave
 // the parking entrances either side of this short stretch open.
 fence(g,[65.01,-655.312],[73.093,-655.923],.863,0x998972,true);
 fence(g,[39.881,-652.884],[47.279,-653.418],1.108,0xe7e4d7,true);
 // Slim north walk to the row and tan-stone side return at 24.
 g.at(99.144,-656.38,.07816);
 g.floor(0,.164,0,38.83,1.112,0xe1d6be,'concrete',22.18,.637);
 g.at(117.619,-670.656,-.055);
 g.floor(0,.164,0,1.073,26.7,0xe4dac5,'concrete',.613,15.258);
 g.at();
 for(let i=0;i<16;i++)g.plant(116.443+i*.052,-661.566-i*.731,.39,.274,
    i%4?0x7e994a:0xe2a241,6);
 // Short black metal flight at the far end of the side elevation.
 g.at(117.263,-679.754,-.07);
 for(let j=0;j<15;j++){
   const y=.076+.184*j,z=-2.176+j*.257;
   g.box(.253,y,z,1.012,.049,.258,ink);
   if(j%2===0)g.box(.738,y,z,.036,.967,.037,ink)
 }
 // The two side stringers carry the plates to the landing.
 for(const x of [-.213,.716]){
   const pt=(z,y)=>g.xyz(x,y,z);
   g.quad(pt(-2.309,-.128),pt(-2.309,.101),pt(1.615,2.837),pt(1.615,2.629),ink);
   g.box(x,-.134,2.691,.087,2.981,.082,ink)
 }
 g.quad(g.xyz(.74,.997,-2.211),g.xyz(.74,1.059,-2.211),
   g.xyz(.74,3.686,1.46),g.xyz(.74,3.617,1.46),ink);
 g.box(.256,2.811,2.059,1.047,.107,1.498,ink);
 g.at();
 // The dead end opens to perpendicular parking opposite the stone
 // return. Keep the original drive axis and the walking limits.
 g.at(124.978,-674.094,-.0124);
 g.floor(0,.017,0,6.859,24.881,0xbdbbb9,'asphalt',.623,2.262);
 g.at();
 for(let i=0;i<9;i++){
   const z=-663.92-2.511*i;
   mark([122.809,z],[127.855,z+.064],.068,0xd7d3c6,.027)
 }
 hedge(g,[128.893,-664.026],[129.031,-688.707],1.358,2.38);
 hedge(g,[117.916,-688.929],[129.127,-688.813],1.458,2.893)
}

function paul(g,p,mark){
 // Westbound turn pocket at Bayard on the north arm. The June
 // view shows the two stop bars staggered relative to one another.
 const edge=(x,z,X,Z)=>{
   const t=atan2(Z-z,X-x),c=cos(t),s=sin(t);
   return {at:(d,v=0)=>[x+d*c-v*s,z+d*s+v*c],yaw:-PI/2-t}
 };
 const west=edge(-463.036,-347.888,-424.02,-330.85);
 const {at}=west;
 mark(at(.541,-.118),at(.541,-2.536),.39,p.white,.027);
 mark(at(-1.414,-2.536),at(-1.414,-4.886),.39,p.white,.027);
 mark(at(-1.414,-2.536),at(18.887,-2.536),.12);
 p.turn(...at(5.333,-1.235),1,false,west.yaw+PI);
 p.turn(...at(15.116,-1.235),1,false,west.yaw+PI);
 // The planted part of the splitter tapers before the merge,
 // retaining a concrete strip to the signals and pedestrian ramps.
 g.quad([-460.72,.163,-335.837],[-449.165,.163,-335.923],[-453.41,.163,-338.112],
   [-460.76,.163,-341.201],0xe0e5bf,'grass',1.416,.668);
 const yieldSign=p.plate('Bayard slip yield',260,230,c=>{
   for(const [s,col] of [[1,'#ebe8d9'],[.945,'#bf352b'],[.66,'#fffdf3']]){
     c.beginPath();c.moveTo(130-129*s,77-75*s);c.lineTo(130+129*s,77-75*s);
     c.lineTo(130,77+151*s);c.closePath();c.fillStyle=col;c.fill()
   }
   p.print(c,'YIELD',130,74,110,38,'#af2c22')
 },true);
 const x=-443.043,z=-325.376;
 g.at(x,z,-PI/2);
 g.pole(0,.105,0,.037,2.673,0x757672,.036,7);
 const tip=(u,y)=>g.xyz(u,1.938+y,.042);
 g.quad(tip(-.413,.722),tip(.413,.722),tip(0,0),tip(0,0),0x9c9d96);
 g.wall(0,1.933,.054,.836,.738,white,yieldSign);
 g.trunks.push([x,z,.065]);g.at();
 // Chambers already has the arrow at the church. Carry the divider
 // to its stop bar without adding a second stencil.
 const chamber=edge(-222.64,-326.55,-215,-322.8);
 mark(chamber.at(5.881,.026),chamber.at(5.881,4.86),.403,p.white,.027);
 mark(chamber.at(-2.95,2.644),chamber.at(5.881,2.644),.113);
 // The right and left traffic lanes before the library crossing.
 const east=edge(-23.11,-274.01,-9.1,-271.14);
 mark(east.at(18.809,.037),east.at(18.809,4.855),.417,p.white,.027);
 mark(east.at(4.612,2.656),east.at(18.809,2.656),.107);
 p.turn(...east.at(13.493,1.324),1,false,east.yaw)
}

function bank(g){
 // The source labels the east-west return Hulfish. The street index
 // calls this run Bank. Keep the two separate timber finishes and
 // the iron gate with the existing canopy just behind them.
 const z=x=>-180.41+.00687*(x+313.86);
 const pt=x=>[x,z(x)-3.098];
 fence(g,pt(-300.551),pt(-287.711),1.291,0xb15347);
 fence(g,pt(-285.266),pt(-272.671),1.477,0xb95d49);
 fence(g,pt(-272.671),pt(-256.743),1.632,0x998875);
 for(let i=0;i<19;i++){
   const x=-287.593+i*.122;
   g.pole(x,-.092,z(x)-3.105,.021,1.714,ink,.019,5)
 }
 for(const h of [.127,1.418])g.box(-286.465,h,-183.32,2.54,.051,.04,ink);
 for(let i=0;i<8;i++){
   const x=-284.567+i*1.481;
   g.pole(x,.121,z(x)-2.537,.037,.731,0x837466,.038,6);
   g.trunks.push([x,z(x)-2.537,.042])
 }
 hedge(g,[-273.052,-184.082],[-256.141,-183.936],1.078,2.016)
}

export function downtownLanes(g,p,paint,mark){
 sylvia(g,p);
 witherspoonLane(g,mark);
 paul(g,p,mark);
 bank(g);
 g.at();
 return paint
}
