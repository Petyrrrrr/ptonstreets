// Nassau Street between the vestibule at 182 and the west side of Moore.
// See evidence/sections/moore.json and evidence/nassau-central.md.
const white=0xf4eddf,ink=0x262628,stone=0xd7c8aa,slate=0x625f5c;
const {cos,sin,PI}=Math;
export function mooreBlock(g){
 formerBank(g);
 rearOffices(g);
 revival(g);
 bankOffices(g);
 greekCafe(g);
 mooreCorner(g)
}

// Former Santander at 188. The gable spans the glazed arch and the
// recessed entrance on its west. Leave the east colonnade open to view
// the garden beyond. The chimneys and rear ridge are inferred from lidar.
function formerBank(g){
 const {at,xyz,box,quad,wall,floor,pole,stroke,arch,pave,entry,sash,
        pitched,text,solids,trunks}=g;
 const a=379.47,b=396.737,z=-13.26,mid=388.172,l=383.491,r=392.623;
 const brick=0xe6b9a3,coping=0xe6d7bd,bronze=0x494238;
 pave(a,b,z-.256);
 // A continuous porch floor runs through the column grid.
 g.walks?.push([r,-24.913,b,z+.261],[a,-16.244,l,z+.221]);
 at();
 floor((r+b)/2,.183,-19.022,b-r+.151,11.734,stone,'concrete',1.711,5.232);
 floor((a+l)/2,.182,-14.994,l-a+.162,3.774,stone,'concrete',1.714,1.795);
 // The high ridge over the rear wing continues the front roof.
 // Align it with the gable datum, independent of the falling drive.
 g.level(mid,z,()=>{
   for(const [u,n,v,s,height] of [
     [l,-25.34,r,z,4.014],[a,-25.34,l,-16.642,4.014],
     [a,-36.415,r,-25.34,7.112],[381.838,-39.605,391.877,-36.415,8.074],
     [r,-34.813,395.527,-28.745,8.173]
   ]){
     box((u+v)/2,0,(n+s)/2,v-u,height,s-n,brick,'redbrick',2.052);
     solids.push([u,n,v,s])
   }
   at(0,-25.34);
   pitched(a,r,7.113,10.539,11.075,slate,{key:'masonry',ridge:-4.622,over:.073,end:brick});
   at(381.838,-38.033,-PI/2);
   pitched(-1.581,1.632,8.074,10.496,10.039,slate,{key:'masonry',ridge:-4.949,over:.136,end:brick});
   at(0,z);
   // Paired roof slopes share the high line over the arch. On the east
   // side the roof is interrupted by a gabled dormer over the columns.
   const y=4.014,peak=10.369,back=-15.226;
   for(const [edge,s] of [[a,-1],[b,1]]){
     const e=edge+(s<0?.478:.221)*s;
     quad(xyz(e,y,.259),xyz(mid,peak,.259),xyz(mid,peak,back),xyz(e,y,back),0x706d69,'masonry',4.733,6.541);
     quad(xyz(edge,y,0),xyz(mid,y,0),xyz(mid,peak,0),xyz(mid,peak,0),brick,'redbrick',4.147,2.943);
     stroke(e,y-.047,mid,peak+.074,.311,.217,white);
     stroke(e-s*.118,y-.21,mid,peak-.165,.243,.106,coping)
   }
   box(mid,peak-.098,(back+.229)/2,.148,.191,.229-back,0x63564a);
   for(const u of [a+.36,b-.367])box(u,3.589,-5.961,.687,.463,12.303,coping);
   for(const u of [l,r]){
     box(u,0,.075,.462,4.261,.366,brick,'redbrick',2.042);
     box(u,3.688,.209,.636,.189,.477,coping)
   }
   for(const [u,v] of [[a,l],[r,b]]){
     box((u+v)/2,3.544,.076,v-u,.48,.339,white);
     box((u+v)/2,3.867,.162,v-u+.094,.172,.481,coping)
   }
   // Shallow open red trellis over the eastern end of the portico.
   const paint=0x8a302b;
   for(let j=0;j<10;j++){
     const u=392.809+j*.449;
     const p=(s,t,h)=>xyz(u+.041*s,3.521-.319*t-.096*h,-.012+1.77*t);
     for(const s of [-1,1])quad(p(s,0,0),p(s,1,0),p(s,1,1),p(s,0,1),paint);
     for(const h of [0,1])quad(p(-1,0,h),p(1,0,h),p(1,1,h),p(-1,1,h),0xa94036)
   }
   box(394.829,3.141,1.716,4.252,.124,.101,paint);
   box(394.829,3.477,.207,4.252,.167,.104,paint);
   // The dark band separates the upper sash from the lease windows.
   // The June frontage gives an opening of about 2.86 m between jambs.
   const radius=1.427,head=6.985;
   wall(mid,.188,.057,radius*2+.232,head-.186,bronze);
   for(let j=-1;j<=1;j++){
     const u=mid+radius*.657*j;
     g.reflection(u,3.864,.108,radius*.613,2.492,0x71807e,.791);
     wall(u,.294,.104,radius*.617,2.742,0xae9b84,'glazing',1,1,.512)
   }
   for(const h of [3.028,3.752,6.354,head-.117])box(mid,h,.107,radius*2+.029,.108,.157,bronze);
   box(mid,.134,.118,radius*2+.316,.146,.429,coping);
   for(const s of [-1,1])box(mid+s*(radius+.176),.208,.029,.276,head-.19,.314,0xbc7964,'redbrick',2.016);
   arch(mid,head,.222,radius,0x9a5642,{width:.354,fill:0x282828,steps:26});
   for(let j=0;j<27;j++){
     const a=j*PI/26;
     stroke(mid+radius*cos(a),head+radius*sin(a),mid+(radius+.397)*cos(a),head+(radius+.397)*sin(a),.239,.021,0xd7b8a1)
   }
   for(let j=0;j<11;j++){
     const v=.061+j*.127,w=2*Math.sqrt(radius*radius-v*v);
     wall(mid,head+v,.193,w,.041,0x4b4943)
   }
   box(mid,head-.038,.208,radius*2+.128,.132,.118,bronze);
   box(mid,head+radius-.042,.214,.302,.449,.23,coping);
   g.landmarks.formerBankRidge=xyz(mid,peak+.131,.311);
   g.landmarks.formerBankEave=xyz(a-.478,y,.311);
   g.landmarks.formerBankLouver=xyz(mid,head+radius,.223);
   g.landmarks.formerBankArchL=xyz(mid-radius-.354,head,.223);
   g.landmarks.formerBankArchR=xyz(mid+radius+.354,head,.223);
   g.landmarks.formerBankWindowL=xyz(mid-radius,6.354,.109);
   g.landmarks.formerBankWindowR=xyz(mid+radius,3.864,.109);
   // Lease notice visible during the reference pass. The small print and
   // any later tenant changes are outside the resolution of this survey.
   box(mid,1.031,.156,2.219,.938,.078,white);
   wall(mid,1.681,.202,2.174,.275,0x34404c);
   text('SPACE',mid,1.707,.217,.681,.203,white);
   text('FOR LEASE',mid,1.19,.218,1.831,.366,0x433c37);
   at(381.491,-16.642);
   floor(0,3.553,1.722,4.043,3.471,0xb7ad97);
   entry(0,2.808,3.037,bronze,{glass:'vacant',doors:2,z:.119,flare:.177});
   box(0,2.978,.23,3.697,.592,.733,0x4e473f);
   at();
   for(const [x,t] of [[380.149,-13.772],[382.878,-13.772]]){
     for(const [y,d,h] of [[.17,.636,.456],[.624,.473,2.673],[3.291,.714,.265]])
       box(x,y,t,d,h,d,white);
     trunks.push([x,t,.34])
   }
   // Keep the plaque within the square white column. The brick pier
   // projects half a meter farther forward and hides the right digit
   // from straight across the street if this panel overhangs its post.
   box(382.878,2.229,-13.517,.457,.393,.054,bronze);
   wall(382.878,2.253,-13.481,.423,.343,0x343637);
   text('188',382.878,2.318,-13.466,.383,.213,white);
   g.landmarks.formerBankAddress=xyz(382.878,2.425,-13.466);
   for(let j=0;j<4;j++){
     const u=396.287,v=-13.915-j*3.485;
     pole(u,.468,v,.248,2.868,white,.211,12);
     for(const [y,d,h] of [[.17,.669,.315],[.481,.574,.149],[3.243,.602,.187],[3.414,.666,.172]])
       box(u,y,v,d,h,d,white);
     trunks.push([u,v,.346]);
     if(j<2)g.landmarks['formerBankPost'+j]=xyz(u,3.554,v)
   }
   at(r,-19.406,PI/2);
   for(const u of [-3.68,-.064,3.716])sash(u,.641,2.304,2.578,{frame:bronze,rows:3,cols:3,sill:coping});
   box(0,3.367,1.956,11.937,.232,4.065,white);
   at(b,-17.802,PI/2);
   // Dormer with a single round-headed light. Its width comes from the
   // interruption of the longer east slope around Z −19.
   box(0,4.026,-2.223,4.625,2.631,4.231,white,'stucco',2.062);
   quad(xyz(-2.379,6.657,-.088),xyz(2.379,6.657,-.088),xyz(0,7.849,-.088),xyz(0,7.849,-.088),white);
   g.landmarks.formerBankDormer=xyz(0,7.94,.154);
   for(const s of [-1,1]){
     quad(xyz(2.507*s,6.623,.106),xyz(0,7.932,.106),xyz(0,7.932,-5.546),xyz(2.507*s,6.623,-5.546),slate);
     stroke(s*2.53,6.582,0,7.923,.161,.184,coping)
   }
   sash(0,4.584,1.485,1.557,{z:-.099,frame:bronze,rows:3,cols:3});
   arch(0,6.135,.053,.753,white,{rays:5,rise:.675,width:.116,steps:10})
 });
 at();
 // Small blue-green conifer to the right of the glazing. Crossed
 // boughs keep its tapered outline at both of the survey bearings.
 box(391.241,.103,-12.579,1.302,.141,1.257,0x554839,'grass',1.144);
 pole(391.241,.15,-12.579,.078,2.266,0x463c32,.037,6);
 for(let i=0;i<11;i++){
   const y=.619+i*.251,r=.994-.066*i;
   for(let j=0;j<4;j++){
     const a=i*2.37+j*.785,dx=r*cos(a),dz=r*sin(a);
     const p=(s,h)=>[391.241+s*dx,y+h*r,-12.579+s*dz];
     quad(p(-1,-.366),p(1,-.356),p(.337,.729),p(-.379,.674),0x669388,'leaves'+j,1,1,.641)
   }
 }
 trunks.push([391.241,-12.579,.593])
}

