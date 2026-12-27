// Sightline along Palmer Square East. F1522 and F1541 establish the opening
// between the trees. F1564, F1577, F1583 and R1645 show separate driver and
// pedestrian openings, a level beam beyond the arch, and the upper porches.
import {innBrick} from './inn-bridge.js';

export function innNorth(zone,g,ref,sash){
 const {at,xyz,quad,wall,floor,pole,box,canvas,shadow,solids,plant,lantern,title}=g;
 const [west,north,east,front]=zone.bounds;
 const {center:X,spring,rise,width}=zone.portal,L=west-X,R=east-X,d=front-north;
 at(X,front);
 const cream=0xf5f1dd,sand=0xf4ead2,olive=0x3e5141,iron=0x302c28,rock=0xb8ae9e;
 const brick=innBrick(canvas),buff=0xf4e5cc;
 const between=(l,r,y,z,h,depth,tint,k,scale)=>box((l+r)/2,y,z,r-l,h,depth,tint,k,scale);
 const masonry=(l,r,y,h,z,depth)=>between(l,r,y,z,h,depth,buff,brick,2.56);
 // Front shophouse ends at the first pier. The service lane at the other
 // end is recessed beyond the pedestrian portal beside Halo Pub.
 solids.push([west,north,east,front]);
 // June 2026 at 54 Hulfish. Reformation sits behind a broad segmental
 // masonry opening. Split the actual front wall so the recess has depth.
 const left=ref.span[0]-X+.44,right=left+6.946,reach=1.451;
 masonry(L,left,.005,5.04,-d/2,d);
 masonry(right,-2.81,.005,5.04,-d/2,d);
 masonry(left,right,.005,5.04,-(d+reach)/2,d-reach);
 masonry(left,right,4.195,.849,-reach/2,reach);
 const mid=(left+right)/2,r=(right-left)/2;
 for(let i=0;i<48;i++){
  const a=(i/24-1)*r,b=a+r/24;
  const y=t=>3.491+.591*(1-t*t/r/r);
  const point=(u,v,z)=>xyz(mid+u,v,z);
  quad(point(a,y(a),.003),point(b,y(b),.003),point(b,4.244,.003),point(a,4.244,.003),buff,brick,1,1,1,
   [a/2.56,y(a)/2.56,b/2.56,y(b)/2.56,b/2.56,4.244/2.56,a/2.56,4.244/2.56]);
  quad(point(a,y(a),0),point(b,y(b),0),point(b,y(b),-reach),point(a,y(a),-reach),0xada38b);
  quad(point(a+.003,y(a),.021),point(b-.003,y(b),.021),point(b*1.017-.003,y(b)+.187,.021),point(a*1.017+.003,y(a)+.187,.021),i%2?0xb98c6c:0xc69169)
 }
 floor(mid,.147,-reach/2,2*r,reach+.083,0xe4ddcd,'concrete',4,1);
 shadow(mid,.168,-.792,7.231,3.374);
 box(mid,.164,-reach+.06,2*r,3.905,.157,cream);
 sash(mid-1.264,2.084,.209,2.841,-reach+.178,2,2,'display',cream,true);
 for(let u of [-2.84,.378])sash(mid+u,.94,.462,2.561,-reach+.178,1,2,'glazing',cream);
 for(let a of [mid+1.169,mid+2.301,right-.062])
  box(a,.238,-reach+.203,.077,3.182,.176,0xddd8c8);
 for(let y of [.811,2.124,3.167])box(mid+2.276,y,-reach+.202,2.33,.079,.121,0xddd8c8);
 title('Reformation',mid+2.153,3.284,-reach+.241,1.83,.23,'#f3efdf','#322e27',500,'Georgia');
 for(let a of [left-.249,right+.277])lantern(a,2.983);
 const gallery=ref.span[1]-X;
 between(right+.634,gallery-.134,.127,.05,3.417,.145,cream);
 between(right+.634,gallery-.134,.14,.169,.638,.187,rock);
 for(let j=0;j<8;j++)box(right+.728+.293*j,.795,.141,.049,2.675,.044,0xd9d5ca);
 for(let j=0;j<4;j++)plant(X+right+.288,front+.254,.628+.829*j,.591,0x739258,10);

 masonry(-2.81,6.275,3.968,1.08,-d/2,d);
 for(let [l,r]of [[-2.81,-2.05],[2.05,2.809],[5.59,6.275]]){
  masonry(l,r,.146,3.843,-.292,.894);
  between(l,r,.141,-.28,.899,.964,rock);
  between(l,r,1.025,.171,.043,.071,0xd5c5a9)
 }
 // Exposed underside of the shallow segmental arch, raised soldier course.
 const arch=x=>spring+rise*(1-(2*x/width)**2);
 for(let i=0;i<60;i++){
  const a=(i/60-.5)*width,b=a+width/60,A=arch(a),B=arch(b);
  const point=(x,y)=>xyz(x,y,.155);
  quad(point(a,A),point(b,B),point(b,4.985),point(a,4.985),buff,brick,1,1,1,
   [a/2.56,A/2.56,b/2.56,B/2.56,b/2.56,4.985/2.56,a/2.56,4.985/2.56]);
  quad(xyz(a,A,.179),xyz(b,B,.179),xyz(b,B,-.621),xyz(a,A,-.621),0x927c5e);
  quad(xyz(a+.003,A,.185),xyz(b-.003,B,.185),xyz(b*1.03-.003,B+.195,.185),xyz(a*1.03+.003,A+.195,.185),i%3?0xab815f:0xc09775)
 }
 masonry(2.789,5.61,3.541,.487,-.267,.84);
 for(let i=0;i<40;i++)box(2.83+i*.069,3.557,.162,.063,.193,.025,i%5?0xb58964:0xaf8462);
 between(L,6.275,4.952,.038,.071,.241,0xab8860);
 between(L,6.275,5.027,.043,.046,.258,0xc5bc9e);
 // Shadowed tunnel. The clearance bar is suspended behind the masonry.
 box(0,.001,-7.25,5.91,.038,14.5,0x4a4944);
 box(0,.018,-7.28,4.076,.022,14.56,0x484545,'asphalt',3.9);
 for(let s of [-1,1]){
  box(2.33*s,.035,-7.58,.572,4.115,13.713,0x48423b);
  box(2.12*s,.042,-7.61,.277,.102,13.956,0xb28c4f);
  box(1.793*s,.044,-7,.062,.012,12.6,0xa7996d);
  for(let j=0;j<3;j++){
   const z=-6.47-j*3.19;
   box(s*1.79,.067,z,.284,.833,.441,0xad8a46);
   box(s*1.796,.897,z,.361,.427,.509,iron)
  }
  box(s*.884,2.184,-1.172,.018,1.697,.018,iron)
 }
 for(let s of [-1,1])box(s*1.016,.04,-14.213,2.069,4.11,.173,0x161516);
 for(let j=0;j<5;j++){
  const z=-2.77-2.54*j;
  box(0,3.246,z,4.11,.782,.598,0x353535);
  for(let s of [-1,1])box(s*.691,3.191,z,.463,.058,.323,0xffeac2,'Inn lanterns')
 }
 box(0,2.112,-1.174,2.359,.116,.13,0xf6d984);
 title('CLEARANCE',0,2.119,-1.101,.854,.097,'#dfbd75','#403022',700);
 shadow(0,.06,-.76,5.956,4.53);
 // Covered side opening includes a bollard, a return window and inset gate.
 between(2.649,5.808,.045,-6.211,.099,12.51,0x908979);
 between(2.649,5.808,3.419,-6.211,.36,12.51,0x685b4e);
 for(let x of [2.678,5.726])box(x,.146,-6.295,.217,3.41,11.71,0x5e5146);
 for(let k=0;k<3;k++){
  const z=-3.74-k*3.9;
  box(4.23,.146,z,2.763,3.29,.237,0x3e352e);
  for(let j=-4;j<=4;j++)box(4.23+.283*j,.17,z+.153,.074,3.119,.086,0x231d19)
 }
 pole(3.685,.145,-.53,.056,1.137,0xe2b051,.056,10);
 pole(3.685,1.041,-.53,.058,.132,cream,.058,10);
 shadow(4.167,.153,-.844,3.568,4.596);
 // Two lines of type over the opening, with a narrow cream keyline.
 const board=canvas('Hulfish Garage',1024,190,(c,w,h)=>{
  c.fillStyle='#201d21';c.fillRect(0,0,w,h);c.strokeStyle='#d5b892';c.lineWidth=4;c.strokeRect(10,10,w-20,h-20);
  c.fillStyle='#fffdee';c.textAlign='center';c.font='bold 39px Helvetica';
  c.fillText('P A L M E R   S Q U A R E',512,60,580);
  c.font='600 99px Helvetica';c.fillText('HULFISH GARAGE',512,157,901)
 });
 box(0,4.259,.17,3.539,.657,.129,iron);
 wall(0,4.269,.271,3.522,.634,cream,board);
 for(let s of [-1,1]){
  lantern(s*2.388,3.693);
  const x=s*2.447;
  box(x,1.626,.206,.759,1.289,.095,iron);
  box(x,1.64,.257,.718,1.247,.014,cream);
  title('PALMER SQUARE',x,2.595,.274,.652,.172,'#f0ecdb','#705848',700);
  if(s<0){
   title('EVENING',x,2.249,.274,.608,.134,'#f0ecdb','#4a322e',700);
   title('SPECIAL',x,2.074,.274,.61,.143,'#f0ecdb','#4a322e',700)
  }
  for(let j=0;j<(s<0?3:10);j++)box(x,1.789+j*.079,.276,.52,.017,.011,0x968a76);
 }
 for(let x of [-7.111,2.786])box(x,.139,.242,.086,8.067,.098,cream);
 // First floor residences are set back on each side of two shuttered bays.
 // The central shutters are on a lighter plaster strip under a white
 // roof terrace. Measured projection is approximate.
 const pitch=-2.221;
 between(L,6.275,5.056,-d/2-.257,3.262,d-.514,sand,'stucco',2.84);
 between(L,-10.345,5.041,-.272,3.257,.696,sand,'stucco',2.56);
 between(-7.12,2.79,5.041,-.274,3.272,.71,sand,'stucco',2.56);
 const trim=(l,r,y,z)=>{between(l,r,y,z,.133,.422,cream);between(l,r,y+.13,z+.055,.061,.514,0xaaa08d)};
 trim(L,6.275,8.21,.082);
 function casement(x,y,z,w=1.589,h=1.588,shutters=false){
  box(x,y-.069,z,w+.146,h+.131,.128,cream);
  wall(x,y,z+.091,w,h,0x4e5250,'lite');
  wall(x,y+.52*h,z+.105,w,h*.48,0x72736b,'lite');
  for(let u of [-2,-1,0,1,2])box(x+u*w/6,y,z+.135,u===0?.064:.023,h,.026,u===0?cream:0xb7b7ad);
  for(let j=1;j<6;j++)box(x,y+h/6*j,z+.137,w,j===3?.042:.022,.021,j===3?cream:0xa4a19b);
  if(shutters){
   box(x,y+h+.053,z+.05,w+.122,.296,.139,olive);
   for(let s of [-1,1]){
    const u=x+s*(w/2+.283);
    box(u,y-.039,z+.051,.419,h+.076,.105,olive);
    for(let j=0;j<2;j++)box(u,y+.052+j*h/2,z+.113,.321,h*.411,.056,0x363933)
   }
  }
 }
 for(let j=0;j<9;j++)casement(L+1.89+j*3.547,5.847,.141,1.497,1.616,true);
 for(let x of [pitch-2.417,pitch+2.417])casement(x,5.818,.151,1.572,1.533,true);
 for(const [a,b] of [[-10.344,-7.119],[2.786,6.274]]){
  const x=(a+b)/2;
  casement(x,5.121,-.43,2.75,2.396);
  for(let j=0;j<3;j++){
   box(a+(b-a)*j/2,5.038,.021,.171,3.237,.218,cream);
   box(a+(b-a)*j/2,8.038,.043,.227,.127,.262,sand)
  }
  for(let j=0;j<5;j++)between(a,b,5.067+j*.244,.128,.143,.087,cream)
 }
 // Recessed mansard and dormer row with small open balconies.
 const shingles=canvas('Hulfish slate',512,512,(c,w,h)=>{
  c.fillStyle='#4c4a43';c.fillRect(0,0,w,h);
  for(let j=0;j<20;j++)for(let k=-1;k<12;k++){
   c.fillStyle=['#706e63','#777469','#79776c','#6c695f'][(k+1+j*7+Math.floor(j*k*.23)+24)%4];
   c.fillRect((k+.5*(j%2))*w/12,j*h/20,w/12-1,h/20-1.8)
  }
 });
 between(L,6.275,8.323,-d/2-.811,6.392,d-1.622,sand,'stucco',2.623);
 const slope=(l,r,y,h,z,reach)=>{
  quad(xyz(l,y,z),xyz(r,y,z),xyz(r,y+h,z-reach),xyz(l,y+h,z-reach),0xe8dfd4,shingles,(r-l)/3.73,h/3.671)
 };
 slope(L,6.275,8.349,3.773,.163,1.824);
 between(-6.95,2.626,8.31,-.622,3.529,1.548,sand,'stucco',2.783);
 for(let x of [pitch-2.417,pitch+2.417]){
  casement(x,8.386,.221,1.816,2.08);
  for(let j=-7;j<=7;j++)box(x+.129*j,8.354,.721,.036,.994,.044,cream);
  for(let s of [-1,1])box(x+s,8.322,.712,.121,1.163,.152,cream);
  box(x,9.328,.72,2.112,.103,.142,cream);
  box(x,8.328,.397,2.303,.116,1.019,cream)
 }
 trim(-7.07,2.86,11.207,.221);
 for(let j=0;j<48;j++)box(-6.989+j*.206,8.373,.811,.049,.982,.073,cream);
 for(let y of [8.398,9.312])between(-7.09,2.89,y,.811,.077,.114,cream);
 for(let i=0;i<5;i++)box(-7.021+2.467*i,8.358,.812,.104,1.094,.165,cream);
 for(let j=0;j<=10;j++){
  const x=j===10?4.496:L+1.767+j*3.566;
  box(x,8.909,-.628,1.64,1.746,1.488,sand);
  box(x,10.65,-.524,1.864,.112,1.538,cream);
  casement(x,9.024,.18,1.428,1.521)
 }
 slope(L,6.275,11.383,3.819,.276,1.878);
 for(let x=L+1.7;x<5.93;x+=3.58){
  box(x,12.108,-.749,1.968,1.767,1.718,cream);
  casement(x,12.242,.169,1.63,1.418);
  quad(xyz(x-1.115,13.824,.218),xyz(x+1.115,13.824,.218),xyz(x,14.91,.218),xyz(x,14.91,.218),sand);
  for(let s of [-1,1])quad(xyz(x,14.931,.273),xyz(x+s*1.152,13.804,.273),xyz(x+s*1.152,13.804,-1.761),xyz(x,14.931,-1.761),0x59564c)
 }
 trim(L,6.275,15.183,-1.481);
 // Lateral stairwell and short return before Halo Pub.
 between(6.252,R,.118,-10.422,14.815,d-6.25,sand,'stucco',2.582);
 for(let j=0;j<4;j++)for(let k=0;k<2;k++)casement(8.108+3.231*k,1.046+j*3.287,-6.168,1.427,1.83,true);
 between(6.235,R,.004,-2.962,.143,6.082,0xe1d9c5,'concrete',1.583);
 for(let j=0;j<13;j++)between(6.447,8.646,.13,-5.699+j*.284,(13-j)*.158,.299,rock);
 wall(8.079,1.135,-.865,.968,1.833,cream,'display');
 box(8.079,1.09,-.959,1.062,2.012,.154,olive);
 for(let s of [-1,1])box(8.079+s*.446,.143,-.972,.063,1.146,.104,olive);
 box(9.24,.146,-1.395,2.157,.38,.836,rock);
 for(let i=0;i<3;i++)plant(X+8.754+i*.49,front-1.395,.767,.539,0x74865e,9);
 at();
 quad(xyz(X-2.2,.014,front+2.31),xyz(X+2.2,.014,front+2.31),xyz(X+2.2,.037,front),xyz(X-2.2,.037,front),0xcfc7b7,'concrete',2.8,1.5)
}
