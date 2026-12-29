// East Witherspoon, Spring and South Tulane. The old pavers, parked row
// and restaurant blade are retained in witherspoon.js. See
// evidence/central-side-streets.md for the footprint and height sources.
import {cedarHouse} from './nassau-residential.js';

const {min,max,round,cos,sin,PI}=Math;
const ivory=0xf4eddb,limestone=0xdacdb6,brick=0xe9bba3,cream=0xf1e0be;
const ink=0x2c302e,green=0x233e35,blue=0x334c64,slate=0x676866,red=0x8b4038;

export function springBlocks(g){
 witherspoon(g);
 springSouth(g);
 springNorth(g);
 tulane(g);
 outerLots(g);
 g.at()
}

// Work in the lot's coordinates. Outer walls turn clockwise toward the
// side streets and all dimensions on an elevation are local meters.
function shell(g,w,d,height,color,key='brickwork',{levels=2,count=4,roof=0,
                    edge=ivory,shutter=0,recess=0,base=3.783,over=.231}={}){
 const {body,box,cornice,pitched,windowsInRow}=g,half=w*.5;
 if(recess){
   body(w,d-recess,base,color,key,{z:-recess});
   body(w,d,height,color,key,{y:base});
   for(const u of [-half+.086,half-.086])box(u,.087,-recess*.49,.172,base,recess,color,key,2.214);
   g.floor(0,.158,-recess*.5,w,recess+.113,limestone,'concrete',w*.47,recess*.47);
   g.solid(-half,half,0,-recess)
 }else body(w,d,height,color,key,{near:w>12});
 if(levels>1){
   const step=(height-base)/(levels-1);
   for(let i=0;i<levels-1;i++){
     const h=min(2.114,step*.61);
     windowsInRow(0,w,base+(i+.459)*step-h/2,h,count,i+2,{shutter})
   }
   box(0,base-.18,.071,w+.051,.211,.292,edge)
 }
 if(roof>height)pitched(-half,half,height,roof,d,slate,{key:'masonry',end:color,over});
 else box(0,height,-d*.51,w,.086,d*.968,0x777773);
 cornice(-half,half,height-.186,edge,.331);
 for(const s of [-1,1])box(s*(half-.124),0,.023,.251,base-.041,.196,edge)
}

// Storefronts share an inset door and transom construction. Keep the
// orientation of the local wall for the finder, including the two returns.
function shop(g,a,b,name,address,frame,{sign=name?.toUpperCase(),shade=0,cap=frame,
              letter=ivory,displayOnly=false,side=0,inset=.129,rows=1,
              panes=0,glass='glazing',face=0,flat=false,font='700 92px Arial'}={}){
 const {box,text,display,entry,awning,addShop}=g;
 const w=b-a,u=(a+b)/2,dw=w>9.257?2.286:1.376;
 const l=side<0?a+.166:side>0?b-dw-.166:u-dw*.5;
 const r=l+dw;
 const [mx,,mz]=g.xyz(u,0,face);
 const [dx,,dz]=g.xyz((l+r)*.5,0,face);
 const rise=flat&&g.grade?g.grade(mx,mz)-g.grade(dx,dz):0;
 function window(a,b){
   if(b-a<=.369)return;
   const bottom=flat?.648:.483;
   // A level display on a grade needs its base to reach the ground.
   display(a,b,3.074,frame,{bottom,rail:2.423,panes:panes||max(1,round((b-a)/1.58)),glass,rows,z:face,toGround:flat})
 }
 function head(){
   if(displayOnly)window(a,b);
   else{window(a,l);window(r,b)}
   box(u,3.047,face+.092,w,.571,.242,cap);
   for(const s of [-1,1])box(u+s*(w*.5-.074),flat?0:.125,face+.074,.156,flat?3.121:2.996,.246,frame);
   if(shade)awning(u,w-.233,2.484,shade,{rise:.641,reach:1.086,valance:.175});
   if(sign)text(sign,u,3.113,face+.227,min(w*.839,max(1.703,sign.length*.291)),.405,letter,font)
 }
 if(flat)g.level(mx,mz,head);
 else head();
 // Only the threshold follows the grade on the steep stretch of
 // Spring Street. The top of each transom must meet the level fascia.
 if(!displayOnly)entry((l+r)*.5,dw,3.049+rise,frame,{doors:dw>2?2:1,z:inset,flare:.118,glass});
 if(name&&address)addShop(name,address,a,b,face)
}

function wing(g,l,n,r,s,h,color=brick,key='brickwork'){
 g.at((l+r)/2,s);g.body(r-l,s-n,h,color,key);
 g.box(0,h-.044,(n-s)/2,r-l+.057,.145,s-n+.086,0x86847b);
 // This helper takes world coordinates. Do not leave the wing's
 // local origin in effect for the next wall or rooftop equipment.
 g.at()
}