// The 190–192 duplex originally shared a central porch. Number 190 still
// faces a deep court. A later Georgian Revival addition sits in front of
// the east half of the duplex, almost hiding it from Nassau.
function rearOffices(g){
 const {at,xyz,quad,box,floor,wall,solids,pave,entry,sash,stroke,pitched,
        pot,plant,tree,trunks,shadow,addShop,text}=g;
 const a=395.527,b=418.39,z=-28.745,door=402.29,base=0xeedaa8;
 at();
 g.level(door,z,()=>box((a+b)/2,0,-34.138,b-a,6.48,10.786,base,'stucco',2.074));
 solids.push([a,-39.531,b,z]);
 // Light borders break up the red paving between garden beds.
 pave(396.737,409.24,z-.184,'masonry',0xc78b72);
 for(const u of [397.384,400.576,404.012,408.614])
   floor(u,.108,-19.163,.276,18.884,0xeedbb7,'concrete',.154,8.55);
 for(let j=0;j<6;j++)floor(402.991,.112,-11.782-j*2.995,12.438,.253,0xf2e0c0,'concrete',5.655,.148);
 for(const [u,v,w,d] of [[398.712,-14.416,1.893,3.866],[398.712,-20.61,1.893,4.679],
        [405.777,-14.416,2.031,3.866],[405.777,-21.701,2.031,3.838]]){
   box(u,.081,v,w,.266,d,stone,'concrete',1.752);
   floor(u,.353,v,w-.231,d-.23,0x594331,'grass',.872,1.411);
   solids.push([u-w/2,v-d/2,u+w/2,v+d/2]);
   for(const s of [-1,1])for(let j=-1;j<=1;j++)plant(u+s*.463,v+j*1.221,.691,.64,0x64794b,6)
 }
 // A pair of slatted benches flank the central path. Leave the narrow
 // gap between each seat and the raised beds visible.
 for(const [x,z] of [[398.688,-17.362],[406.517,-17.721]]){
   for(let j=0;j<5;j++){
     box(x,.487,z-.17+j*.098,2.146,.069,.082,0x994f3b);
     box(x,.594+j*.093,z-.191,2.146,.072,.067,0x99523c)
   }
   for(const s of [-1,1]){
     box(x+s*.867,.122,z,.093,.383,.498,ink);
     box(x+s*.867,.442,z-.253,.077,.604,.062,ink)
   }
   solids.push([x-1.121,z-.294,x+1.121,z+.279])
 }
 for(const [u,v,h] of [[405.263,-14.124,4.763],[404.861,-22.046,7.219],[398.241,-20.361,3.966]]){
   at();shadow(u,.128,v,3.216,3.024);
   tree(u,v,h,.994);
   if(!trunks.some(([x,z])=>x===u&&z===v))trunks.push([u,v,.018*h])
 }
 at(0,z);
 g.level(door,z,()=>{
   pitched(a,b,6.458,10.196,10.786,slate,{key:'masonry',ridge:-5.976,over:.127});
   box(405.906,8.882,-5.663,.731,2.214,1.141,0xca9273,'redbrick',2.11);
   box(405.906,11.082,-5.663,.837,.188,1.241,0xbd9179);
   for(let j=0;j<30;j++)wall(402.123,.369+j*.197,.021,12.077,.014,0xb4a696);
   for(const u of [398.179,401.947,405.689]){
     sash(u,3.842,1.079,1.741,{frame:white,sill:white,rows:6,cols:3,shutters:0x343c34});
     box(u,6.606,-1.375,1.642,1.649,2.507,base);
     sash(u,6.834,.967,1.282,{z:-.105,frame:white,rows:4,cols:2});
     quad(xyz(u-.844,8.234,-.095),xyz(u+.844,8.234,-.095),xyz(u,8.948,-.095),xyz(u,8.948,-.095),white);
     for(const s of [-1,1]){
       quad(xyz(u+.973*s,8.164,.025),xyz(u,8.992,.025),xyz(u,8.992,-4.243),xyz(u+.973*s,8.164,-4.243),slate);
       stroke(u+s*.986,8.171,u,9.033,.028,.105,white)
     }
   }
   for(const u of [398.242,406.211]){
     box(u,0,.402,3.317,3.358,.913,base,'stucco',2.574);
     for(const j of [-1,0,1])sash(u+j*.986,.797,.799,1.989,{z:.863,frame:white,rows:4,cols:2});
     box(u,3.196,.51,3.583,.276,1.178,slate);
     box(u,3.122,.534,3.568,.128,1.122,white)
   }
   entry(door,2.219,3.271,0x43382f,{glass:'office',z:.112,doors:2,flare:.113});
   box(door,2.874,.349,2.718,.576,.889,0x4b4e4a);
   text('190',door,2.988,.815,.723,.337,white);
 });
 // Directories disagree on this office. In June 2026 the lettering is
 // clear at the window opposite, at 195 Nassau. Keep the number here.
 for(const s of [-1,1])pot(door+s*1.684,.94,.388,{tub:0x806041});
 addShop('Courtyard at 190 Nassau',190,door-2.15,door+2.15);
 g.directory.at(-1).view=[402.286,-18.562,0,.082];
 at()
}

