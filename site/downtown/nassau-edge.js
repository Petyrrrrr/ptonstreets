// The Hamilton corner on Witherspoon. See E28–E32 and W603–W605.
// The former bank across the street is built in nassau-ninety.js.
export function witherspoonCorner(g){
 const {at,xyz,box,quad,cornice,windowBay}=g;
 const {PI,hypot}=Math;
 const timber=0x332827;
 function stroke(x,y,u,v,z,w,c){
   const a=(v-y)/hypot(u-x,v-y)*w/2,b=(x-u)/hypot(u-x,v-y)*w/2;
   quad(xyz(x+a,y+b,z),xyz(u+a,v+b,z),xyz(u-a,v-b,z),xyz(x-a,y-b,z),c)
 }
 // The street elevation and roof now meet the full 92–98 lot in
 // nassau-pyne.js. Keep the five Witherspoon awnings on this return.
 // E31: a green cloth valance on each bay, above timber supports.
 // The Hamilton clock projects over the west return, visible on approach.
 at(10.2,-23.1,-PI/2);
 for(const x of [-6.71,-3.33,0,3.33,6.71]){
   quad(xyz(x-1.537,3.039,1.087),xyz(x+1.537,3.039,1.087),xyz(x+1.537,3.64,.134),xyz(x-1.537,3.64,.134),0x21493d);
   box(x,2.763,1.104,3.076,.276,.049,0x194638);
   for(let d of [-1,1]){
     stroke(x+d*1.437,3.93,x+d*1.063,4.395,.525,.139,timber);
     box(x+d*1.437,.244,.219,.111,3.461,.213,timber)
   }
 }
 at(10.2,-33.44,-PI/2);cornice(3.52,3.8);
 windowBay(0,.817,2.32,2.48,timber);
 at()
}

// The monumental entrance sits across the through road from Witherspoon.
// See E29, E31, W603 and E26 for the masonry piers, spear fence and lamps.
export function campusFence({at,box,quad,wall,floor,pole}){
 const iron=0x292929,ashlar=0xc3b299,cap=0xa89a8a,base=0xb1a594;
 // Paved walk through the gate and the two driveway cuts. Sit just below
 // the 14.5 cm walking deck at the joint, above the underlying OSM footway.
 at();box(0,-.012,18.975,13.92,.154,5.75,0xc7bfb0,'concrete',2.843);
 floor(0,.031,46,7.19,48.4,0xd0cabb,'concrete',3.65,21);
 for(const x of [-138.34,-80.23]){
   for(let i=-2;i<=2;i++)floor(x+i*.855,.034,12.24,.401,2.35,0xe3e1d7);
   for(let d of [-1,1])box(x+d*2.489,.008,15.721,.201,.142,5.91,cap)
 }
 // Return the masonry plinth and cast-iron pickets all the way to each
 // end pier, leaving breaks at both the vehicle and pedestrian entrances.
 function rails(a,b,z,h,plinth){
   const n=Math.round((b-a)/.195),m=(a+b)/2;
   if(plinth){
     box(m,0,z,b-a,.593,.605,base,'masonry',1.836);
     box(m,.574,z,b-a,.128,.651,cap);
   }
   for(let y of [plinth?.844:.287,h-.302,h-.14])box(m,y,z,b-a,.056,.091,iron);
   for(let j=0;j<=n;j++){
     const x=a+(b-a)*j/n,y=plinth?.654:.142;
     // Local quads avoid thousands of unnecessary invisible rail caps.
     wall(x,y,z,.036,h-y,iron);
     quad([x,y,z+.025],[x,y,z-.025],[x,h,z-.025],[x,h,z+.025],iron);
     quad([x-.043,h,z],[x+.043,h,z],[x,h+.126,z],[x,h+.126,z],iron);
     if(j%14===0){box(x,y,z,.107,h-y+.104,.109,iron);pole(x,h+.106,z,.093,.17,iron,.012,6)}
   }
 }
 // The lower fence west of the stone posts is in maclean-house.js.
 rails(-39.4,-6.3,17.34,2.54,true);
 for(let x of [-44.6,-39.4]){
   box(x,.142,17.34,1.136,3.295,1.136,ashlar,'masonry',1.94);
   for(let y of [.573,2.674,3.323])box(x,y,17.34,1.307,.172,1.307,cap);
   pole(x,3.483,17.34,.676,.303,cap,.123,4);
 }
 floor(-42,.064,22.81,4.04,13.42,0xc7b69a,'concrete',1.63,5.2);
 rails(6.3,24.2,17.34,2.54,true);
 for(const s of [-1,1]){
   for(const i of [0,1]){
     let x=s*(i?5.887:3.481),z=17.34,h=i?3.77:4.86,w=i?.916:1.302;
     box(x,.133,z,w+.185,.581,w+.185,base,'masonry',1.733);
     for(let j=0;j<9;j++)box(x,.714+(h-.714)*j/9,z,w,(h-.714)/9-.012,w,j%3?ashlar:0xcac1af,'stucco',2.11);
     for(const [d,y,q]of [[.203,.711,.13],[.119,h-.81,.1],[.236,h-.18,.141],[.44,h-.04,.202],[.28,h+.163,.117]])box(x,y,z,w+d,q,w+d,cap);
     if(i)continue;
     box(x,h-.728,z-.658,.882,.516,.076,0x847661);
     box(x,h-.679,z-.701,.79,.42,.07,0xc8b69f);
     // Cast-metal crest on a stepped plinth above the stone.
     box(x,h+.252,z,1.118,.143,1.12,iron);
     pole(x,h+.39,z,.461,.268,iron,.298,8);
     pole(x,h+.644,z,.299,.39,iron,.172,8);
     pole(x,h+1.025,z,.17,.154,iron,.035,8)
   }
   const a=s>0?4.13:-5.45,b=s>0?5.45:-4.13;
   rails(a,b,17.34,3.31,false);
   // Gate leaves swung into the court.
   for(let j=0;j<14;j++)box(s*3.136,.278,18.04+j*.182,.041,3.24,.039,iron);
   for(let y of [.39,2.812,3.33])box(s*3.136,y,19.216,.076,.087,2.48,iron)
 }
}

