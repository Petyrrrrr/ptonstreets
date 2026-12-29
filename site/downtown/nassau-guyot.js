// The long hall behind Conte's, its stepped frontage and the two
// businesses past the houses facing the park. Projections are checked
// from Witherspoon at the angles listed in the section records.
import {hipped,acorn} from './nassau-john.js';
import {gable,walkup} from './nassau-porches.js';
import {yardTools} from './nassau-yards.js';

const {PI}=Math;
const west=-PI/2,cream=0xe9dfc9,white=0xf7f4ed,iron=0x2a3437;
const ground=0xbdb7aa,bronze=0x583b2d,green=0x284a38,tan=0xe0be92;

export function guyotAvenue(g){
 const level=g.level||((x,z,fn)=>fn());
 level(54.871,-1146.643,()=>contes(g));
 pizzeriaLot(g);
 nextDoor(g);
 level(58.783,-1181.182,()=>tigerGarage(g));
 garageLot(g);
 level(59.339,-1193.496,()=>communications(g));
 // Leave the pots on the sloping forecourt, just outside the left door.
 g.at(59.339,-1193.496,west-.044);
 for(const s of [-1,1])g.pot(-5.031+s*.833,.414,.249,{base:.092,foliage:0x7c8752});
 officeLot(g);
 g.at()
}

function contes(g){
 const {at,xyz,quad,box,body,wall,light}=g;
 const x=69.021,z=-1152.632,a=west-.046,w=17.664,d=26.516;
 const reset=()=>at(x,z,a);
 const stone='Vandeventer rubble';
 // The hall rises toward Guyot. Several roof breaks towards the back
 // are simplified to one narrower, low addition.
 reset();
 body(w,d,4.382,tan,stone,{scale:3.882});
 const profile=[[-w/2-.193,4.351],[6.221,9.166],[w/2+.141,8.09]];
 for(const v of [.068,-d-.087]){
   for(const j of [0,1]){
     const [p,b]=profile[j],[q,t]=profile[j+1];
     quad(xyz(p,4.344,v),xyz(q,4.344,v),xyz(q,t,v),xyz(p,b,v),tan,stone,(q-p)/3.882,1.219)
   }
 }
 for(const j of [0,1]){
   const [p,b]=profile[j],[q,t]=profile[j+1];
   quad(xyz(p,b,.338),xyz(q,t,.338),xyz(q,t,-d-.337),xyz(p,b,-d-.337),
     0x645f5b,'masonry',(q-p)/2.172,d/2.172);
   g.stroke(p,b,q,t,.358,.153,cream)
 }
 // A shaded door and sash of the earlier entrance are visible
 // across the hedge above the freestanding sign.
 wall(-1.824,.127,.112,1.697,2.839,0x362c24);
 light(-1.813,.217,1.128,2.519,9,.139);
 light(-1.757,4.062,1.253,2.03,2,.131);
 for(const j of [-1,1])light(-1.774+j*2.111,.856,1.179,1.826,2,.131);
 g.landmarks.contesOldEntry=xyz(-1.824,2.928,.132);
 for(const s of [-1,1]){
   reset();
   const [u,,v]=xyz(s*w/2,0,-d/2);
   at(u,v,a+s*PI/2);
   if(s>0){
     wall(0,4.321,.016,d,3.897,tan,stone,d/3.884,.972);
     g.windowsInRow(0,d,4.868,1.924,7,2);
     for(const j of [-2,-1,0,1,2])light(j*4.287,1.109,1.96,2.172,2)
   }else g.windowsInRow(0,d,1.737,1.39,6,3);
   box(0,s>0?7.964:4.242,.054,d+.611,.165,.347,cream)
 }
 reset();
 const [u,,v]=xyz(-4.071,0,-d);
 at(u,v,a+PI);
 body(9.872,3.737,4.173,0xbab19f,g.plaster,{z:3.736});
 // Projecting low vestibule. The copper roof returns to each
 // side just above the two casements and central red-brown door.
 const P=54.871,Q=-1146.643,W=5.646,D=14.928;
 at(P,Q,a);
 body(W,D,3.418,tan,stone,{scale:3.912});
 gable(g,W/2,3.391,5.554,D,tan,cream,.089,stone);
 g.landmarks.contesGable=xyz(0,5.554,.294);
 wall(0,.456,.109,W-.146,2.824,cream);
 for(const s of [-1,1]){
   const u=s*1.657;
   wall(u,1.047,.14,1.872,2.046,white);
   g.picture(u,1.136,.169,1.739,1.813,0x9aabaa,'restaurant',2,.52);
   for(const j of [-1,1]){
     wall(u+.296*j,1.136,.187,.045,1.857,white);
     wall(u,2.046+j*.307,.189,1.739,.045,white)
   }
 }
 wall(0,.486,.161,1.222,2.579,0x783c30);
 wall(0,1.599,.207,.971,1.313,0x455453,'lite');
 wall(0,.686,.212,.966,.753,0x61312b);
 box(.493,1.51,.228,.046,.36,.114,0xb5a372,'brass');
 // Classic lantern sconces flanking Conte's vestibule door.
 for(const s of [-1,1]){
   box(s*.72,2.18,.21,.11,.24,.13,iron);
   wall(s*.72,2.22,.28,.06,.14,0xffe4ad)
 }
 const edge=3.013;
 for(const s of [-1,1]){
   const u=s*edge;
   quad(xyz(u,3.228,1.164),xyz(u,3.244,.028),
        xyz(.911*u,3.737,.028),xyz(.911*u,3.737,.028),green)
 }
 quad(xyz(-edge,3.227,1.167),xyz(edge,3.227,1.167),
   xyz(edge*.911,3.736,.028),xyz(-edge*.911,3.736,.028),0x436c54);
 box(0,3.118,1.122,2*edge+.072,.132,.149,green);
 box(0,.081,.713,2.822,.436,1.379,0xc58468,'redbrick',2.093);
 walkup(g,0,.535,1.373,2.821,3,.964,{red:true,rail:iron,tone:0xba795e,tread:0xb59d8a});
 g.addShop("Conte's Pizza and Bar",'339 Witherspoon St',-W/2,W/2,.215);
 g.directory.at(-1).view=[35.548,-1153.096,west-.294,.082];
 for(const s of [-1,1]){
   at(P,Q,a);
   const [x,,z]=xyz(s*W/2,0,-D/2);
   at(x,z,a+s*PI/2);
   g.windowsInRow(0,D,1.227,1.679,s>0?5:3,2,{inset:.924});
   wall(0,3.156,.039,D,.209,cream)
 }
}

