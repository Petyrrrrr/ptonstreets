// The two faces of 195 Nassau and the narrow one-way exit immediately
// before 199. The former house and smaller brick wing share one address.
import {stairs} from './nassau-stoops.js';

const {PI,cos,sin}=Math;
const dark=0x393b3a,black=0x282826,gray=0x9fa4a1,cream=0xf2e5c9;
const blue=0x6e8c9b,blueLight=0x8eacb9,copper=0x649288,roof=0x575958;
const bronze=0x4b3e34,wood=0x80482e,stone=0xa99f91;
const doorX=484.707,doorZ=13.687;

// The blue shingles, glass and signs are drawn for this model.
export function nassau195(g){
 const shingles=g.canvas('Blue shingle at 195',192,192,c=>{
   c.fillStyle='#6d7778';c.fillRect(0,0,192,192);
   for(let j=-2;j<9;j++)for(let i=-1;i<6;i++){
     const x=32*i+16*(j&1),y=24*j;
     c.fillStyle=['#b7bbbf','#ced3d0','#c7c9c8','#bfc5c7','#d3d9da'][(i*3+j*7+41)%5];
     c.beginPath();c.moveTo(x+1,y);c.lineTo(x+31,y);
     c.lineTo(x+31,y+21);c.quadraticCurveTo(x+16,y+43,x+1,y+21);c.closePath();
     c.fill()
   }
 });
 const glass=g.canvas('Leaded glass at 195',180,320,c=>{
   c.fillStyle='#5f7972';c.fillRect(0,0,180,320);
   for(let i=-1;i<=6;i++)for(let j=-1;j<=8;j++){
     const x=36*i+18*(j&1),y=40*j;
     c.fillStyle=['#6e929a','#90b3a9','#436063','#4f746c','#b1ad80'][(13+i*2+j*j)%5];
     c.beginPath();c.moveTo(x,y-39);c.lineTo(x+17,y);
     c.lineTo(x,y+39);c.lineTo(x-17,y);c.closePath();c.fill();
     c.lineWidth=1.984;c.strokeStyle='#34453b';c.stroke()
   }
   for(const [x,y,w,h] of [[0,0,180,9],[0,311,180,9],[0,0,9,320],[171,0,9,320]]){
     c.fillStyle='#aa8641';c.fillRect(x,y,w,h)
   }
 });
 brickWing(g);
 house(g,shingles,glass);
 frontage(g);
 apartments(g);
 exitLane(g);
 g.at()
}

function vitrine(g,u,z,w,y,top,isBrick){
 const {wall,box,quad,xyz,text}=g;
 const rise=.638,front=z+.846;
 // Shallow hipped copper lids with narrow standing seams.
 const half=w/2+.164,lower=top+.562,upper=lower+rise;
 const p=(a,b,c)=>xyz(u+a,b,c);
 quad(p(-half,lower,front),p(half,lower,front),
   p(half-.332,upper,z-.091),p(-half+.332,upper,z-.091),copper);
 for(let j=-3;j<=3;j++){
   const x=j*half/4;
   quad(p(x-.011,lower,front+.014),p(x+.011,lower,front+.014),
     p(x+.011,upper,z-.061),p(x-.011,upper,z-.061),0x47685f)
 }
 for(const s of [-1,1]){
   const a=half*s,b=(half-.332)*s;
   quad(p(a,lower,front),p(b,upper,z-.091),p(a,lower,z-.091),p(a,lower,z-.091),0x557669);
   box(u+s*(w/2-.038),y-.094,z+.373,.088,top-y+.204,.818,bronze)
 }
 box(u,top,front-.426,w+.19,.591,.936,black);
 box(u,lower-.041,front-.416,w+.337,.104,.957,copper);
 box(u,.011,z+.344,w,y-.019,.771,0x9f8d76,g.ashlar,2.844);
 box(u,y-.103,front-.404,w+.258,.136,.913,0xd0bea0);
 const opening=w-.103,n=isBrick?4:6;
 g.picture(u,y,front-.043,opening,top-y,0xd5c9b7,isBrick?'home':'office',1,.824);
 for(let i=0;i<=n;i++){
   const t=u+opening*(i/n-.5);
   box(t,y,front-.014,i&&i<n?.048:.093,top-y,.054,bronze)
 }
 for(const f of [.325,.677])box(u,y+(top-y)*f,front-.006,opening,.046,.048,bronze);
 for(const s of [-.32,0,.32])box(u+opening*s,top-.045,front-.10,.16,.038,.12,0xfff0cc);
 if(isBrick){
   text('Zoq Designs',u,top+.041,front+.058,w*.889,.493,cream,'italic 96px Georgia')
 }else{
   text('corcoran',u-w*.232,top+.076,front+.058,w*.434,.433,cream,'italic 96px Georgia');
   wall(u+w*.019,top+.104,front+.054,.023,.352,cream);
   text('Sawyer Smith',u+w*.239,top+.142,front+.058,w*.382,.299,cream,'500 96px Arial')
 }
}