// Coffee-shop return in B1397/B1404 and approach counter in W603/W604.
// The hotel roof and blade are in twenty-nassau.js.
export function nassauDetails({at,xyz,box,pole,wall,floor,quad,shadow,streetAsset,trunks,windowBay,canvas}){
 const {PI,sin,cos}=Math;
 const trim=0xeae3d4,ink=0x323435;
 at(10.2,-23.1,-PI/2);
 const clock=canvas('Hamilton clock',256,256,(c,w,h)=>{
   const disc=(r,color)=>{c.fillStyle=color;c.beginPath();c.arc(128,128,r,0,PI*2);c.fill()};
   disc(127,'#302e27');disc(116,'#c19f5b');disc(108,'#f9eece');
   c.translate(128,128);c.fillStyle='#272822';
   for(let j=0;j<60;j++){
     c.rotate(PI/30); c.fillRect(j%5?-1:-3,88,j%5?2:6,j%5?9:15)
   }
   c.rotate(-1.23);c.fillRect(-5,-62,10,68);c.rotate(2.06);c.fillRect(-3,-85,6,94)
 },'leaf');
 {
   box(5.393,4.995,.976,.126,.119,1.62,ink);
   box(5.393,4.767,1.556,.088,.274,.077,ink);
   for(let d of [-1,1]){
     at(8.644,-17.707,d>0?0:PI);
     wall(0,3.747,.048,1.024,1.024,0xffffff,clock)
   }
 }
 // 2 Chambers. The two southern seat windows flank a small white sash.
 // A third black valance is visible from the June 2026 westward view.
 // The counters and furnishings behind the fixed panes are interpretive.
 at(-248.8,-19.985,PI/2);
 const silver=0xb0aca1,black=0x252425;
 const awningName=canvas('Sakrid lettering',576,104,c=>{
   c.fillStyle='#262328';c.fillRect(0,0,576,104);
   c.fillStyle='#f9f4f0';c.font='500 68px Helvetica';c.textAlign='center';c.fillText('S A K R I D',288,73,490)
 });
 function coffeeGlass(i){
   return canvas('Sakrid inside '+i,896,480,(c,w,h)=>{
     const rect=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)};
     let wash=c.createLinearGradient(0,0,0,h);
     wash.addColorStop(0,'#252930');wash.addColorStop(.41,'#685544');wash.addColorStop(.77,'#736858');wash.addColorStop(1,'#3f3631');
     rect(0,0,w,h,wash);
     // Dark transoms pick up the street trees above the reflected sky.
     rect(0,0,w,109,'#332c2b');rect(0,102,w,21,'#131718');
     for(let j=0;j<6;j++){
       const x=j*171+54;
       rect(x,118,109,131,j%3?'#594035':'#322522');rect(x+6,124,97,115,'#2d211e');
       for(let k=0;k<2;k++){
         rect(x,169+k*61,109,6,'#b88659');
         for(let v=0;v<6;v++){
           const t=16+11*Math.sin(j*13+v*7+k);
           rect(x+9+v*15,169+k*61-t,12,t,['#ba926c','#d7b593','#a17144'][(j+v+k)%3])
         }
       }
     }
     rect(i<0?0:422,250,489,88,'#594335');rect(i<0?0:422,246,489,9,'#dac8ac');
     for(let j=0;j<3;j++){
       const x=j*297+(i>0?128:202),y=165+13*(j%2);
       rect(x,67,4,y-67,'#242127');rect(x-15,y,34,17,'#ffdda6');
       let light=c.createRadialGradient(x,y+11,3,x,y+11,96);
       light.addColorStop(0,'#ffe8adc1');light.addColorStop(1,'#fece7900');
       rect(x-96,y-85,192,192,light)
     }
     for(let j=0;j<4;j++){
       const x=j*221+(i>0?27:86);
       rect(x,319,143,13,'#4b372c');rect(x+69,332,9,90,'#2b2721');
       rect(x+18,284,70,93,'#382f29');rect(x+27,292,52,45,'#86644a');
       rect(x+23,370,8,62,'#252326');rect(x+72,370,9,62,'#252326');
       rect(x+109,298,16,20,'#d7c6a5')
     }
     rect(0,0,w,h,'#32444558');rect(0,127,w,173,'#9ec2cd24');
     c.fillStyle='#c7d8dc1d';
     for(let x of [52,447,770]){c.beginPath();c.moveTo(x,0);c.lineTo(x+62,0);c.lineTo(x-100,h);c.lineTo(x-165,h);c.fill()}
     rect(0,449,w,41,'#393232')
   })
 }
 for(const u of [-3.159,3.159,8.373]){
   const s=Math.sign(u);
   box(u,.565,.034,4.602,2.545,.112,0x4c4845);
   wall(u,.62,.103,4.5,2.4,0xf7f5f2,coffeeGlass(s));
   for(let j of [-1,0,1])box(u+j*2.233,.607,.123,j?.063:.044,2.432,.076,silver);
   for(let y of [.618,2.474,3.008])box(u,y,.129,4.535,.052,.086,silver);
   box(u,.523,.136,4.694,.092,.298,0x998e80);
   box(u,3.085,.141,4.646,.151,.214,black);
   box(u,3.039,.246,4.577,.174,.054,black);
   wall(u,3.041,.284,.885,.16,0xffffff,awningName);
   for(let j of [-1,1])box(u+j*2.299,3.029,.168,.061,.226,.274,0x433f40);
   if(u>6)continue;
   // Bronze wall fixture with glass and a hood to either side of the sash.
   const x=.674*s;
   box(x,2.161,.068,.133,.368,.117,black);box(x,2.441,.191,.05,.053,.262,black);
   box(x,2.192,.298,.14,.242,.118,0xffe2a5);
   for(let j of [-1,1])box(x+.079*j,2.173,.329,.024,.28,.11,black);
   for(let y of [2.147,2.429])box(x,y,.294,.223,.044,.207,black);
   pole(x,2.466,.295,.143,.129,black,.031,4)
 }
 box(0,.879,.039,.972,1.781,.156,trim);
 wall(0,.975,.128,.8,1.61,0x45413e,'lite');
 box(0,.967,.156,.042,1.635,.049,trim);
 for(let j of [1,2,3])box(0,.975+.402*j,.15,.817,.037,.069,trim);
 box(0,.804,.127,1.042,.106,.292,trim);
 // Continuous metal grille flush with the walk. Grating is textured to
 // avoid a separate draw call for every slot at this oblique angle.
 const grille=canvas('Chambers grating',256,128,c=>{
   c.fillStyle='#282628';c.fillRect(0,0,256,128);
   for(let j=0;j<20;j++){
     c.fillStyle='#797974';c.fillRect(12.8*j,0,3,128);
     c.fillStyle='#bab8ae';c.fillRect(12.8*j,0,.98,128)
   }
   c.fillStyle='#585953';for(let y of [0,63,124])c.fillRect(0,y,256,4);
   c.fillRect(1,0,7,128)
 });
 floor(2.649,.153,.613,16.04,.715,0x88847d);
 floor(2.649,.157,.613,15.99,.651,0xffffff,grille,16,1);
 for(let x of [-3.164,3.164,8.373])wall(x,.211,.168,3.981,.264,0xaaaaa6,grille,6,1);
 // An unobstructed curb alongside the coffee shop instead of a strip of
 // blacktop between the grate and the STOP post. Keep the zebra open.
 at(-246.948,-43.872);
 box(-.842,0,0,1.684,.141,64.28,0xbdb4a4);
 floor(-.842,.148,0,1.684,64.28,0xe4ded4,'concrete',1.09,41.7);
 box(-.093,.001,0,.185,.153,64.28,0xcac5bb);
 floor(.156,.016,0,.31,64.28,0xa09c90,'concrete',.155,41.7);
 for(let j=-20;j<=20;j++)floor(-.822,.155,j*1.54,1.636,.014,0x92877c);
 at(-248.8,-19.985,PI/2);
 // Downpipes at the brick corners.
 for(let x of [-5.93,5.802,11.134]){
   pole(x,.161,.177,.063,15.849,0x665b4a);
   for(let y=1;y<16;y+=2.98)box(x,y,.171,.171,.052,.192,0x413e36)
 }
 // B1401 shows a clipped border in front of a larger shrub. The beds
 // stand beyond the wire-backed street sign on the east side of Chambers.
 at(-234.96,-15.132);
 box(0,.146,0,4.91,.084,2.74,0x563e2b);
 for(let j=0;j<31;j++){
   const a=j*2.399962,r=Math.sqrt(j/31),x=1.811*r*cos(a),z=.991*r*sin(a),y=.329+(1-r)*.459;
   const w=1.776,h=.951+(1-r)*.843;
   for(let sign of [-1,1])quad(xyz(x-.47*w,y,z-sign*.487*w),xyz(x+.47*w,y,z+sign*.487*w),xyz(x+.37*w,y+h,z+sign*.391*w),xyz(x-.37*w,y+h,z-sign*.391*w),0x76835c,'leaves'+j%4,1,1,.52)
 }
 for(let j=0;j<20;j++){
   const x=2.464*cos(PI*j/19),z=1.324*sin(PI*j/19);
   box(x,.192,z,.446,.337,.434,0x516043);
   wall(x,.196,z+.224,.876,.592,0x7a965e,'leaves'+(j%4));
 }
 // Acorn lamps mark each corner in B1401, B1415 and W602. The next
 // west-side lamp is beyond the two new trees at 5 Witherspoon.
 function globe(x,z){
   at(x,z);shadow(0,.151,0,1.176,1.081);
   for(const [y,r,h,r2] of [[.143,.218,.141,.198],[.28,.174,.452,.113],[.73,.115,.156,.087],[.882,.077,2.426,.052],[3.286,.094,.212,.169],[3.481,.178,.066,.117]])pole(0,y,0,r,h,0x2f302d,r2,10);
   for(let j=0;j<8;j++){
     const a=(j/8-.5)*PI,b=((j+1)/8-.5)*PI;
     pole(0,3.786+.301*sin(a),0,.204*cos(a),.301*(sin(b)-sin(a)),0xffefd3,.204*cos(b),12)
   }
   pole(0,4.076,0,.081,.109,ink,.027,9);
   trunks.push([x,z,.177])
 }
 for(const [x,z] of [[-237.92,-13.32],[-237.796,-28.47],[-185.787,-9.284],[-174.057,-9.517],[-5.969,-18.614],[6.097,-15.84],[6.097,-29.8],[-4.839,-37.918],[-5.706,-46.22],[5.29,-40.1],[4.8,-57.7],[-5.06,-67.9]])globe(x,z);
 // The two acorn lamps along the deli return in South Tulane Street.
 globe(113.111,-113.741);globe(113.641,-130.617);
 // An unobstructed iron curb and pavement border anchor both returns.
 for(const [x,z,d,w] of [[-243.65,-42.839,61.206,4.75]]){
   at(x,z);
   for(let side of [1]){
     floor(side*(w+.104),.151,0,.201,d,0xb3a899,'concrete',.12,d/1.41);
     floor(side*(w+.219),.152,0,.022,d,0x635e54);
     for(let u=-d/2;u<d/2;u+=1.519)floor(side*(w+.113),.154,u,.214,.017,0x726659);
     floor(side*(w-.169),.014,0,.338,d,0xa69e91,'concrete',.256,d/2.44)
   }
 }
 // Hydrant and short bollard on the white corner (B1415).
 streetAsset('hydrant',-180.41,-9.329,0,.191);
 at();pole(-180.01,.142,-11.71,.079,.892,ink,.079,9);
 trunks.push([-180.01,-11.71,.079]);
 at(-179.74,-14.163,PI/2);
 box(0,.151,.069,3.614,3.409,.158,trim);
 wall(0,.611,.172,2.48,2.327,0xdedfd5,'display');
 for(let i of [-1,1])box(1.264*i,.55,.186,.108,2.474,.222,trim);
 box(0,3.045,.156,2.957,.119,.48,trim);
 box(0,.479,.134,2.858,.134,.476,trim);
 streetAsset('hydrant',-237.37,-9.387,0,.236);
 streetAsset('litter',-17.02,9.843,0,.301);
 // A freestanding narrow notice kiosk between the bank and the crosswalk.
 const notices=canvas('Princeton notices',224,332,(c,w,h)=>{
   c.fillStyle='#796554';c.fillRect(0,0,w,h);
   for(let j=0;j<3;j++)for(let k=0;k<3;k++){
     const x=8+j*72,y=7+k*107;
     c.fillStyle=['#efe4c6','#d4d9db','#e2a180','#f9f5db'][(j*3+k)%4];c.fillRect(x,y,65,101);
     c.fillStyle=['#2f6865','#a64f44','#303244'][(j+k)%3];c.fillRect(x+5,y+6,52,10);
     c.fillRect(x+8,y+20,47,27);
     for(let t=0;t<6;t++)c.fillRect(x+5,y+53+t*7,49-t%2*6,2);
   }
 });
 const cx=-13.37,cz=-10.35;
 at();shadow(cx,.159,cz,2.344,2.463);trunks.push([cx,cz,.675]);
 for(let i=0;i<4;i++){
   at(cx,cz,i*PI/2);
   box(0,.144,.574,1.163,2.594,.091,trim);
   box(-.579,.122,.58,.111,2.733,.111,0xa9a594);
   if(i%2===0)wall(0,.607,.625,.948,1.602,0xebdfd4,notices);
   for(let y of [.445,2.32,2.692])box(0,y,.596,1.24,.068,.134,0x95937f);
   quad(xyz(-.777,2.768,.777),xyz(.777,2.768,.777),xyz(0,3.462,0),xyz(0,3.462,0),0x648277);
   quad(xyz(-.77,2.768,.782),xyz(-.73,2.768,.782),xyz(0,3.473,0),xyz(0,3.473,0),0x39584b);
 }
 at();pole(cx,3.458,cz,.083,.225,0x3e5248,.032);
 // The June 2026 apron and tactile strips are in john-street.js.
 // The John Alley mouth narrows quickly. Add inset services and high
 // return windows on both sides of the asphalt channel.
 for(let d of [-1,1]){
   at(d===-1?-179.74:-175.24,-20.7,-d*PI/2);
   for(let j=-1;j<=1;j++){
     const u=4.328*j;
     if(!j&&d<0){
       box(0,.074,.036,1.424,2.57,.138,ink);box(0,.123,.13,1.22,2.379,.064,0x5e5d58);
       box(.434,1.112,.191,.187,.042,.095,0xacafad);
       for(let r=0;r<12;r++)box(0,.34+.059*r,.174,.818,.037,.039,ink)
     }
     if(d>0)for(const y of [4.714,7.947,11.13])windowBay(u,y,1.32,1.93,trim)
   }
   pole(-6.325,.12,.12,.082,10.814,0x625946)
 }
 at()
}