// Flaking paint is a prominent feature of the later three-bay elevation.
// Use a repeatable painted brick course, with more wear along the edges
// of individual bricks. The exact patches of exposed clay are illustrative.
function whitewash(canvas){
 return canvas('Flaking Nassau brick',512,512,c=>{
   let seed=192;
   const random=()=>((seed=seed*16807%2147483647)/2147483647);
   c.fillStyle='#aba096';c.fillRect(0,0,512,512);
   for(let row=0;row<24;row++)for(let j=-1;j<8;j++){
     const x=64*j+(row%2)*32,y=row*512/24;
     c.fillStyle=['#e8e4d9','#e1ded4','#ebe7e1','#d7cfc2'][Math.floor(4*random())];
     c.fillRect(x,y,63,20.5);
     const rust=sin(row*.424+1.313*j)+cos(row*1.149-j*.884);
     const chips=rust>.72?13:rust>-.197?5:2;
     for(let k=0;k<chips;k++){
       const w=1+random()*(rust>.72?19:11);
       const height=1+random()*(rust>.72?9:5);
       const h=19.9-height;
       const u=x+1+(62-w)*random(),v=y+h*(k%3?random():k%2);
       c.fillStyle=random()>.6?'#bb8c77':'#a1705b';c.fillRect(u,v,w,height);
       c.fillStyle='#866452';c.fillRect(u-1,v+height/2,w*.633,1)
     }
   }
 })
}