function pizzeriaLot(g){
 const {at}=g;
 at();
 const {paving,row}=yardTools(g);
 // Park the cars on the two sides of the approach and keep the
 // sightline to the doors between them.
 paving(43.635,-1154.261,55.111,-1140.074);
 paving(55.111,-1143.338,92.263,-1139.233);
 paving(54.873,-1153.664,69.092,-1149.272);
 paving(69.214,-1171.54,97.836,-1161.17);
 row(47.417,-1142.078,0,[1,-4,5,null],{step:2.821,wheel:false});
 row(49.825,-1151.453,west,[-1,null],{step:2.66,wheel:false});
 row(71.31,-1164.514,0,[null,-1,null,6,4,null,null,-5,null],{wheel:false});
 g.path([[50.67,-1150.078],[50.74,-1143.733],[51.04,-1137.176]],6.574,
   {key:'asphalt',height:.053,color:0xdad3c8,scale:4.892});
 g.path([[43.757,-1146.922],[52.718,-1146.733]],2.371,{height:.093,color:ground});
 g.path([[44.216,-1155.341],[57.674,-1155.049],[69.083,-1154.417]],
    1.781,{height:.076,color:0xd3caba});
 for(let j=0;j<10;j++){
   const x=46.733+j*2.21;
   g.plant(x,-1156.767+.038*j,.796,1.102,0x788c54,6)
 }
 sign(g);
 acorn(g,42.068,-1140.568)
}

function sign(g){
 const {at,xyz,wall,box}=g;
 const panel=g.canvas('Witherspoon pizzeria sign',640,128,c=>{
   c.fillStyle='#221f1d';c.fillRect(3,79,634,48);
   c.font='italic 700 83px Georgia';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
   c.save();c.translate(320,47);c.scale(1.284,1);
   c.strokeStyle='#203028';c.lineWidth=9.5;c.strokeText("Conte's",0,0);
   c.strokeStyle='#f3eee2';c.lineWidth=5.46;c.strokeText("Conte's",0,0);
   c.fillStyle='#2e684d';c.fillText("Conte's",0,0);c.restore();
   c.fillStyle='#ef624a';c.font='700 33px Arial';
   c.fillText('PIZZERIA',98,104,178);
   c.fillText('PARKING IN REAR',411,104,299);
   c.fillRect(549,100,55,6);
   c.beginPath();c.moveTo(596,91);c.lineTo(619,103);c.lineTo(596,115);c.fill()
 },'cutout');
 const w=4.857,y=3.211;
 at(53.937,-1155.572,west-.031);
 for(const s of [-1,1])box(1.609*s,.052,-.079,.133,y-.007,.138,white);
 box(0,y,-.036,w,.301,.139,0x262522);
 wall(0,y-.034,.051,w,.919,0xffffff,panel);
 g.landmarks.contesSignLeft=xyz(-w/2,y+.312,.051);
 g.landmarks.contesSignRight=xyz(w/2,y,.051);
 at()
}