function witherspoon(g){
 const {at,box,wall,light,windowsInRow,apron}=g;
 // The combined FEMA outline encloses several shops. The 2015 return
 // heights separate the ridged first row from its taller neighbors.
 apron(8.162,-82.613,12.502,-35.025,0xd8d2c6);
 apron(8.328,-105.763,12.748,-93.747);
 apron(9.298,-132.618,13.526,-105.746,0xe2d7c7,'concrete',.109);
 at(9.537,-42.86,-PI/2);
 shell(g,15.72,13.415,9.115,0xffedd4,'brickwork',{levels:3,count:4,
           roof:11.827,shutter:green,recess:.697,base:3.697});
 shop(g,-7.645,7.645,'Agricola Community Eatery','11 Witherspoon St',green,{glass:'restaurant',
   sign:'AGRICOLA',inset:-.411,rows:2,font:'600 92px Georgia'});
 // Brass gooseneck sign lamps and flanking entry lanterns at Agricola
 for(const lx of [-2.4,0,2.4]){
   box(lx,3.62,.28,.04,.04,.40,ink);
   g.pole(lx,3.50,.47,.09,.11,ink,.038,7);
   g.floor(lx,3.495,.47,.10,-.10,0xfff0cc)
 }
 for(const s of [-1,1]){
   box(s*1.25,2.22,.16,.11,.34,.14,ink);
   wall(s*1.25,2.27,.235,.07,.22,0xffe8ba)
 }
 for(let i=0;i<4;i++){
   const u=-5.556+3.704*i;
   for(let j=0;j<2;j++){
     const y=4.125+j*2.706;
     box(u,y-.077,.051,1.425,.097,.227,ivory);
     for(let s of [-1,1])for(let k=0;k<7;k++)
       wall(u+s*.861,y+k*.239,.064,.342,.089,0x395645)
   }
 }
 at(9.62,-54.775,-PI/2);
 shell(g,8.11,16.362,11.554,0xefd8c1,'brickwork',{levels:3,count:3,edge:cream});
 shop(g,-3.865,3.865,null,null,green,{displayOnly:true,rows:2});
 // June frontal and oblique views separate the narrow brick salon
 // from the three-story white clapboard building beyond it.
 at(9.797,-63.335,-PI/2);
 shell(g,9.01,14.37,12.313,0xffdbc4,'redbrick',{levels:3,count:3,edge:cream});
 shop(g,-4.286,4.286,null,null,ink,{side:1,rows:3});
 for(const u of [-4.328,-1.617,1.172,4.31]){
   box(u,.149,.183,.267,3.397,.37,cream);
   box(u,.153,.212,.36,.444,.427,ivory);
   box(u,3.337,.216,.365,.241,.421,ivory);
   box(u,2.35,.40,.09,.30,.10,ink);
   wall(u,2.40,.455,.06,.20,0xffe8ba)
 }
 for(const u of [-3.011,-.226,2.028]){
   box(u,.372,.427,u===2.028?1.473:2.196,.341,.494,0x48423a);
   for(let j=-2;j<=2;j++){
     const [x,,z]=g.xyz(u+.312*j,0,.438);
     g.plant(x,z,.778,.266,0x7c9b60,5)
   }
 }
 g.text('13',3.473,2.595,.188,.416,.271,ivory);
 at(10.412,-70.305,-PI/2);
 shell(g,4.93,14.765,6.565,0xffdfc5,'redbrick',{levels:2,count:2,edge:limestone});
 shop(g,-2.31,2.31,null,null,ink,{glass:'salon',side:-1});
 const sign=0x191b1d;
 box(.057,2.51,.242,2.71,1.14,.16,0xbcb8ae);
 box(.057,2.541,.247,2.617,1.074,.171,sign);
 // Twin gooseneck lamps above Godfrey Fitzgerald Salon plaque
 for(const lx of [-.75,.85]){
   box(lx,3.72,.30,.04,.04,.38,ink);
   g.pole(lx,3.60,.48,.085,.11,ink,.035,7);
   g.floor(lx,3.595,.48,.09,-.09,0xfff0cc)
 }
 g.text('GF',.048,2.983,.344,1.012,.622,ivory,'italic 92px Georgia');
 g.text('godfrey fitzgerald',.066,2.761,.346,1.937,.198,ivory,'500 92px Georgia');
 g.text('S A L O N',.045,2.596,.345,.876,.154,ivory);
 g.addShop('Godfrey Fitzgerald Salon','15 Witherspoon St',-2.31,2.31);
 lowBench(g,.866,.829,ivory);
 const teal=0x183e44;
 at(11.926,-77.454,-PI/2);
 shell(g,9.368,15.031,10.311,0xfff8ea,g.siding,{levels:3,count:3,edge:ivory,recess:.821});
 for(let j=0;j<2;j++)for(let i=-1;i<=1;i++){
   const u=i*2.836,y=4.271+3.266*j;
   box(u,y+1.98,.08,1.52,.11,.16,ivory);
   for(const s of [-1,1]){
     const x=u+s*.897;
     box(x,y,.074,.447,1.962,.128,0x777b7e);
     for(let k=0;k<13;k++)wall(x,y+.074+.142*k,.153,.381,.042,0x454c4d)
   }
 }
 g.display(-4.333,-1.069,3.094,teal,{glass:'clothing',bottom:.498,rail:2.459,panes:3,rows:2});
 g.display(1.067,4.333,3.094,teal,{glass:'clothing',bottom:.498,rail:2.459,panes:3,rows:2});
 g.entry(0,2.157,3.117,teal,{glass:'dress',z:-.548,flare:.443});
 g.floor(0,3.08,-.26,2.12,-.52,0xfff1cc);
 box(0,3.062,.135,9.065,.632,.324,0x1d374c);
 box(0,3.661,.151,9.342,.111,.402,ink);
 box(0,3.754,.182,9.402,.094,.441,ink);
 // Three classic gooseneck fascia lamps illuminating J.McLaughlin
 for(const lx of [-2.4,0,2.4]){
   box(lx,3.88,.34,.04,.04,.44,ink);
   g.pole(lx,3.75,.55,.095,.12,ink,.038,7);
   g.floor(lx,3.745,.55,.10,-.10,0xfff0cc)
 }
 g.text('J.McLaughlin',0,3.139,.311,4.358,.489,0xeac577,'italic 600 92px Georgia');
 for(const s of [-1,1]){
   const x=s*3.98;
   box(x,.149,.094,.28,2.932,.31,teal);
   g.pot(x,1.024,.417,{tub:0x8d9292,foliage:0x6d8048,square:true,flowers:true})
 }
 g.addShop('J.McLaughlin','17 Witherspoon St',-4.469,4.469);
 at(19.44,-82.15,PI);
 for(let j=0;j<2;j++)windowsInRow(0,14.223,4.636+j*3.041,1.865,4,j+2);
 g.display(-5.971,5.908,3.123,teal,{glass:'clothing',panes:7,rail:2.415,rows:2});
 box(0,9.948,.053,15.043,.269,.286,ivory);

 wing(g,22.881,-50.837,26.1,-35.014,5.145);
 wing(g,25.941,-58.943,37.89,-43.425,5.051);
 wing(g,24.17,-67.852,40.087,-58.927,3.771);
 wing(g,25.162,-72.775,40.117,-67.844,3.692);
 wing(g,26.951,-81.915,40.141,-72.764,3.571);
 // The loading doors face the private drive modeled in nassau-yards.js.
 at(33.435,-81.962,PI);
 for(const x of [-4.281,3.985])light(x,.158,.979,2.252,11);
 wall(0,.176,.041,5.231,2.813,0x827f72);
 for(let k=0;k<15;k++)wall(0,.218+k*.181,.049,5.229,.032,0x545454);

 // The lower part of Public's roof and the narrow, deeper delivery wing
 // are visible in the elevation grid behind the street-facing building.
 at(11.826,-97.181,-PI/2);
 const marine=0x2773a2;
 shell(g,6.416,12.771,4.329,0xe9c1ad,'brickwork',{levels:1,edge:marine});
 shop(g,-3.034,3.034,'Public Wine, Beer & Spirits','23 Witherspoon St',marine,{glass:'wine',
    sign:'public   wine | beer | spirits',side:1,font:'500 92px Arial'});
 for(const lx of [-1.5,1.5]){
   box(lx,3.64,.28,.04,.04,.38,ink);
   g.pole(lx,3.52,.46,.085,.11,ink,.035,7);
   g.floor(lx,3.515,.46,.09,-.09,0xfff0cc)
 }
 at(12.199,-104.006,-PI/2);
 shell(g,7.234,12.341,9.834,0xd9a58b,'redbrick',{levels:3,count:3});
 shop(g,-3.42,3.42,'La Mezzaluna','25 Witherspoon St',ink,{glass:'restaurant',sign:'La Mezzaluna',shade:red,font:'italic 92px Georgia'});
 box(0,3.588,.139,7.034,.206,.356,ivory);
 for(const u of [-3.366,3.366]){
   box(u,.134,.083,.249,3.523,.277,ivory);
   box(u,2.38,.28,.10,.30,.12,ink);
   wall(u,2.43,.345,.065,.20,0xffe8ba)
 }
 lowBench(g,-2.337,.821,0x4daba0);
 // A shallow canvas over the outside seating in the parking gap.
 at(15.925,-93.897,0);
 g.awning(0,6.047,2.186,0xd7c6a9,{rise:.743,reach:2.253,valance:.181});
 for(const u of [-2.931,2.931]){
   box(u,.068,2.162,.044,2.286,.052,0x665b4d);
   box(u,.068,2.162,.14,.03,.14,ink)
 }
 for(let j=-2;j<=2;j++)g.pole(j*1.12,2.24,1.38,.04,.07,0xfff0c4,.028,6);
 g.streetAsset('cafe',14.519,-92.791,0,.722);
 g.streetAsset('cafe',17.168,-92.791,PI/2,.722);
 at(12.704,-111.625,-PI/2);
 shell(g,8.004,11.784,10.015,ivory,'stucco',{levels:3,count:3,recess:.822});
 for(let j=0;j<60;j++)wall(0,3.763+.103*j,.019,7.962,.011,0xc4bcae);
 shop(g,-3.825,3.825,'Junbi','27 Witherspoon St',0x5c5b52,{glass:'tea',
   sign:'JUNBI',cap:ivory,letter:0xc78a22,inset:-.591,shade:0xe59873});
 for(const lx of [-1.4,1.4]){
   box(lx,3.64,.28,.04,.04,.38,ink);
   g.pole(lx,3.52,.46,.085,.11,ink,.035,7);
   g.floor(lx,3.515,.46,.09,-.09,0xfff0cc)
 }
 for(const u of [-3.732,-.817,.817,3.732])box(u,.122,.142,.181,3.04,.293,ivory);
 wing(g,24.568,-106.611,40.461,-94.278,3.904);
 wing(g,24.458,-115.321,40.65,-106.541,6.77);
 wing(g,40.643,-114.791,49.305,-106.485,4.217);
 at(31.923,-94.234);
 windowsInRow(0,13.063,1.312,1.44,4,3);
 at()
}