function revival(g){
 const {at,quad,box,xyz,wall,stroke,canvas,building,sash,solids,addShop,text}=g;
 const a=409.24,b=418.82,z=-13.55,x=(a+b)/2;
 const paint=whitewash(canvas),mauve=0x795758;
 building(a,b,z,15.195,6.771,0xfdfbf4,{base:0,key:paint});
 g.pitched(a,b,6.767,9.564,8.639,0x58635f,{key:'masonry',ridge:-4.363,over:.154});
 box(a+.271,8.935,-4.379,.627,1.752,.918,white,paint,2.24);
 box(a+.271,10.647,-4.379,.767,.136,1.028,stone);
 // Lower rear roof, street gable edges and two parapet copings.
 box(x,6.766,-11.911,b-a,1.105,6.568,0x6c6058,'masonry',2.117);
 for(const s of [-1,1]){
   const u=x+s*((b-a)/2-.136);
   box(u,6.632,-4.431,.293,.457,9.273,0xfaf9f2,paint,2.24);
   box(u,6.936,.037,.338,.439,.384,white);
   at(u,z,PI/2);
   quad(xyz(-.168,7.074,-.144),xyz(8.895,7.074,-.144),xyz(4.363,9.951,-.144),xyz(4.363,9.951,-.144),white,paint,4,1.45);
   quad(xyz(-.168,7.074,.144),xyz(8.895,7.074,.144),xyz(4.363,9.951,.144),xyz(4.363,9.951,.144),white,paint,4,1.45);
   for(const d of [-.168,8.895])quad(xyz(d,7.072,-.189),xyz(4.363,9.95,-.189),xyz(4.363,9.95,.189),xyz(d,7.072,.189),stone);
   at(0,z)
 }
 box(x,6.552,.049,b-a-.362,.221,.251,white);
 for(let i=-1;i<=1;i++){
   const u=x+i*2.893;
   sash(u,4.049,.979,1.769,{frame:white,rows:2,cols:3,sill:white,shutters:mauve,glass:0x4e5553});
   if(i)sash(u,.938,1.591,2.01,{frame:white,rows:3,cols:3,sill:white,shutters:mauve,glass:0x5e6261})
 }
 for(const s of [-1,1]){
   box(x+s*.814,.491,.074,.174,2.721,.192,white);
   box(x+s*.716,.524,.115,.081,2.569,.128,mauve);
   wall(x+s*1.105,.633,.068,.359,2.435,mauve);
   for(let j=0;j<11;j++)wall(x+s*1.105,.717+j*.203,.087,.271,.061,0x63474a)
 }
 box(x,.512,.048,1.45,2.673,.136,mauve);
 box(x,3.119,.157,1.969,.163,.316,white);
 wall(x,.693,.138,1.128,.41,0x5e4143);
 wall(x,.758,.153,1.019,.279,0x895f60);
 wall(x,1.227,.139,1.137,1.429,0x868787,'lite');
 wall(x,2.784,.149,1.263,.272,0x4e5653,'lite');
 for(const s of [-1,1]){
   wall(x+s*.181,1.221,.155,.046,1.438,white);
   wall(x+s*.259,2.779,.166,.053,.278,white)
 }
 for(const y of [1.684,2.156])wall(x,y,.167,1.137,.049,white);
 box(x+.618,1.342,.202,.061,.278,.072,0xd4ac6d,'brass');
 text('192',x,2.814,.179,.422,.223,white);
 // Three risers and landing. The walk stops at the railings and door.
 const run=.386,deck=1.166;
 for(let i=0;i<3;i++){
   const depth=deck+run*(2-i);
   box(x,.083,depth/2,1.952,.163+i*.143,depth,stone,'concrete',2.107)
 }
 for(const s of [-1,1]){
   const u=x+s*.953;
   for(let j=0;j<=8;j++){
     const d=.154+j*.208,y=j<5?.516:.516-.148*(1+Math.floor((j-5)/2));
     box(u,y,d,.041,.868,.041,ink)
   }
   box(u,1.366,.607,.071,.074,1.151,ink);
   for(const t of [0,.051]){
     quad(xyz(u-.035,1.363+t,1.145),xyz(u-.035,1.071+t,1.943),xyz(u+.035,1.071+t,1.943),xyz(u+.035,1.363+t,1.145),ink)
   }
   for(const v of [u-.035,u+.035])quad(xyz(v,1.363,1.145),xyz(v,1.071,1.943),xyz(v,1.122,1.943),xyz(v,1.414,1.145),ink);
   solids.push([u-.038,z,u+.038,z+1.936])
 }
 g.steps?.push([x-1.002,z-.037,x+1.002,z+1.967,.562]);
 addShop('Retirement Wisdom',192,a,b);
 at(a,-21.181,-PI/2);
 for(const v of [-4.921,-1.378,1.39,4.886])for(const y of [.937,4.008])
   sash(v,y,.917,1.72,{frame:white,cols:3,rows:6,sill:white,shutters:mauve});
 at()
}