function brickWing(g){
 const {at,box,light,wall,solid}=g;
 const x=475.246,z=12.487,w=4.501,d=16.424,h=6.973,deck=.773;
 at(x,z,PI);
 g.body(w,d,h,0xe8ae8c,'redbrick',{scale:2.154});
 box(0,h-.159,-d/2,w+.177,.239,d+.204,0x876750);
 box(0,6.481,.071,w+.231,.122,.326,0xbfa889);
 box(0,-.067,.028,w+.087,.847,.149,stone,g.ashlar,2.566);
 for(const u of [-1.236,0,1.236]){
   light(u,4.632,.926,1.431,5);
   box(u,4.544,.095,1.094,.143,.248,0xc6b89d);
   wall(u,6.091,.074,1.141,.175,0xc1a88d)
 }
 vitrine(g,-.721,.078,2.493,1.331,3.381,true);
 const u=1.468,d0=.969;
 box(u,.017,d0/2,1.419,deck-.023,d0,0xb6a996,'concrete',2.121);
 stairs(g,u,deck,d0,1.368,4,1.316,{landing:0});
 box(u,deck,.072,1.162,2.627,.166,bronze);
 wall(u,deck+.124,.178,1.002,2.314,0x555c59);
 box(u,deck+.045,.186,.92,.16,.024,0xc4a064,'brass');
 g.picture(u,deck+.652,.191,.867,1.611,0xd2c6bd,'home',1,.61);
 box(u+.382,deck+.973,.239,.052,.422,.057,cream);
 box(u-.69,deck+1.82,.12,.14,.28,.12,black);
 wall(u-.69,deck+1.855,.185,.085,.19,0xffe4b3);
 box(u,3.396,.317,1.434,.121,.892,copper);
 box(u,3.368,.48,.22,.034,.22,0xfff0cc);
 solid(.872,2.089,d0+1.311,.004);
 g.addShop('Zoq Designs','195 Nassau St, Suite 110',-1.954,.521,.927);
 // The KUMON letters line the lower opening beside the steps. The
 // basement is represented by the dark recess behind a section of rail.
 at(477.852,12.194,PI);
 box(0,.013,-.223,1.532,1.824,.651,dark);
 wall(0,.096,.121,1.228,1.647,0x252927);
 box(0,1.769,.095,1.696,.426,.427,0xd2c8b4);
 g.text('KUMON',0,1.812,.316,1.347,.348,0x242f35);
 box(0,2.142,.075,1.809,.169,.867,copper);
 for(const s of [-1,1]){
   const t=s*.834;
   for(const v of [.219,1.179,2.13])g.pole(t,.082,v,.029,.984,black,.029,6);
   for(const y of [.609,1.051])box(t,y,1.171,.059,.061,2.032,black)
 }
 for(let i=0;i<6;i++)box(0,.012,.245+i*.314,1.638,.027*i+.044,.319,0x69675f);
 g.addShop('Kumon of Princeton','195 Nassau St, Suite 2',-.752,.752,2.042);
 at(472.992,20.652,-PI/2);
 for(const y of [1.231,4.257])g.windowsInRow(0,d,y,1.884,5,5)
}