// Witherspoon House and Spring Street House. The low restaurant at 15
// Spring breaks the line of the two taller apartment blocks.
function springSouth(g){
 const {at,box,wall,quad,windowsInRow,cornice,light,apron}=g;
 const rust=0xd3a08a;
 apron(11.558,-133.512,52.492,-131.522,0xe1d3c5);
 apron(50.94,-134.394,86.669,-132.854,0xe6d9c5,'concrete',.106);
 apron(86.418,-135.016,114.938,-133.214,0xd6c6b0,'concrete',.11);
 apron(110.015,-134.211,115.221,-102.722,0xd5cbc2,'concrete',.112);
 apron(108.313,-105.587,114.034,-92.997,0xdbd2c5,'concrete',.104);
 at(32.161,-132.426,PI+.0289);
 shell(g,38.163,17.161,18.059,rust,'redbrick',{levels:5,count:13,edge:limestone,base:4.045});
 for(const x of [-18.827,-9.146,.079,9.431,18.867]){
   box(x,.113,.038,.445,17.789,.278,brick,'redbrick',2.295);
   box(x,.104,.151,.552,.566,.351,limestone);
   box(x,3.736,.137,.552,.221,.352,limestone)
 }
 for(const y of [4.227,10.82,17.369])box(.041,y,.11,38.042,.183,.282,limestone);
 shop(g,-18.537,-9.439,null,null,ink,{side:1});
 shop(g,-8.864,-.192,'Tico’s Eatery & Juice Bar',null,green,{glass:'counter',sign:'TICO’S',shade:green,side:-1});
 shop(g,.354,4.162,null,null,ink,{side:1});
 shop(g,4.304,9.153,'Mike’s Barber Shop','33 Witherspoon St',ink,{glass:'salon',sign:'MIKE’S BARBER SHOP',side:-1});
 shop(g,9.728,18.611,null,null,green,{displayOnly:true,cap:green});
 at(13.084,-131.874,-PI/2-.0289);
 for(let i=0;i<4;i++){
   const y=4.424+3.497*i;
   for(let j=0;j<4;j++){
     const u=2.169+j*3.98;
     light(u-.537,y,.957,2.034,i,.077);
     light(u+.537,y,.957,2.034,i,.077);
     box(u,y-.094,.087,2.303,.132,.284,limestone)
   }
 }
 for(const y of [3.756,4.227,10.82,17.369])box(8.17,y,.132,16.414,.183,.283,limestone);
 cornice(.008,16.353,17.872,limestone,.39,15);
 shop(g,.373,15.982,'Hamilton Home','33 Witherspoon St',green,{glass:'home',
   sign:'HAMILTON HOME',rows:2,font:'600 92px Georgia'});
 for(let u of [1.227,4.631,8.2,11.746,15.164]){
   box(u,3.623,.441,.045,.055,.779,ink);
   g.pole(u,3.492,.814,.135,.169,ink,.051,7);
   g.pole(u,3.472,.814,.112,.026,0xffebbf,.101,7)
 }
 at(51.71,-124.481,PI/2);
 for(let i=0;i<4;i++)windowsInRow(0,17.051,4.493+i*3.446,2.116,5,i);
 at(32.69,-115.126,.0289);
 for(let i=0;i<4;i++)windowsInRow(0,37.917,4.457+i*3.458,2.136,12,i);
 at(57.904,-133.213,PI+.019);
 shell(g,13.404,19.989,6.847,0xdfc7a3,'brickwork',{levels:2,count:4,edge:cream});
 shop(g,-6.434,6.43,'Ayat','15 Spring St',0x3e4940,{glass:'restaurant',shade:0x59544a,sign:'AYAT',rows:2});
 wing(g,49.298,-113.869,63.137,-92.506,8.943,brick);
 at(56.155,-92.45);
 for(let i=0;i<2;i++)windowsInRow(0,13.563,3.759+i*2.793,1.641,5,i+1);
 at(63.152,-103.283,PI/2);
 for(let i=0;i<2;i++)windowsInRow(0,20.771,3.788+i*2.791,1.657,6,i);
 // Returns from the main roof and rear wing agree within a decimeter.
 // Keep these four rows level as the pavement descends toward Tulane.
 const l=64.617,r=110.058,m=(l+r)*.5,w=r-l;
 const podium=draw=>g.level(94.731,-133.674,draw);
 at(m,-133.674,PI+.016);
 const piers=[-22.447,-13.414,-4.472,4.567,13.577,22.436];
 podium(()=>{
   g.body(w,20.191,17.537,brick,'redbrick',{near:true});
   wall(0,8.164,.013,w,9.291,0xe4c692,'brickwork',w/2.146,4.264);
   for(const y of [8.013,14.438,17.122])box(0,y,.134,w-.027,.207,.311,limestone);
   for(const x of piers)box(x,0,.084,.266,8.031,.213,brick,'redbrick',2.042);
   // The three-window bay ends at the chamfered corner. On its west
   // there is a two-window group and another triple with an iron rail.
   const triple=m-103.833;
   for(let j=0;j<5;j++)for(let k=0;k<4;k++){
     const y=5.371+k*3.314;
     const row=(x,n)=>{
       for(let i=0;i<n;i++)light(x+(i-(n-1)/2)*1.029,y,.976,1.693,3,.094);
       const w=n*1.029+.162;
       box(x,y+1.689,.081,w,.197,.231,ivory);
       wall(x,y-.091,.146,w-.054,.108,limestone);
       if(n===3&&j>0&&k<=1){
         for(const h of [y+.043,y+.736])wall(x,h,.272,w,.054,ink);
         for(let r=-8;r<=8;r++)wall(x+r*.188,y+.043,.267,.034,.733,ink)
       }
     };
     const x=triple+j*9.029;
     row(x,3);
     if(j<4)row(x+5.113,2)
   }
   g.landmarks.springTripleEast=g.xyz(triple-1.514,7.064,.094);
   g.landmarks.springTripleWest=g.xyz(triple+1.514,5.371,.094);
   g.landmarks.springDoubleEast=g.xyz(triple+4.103,8.685,.094);
   g.landmarks.springDoubleWest=g.xyz(triple+6.123,10.378,.094)
 });
 for(const x of piers){
   box(x,.123,.15,.494,.683,.37,limestone);
   box(x,3.58,.15,.52,.18,.34,limestone)
 }
 marketFront(g,m);
 shop(g,-4.153,4.274,null,null,ink,{side:1,sign:'25',cap:0x635d50,flat:true});
 shop(g,4.871,22.071,'Princeton Consignment','21 Spring St',ink,{glass:'dress',
   side:1,sign:'PRINCETON CONSIGNMENT',cap:ivory,letter:ink,flat:true});
 // Gooseneck fascia lamps above Princeton Consignment & 25 Spring
 podium(()=>{
   for(const lx of [1.2,9.2,13.5,17.8]){
     box(lx,3.62,.30,.04,.04,.42,ink);
     g.pole(lx,3.49,.49,.095,.12,ink,.04,7);
     g.floor(lx,3.485,.49,.11,-.11,0xfff0cc)
   }
 });
 at();
 // Chamfered corner, a projecting bay above the store and a distinct
 // eastern return. The hand-built polygon leaves the Tulane turn clear.
 const p=[[106.008,-134.082],[109.937,-134.123],[113.164,-130.898],
          [111.562,-129.237],[111.562,-124.172],[106.008,-124.172]];
 const corner=(j,y)=>[p[j][0],y,p[j][1]];
 for(const i of [0,1,2,3,4,5]){
   const j=(i+1)%6;
   const [x,z]=p[i],[x1,z1]=p[j],w=Math.hypot(x1-x,z1-z);
   const b=i>0&&i<=4?2.326:i?0:3.833;
   at((x+x1)/2,(z+z1)/2,Math.atan2(z-z1,x1-x)+PI);
   podium(()=>{
     quad(corner(i,b),corner(j,b),corner(j,18.975),corner(i,18.975),brick,'redbrick',w/2.187,(18.975-b)/2.187);
     quad(corner(i,18.972),corner(j,18.972),[108.469,18.972,-129.833],[108.469,18.972,-129.833],0x918a81);
     box(0,18.721,.057,w+.193,.427,.377,limestone);
     if(i<=3)for(let k=0;k<4;k++)windowsInRow(0,w,5.396+k*3.171,2.103,w>4?2:1,k+1)
   });
 }
 marketCorner(g,p);
 // The recessed display windows and their solids continue to the corner.
 podium(()=>{
   wing(g,87.443,-113.891,108.364,-93.231,17.513,brick,'redbrick');
   // Keep the street face behind the window layer. Continue the
   // backing west to the same inner edge as the service bay below,
   // overlapping the rear wing by 42 mm along the continuous roof.
   const inner=108.322,face=111.555,center=(inner+face)/2,span=face-inner;
   box(center,2.319,-114.005,span,15.187,20.364,brick,'redbrick',2.189);
   box(center,17.462,-114.005,span+.057,.145,20.434,0x86847b);
   // Small raised service volume at the inside of the L.
   box(93.563,17.461,-104.337,5.893,2.644,4.631,0xbdb4a4);
   at(111.639,-114.01,PI/2);
   // The four rows facing South Tulane follow the return below.
   cornice(-10.111,10.066,17.058,cream);
   at(110.184,-98.528,PI/2);
   const grade=g.grade||(()=>0);
   const sill=2.391+grade(110.184,-100.14)-grade(94.731,-133.674);
   box(0,sill,-.931,10.596,17.513-sill,1.862,brick,'redbrick',2.193);
   box(0,17.469,-.932,10.654,.145,1.947,0x86847b);
   at(98.771,-93.169);
   for(let j=0;j<4;j++)windowsInRow(0,22.456,5.369+j*3.079,1.993,7,j);
   at(87.347,-103.183,-PI/2);
   for(let j=0;j<4;j++)windowsInRow(0,20.072,5.379+j*3.067,1.966,6,j)
 });
 marketReturn(g);
 at(98.771,-93.169);
 wall(1.725,.127,.028,6.064,2.922,0x54514c);
 // One-story coffee shop on the next stretch toward Vandeventer.
 apron(150.667,-135.985,165.373,-130.059,0xd0ac8e,'masonry',.136);
 at(157.851,-130.384,PI+.022);
 g.level(157.851,-130.384,()=>{
   shell(g,12.731,17.698,5.168,0xe4c6a5,'brickwork',{levels:1,edge:ink});
 });
 shop(g,-6.193,6.193,'illy at Earth’s End','45 Spring St',ink,{glass:'espresso',sign:'AT EARTH’S END',shade:ink,side:1,flat:true});
 g.level(157.851,-130.384,()=>{
   box(0,3.938,.049,12.619,.379,.171,0x433f38);
   box(-4.327,3.833,.18,1.124,1.051,.262,0xc73727);
   g.text('illy',-4.323,3.902,.333,.853,.826,ivory,'italic 92px Georgia');
 });
 at(164.418,-122.36,PI/2);
 windowsInRow(0,14.671,1.021,2.419,5,4);
 wing(g,164.134,-118.954,165.967,-112.879,4.676,brick);
 at()
}