// Honey brick block at 194. Each group keeps its continuous head, sill
// and dark spandrel. There are twelve lights in each of the two rows.
function bankOffices(g){
 const {at,xyz,box,wall,building,display,entry,pot,addShop,text,solids}=g;
 const a=418.82,b=442.13,x=(a+b)/2,z=-13.961,w=b-a;
 const honey=0xffdd9f,aluminium=0x424344,buff=0xe6cf9f;
 g.pave(a,b,z-.9);
 // The roof is about 11.1 m above the forecourt, rising to 12 m
 // measured from the lower rear yard. The parapet stays horizontal.
 g.level(x,z,()=>{
   building(a,b,z,28.558,11.181,honey,{base:3.626,paving:false});
   box(x,11.153,.003,w,.144,.219,honey);
   box(x,0,-.251,w,.151,.748,0xb8afa0);
   box(x,11.292,.021,w,.144,.326,0x8b7c65);
   box(x,10.943,.026,w,.213,.124,buff);
   box(x,3.528,.092,w,.265,.267,buff);
   let u=a+.958;
   for(const count of [3,2,2,2,3]){
     const step=1.432,d=count*step;
     for(const y of [4.388,7.658]){
       const center=u+d/2;
       box(center,y-.086,.05,d+.152,2.296,.153,0x36302c);
       for(let k=0;k<count;k++){
         const v=u+(k+.5)*step;
         g.reflection(v,y,.141,step-.084,2.105,0x576263);
         const blind=((Math.round(v*3.4)+(y>6?5:0))%11)*.082;
         if(blind)wall(v,y+2.091-blind,.151,step-.086,blind,0xb4b1a2,'lite');
         wall(v,y+.823,.168,step-.079,.073,ink);
         wall(v,y,.165,.064,2.111,ink)
       }
       box(center,y-.199,.13,d+.204,.169,.367,buff);
       box(center,y+2.165,.064,d+.261,.123,.217,0xbd9d76)
     }
     u+=d+1.052
   }

   const l=x-1.981,r=x+1.981,west=l-4.208,east=r+4.208;
   for(const u of [a+.211,west,l,r,east,b-.211]){
     box(u,.101,.051,.418,3.609,.233,buff);
     box(u,0,.071,.449,.693,.256,0xc2ab87)
   }
   const bank=(u,v)=>{
     display(u,v,3.093,aluminium,{glass:'office',bottom:.326,rail:2.354,tint:0xc2cdc8,panes:Math.round((v-u)/1.471),plinth:0xa19788});
     wall((u+v)/2,.795,.136,v-u-.118,.514,0xaaa497);
     wall((u+v)/2,.821,.144,v-u-.121,.057,white)
   };
   for(const [u,v] of [[a+.133,west],[west,l],[l,r],[r,east],[east,b-.133]])
     box((u+v)/2,2.887,.061,v-u-.189,.714,.358,white);
   bank(a+.426,west-.231);
   entry((west+l)/2,3.743,3.014,aluminium,{glass:'office',doors:2,z:-.425,flare:.529});
   text('THE BANK OF PRINCETON',(west+l)/2,3.04,.268,3.849,.432,ink,'700 92px Georgia');
   addShop('The Bank of Princeton',194,a,l);
   entry(x,3.469,3.288,aluminium,{doors:2,z:-.674,flare:.531});
   text('194',x,3.184,.264,.751,.394,ink);
   text('HILTON REALTY BUILDING',x,2.939,.267,3.323,.232,ink);
   entry((r+east)/2,3.743,3.014,aluminium,{glass:'office',doors:2,z:-.432,flare:.536});
   bank(east+.219,b-.414);
   text('WELLS FARGO',(r+east)/2,3.013,.271,3.479,.479,0x962f27,'700 92px Georgia');
   addShop('Wells Fargo',194,r,b);
   at();
   box(429.496,0,-45.018,3.235,11.846,5.098,honey,'brickwork',2.247);
   solids.push([427.878,-47.567,431.114,-42.469]);
   // The east side rises over the café roof.
   at(b,-27.958,PI/2);
   for(let i=-2;i<3;i++)for(const y of [4.323,7.659])
     g.sash(i*4.211,y,1.827,1.968,{frame:aluminium,sill:stone,rows:2,cols:2});
 });
 at(0,z);
 for(const u of [a+1.824,a+5.255,b-5.255,b-1.824])
   pot(u,1.182,.453,{tub:0xc1a97c,foliage:0x637547,flowers:u<a+6});
 at()
}