// The pale arches sit inside a heavier dark surround. Draw the central
// sash and the narrower rectangular lights at either side separately.
function palladian(g,u,y,z,w,h){
 const {wall,box,light}=g;
 const c=w*.412,r=c/2,b=y+h-r;
 wall(u,y-.079,z,w+.217,h-r+.177,bronze);
 for(const s of [-1,1]){
   const a=u+s*w*.371;
   light(a,y+.016,w*.221,h-r-.102,3,z+.037);
   box(a,b-.103,z+.043,w*.302,.132,.147,cream)
 }
 light(u,y,c,h-r,3,z+.054);
 g.arch(u,b-.009,z+.113,r,cream,{width:.084,depth:.037,rays:3,steps:9});
 g.arch(u,b-.009,z+.119,r+.079,bronze,{fill:0,width:.104,depth:.189,steps:10});
 box(u,y-.179,z+.061,w+.342,.184,.264,bronze);
 for(const s of [-1,1])wall(u+s*w*.249,y,z+.082,.063,h-r,cream)
}

function gable(g,x,z,w,y,t,depth,shingles){
 const {xyz,wall,box,quad,stroke}=g;
 const half=w/2,over=half+.291;
 const p=(a,b,v)=>xyz(x+a,b,z+v);
 quad(p(-half,y-.111,0),p(half,y-.111,0),p(0,t,0),p(0,t,0),blueLight,shingles,w/1.113,(t-y)/1.113);
 for(const s of [-1,1]){
   const u=s*over;
   quad(p(u,y-.157,.364),p(0,t+.157,.364),p(0,t+.157,-depth),p(u,y-.157,-depth),roof);
   stroke(x+u,y-.18,x,t+.129,z+.373,.211,bronze);
   stroke(x+u,y-.246,x,t+.052,z+.381,.063,cream);
   box(x+s*(half-.139),y-.651,z+.064,.117,.696,.273,bronze);
   // A short, projecting scroll-like knee brace at each lower corner.
   const k=s*(half-.139);
   quad(p(k-.073,y-.607,.063),p(k+.073,y-.607,.063),
     p(k+.073,y-.139,.371),p(k-.073,y-.139,.371),bronze);
   box(x+k,y-.157,z+.163,.363,.147,.464,bronze);
   wall(x+s*half*.668,y+.128,z+.067,.047,.355,cream)
 }
}