// D’Angelo stands on the falling end of Spring. Keep the stripes and
// both pelmets level, with individual ground contacts for the stools,
// shop entrance and display cases.
function marketFront(g,origin){
 const {xyz,box,display,entry,pole,text,trunks}=g;
 const head=[100.967,-134.087],frame=0x303b35;
 const bearing=u=>origin-u;
 const grade=g.grade||(()=>0),base=grade(...head);
 function rise(x){
   const [u,,v]=xyz(x,0,0);
   return base-grade(u,v)
 }
 for(const [east,west] of [[105.893,101.154],[100.946,98.182],[96.546,92.219]]){
   const a=bearing(east),b=bearing(west),h=3.933+rise((a+b)/2);
   display(a,b,h,frame,{glass:'grocery',rows:2,rail:h-.787,bottom:.441,panes:round((b-a)/1.289)});
   for(const x of [a,b])box(x,0,.091,.136,3.978+rise(x),.266,frame)
 }
 const door=bearing(97.376);
 entry(door,1.624,3.945+rise(door),frame,{doors:2,z:.149,flare:.081,glass:'grocery'});
 g.addShop('D’Angelo Italian Market','35 Spring St',bearing(102.262),bearing(92.479));
 g.level(...head,()=>{
   box(bearing(99.047),3.789,.179,13.929,.425,.482,frame);
   for(const [a,b,label,k] of [[105.797,101.233,'FULL SERVICE BUTCHER','Butcher'],
                               [100.767,93.702,'OLD WORLD ARTISAN PIZZA','Pizza']]){
     const l=bearing(a),r=bearing(b),bottom=2.842,front=1.442;
     stripedCanvas(g,l,r,label,bottom,front);
     g.landmarks['market'+k+'East']=xyz(l,bottom,front);
     g.landmarks['market'+k+'West']=xyz(r,bottom,front)
   }
 });
 // Two small tables are visible between the entrance and the bay
 // columns. Their sizes and precise positions are estimates.
 for(const x of [95.143,99.306]){
   const u=bearing(x),[X,,Z]=xyz(u,0,.384);
   pole(u,.123,.384,.046,.719,ink,.054,7);
   box(u,.843,.384,.789,.056,.343,0xc7b287);
   trunks.push([X,Z,.192]);
   for(const sign of [-1,1]){
     box(u+sign*.592,.127,.364,.089,.337,.134,ink);
     box(u+sign*.592,.46,.364,.332,.054,.283,0x786857);
     box(u+sign*.74,.501,.364,.052,.352,.253,0x896f51)
   }
 }
 const x=bearing(108.03);
 display(x-1.771,x+1.747,3.791,frame,{glass:'grocery',panes:3,rail:2.771,bottom:.537});
 g.level(108.031,-134.085,()=>{
   box(x,3.936,.596,4.074,1.962,1.491,ivory,'stucco',2.071);
   box(x,3.871,.686,4.243,.186,1.551,limestone);
   box(x,5.897,.653,4.267,.149,1.586,ivory);
   box(x,4.25,1.335,3.66,1.40,.085,0xb89c5d);
   box(x,4.304,1.348,3.513,1.296,.08,0x312f27);
   // Three brass-accented gooseneck lamps illuminating the D'Angelo marquee
   for(const dx of [-1.25,0,1.25]){
     box(x+dx,5.81,1.55,.04,.04,.38,ink);
     pole(x+dx,5.69,1.72,.09,.11,ink,.04,7);
     g.floor(x+dx,5.685,1.72,.10,-.10,0xfff0cc)
   }
   text('D’ANGELO',x,4.73,1.396,3.113,.656,0xdbbe76,'600 92px Georgia');
   text('ITALIAN MARKET',x,4.441,1.396,2.467,.266,0xe4ce99,'500 92px Georgia')
 })
}

function stripedCanvas(g,l,r,label,bottom=2.842,front=1.442,rise=1.288){
 const {xyz,quad,wall,text}=g,w=r-l,n=round(w/.271),olive=0x48534b;
 for(let i=0;i<n;i++){
   const x=l+i*w/n,v=l+(i+1)*w/n,t=i%2?olive:0x39483e;
   quad(xyz(x,bottom+.341,front),xyz(v,bottom+.341,front),xyz(v,bottom+rise,.134),xyz(x,bottom+rise,.134),t);
   wall((x+v)/2,bottom,front,(v-x)+.001,.347,t);
   quad(xyz(x,bottom+.007,front),xyz(x+.071,bottom-.048,front),
        xyz(v-.071,bottom-.048,front),xyz(v,bottom+.007,front),t)
 }
 for(const u of [l,r])
   quad(xyz(u,bottom,.114),xyz(u,bottom+rise,.114),xyz(u,bottom+.346,front),xyz(u,bottom,front),olive);
 if(label)text(label,(l+r)/2,bottom+.038,front+.022,min(w*.923,label.length*.298),.249,ivory,'500 92px Georgia')
}