function terrace(g,x,z,color,shade=false){
 const {xyz,pole,box,quad,trunks}=g;
 const obstacle=(u,r)=>{const [a,,b]=xyz(u,0,z);trunks.push([a,b,r])};
 pole(x,.119,z,.248,.048,color,.198,8);
 pole(x,.151,z,.054,.679,color,.048,7);
 pole(x,.789,z,.405,.063,color,.41,12);
 obstacle(x,.398);
 for(const s of [-1,1]){
   const u=x+s*.628;
   box(u,.531,z,.422,.049,.414,color);
   for(const t of [-1,1]){
     box(u+s*.17,.129,z+t*.177,.035,.875,.033,color);
     box(u-s*.168,.129,z+t*.179,.036,.414,.032,color)
   }
   for(let j=0;j<3;j++)box(u+s*.177,.719+j*.112,z,.037,.064,.404,color);
   obstacle(u,.236)
 }
 if(!shade)return;
 pole(x,.83,z,.029,1.806,0x8a7661,.026,8);
 const panel=(i,d,k=0)=>{
   const a=PI*i/5;
   return xyz(x+d*cos(a),2.579-d*.318-k,z+d*sin(a))
 };
 for(let i=0;i<10;i++){
   const tint=i%2?0x9cc5d1:0xb3d5dd;
   quad(panel(i,1.089),panel(i+1,1.089),panel(i+1,.12),panel(i,.12),tint);
   quad(panel(i,1.089),panel(i+1,1.089),panel(i+1,1.087,.147),panel(i,1.087,.147),tint);
   quad(panel(i,.286),panel(i+1,.286),panel(i+1,0,-.081),panel(i,0,-.081),0xaed0d7)
 }
 pole(x,2.589,z,.069,.138,white,.047,8)
}

function greekCafe(g){
 const {at,xyz,box,wall,quad,stroke,building,sash,display,entry,awning,solids,
        text,addShop,pole,trunks}=g;
 const a=442.13,b=458.23,x=(a+b)/2,m=452.69,z=-14.242,brown=0x5c3828;
 building(a,b,z,26.381,3.699,0xf6e4cb,{key:'stucco',base:3.177,frontLevel:true});
 g.level(x,z,()=>{
   box(x,3.568,.019,b-a+.074,.172,.342,white);
   // Five windows set behind the single-storey storefront. The last three
   // sit under a cross gable with a small tripartite attic window.
   at(0,-18.021);
   const l=444.212,r=457.873,h=(l+r)/2,peak=453.671;
   box(h,3.697,-6.316,r-l,2.623,12.632,0xf6e9cf,'stucco',2.232);
   for(let j=0;j<17;j++)wall(h,3.748+j*.146,.027,r-l,.011,0xc6b69f);
   for(let i=-2;i<=2;i++)sash(h+i*2.596,3.994,1.008,1.854,{frame:white,rows:4,cols:2,sill:white,lintel:white});
   box(h,6.134,.099,r-l,.216,.384,white);
   g.pitched(l,r,6.332,8.812,12.632,slate,{ridge:-8.914,over:.121});
   quad(xyz(peak-4.072,6.294,.037),xyz(peak+4.072,6.294,.037),
        xyz(peak,8.729,.037),xyz(peak,8.729,.037),0xf7ecdb);
   for(let i=-1;i<=1;i++)sash(peak+i*.879,6.706,i?.629:.938,i?.899:1.131,
                                      {z:.049,rows:2,cols:1,frame:white,sill:white});
   for(const s of [-1,1]){
     const u=peak+s*4.271;
     quad(xyz(u,6.221,.293),xyz(peak,8.761,.293),xyz(peak,8.761,-8.998),xyz(u,6.221,-8.998),slate);
     stroke(u,6.217,peak,8.789,.297,.168,white)
   }
 });
 // Dark vacant western shop, bakery awning and outdoor seating in June.
 at(0,z);
 const dark=0x383532;
 display(a+.147,446.291,3.253,dark,{glass:'vacant',bottom:.461,panes:3,tint:0x8c8f8b,rail:2.561});
 display(448.582,m-.166,3.253,dark,{glass:'vacant',bottom:.461,panes:3,tint:0x90928d,rail:2.561});
 entry(447.439,2.264,3.204,dark,{glass:'vacant',doors:2,z:-.594,flare:.217});
 box(444.283,1.258,.176,1.746,.957,.06,white);
 wall(444.291,1.979,.221,1.693,.189,0x2e4657);
 text('FOR RENT',444.283,1.453,.235,1.55,.39,0x293c4b);
 box((a+m)/2,3.097,.065,m-a,.41,.298,0xbba585);
 for(const u of [a+.071,m,b-.102])box(u,.091,.031,.183,3.388,.247,0xefe5cc);
 display(m+.136,456.375,3.191,brown,{bottom:.678,panes:2,glass:'bakery'});
 entry(457.216,1.497,3.143,brown,{glass:'espresso',z:-.391,flare:.19,panel:.513});
 box((m+b)/2,3.169,.081,b-m,.487,.274,0x745343);
 awning(455.469,5.373,2.513,brown,{rise:.898,reach:1.711,valance:.371});
 text('ELLINIKON',455.462,2.543,1.753,3.268,.34,white,'600 92px Georgia');
 addShop('Ellinikon Espresso Bar Bakery','200 Nassau St · former tenant',m,b);
 terrace(g,454.038,1.185,white);
 terrace(g,455.448,3.087,white);
 // Striped cylinder on a short bracket. The exact flag motifs are hidden
 // in the approach view. Blue and white streamers indicate their scale.
 const u=452.78;
 for(const y of [1.313,2.286]){
   box(u,y,.346,.067,.092,.677,brown);
   pole(u,y-.048,.629,.112,.164,0x9e865e,.121,10)
 }
 pole(u,1.374,.629,.092,.881,white,.092,12);
 for(let j=0;j<24;j++)for(const s of [-1,1]){
   const p=(k,h)=>xyz(u+.094*cos(PI*k/6+s*PI/2),1.386+.032*k+h,.629+.094*sin(PI*k/6+s*PI/2));
   quad(p(j,0),p(j+1,0),p(j+1,.095),p(j,.095),s===1?0xb83432:0x577f9c)
 }
 trunks.push([u,z+.629,.121]);
 pole(457.929,.137,1.234,.026,2.373,0x7e715d,.022,7);
 for(let j=0;j<7;j++)for(let i=0;i<4;i++){
   const p=(k,h)=>xyz(457.929+.223*k,1.819+.085*h-.037*k,1.234+.12*sin(1.331*k));
   quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),j%2?white:0x2a6c9e)
 }
 trunks.push([457.929,z+1.234,.079]);
 at()
}