function house(g,shingles,glass){
 const {at,box,wall,light,solid}=g;
 const c=483.852,z=14.387,w=12.731,d=10.036,h=7.926;
 at(c,z,PI);
 box(0,0,-d/2,w,h,d,blueLight,g.siding,1.287);
 // The lane is only 3.22 m between curbs. Leave about .26 m clearance
 // at the east return after the controller adds its .62 m wall margin.
 const inset=.359;
 g.solid(-w/2+inset,w/2,0,-d);
 g.pitched(-w/2,w/2,h,11.792,d,roof,{end:blue,over:.276,ridge:-4.759});
 box(0,h-.212,.037,w+.209,.239,.344,bronze);
 // Western gable and the narrow shop projecting toward the sidewalk.
 const u=3.208,v=1.413,b=4.987;
 box(u,.023,v/2,b,h,v+.021,blueLight,g.siding,1.202);
 box(u,.01,v/2,b+.067,.968,v+.123,stone,g.ashlar,2.747);
 for(const t of [-1,1])box(u+t*(b/2-.052),.973,v+.025,.142,6.816,.129,bronze);
 gable(g,u,v+.054,b,7.583,10.379,6.122,shingles);
 palladian(g,u,7.946,v+.084,2.481,1.535);
 for(const s of [-1,1]){
   const x=u+s*1.391;
   box(x,4.914,v+.055,1.158,2.238,.143,bronze);
   light(x,5.009,.977,2.041,3,v+.143);
   box(x,4.835,v+.109,1.33,.173,.246,bronze)
 }
 wall(u,4.906,v+.072,1.084,1.639,bronze);
 light(u,5.05,.915,1.455,3,v+.097);
 g.arch(u,6.517,v+.158,.443,cream,{width:.065,depth:.058,steps:9,rays:3});
 g.arch(u,6.517,v+.167,.506,bronze,{width:.093,depth:.117,fill:0,steps:9});
 box(u,4.781,v+.109,1.271,.203,.287,bronze);
 vitrine(g,u-.191,v+.027,3.808,1.391,3.594,false);
 // Hanging plate visible from both approaches.
 const bx=u-2.427;
 box(bx,3.963,v+.782,.084,.074,1.735,black);
 for(const t of [.867,1.487])box(bx,3.717,v+t,.031,.257,.031,black);
 box(bx,3.163,v+1.173,.108,.611,.907,black);
 const [a,,e]=g.xyz(bx,0,v+1.173);
 for(const s of [-1,1]){
   at(a,e,PI+s*PI/2);
   g.text('corcoran',0,3.289,.061,.834,.324,cream,'italic 96px Georgia')
 }
 at(c,z,PI);
 g.addShop('Corcoran Sawyer Smith','195 Nassau St, Suite 10',u-2.112,u+1.723,v+.927);
 // Eastern bay. Both lower floors have blue fish-scale shingle.
 const east=-4.226,f=1.681,bay=4.247;
 box(east,.038,f/2,bay,h,f+.061,blueLight,shingles,1.095);
 box(east,-.071,f/2,bay+.023,1.182,f+.104,0x918878,g.ashlar,2.624);
 for(const y of [1.057,4.208,7.592])box(east,y,f+.037,bay+.154,.144,.223,bronze);
 for(const s of [-1,1])box(east+s*(bay/2-.087),1.066,f+.059,.133,6.618,.156,bronze);
 gable(g,east,f+.052,bay,7.687,10.594,6.577,shingles);
 palladian(g,east,7.996,f+.088,2.534,1.624);
 for(const y of [1.537,4.88]){
   box(east,y-.089,f+.058,2.758,2.328,.149,bronze);
   for(const j of [-1,0,1])light(east+j*.839,y,.809,2.141,3,f+.157);
   box(east,y-.17,f+.148,3.104,.171,.281,bronze);
   box(east,y+2.221,f+.172,3.018,.158,.296,bronze)
 }
 // A small central dormer over the entry breaks the main roof slope.
 const center=c-doorX;
 box(center,7.682,-.421,1.517,1.858,1.696,blue,g.siding,1.287);
 gable(g,center,.434,1.549,9.392,10.118,3.175,shingles);
 light(center,7.956,1.037,1.247,3,.502);
 box(center,7.847,.516,1.213,.119,.166,bronze);
 solid(u-b/2,u+b/2,v+.851,.022);
 solid(east-bay/2+inset,east+bay/2,f+.114,.019);
 // A long shingled return is visible up the narrow passage to 199.
 at(490.213,19.331,PI/2);
 wall(0,.604,.029,9.907,7.281,blueLight,shingles,9.039,6.642);
 for(const y of [1.472,4.646])g.windowsInRow(0,9.943,y,2.139,3,3,{z:.071});
 at(483.852,24.428);
 for(const y of [1.472,4.646])g.windowsInRow(0,w,y,2.139,4,3);
 entrance(g,glass)
}