function nextDoor(g){
 hipped(g,52.142,-1167.123,west-.008,8.594,13.042,6.666,9.264,0xf0dbb6,[0]);
 const {box,wall,light}=g,deck=.587;
 for(const i of [-1,0,1]){
   const t=i*2.885;
   light(t,4.064,1.169,1.841,2,.054,0x384337);
   if(i)light(t,1.149,1.151,1.842,2,.054,0x384337)
 }
 light(0,deck,1.234,2.36,7);
 box(0,.048,.903,8.461,deck-.022,1.963,ground);
 box(0,3.173,.98,8.894,.17,2.194,cream);
 g.roof(0,.911,8.778,2.027,3.326,.458,0x67615d);
 for(const s of [-1,1]){
   for(const x of [s*1.129,s*4.057])box(x,deck,1.704,.169,2.623,.178,white);
   for(const y of [.786,1.47])wall(2.585*s,y,1.744,3.012,.071,white);
   for(let i=0;i<16;i++)wall(s*(1.28+i*.169),.823,1.741,.047,.695,white)
 }
 walkup(g,0,deck,1.791,2.107,3,1.036,{landing:5.694});
 g.at()
}

// Two changes of height are apparent behind the high parapet.
// The white awnings are over pedestrian doors at the north end.
function tigerGarage(g){
 const {at,xyz,body,box,wall,light}=g;
 const x=58.783,z=-1181.182,a=west-.037,w=12.307;
 at(x,z,a);
 body(w,8.056,8.569,white,g.paleBrick);
 body(w,4.033,7.361,cream,g.paleBrick,{z:-8.056});
 body(w,4.029,5.274,cream,g.paleBrick,{z:-12.089});
 box(0,8.472,-4.038,w+.168,.176,8.39,cream);
 box(0,7.212,-9.975,w+.066,.184,4.309,ground);
 box(0,5.084,-14.061,w+.116,.187,4.258,ground);
 wall(0,.076,.012,w,.816,0x9e9d96);
 box(0,4.88,.06,w+.12,.14,.18,cream);
 for(const u of [-5.041,-3.357,-.994,.097,2.841,4.611]){
   wall(u,5.242,.029,1.079,1.923,0x867d73);
   light(u,5.298,1.018,1.848,2,.064);
   box(u,5.19,.08,1.22,.1,.18,cream);
   box(u,7.17,.06,1.22,.12,.15,0xc6b9a2)
 }
 // Main rolling door with four vertical lights and a round clock above.
 const d=-.631;
 wall(d,.147,.067,2.647,3.688,0x96938b);
 wall(d,.179,.097,2.422,3.578,white);
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
   const u=d+(j-1.5)*.563;
   wall(u,1.184+i*.488,.131,.481,.419,0x505d60,'lite')
 }
 for(const y of [.498,.817])wall(d,y,.129,2.271,.041,ground);
 const clock=g.canvas('Tiger Garage clock',144,144,c=>{
   c.translate(72,72);
   for(const [r,tone] of [[71,'#4a4440'],[67,'#c5c2b6'],[64,'#e8e4d7']]){
     c.fillStyle=tone;c.beginPath();c.arc(0,0,r,0,2*PI);c.fill()
   }
   c.fillStyle='#373636';
   for(let j=0;j<12;j++){
     c.rotate(PI/6);c.fillRect(-2.19,-60,4.38,11.7)
   }
   c.lineWidth=5.9;c.strokeStyle='#312e2e';c.beginPath();
   c.moveTo(-29,-16);c.lineTo(0,0);c.lineTo(33,-36);c.stroke()
 },'cutout');
 wall(d,3.907,.179,.879,.879,white,clock);
 g.landmarks.tigerClock=xyz(d,4.348,.179);
 for(const u of [-4.983,-3.324]){
   wall(u,.218,.087,1.414,2.886,ground);
   light(u,.228,1.217,2.671,11,.114);
   g.awning(u,1.534,2.986,white,{reach:.801,rise:.459,valance:.158})
 }
 g.text('343',-5.033,3.669,.11,.944,.356,iron);
 const bay=3.472;
 wall(bay,.098,.071,3.284,3.901,0x837766);
 wall(bay,.126,.083,3.101,3.691,0x24292b);
 g.picture(bay,.252,.102,2.971,3.186,0x748082,'glazing',0,.567);
 for(let i=0;i<4;i++)wall(bay,3.461+i*.092,.121,3.011,.073,0xb0aca2);
 wall(bay,4.167,.103,2.513,.533,0xe4ad71);
 g.text('Tiger Garage',bay,4.214,.138,2.266,.432,0x48372f,'700 94px Georgia');
 for(const s of [-1,1]){
   box(bay+s*.78,4.78,.28,.04,.04,.38,iron);
   g.pole(bay+s*.78,4.66,.44,.11,.09,iron,.03,8);
   g.pole(bay+s*.78,4.63,.44,.065,.028,0xffe4ad,.065,6)
 }
 g.landmarks.tigerNorth=xyz(-w/2,8.569,.053);
 g.landmarks.tigerSouth=xyz(w/2,8.569,.053);
 g.landmarks.tigerGarage=xyz(bay,4.414,.138);
 g.addShop('Tiger Garage','343 Witherspoon St',-6.083,6.083,.175);
 g.directory.at(-1).view=[37.261,-1181.581,west,.112];
 const [p,,q]=xyz(w/2,0,-4.034);
 at(p,q,a+PI/2);
 for(const y of [1.312,5.083])g.windowsInRow(0,8.031,y,1.632,3,3);
}