function marketCorner(g,p){
 const {at,box,wall,entry,quad,xyz,pole,trunks,landmarks}=g;
 // The 45-degree line belongs to the upper bay. Extending the same
 // line down to the street hides the doorway from South Tulane.
 // The two short returns enclose a recess under the white soffit.
 const a=[110.166,-132.746],b=[112.064,-129.897];
 const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;
 const angle=(a,b)=>Math.PI+Math.atan2(a[1]-b[1],b[0]-a[0]);
 const width=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const corner=()=>at(x,z,angle(a,b));
 const point=([x,z],h)=>[x,h,z],half=width(a,b)/2;
 const base=3.604;
 g.level(x,z,()=>{
   quad(point(p[1],base),point(p[2],base),point(b,base),point(a,base),ivory);
   quad(point(p[2],base),point(p[3],base),point(b,base),point(b,base),ivory);
   for(const [u,v] of [[p[1],a],[b,p[3]]]){
     quad(point(u,0),point(v,0),point(v,base),point(u,base),brick,'redbrick',width(u,v)/2.134,base/2.134)
   }
   for(const i of [1,2]){
     const u=p[i],v=p[i+1],w=width(u,v);
     at((u[0]+v[0])/2,(u[1]+v[1])/2,angle(u,v));
     const center=i===2?.207:0,l=i===2?2.101:w+.172;
     box(center,base,-.042,l,.769,.228,ivory);
     box(center,base-.037,-.031,l+.046,.095,.275,limestone);
     box(center,base+.744,-.031,l+.055,.077,.257,ivory);
     if(i===2){
       landmarks.marketCanopyLeft=xyz(center-l/2,base+.769,.072);
       landmarks.marketCanopyRight=xyz(center+l/2,base,.072)
     }
   }
   corner();
   // The van masks the sill in June. The door leaves and narrow
   // glazing bars are estimates within the visible arch.
   const u=.114,r=.861,h=2.568;
   box(0,0,-.176,half*2,base,.327,brick,'redbrick',2.157);
   entry(u,r*2,h,ivory,{doors:2,z:.013,flare:.018,glass:'grocery',transom:2.264});
   g.arch(u,h,.111,r,ivory,{width:.135,rise:.662,depth:.096,fill:0x414942,rays:5});
   landmarks.marketArchLeft=xyz(u-r,h,.111);
   landmarks.marketArchRight=xyz(u+r,h,.111);
   landmarks.marketArchPeak=xyz(u,h+.662,.111);
   for(const s of [-1,1]){
     const edge=u+s*(r+.056);
     box(edge,0,.049,.118,h,.149,ivory);
     const w=half-s*edge;
     box(edge+s*w/2,h,.026,w+.044,.214,.173,ivory);
     box(edge+s*w/2,h+.181,.037,w+.072,.072,.212,limestone);
     const lamp=edge+s*w*.533;
     box(lamp,1.307,.052,.144,.762,.118,ink);
     wall(lamp,1.396,.121,.117,.56,0xe8dfbd)
   }
   // The staff projects from the left trim. Two crossing faces
   // keep its silhouette attached even from the Spring approach.
   const staff=(t,u=0,v=0)=>xyz(-.921+u,2.667+.746*t+v,.159+.992*t);
   quad(staff(0,-.021),staff(1,-.021),staff(1,.021),staff(0,.021),0x786e62);
   quad(staff(0,0,-.022),staff(1,0,-.022),staff(1,0,.022),staff(0,0,.022),0x8e806e);
   const cloth=(j,t)=>{
     const a=.409+j*.1212;
     return staff(a-.039*t,-t*(.087+.069*sin(j*2.142)),.003-t*(.823+.016*j))
   };
   for(let k=0;k<3;k++)
     quad(cloth(k,0),cloth(k,1),cloth(k+1,1),cloth(k+1,0),[0x247651,ivory,0xb24038][k]);
   landmarks.marketFlagTop=staff(1);
   landmarks.marketFlagTip=cloth(3,1)
 });
 corner();
 g.solid(-half,half,.057,-.341,5);
 const [px,,pz]=xyz(1.435,0,.412);
 pole(1.435,.118,.412,.164,.441,0x825a46,.277,9);
 pole(1.435,.556,.412,.269,.579,0x5b7545,.184,8);
 pole(1.435,1.129,.412,.179,.194,0x728c52,.036,8);
 trunks.push([px,pz,.179])
}

// South Tulane. The north part has awnings, while the first seven
// meters above the step in the wall are plain brick facing Lincoln Court.
function marketReturn(g){
 const {at,xyz,wall,box,light,landmarks}=g;
 const head=[111.562,-109.682],tan=0xdcbf96;
 // The service bay lies behind the projecting shop wall. Keep its two
 // returns full depth and leave the glass storefront out of this run.
 at(110.184,-98.528,PI/2);
 g.level(110.184,-100.14,()=>{
   const l=.069,r=3.273;
   for(const [a,b] of [[-5.297,l],[r,5.297]]){
     box((a+b)/2,0,-.929,b-a,2.427,1.858,brick,'redbrick',2.122);
     g.solid(a,b,.006,-1.858)
   }
   const m=(l+r)*.5;
   wall(m,0,-1.779,r-l,2.431,0x252321);
   wall(m,.163,-1.73,2.58,2.167,0x363636);
   for(let j=0;j<12;j++)wall(m,.219+j*.166,-1.668,2.577,.028,0x222321);
   box(m,2.311,.041,r-l+.399,.129,.246,0x76685c);
   box(m,2.342,-.811,r-l,.057,1.712,0x5c544c);
   const door=4.292;
   box(door,0,.024,1.224,2.168,.135,0x65615b);
   wall(door,.138,.104,1.101,1.941,ivory);
   box(door-.409,1.043,.143,.049,.206,.067,ink);
   landmarks.tulaneBayLeft=xyz(l,2.311,.057);
   landmarks.tulaneBayRight=xyz(r,2.311,.057);
   landmarks.tulaneService=xyz(door,2.079,.104)
 });
 // Pale courses between the red base and the upper buff brick. The
 // service return and the shop windows share the same upper levels.
 g.level(...head,()=>{
   at(111.554,-107.637,PI/2);
   g.body(7.617,2.297,3.852,brick,'redbrick');
   at(110.516,-120.566,PI/2);
   g.body(18.371,1.289,3.732,brick,'redbrick');
   box(0,3.031,.536,18.374,.131,1.312,limestone);
   for(const [x,z,w] of [[110.184,-98.528,10.592],[111.557,-114.01,20.337]]){
     at(x,z,PI/2);
     wall(0,6.287,.041,w,11.557,tan,'brickwork',w/2.145,5.399);
     for(const [y,h] of [[3.036,.597],[6.196,.379],[9.415,.153],[12.569,.173],[15.761,.145]]){
       box(0,y,.088,w+.043,h,.274,limestone);
       wall(0,y+h-.037,.236,w+.026,.075,ivory)
     }
     for(let j=0;j<4;j++){
       const y=3.817+3.189*j;
       if(w<13)g.windowsInRow(0,w,y,2.148,3,j,{z:.083});
       else for(const u of [-7.814,-2.875,1.783,7.052]){
         const pitch=u===1.783?.721:.823;
         for(const k of [-1,0,1])light(u+k*pitch,y,pitch+.017,2.172,k+1,.081);
         box(u,y+2.145,.098,2.678,.129,.182,ivory);
         if(u===-2.875||u===7.052)continue;
         for(const h of [.074,1.055])box(u,y+h,.306,3.074*pitch,.068,.083,ink);
         for(let n=-6;n<=6;n++)wall(u+n*pitch/4,y+.093,.317,.043,.981,ink)
       }
     }
   }
   landmarks.tulaneBand=xyz(-9.68,3.036,.226);
   landmarks.tulaneRailSouth=xyz(-9.079,4.872,.306);
   landmarks.tulaneRailNorth=xyz(2.891,3.891,.306);
   // A heavy sill and uninterrupted blank wall lead up to the deli.
   box(-6.794,0,.031,6.687,.247,.138,0x765a4a);
   // At the southern end this lip is seen from both Lincoln Court
   // and the Spring approach. The two sight lines put the shop glass
   // about a meter inside the upper-floor wall.
   at(110.539,-114.01,PI/2);
   const rows=[
     [-2.537,2.455,'DELI · GROCERY',3,1.083],
     [4.128,9.024,'',3,1.096],
     [10.949,15.641,'CATERING',2,1.492]
   ];
   for(const [j,[l,r,label,n,lip]] of rows.entries()){
     const bottom=2.117;
     stripedCanvas(g,l,r,label,bottom,lip,1.049);
     landmarks['tulaneAwningL'+j]=xyz(l,bottom,lip);
     landmarks['tulaneAwningR'+j]=xyz(r,bottom,lip);
     const [u,,v]=xyz((l+r)/2,0,.096);
     const rise=g.grade?g.grade(...head)-g.grade(u,v):0;
     g.level(u,v,()=>{
       box((l+r)/2,0,.026,r-l,.579,.191,green);
       g.display(l,r,3.076+rise,green,{glass:'grocery',bottom:.581,rows:2,rail:2.443+rise,panes:n})
     })
   }
   for(const u of [3.303,9.94]){
     box(u,1.911,.168,.253,.697,.227,ink);
     box(u,1.977,.306,.222,.567,.115,ivory)
   }
 })
}