function entrance(g,glass){
 const {at,wall,box,text,xyz}=g;
 const deck=1.157,front=1.512,run=1.847;
 at(doorX,doorZ,PI);
 box(0,.036,-.421,2.843,7.392,.897,blueLight,g.siding,1.176);
 box(0,.017,front/2,2.795,deck-.044,front,0x968b7c,g.ashlar,2.749);
 box(0,deck-.113,front/2,2.895,.139,front+.161,0xc2baa8);
 box(0,deck,.052,2.631,3.057,.176,bronze);
 for(const s of [-1,1]){
   const u=s*.469;
   wall(u,deck+.053,.159,.904,2.417,wood);
   for(const j of [-1,1]){
     const t=u+j*.192;
     for(const [y,h] of [[deck+.172,.771],[deck+1.107,1.198]]){
       wall(t,y,.179,.337,h,0x4c3227);
       wall(t,y+.054,.188,.264,h-.113,0x895237)
     }
   }
   box(s*.108,deck+.957,.223,.048,.389,.092,0xd5ae64);
   box(u,deck+.055,.168,.84,.16,.024,0xc8a366,'brass');
   wall(s*1.096,deck+.083,.173,.257,2.376,0xfaf4de,glass,1,2);
   box(s*1.294,deck,.128,.122,2.978,.161,0x815c43);
   box(s*1.294,deck+1.86,.24,.15,.32,.13,black);
   wall(s*1.294,deck+1.90,.31,.095,.22,0xffe4b3)
 }
 wall(0,deck+2.529,.171,2.404,.481,0xf7eacb,glass,4,1);
 wall(0,deck+2.546,.182,.683,.44,0xe6d3a5);
 text('195',0,deck+2.58,.201,.564,.372,bronze,'700 96px Georgia');
 g.landmarks.nassau195=xyz(0,deck+2.754,.23);
 box(0,4.233,.352,2.791,.168,1.282,bronze);
 for(const s of [-1,1])box(s*.62,4.208,.56,.20,.034,.20,0xfff0cc);
 box(0,4.346,.277,2.869,.094,1.517,0x70857b);
 for(const s of [-1,1]){
   g.light(.558*s,4.901,.951,2.171,3,.088);
   box(.558*s,4.818,.146,1.143,.136,.243,bronze)
 }
 stairs(g,0,deck,front,2.678,6,run,{landing:0,rail:black});
 g.solid(-1.345,1.345,front+run,.001);
 at()
}

function frontage(g){
 const {at,box,text,trunks}=g;
 g.apron(472.612,9.311,478.827,12.634,0xd9cebb);
 g.apron(483.272,9.238,486.183,10.654,0xc9c0b1);
 // Soil beds either side of the six steps and a small tree by the rail.
 for(const [u,w] of [[480.824,4.412],[488.08,3.945]]){
   at(u,10.957);
   box(0,-.056,0,w,.177,2.627,0x776048,'masonry',2.097);
   box(0,.077,-1.335,w+.123,.087,.142,0xbaa990);
   for(let j=0;j<6;j++){
     const x=u+(j-2.5)*w/6.692;
     g.plant(x,10.509+sin(j*1.331)*.414,.407,.314+j*.013,0x657742,6)
   }
 }
 // A low mailbox and freestanding availability board in the eastern bed.
 at(486.741,10.72,PI-.04);
 box(0,.121,0,.103,.808,.107,bronze);
 box(0,.895,0,.262,.287,.451,black);
 box(0,.953,.23,.192,.088,.017,cream);
 g.text('195',0,.963,.242,.126,.071,bronze);
 at(489.148,10.533,PI-.126);
 for(const s of [-1,1])box(.471*s,.105,0,.064,1.254,.077,black);
 box(0,.594,.037,1.149,.791,.079,0xefefe9);
 text('AVAILABLE',0,1.019,.084,1.071,.241,0x334b69);
 box(0,.667,.077,1.118,.271,.02,0x445a70);
 at();
 g.tree(487.533,11.112,3.874,.772);
 g.tree(472.075,10.863,14.49,.815);
 for(const [x,z,r] of [[487.533,11.112,.099],[472.075,10.863,.276]])
   if(!trunks.some(([u,v])=>u===x&&v===z))trunks.push([x,z,r]);
 g.solids.push([477.046,10.154,478.672,12.167]);
 at()
}