// The east wall of the corner building follows Moore's alignment, losing
// roughly 1.75 meters in X by the end of the low rear wing. The continuous
// portico turns around the corner in front of this wall.
function mooreCorner(g){
 const {at,xyz,box,wall,quad,floor,pole,building,display,entry,sash,awning,
        cornice,stroke,pot,plant,solids,trunks,text,addShop}=g;
 const a=458.23,m=467.24,b=481.559,z=-12.365,turn=PI/2+.05896;
 const peach=0xe6b899,brick=0xe7b89f,cloth=0x59665d,brown=0x4e372d;
 const w=b-m;
 g.pave(a,b,z-.875,'masonry',0xc79177);
 building(a,480.925,z,10.653,7.093,peach,{key:'stucco',base:3.491,paving:false,frontLevel:true});
 // Flat shop additions to the north and west.
 at();
 for(const [l,n,r,s,h] of [[457.846,-31.43,480.253,-23.018,4.528],[467.177,-41.492,479.826,-31.43,4.594]]){
   g.level(479.331,-32.04,()=>box((l+r)/2,0,(n+s)/2,r-l,h,s-n,white,'stucco',2.162));
   solids.push([l,n,r,s])
 }
 at(0,z);
 const sill=(a+480.925)/2,mansard=0x686965;
 g.level(sill,z,()=>{
   box((a+m)/2,3.503,.022,m-a,3.471,.122,0xf0e7d7,'stucco',2.284);
   for(let j=0;j<3;j++)sash(a+1.651+j*2.856,4.071,1.218,2.038,{z:.092,rows:4,cols:2,frame:white,shutters:ink});
   cornice(a,m,6.814,white,.365,19);
   for(let j=0;j<22;j++)wall((m+b)/2,3.624+.139*j,.026,w,.011,0xb38a76);
   for(let j=0;j<6;j++)sash(m+1.226+j*2.36,4.059,.988,1.963,{frame:white,rows:6,cols:3,shutters:ink});
   cornice(m,b,6.857,0xf4dfc8,.51,33);
   box((m+b)/2,6.621,.165,w,.263,.373,0x96755c);
   for(let j=0;j<24;j++)box(m+.271+.603*j,6.452,.184,.151,.399,.289,0xf3dec5);
   // Wrap the steep shingled mansard and corbelled eave around Moore.

   const eaves=[[m-.157,7.136,z+.311],[b+.316,7.136,z+.311],[b-.316,7.136,z-10.741],[m-.157,7.136,z-10.741]];
   const top=[[m+1.098,10.782,z-1.122],[b-1.124,10.782,z-1.122],[b-1.643,10.782,z-9.192],[m+1.098,10.782,z-9.192]];
   for(let j=0;j<4;j++){
     const k=(j+1)%4;
     quad(eaves[j],eaves[k],top[k],top[j],mansard,'masonry',j%2?4.882:6.872,1.843)
   }
   quad(...top,0x716c62);
 });
 function dormer(u,n){
   const half=n===2?1.192:.704,tint=0xeeebdf;
   box(u,7.566,-.721,2*half,2.011,1.73,tint,'stucco',2.231);
   for(let j=0;j<n;j++)sash(u+(j+.5-n/2)*.991,7.738,.792,1.484,{z:.153,frame:white,rows:4,cols:2,sill:stone});
   box(u,9.386,.155,half*2+.146,.178,.389,white);
   quad(xyz(u-half,9.535,.182),xyz(u+half,9.535,.182),xyz(u,10.227,.182),xyz(u,10.227,.182),tint);
   for(const s of [-1,1]){
     quad(xyz(u+s*(half+.162),9.49,.295),xyz(u,10.267,.295),xyz(u,10.267,-1.634),xyz(u+s*(half+.162),9.49,-1.634),mansard);
     stroke(u+s*(half+.162),9.482,u,10.293,.314,.135,white)
   }
 }
 g.level(sill,z,()=>{
   for(const [u,n] of [[469.193,2],[472.769,1],[476.142,2],[479.638,1]])dormer(u,n);
 });

 // Florist and apartment entry, followed by the tea parlor. Number 206
 // identifies the entrance. The smaller wording was illegible.
 const forest=0x273c33;
 for(const [u,v] of [[a+.218,462.386],[464.182,469.495]]){
   display(u,v,3.143,forest,{glass:'florist',bottom:.576,rail:2.532,panes:3,tint:0xc4cbbe});
   for(let j=0;j<6;j++){
     const pos=u+(v-u)*(j+.5)/6;
     pole(pos,.665,.166,.139,.314,0xa18b70,.169,7);
     plant(pos,z+.155,1.103,.264,0x7f945c,5);
     for(let k=-1;k<=1;k++)wall(pos+.13*k,1.199+.073*sin(j+3*k),.306,.103,.094,k?0xe3a783:0xc98a86)
   }
 }
 entry(463.269,1.788,3.144,forest,{glass:'florist',z:-.418,flare:.193});
 box(463.988,3.068,.092,11.47,.561,.247,0x445043);
 text('V I B U R N U M',463.836,3.124,.241,4.88,.448,white,'600 92px Georgia');
 addShop('Viburnum Designs',202,a,469.666);
 for(const u of [458.805,461.397,465.216,468.263]){
   pot(u,1.372,.373,{tub:0x746149,foliage:0x718454,flowers:u>465});
   pole(u,.604,1.372,.041,1.38,0x71553e,.033,7);
   plant(u,z+1.372,1.888,.642,0x758d52,11)
 }
 entry(470.718,1.984,3.175,brown,{glass:'tea',z:-.502,flare:.243,panel:.821});
 text('206',470.71,2.681,-.432,.581,.283,white);
 box(470.709,3.117,.078,2.126,.568,.244,brick,'redbrick',2.031);
 for(const u of [a+.122,469.681,471.82,474.145,477.611,b-.196])
   box(u,.101,.078,.309,3.463,.312,brick,'redbrick',2.187);
 entry(472.985,1.96,3.217,brown,{glass:'tea',z:-.409,flare:.204,panel:.824});
 for(const [u,v] of [[474.263,477.46],[477.759,481.213]])
   display(u,v,3.186,brown,{panes:3,rail:2.415,bottom:.756,glass:'tea',plinth:0x954e3a});
 box(476.742,3.133,.075,9.56,.446,.234,brick,'redbrick',2.216);
 awning(476.526,10.12,2.815,cloth,{reach:1.552,rise:.976,valance:.292});
 text('TIPPLE  &  ROSE',476.578,2.849,1.601,4.261,.242,white,'600 92px Georgia');
 addShop('Tipple & Rose',210,471.837,b);
 for(const u of [471.821,474.109,477.828,481.374]){
   box(u,.126,1.416,.112,2.839,.135,forest);
   trunks.push([u,z+1.416,.089])
 }
 terrace(g,475.981,1.583,ink,true);
 terrace(g,479.543,1.583,ink,true);

 // Return sidewalk and low wing. Use shallow overlapping walking boxes
 // along the sloped edge, keeping the building behind separate solids.
 at(b,z,turn);
 g.level(sill,z,()=>box(5.343,0,-.418,10.692,7.091,.849,peach,'stucco',2.344));
 g.level(479.331,-32.04,()=>box(19.955,0,-.461,18.543,4.534,.941,white,'stucco',2.263));
 for(let k=0;k<6;k++){
   const [u,,v]=xyz(4.857*k,0,0);
   solids.push([u-.968,v-4.915,u,v]);
   g.walks?.push([u-.24,v-4.881,u+3.877,v+.124])
 }
 // The walk reaches the edge of Moore's public pavement. Extend the
 // first apron to the back of Nassau's sidewalk for an uninterrupted turn.
 g.walks?.push([b-.071,z-.032,485.302,-9.327]);
 quad([b,.105,-9.529],[485.359,.105,-9.529],xyz(29.311,.105,3.801),xyz(29.311,.105,-.221),
      0xc79177,'masonry',1.824,14.548);
 g.level(sill,z,()=>{
   for(let i=0;i<4;i++)sash(1.371+i*2.625,4.029,1.053,1.991,{frame:white,rows:6,cols:3,shutters:ink});
   cornice(0,10.736,6.857,white,.509,24);
   dormer(2.328,2);dormer(5.537,1);dormer(8.464,1);
 });
 for(let j=0;j<3;j++){
   const u=.341+3.44*j;
   display(u,u+3.029,3.131,brown,{glass:'tea',z:.157,bottom:.751,rail:2.423,panes:3,plinth:0x8d4a38});
   box(u-.212,.105,.097,.428,3.418,.337,brick,'redbrick',2.184)
 }
 awning(4.685,12.324,2.815,cloth,{reach:1.552,rise:.976,valance:.292});
 for(const p of [1.237,5.027,8.617,10.63]){
   const [u,,v]=xyz(p,0,1.417);
   box(p,.121,1.417,.112,2.844,.134,forest);
   trunks.push([u,v,.091])
 }
 terrace(g,3.156,1.963,ink,true);
 for(let j=0;j<5;j++)sash(12.106+j*3.761,1.135,1.577,1.816,{frame:white,rows:3,cols:3,sill:stone});
 g.level(479.331,-32.04,()=>{
   box(19.958,4.153,.091,18.682,.249,.334,0x9c9a86);
   box(19.958,4.389,.09,18.651,.204,.452,white);
 });
 at()
}