function springNorth(g){
 const {at,box,wall,light,display,windowsInRow,apron}=g;
 apron(10.032,-161.633,13.355,-145.567);
 apron(12.93,-147.13,38.998,-145.661,0xe2d6c7,'concrete',.112);
 apron(31.382,-161.591,33.782,-147.108,0xdac5ac,'concrete',.119);
 apron(33.346,-161.635,46.356,-159.291,0xdac5ac,'concrete',.117);
 apron(33.341,-147.763,64.332,-146.035,0xe0d2bb,'concrete',.117);
 apron(61.77,-161.999,64.151,-147.424,0xeaebd5,'concrete',.115);
 apron(102.687,-147.953,117.929,-147.265,0xdbcfc1);
 // A low ridgeline running parallel to Witherspoon. The wing of
 // 4 Spring steps down again in the short passage to the plaza.
 at(13.176,-154.325,-PI/2);
 shell(g,14.521,12.635,7.211,0xe0bf9e,'brickwork',{levels:2,count:5,roof:9.727,edge:cream});
 shop(g,-7.074,-1.158,'Xibei Cuisine','43 Witherspoon St',ink,{glass:'diner',sign:'XiBei Cuisine',shade:red,side:1});
 shop(g,-1.089,3.031,'The Baked Bear','41 Witherspoon St',blue,{glass:'bakery',sign:'THE BAKED BEAR',cap:0x396987,side:-1});
 shop(g,3.087,7.092,'Village Silver','39 Witherspoon St',green,{glass:'jewels',sign:'VILLAGE SILVER',side:1});
 at(19.475,-147.04);
 display(-5.85,5.916,3.013,green,{glass:'jewels',panes:6,rail:2.487,rows:2});
 box(0,3.055,.081,12.53,.504,.221,green);
 windowsInRow(0,12.27,4.522,1.773,4,2);
 light(0,7.51,1.083,1.564,1);
 at(19.477,-161.637,PI);
 windowsInRow(0,12.354,.937,1.683,4,3);
 windowsInRow(0,12.354,4.294,1.772,4,5);
 light(0,7.478,1.062,1.557,0);
 at(28.676,-146.985);
 shell(g,5.758,7.643,6.501,0xf0e1cc,'stucco',{levels:2,count:2,edge:ivory});
 shop(g,-2.679,2.684,'Shop the World','4 Spring St',green,{glass:'clothing',sign:'SHOP THE WORLD',shade:green,side:1});
 wing(g,25.799,-161.343,31.685,-154.634,3.755,cream);
 // Three separate facades on the north side. Lettering on the middle
 // storefront is left blank until its occupancy can be dated.
 at(39.856,-147.409);
 shell(g,12.881,12.095,9.743,0xe3b99c,'redbrick',{levels:3,count:4});
 shop(g,-6.233,.677,'Reunion Sweet Parlor','6 Spring St',0x61594c,{glass:'yogurt',sign:'REUNION',cap:0xeddcca,letter:ink,side:-1});
 shop(g,.763,6.215,null,null,green,{side:1});
 at(39.862,-159.546,PI);
 for(let i=0;i<3;i++)windowsInRow(0,12.536,1.025+i*2.927,1.618,4,i+1);
 at(50.432,-147.514);
 shell(g,8.246,14.517,10.486,0xd1c1a4,'stucco',{levels:3,count:3,edge:ivory});
 shop(g,-3.95,3.951,null,null,ink,{side:-1,shade:blue});
 at(58.201,-147.573);
 shell(g,7.379,14.421,9.514,0xeacbb2,'brickwork',{levels:3,count:3,edge:cream});
 shop(g,-3.458,3.459,'Chuck’s Spring Street Cafe','16 Spring St',ink,{glass:'grill',sign:'CHUCK’S',side:1,shade:red});
 at(61.932,-154.756,PI/2);
 for(let j=0;j<2;j++)windowsInRow(0,13.671,4.244+2.682*j,1.792,4,j);
 at(54.071,-162.031,PI);
 for(let j=0;j<2;j++)windowsInRow(0,15.211,4.101+2.914*j,1.716,6,j);
 for(const x of [-4.29,4.381])light(x,.165,.978,2.279,9);
 skillman(g);
 at()
}

// Painted lettering above a white gable, with a bicycle on the facade.
// The sign predates the present tenant. The drawing is an interpretation.
function skillman(g){
 const {at,xyz,quad,wall,box,stroke,text,windowsInRow}=g;
 const end=-147.829,half=4.926,d=11.822,h=6.277,peak=8.804;
 const white=0xf8f5e8,blue=0x36688b;
 at(112.419,end);
 g.level(112.419,end,()=>{
   g.body(half*2,d,h,white,g.siding);
   for(const s of [-1,1]){
     const u=s*(half+.157);
     quad(xyz(u,h,.208),xyz(0,peak,.208),xyz(0,peak,-d-.173),xyz(u,h,-d-.173),0x666766,'masonry',2.467,5.751);
     stroke(u,h-.041,0,peak+.056,.231,.157,white)
   }
   for(const v of [0,-d])
     quad(xyz(-half,h,v),xyz(half,h,v),xyz(0,peak,v),xyz(0,peak,v),white,g.siding,1,1,1,
      [0,0,7.515,0,3.757,2.021,3.757,2.021]);
   for(const s of [-1,1])box(s*(half-.119),0,.054,.238,h-.018,.187,white);
   text('C. J. SKILLMAN',0,6.63,.091,4.845,.625,ink,'700 92px Georgia');
   text('UPHOLSTERING',0,6.003,.092,6.433,.587,ink,'700 92px Georgia');
   // Hand-drawn wheels, spokes and frame, kept clear of the old lettering.
   function rim(x,y,r){
     const p=(i,k)=>xyz(x+(r+k)*cos(PI*i/16),y+(r+k)*sin(PI*i/16),.128);
     for(let i=0;i<32;i++){
       quad(p(i,0),p(i+1,0),p(i+1,.067),p(i,.067),blue);
       if(!(i%2))stroke(x,y,x+r*cos(PI*i/16),y+r*sin(PI*i/16),.113,.013,0x7290a5)
     }
   }
   rim(-2.418,4.181,.791);rim(.645,4.181,.791);
   for(const [x,y,u,v] of [[-2.418,4.181,-1.415,5.124],[-1.415,5.124,-1.069,4.119],
      [-1.069,4.119,-2.418,4.181],[-1.069,4.119,.148,5.179],[.148,5.179,.645,4.181],
      [-1.415,5.124,.148,5.179],[.108,5.479,.707,5.511],[-1.886,5.348,-1.108,5.348],
      [-1.496,5.338,-1.451,5.052],[.051,5.521,.154,5.11]])
     stroke(x,y,u,v,.148,.089,blue);
   g.display(-4.581,2.033,3.053,0xf0ede3,{glass:'gallery',panes:4,rail:2.421,bottom:.691,toGround:true});
   // Molded sill & bulkhead cap below the gallery windows plus gooseneck lamps
   box(-1.27,.64,.12,6.68,.09,.19,0xe2ddd0);
   box(-1.27,3.06,.11,6.68,.12,.22,white);
   for(const lx of [-3.35,-.65,1.85]){
     box(lx,3.42,.22,.04,.04,.38,ink);
     g.pole(lx,3.31,.40,.085,.11,ink,.035,7);
     g.floor(lx,3.305,.40,.10,-.10,0xfff0cc)
   }
   box(3.251,3.025,.102,2.139,.557,.213,white);
   text('38',3.248,3.096,.231,.661,.407,ink);
 });
 const rise=g.grade?g.grade(112.419,end)-g.grade(115.655,end):0;
 g.entry(3.236,2.046,3.039+rise,white,{glass:'gallery',z:.145,panel:.689,flare:.24});
 g.box(3.236,.12,.24,2.12,.10,.34,0x8b867e);
 g.addShop('Adriana Groza Art Studio & Gallery','38 Spring St',-4.658,4.676);
 at(117.399,-153.811,PI/2);
 g.level(112.419,end,()=>{
   windowsInRow(0,11.724,4.305,1.603,3,2);
 });
 for(let i=0;i<3;i++)wall(-3.411+3.393*i,1.107,.096,1.983,1.728,0x555e54,'lite')
}