// The apartment wing postdates the height survey. This approximates the
// mass visible through the driveway, with the screen and garage below it.
function apartments(g){
 const {at,box,wall}=g;
 const x=482.118,z=30.941,w=15.827,d=24.096,h=16.711;
 at(x,z,PI);
 g.body(w,d,h,0x969b9b,g.siding,{scale:2.931});
 box(0,h-.387,-d/2,w+.244,.399,d+.228,0x585e61);
 box(0,.035,-d/2,w+.114,3.164,d+.123,0x5a6061);
 for(const [a,b,c,l,n] of [[x,z,PI,w,4],[x+w/2,z+d/2,PI/2,d,6],
                           [x,z+d,0,w,4],[x-w/2,z+d/2,-PI/2,d,6]]){
   at(a,b,c);
   for(let i=0;i<n;i++){
     const u=l*((i+.5)/n-.5);
     wall(u,3.154,.032,l/n-.045,h-3.524,i%3?0x6c7880:0xadb3ac,g.siding,1.28,4.992);
     wall(u,.489,.079,2.88,2.382,i===2?0x28292b:0x52595b);
     for(let j=0;j<4;j++){
       const y=4.016+3.176*j;
       wall(u,y-.128,.053,2.41,2.308,0x404444);
       g.light(u-.572,y,1.062,2.087,5,.077);
       g.light(u+.572,y,1.062,2.087,5,.077)
     }
   }
 }
 at();
 g.floor(482.453,.027,41.482,16.532,35.577,0x9e9c99,'asphalt',2.006,3.921)
}

function exitLane(g){
 const {at,floor,pole,box,text,wall,quad,xyz,trunks}=g;
 const paint=0xf3eee1;
 // This service lane is shifted east relative to the Moore centerline.
 // Keep the paint on the same low road surface as the driveway.
 at(492.1,10.736,PI);
 floor(0,.014,0,2.961,.396,paint);
 for(const z of [14.69,37.36]){
   at(492.1+(z-11.6)*.01265,z,PI+.01265);
   floor(0,.014,-.425,.227,2.074,paint);
   const p=(x,v)=>xyz(x,.014,v);
   quad(p(-.647,.202),p(0,1.394),p(.647,.202),p(0,.511),paint)
 }
 // The directional plate stands on a separate pole on the east side.
 // The west sign provides the route to the apartments on Charlton.
 at(489.932,10.161,PI-.116);
 pole(0,.018,0,.034,3.323,0x7c8381,.034,7);
 trunks.push([489.932,10.161,.059]);
 box(0,2.441,.022,.849,.842,.058,0xf4f0e8);
 const c=xyz(0,2.862,.062);
 const v=i=>xyz(.389*cos(i*PI/11),2.862+.389*sin(i*PI/11),.062);
 for(let i=0;i<22;i+=2)quad(c,v(i),v(i+1),v(i+2),0xbb2f27);
 wall(0,2.804,.069,.686,.125,paint);
 text('DO NOT',0,2.958,.078,.474,.164,paint);
 text('ENTER',0,2.633,.078,.436,.144,paint);
 box(0,1.788,.033,1.023,.623,.055,paint);
 text('ACCESS TO 195 NASSAU',0,2.236,.072,.944,.131,black);
 text('RESIDENCES VIA',0,2.096,.072,.793,.126,black);
 text('CHARLTON ST',0,1.953,.072,.632,.128,black);
 wall(.041,1.858,.076,.297,.041,black);
 const a=xyz(-.106,1.825,.076),b=xyz(-.189,1.88,.076),d=xyz(-.106,1.936,.076);
 quad(a,b,d,d,black);
 g.landmarks.exit195=xyz(0,2.862,.079);
 at()
}