function garageLot(g){
 const {at}=g;
 at();
 const {paving,row}=yardTools(g);
 paving(44.891,-1187.72,59.251,-1174.346);
 paving(59.211,-1174.346,100.461,-1172.187);
 paving(74.967,-1186.254,100.461,-1174.346);
 // Leave the center line of the shared approach free.
 row(81.493,-1182.634,PI,[1,-5,null],{wheel:false});
 row(95.436,-1182.584,PI,[4,null,2,null],{wheel:false});
 at()
}

function communications(g){
 const {at,xyz,body,box,wall,light,text}=g;
 const w=12.274,x=59.339,z=-1193.496,a=west-.044,beige=0xdcc9a7;
 at(x,z,a);
 body(w,15.879,7.436,beige,g.paleBrick);
 body(11.915,8.176,4.513,beige,g.paleBrick,{z:-15.879});
 const [u,,v]=xyz(-1.891,0,-24.055);
 at(u,v,a);
 body(15.49,15.878,5.024,beige,g.paleBrick);
 box(0,4.972,-7.923,15.611,.173,15.994,0xb0ab9e);
 at(x,z,a);
 box(0,7.377,-7.945,w+.143,.141,16.064,0xb9a789);
 box(0,4.431,-19.953,12.032,.142,8.383,0xb0ab9e);

 wall(0,.084,.043,w,.499,0xa4947f);
 box(0,7.14,.08,w+.22,.16,.24,cream);
 for(const u of [-4.92,-.591,1.253,4.067]){
   light(u,4.823,1.092,1.887,3);
   box(u,4.75,.09,1.24,.1,.18,cream);
   box(u,6.73,.07,1.24,.12,.15,0xc6b497)
 }
 wall(-5.031,0,.066,1.087,2.344,0x998568);
 wall(-5.031,.179,.082,.953,2.119,0x5c584f);
 box(-4.72,1.06,.11,.045,.28,.06,0xc4a468,'brass');
 for(const u of [-2.9,-1.1,.7]){
   box(u,4.55,.24,.04,.04,.34,bronze);
   g.pole(u,4.44,.38,.1,.08,bronze,.03,8);
   g.pole(u,4.41,.38,.06,.025,0xffe4ad,.06,6)
 }

 for(const [u,width,count,h] of [[-.392,2.788,3,2.694],[3.972,1.916,2,3.049]]){
   wall(u,.151,.072,width,h-.116,bronze);
   for(let i=0;i<count;i++){
     const t=width/count;
     g.picture(u+(i+.5-count/2)*t,.328,.091,t-.087,h-.395,0x85918f,'office',i,.593)
   }
   wall(u,2.217,.127,width,.066,bronze)
 }
 text('ProCommunications',-1.116,3.872,.107,5.056,.664,bronze,'600 94px Georgia');
 text('345',-3.538,3.282,.112,.535,.302,bronze);
 g.landmarks.proLetters=xyz(-1.116,4.179,.109);
 g.landmarks.proNorth=xyz(-w/2,7.431,.113);
 g.landmarks.proSouth=xyz(w/2,7.431,.113);
 const [p,,q]=xyz(-w/2,0,-7.948);
 at(p,q,a-PI/2);
 for(const y of [1.163,4.752])g.windowsInRow(0,15.829,y,1.643,4,3);
}

function officeLot(g){
 const {at}=g;
 at();
 const {paving,row}=yardTools(g);
 paving(45.332,-1201.183,59.512,-1187.72);
 row(49.793,-1198.312,west,[null,5,-6,null],{step:2.692,wheel:false});
 g.path([[45.219,-1199.031],[59.374,-1198.542]],1.931,
   {height:.082,color:0xd1c5b1});
 at()
}