function tulane(g){
 const {at,xyz,quad,wall,box,pole,light,apron,body,windowsInRow,stroke}=g;
 // From the back of the existing Nassau corner to the first bend.
 apron(108.861,-41.94,110.03,-23.112);
 apron(108.862,-45.04,111.395,-41.814,0xd8c9be,'concrete',.113);
 apron(108.699,-61.156,111.993,-44.946,0xe7d6c2,'concrete',.114);
 apron(108.994,-77.347,112.837,-60.962,0xe1d7c6,'concrete',.119);
 apron(109.034,-93.468,113.431,-77.282,0xdcd0b4,'concrete',.116);
 at(108.967,-39.388,PI/2);
 // The wood-sided return turns the corner beneath the cupola.
 for(let i=0;i<3;i++)light(-12.591+i*3.496,1.117,1.238,1.817,i+1);
 light(-2.093,.158,1.031,2.245,9);
 shop(g,.117,7.828,'Princeton Barber Shop','8 South Tulane St',ink,{glass:'salon',sign:'PRINCETON BARBER SHOP',side:-1});
 // Classic barber pole beside the 8 South Tulane salon door & fascia lamps
 pole(1.82,1.28,.16,.075,.72,ivory,.075,8);
 for(let k=0;k<3;k++)pole(1.82,1.34+k*.22,.16,.078,.09,k%2?0x2e5896:0xb53430,.078,8);
 for(const y of [1.24,2.00])pole(1.82,y,.16,.09,.06,0xbcbec0,.07,8);
 for(const lx of [2.4,5.6,9.8,12.4]){
   box(lx,3.62,.28,.04,.04,.38,ink);
   pole(lx,3.50,.46,.085,.11,ink,.035,7);
   g.floor(lx,3.495,.46,.09,-.09,0xfff0cc)
 }
 shop(g,7.918,14.065,'The Little Chef Pastry Shop','8 South Tulane St',0x465751,{glass:'bakery',
   sign:'THE LITTLE CHEF',side:1,shade:0x5f6e67,font:'600 92px Georgia'});
 at(109.269,-65.073,PI/2);
 g.level(107.408,-65.073,()=>{
   shell(g,7.917,31.537,7.332,0xeed6b6,'stucco',{levels:2,count:3,edge:ivory});
   // Upper window sills/headers & gooseneck fascia lamps at J.S. Foodies Tokyo
   for(let i=-1;i<=1;i++){
     const wx=i*2.35;
     box(wx,4.35,.06,1.18,.11,.18,limestone);
     box(wx,6.28,.06,1.22,.12,.16,limestone)
   }
   for(const lx of [-2.3,0,2.3]){
     box(lx,3.64,.28,.04,.04,.38,ink);
     pole(lx,3.52,.46,.085,.11,ink,.035,7);
     g.floor(lx,3.515,.46,.09,-.09,0xfff0cc)
   }
 });
 shop(g,-3.747,3.749,'J.S. Foodies Tokyo','14 South Tulane St',ink,{glass:'diner',
   sign:'J.S. FOODIES TOKYO',letter:ink,cap:ivory,side:-1});
 at(93.508,-61.081);
 windowsInRow(0,30.536,1.102,1.594,8,4);
 g.level(107.408,-65.073,()=>windowsInRow(0,30.536,4.721,1.661,8,4));
 at();g.floor(91.819,.061,-58.452,33.805,5.369,0x79776f,'asphalt',14.706,2.304);

 // Long, shallow gable of the Record Exchange. The rise is visible in
 // the airborne returns across the full depth of the lot.
 const x=109.297,z=-79.892,w=17.739,d=33.179,half=w/2,eave=3.759,peak=6.766;
 at(x,z,PI/2);
 g.level(x,z,()=>{
   body(w,d,eave,ivory,g.siding);
   for(const u of [-half-.183,half+.183]){
     quad(xyz(u,eave,.247),xyz(0,peak,.247),xyz(0,peak,-d-.176),xyz(u,eave,-d-.176),0x666768,'masonry',4.431,15.381);
     stroke(u,eave-.011,0,peak,.266,.206,ivory)
   }
   for(const f of [0,-d])
     quad(xyz(-half,eave,f),xyz(half,eave,f),xyz(0,peak,f),xyz(0,peak,f),ivory,g.siding,1,1,1,
       [0,0,13.79,0,6.895,2.34,6.895,2.34]);
   box(0,eave-.157,.099,w+.312,.237,.337,ivory);
 });
 prex(g);
 at(92.661,-88.815,PI);
 for(const u of [-13.351,12.184])light(u,.145,1.098,u>0?2.018:2.262,11);
 wall(-.156,.721,.032,20.496,1.638,0xdad6c4,g.siding,16.1,1.37);
 at(76.085,z,-PI/2);
 wall(1.541,.119,.035,4.191,2.832,0x7a766e);
 for(let i=0;i<17;i++)wall(1.541,.17+.159*i,.045,4.18,.031,0x59584f);
 light(-1.851,.154,1.129,2.427,9);
 at()
}

function outerLots(g){
 const {at,box,wall,floor,light,windowsInRow,apron,body,pitched}=g;
 // Small commercial return just beyond the low wing of 210 Nassau.
 apron(475.909,-49.432,483.264,-41.375,0xd4c6b6,'concrete',.113);
 apron(479.821,-41.43,483.687,-40.766,0xd4c6b6,'concrete',.111);
 at(476.173,-45.497,PI/2+.037);
 shell(g,7.454,14.628,7.084,0xe7d4b9,g.siding,{levels:2,count:3,edge:ivory});
 shop(g,-3.512,3.496,'Copper River Salon & Spa','6 Moore St',ink,{glass:'salon',sign:'COPPER RIVER',shade:0x665b4d,side:1});
 at(468.811,-49.244,PI);
 for(const y of [1.083,4.689])windowsInRow(0,14.202,y,1.739,4,4);
 cedarHouse(g);
 // Three inset courts between the projecting ends of the Willow block.
 // Use the individual vertices of OSM way 491157323. The long north wall
 // is continuous, while the entry bays step back along Willow.
 const row=[[391.494,-187.61],[398.087,-190.072],[410.156,-191.529],
            [417.318,-189.387],[430.117,-190.518],[437.342,-188.81],
            [450.018,-190.028],[457.274,-187.107],[463.797]];
 for(let j=0;j<8;j++){
   const [left,front]=row[j],right=row[j+1][0],x=(left+right)*.5;
   const w=right-left,d=front+203.757-.03184*(x-391.28);
   const door=j===2||j===4||j===6,wide=w>8.039;
   at(x,front,-.032);
   body(w+.048,d,9.057,door?0xdbc4a1:0xd1a085,door?'brickwork':'redbrick');
   box(0,.116,.014,w,.547,.212,limestone,'masonry',2.262);
   box(0,8.759,.074,w+.091,.282,.326,cream);
   for(let k=0;k<3;k++)windowsInRow(0,w,.978+k*2.788,1.638,wide?4:2,k+1,{skip:door&&!k?[0,1]:[]});
   if(door){
     light(0,.194,1.355,2.259,10);
     for(const s of [-1,1])light(s*1.944,1.006,.981,1.562,4);
     box(0,2.591,.529,3.184,.213,1.183,0x5a5b56);
     floor(0,.091,3.783,1.614,7.77,limestone,'concrete',.726,3.624)
   }
 }
 at(427.434,-202.677,PI-.03184);
 for(let k=0;k<3;k++)windowsInRow(0,71.794,.98+2.761*k,1.641,23,k);
 for(const [x,z,a] of [[391.201,-195.772,-PI/2],[463.788,-194.364,PI/2]])
   for(let k=0;k<3;k++){at(x,z,a);windowsInRow(0,13.821,.914+2.799*k,1.68,4,k+1)}
 at()
}

// Two addresses share the gable. The June view from across Tulane shows
// the green hood and white overhead door to the left of the record shop.
function prex(g){
 const {xyz,quad,box,pole,wall,display,entry,light,text,stroke,addShop,trunks}=g;
 const yellow=0xe9bd41,white=0xf5f0e8;
 const hood=0x264c40,trim=0x272822;
 const badge=-7.166;
 box(badge,.12,.081,3.268,3.547,.174,white);
 entry(-6.802,1.652,2.785,hood,{glass:'salon',z:.291,flare:.083,panel:.592});
 const hoodPoint=(i,j)=>{
   const a=i*PI/14,b=j*PI/20;
   return xyz(-6.785+1.14*Math.cos(a)*Math.cos(b),2.462+.89*Math.sin(b),
              .151+1.162*Math.sin(a)*Math.cos(b))
 };
 for(let i=0;i<14;i++)for(let j=0;j<10;j++)
   quad(hoodPoint(i,j),hoodPoint(i+1,j),hoodPoint(i+1,j+1),hoodPoint(i,j+1),i%2?0x305648:hood);
 box(-6.785,2.417,1.295,.671,.264,.051,hood);
 text('18',-6.785,2.436,1.329,.319,.213,white);
 // Hand-drawn blue waves on the narrow wall panel.
 const waves=g.canvas('South Tulane salon waves',128,256,c=>{
   c.fillStyle='#efebcf';c.fillRect(0,0,128,256);
   for(let j=0;j<10;j++){
     c.beginPath();
     for(let i=0;i<=52;i++){
       const x=2.52*i,y=109+15*j+7*Math.sin(x*.053+j*.23);
       if(!i)c.moveTo(x,y);else c.lineTo(x,y)
     }
     c.lineTo(129,256);c.lineTo(0,256);c.closePath();
     c.fillStyle=['#6dacc0','#275c75','#3c7f92','#8db9bc','#eff0d9'][j%5];c.fill()
   }
 });
 wall(-8.316,.259,.201,.959,2.931,white,waves);
 // Project the sign beyond the cream trim of the level eave.
 box(-7.317,3.309,.241,2.825,.431,.109,white);
 text('Copacabana',-7.315,3.355,.312,2.563,.361,hood,'italic 700 92px Georgia');
 addShop('Studio Copacabana','18 South Tulane St',-8.813,-5.633);
 const garage=-3.695;
 box(garage,.161,.068,3.655,3.319,.177,0xbebbae);
 wall(garage,.184,.169,3.403,3.171,white);
 for(let i=0;i<6;i++){
   const y=.283+.497*i;
   for(let k=0;k<4;k++){
     const x=garage+(k-1.5)*.822;
     wall(x,y,.178,.744,.391,0xc6c5be);
     wall(x+.004,y+.012,.186,.702,.358,i===4?0x5b6766:0xeae9df)
   }
 }
 box(garage,3.453,.095,3.819,.157,.319,white);
 // Overhead door bottom seal and recessed lift handle
 box(garage,.16,.18,3.42,.04,.05,trim);
 box(garage,1.15,.20,.26,.04,.06,0x787b79);
 // White clapboard between a dark display and the shuttered end sash.
 display(-1.326,2.875,3.023,trim,{glass:'records',bottom:.754,rail:2.592,panes:3,rows:1});
 entry(4.404,2.505,2.996,trim,{glass:'records',z:.192,doors:2,flare:.121,panel:.534,transom:2.407});
 box(4.407,2.933,.154,2.686,.166,.388,trim);
 g.floor(4.404,.312,.68,2.15,.62,0x343634);
 g.sash(7.339,1.108,1.017,1.618,{frame:white,shutters:trim,rows:4,cols:2});
 // Original type and disc motif, framed with dark steel border & gooseneck lamps.
 box(.625,3.17,.215,3.10,2.78,.12,0x141615);
 box(.625,3.204,.225,2.993,2.703,.138,0x202322);
 for(const lx of [-.42,1.68]){
   box(lx,5.96,.34,.045,.045,.46,trim);
   pole(lx,5.82,.56,.10,.13,trim,.04,7);
   g.floor(lx,5.815,.56,.11,-.11,0xfff0cc)
 }
 const point=(i,r)=>xyz(.623+r*Math.cos(i*PI/16),4.674+r*Math.sin(i*PI/16),.319);
 for(let j=0;j<32;j++)
   quad(point(j,.024),point(j,1.104),point(j+1,1.104),point(j+1,.024),yellow);
 for(let j=0;j<6;j++)wall(.621,4.231+.109*j,.331,1.909,.054,0x212322);
 wall(.62,4.219,.347,1.143,1.016,0x262828);
 text('PR',.62,4.731,.361,.974,.52,white,'900 92px Arial');
 text('EX',.62,4.221,.361,.974,.52,white,'900 92px Arial');
 text('PRINCETON RECORD EXCHANGE',.625,3.295,.337,2.737,.212,white);
 box(4.401,3.09,.195,1.50,1.38,.10,0xbcb9af);
 box(4.401,3.11,.203,1.434,1.326,.115,white);
 box(4.401,4.52,.28,.04,.04,.38,trim);
 pole(4.401,4.40,.46,.085,.11,trim,.035,7);
 g.floor(4.401,4.395,.46,.09,-.09,0xfff0cc);
 text('PR',4.401,3.729,.271,1.25,.641,trim,'900 92px Arial');
 text('EX',4.401,3.144,.271,1.25,.641,trim,'900 92px Arial');
 text('20',4.399,2.567,.319,.364,.239,white);
 addShop('Princeton Record Exchange','20 South Tulane St',-1.35,5.694);
 // Low landing and a shallow ramp between black rails. The top is below
 // the normal walking threshold and the ramp has its own support plane.
 const L=3.028,R=5.791;
 box(4.409,.089,.732,R-L,.214,1.441,0xc5bda9,'concrete',2.38);
 const height=v=>.303-.16*Math.max(0,v-1.449)/1.957;
 const ramp=(u,v)=>xyz(u,height(v),v);
 quad(ramp(L,1.447),ramp(R,1.447),ramp(R,3.406),ramp(L,3.406),0xddd4c4,'concrete',1.21,.83);
 for(const u of [L,R]){
   for(let i=0;i<7;i++){
     const v=.427+i*.479;
     pole(u,height(v),v,.026,.932,trim,.026,6);
     const [px,,pz]=xyz(u,0,v);
     trunks.push([px,pz,.052])
   }
   for(const y of [.414,.928])for(const [l,r] of [[.347,1.449],[1.449,3.392]]){
     const p=(a,s,q)=>xyz(u+s*.027,y+height(a)+q*.029,a);
     quad(p(l,-1,1),p(l,1,1),p(r,1,1),p(r,-1,1),trim);
     for(const s of [-1,1])quad(p(l,s,-1),p(l,s,1),p(r,s,1),p(r,s,-1),trim)
   }
 }
 // Small sidewalk board anchored at the garage reveal.
 for(const j of [-1,1]){
   box(-1.91+.299*j,.124,.69,.046,1.091,.081,trim);
   stroke(-1.91+.298*j,.128,-1.91+.284*j,1.211,.74,.029,trim)
 }
 box(-1.91,.293,.728,.596,.849,.056,0x272c2a);
 text('VINYL',-1.91,.881,.781,.481,.161,yellow);
 text('CDs',-1.91,.671,.781,.394,.166,white);
 text('DVDs',-1.91,.456,.781,.419,.154,white);
 const [u,,v]=xyz(-1.91,0,.692);trunks.push([u,v,.294])
}

function lowBench(g,u,z,color){
 for(let j=0;j<4;j++){
   g.box(u,.564,z+.139*j,1.532,.059,.113,color);
   g.box(u,.669+j*.124,z-.05,1.546,.102,.063,color)
 }
 for(const s of [-1,1]){
   g.box(u+.568*s,.125,z+.178,.118,.449,.512,color);
   g.box(u+.568*s,.512,z-.078,.078,.642,.111,color);
   const [x,,v]=g.xyz(u+.447*s,0,z+.182);
   g.trunks.push([x,v,.352])
 }
}
