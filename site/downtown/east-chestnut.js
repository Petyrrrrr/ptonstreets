// North side of Nassau from Moran Avenue to the opening before Ivy Inn.
// Building and lot sources, business references and visual estimates are in
// evidence/NASSAU-EAST.md and evidence/sections/chestnut.json.
import {plaster} from './east-finishes.js';
const {PI,cos,sin}=Math;
const chalk=0xefece0, black=0x222224, graphite=0x353636;

export function chestnut(h,e){
 moran(h,e);
 pharmacy(h,e);
 salon(h,e);
 terrace(h,e);
 violins(h,e);
 sandwich(h,e);
 teaAndBurgers(h,e);
 h.at();
}

function moran(h,e){
 const {at,box,pole,roof,plant,shadow}=h;
 const {turf,apron,hedge,shell,sash,face,door,light,stair}=e;
 // 230. The hedge and path are at the property edge. The brick building is
 // considerably farther back than its retail neighbor.
 turf(631.94,650.33);
 e.paving([641.216,.134,-9.55],[643.353,.134,-9.55],[643.123,.134,-20.492],[641.012,.134,-20.492],0xe2d9c9,'concrete',1.16,6.1);
 apron(649.75,653.15,-40,-9.55,0xa39e99,'asphalt',.11);
 hedge(632.25,641.277,-10.25,1.334,1.05);
 hedge(643.29,649.13,-10.25,1.334,1.05);
 hedge(634.88,639.35,-18.68,1.14,1.22);
 hedge(644.5,648.71,-18.68,1.14,1.22);
 for(const x of [648.86,649.18]){
  for(let j=0;j<4;j++)plant(x,-18.44,1.14+j*.97,1.7-j*.23,0x88a274,8);
 }
 at();
 shadow(642,.15,-19.55,15.6,4.8);
 h.level(642.084,-16.483,()=>{
  const honey=0xffdfbd;
  const lintel=(x,y,w)=>{
   const count=2*Math.round(w*2.47)+1;
   const p=(i,t)=>{
    const q=2*i/count-1;
    return [x+q*(w*.5+t*.048),y+.147*(1-q*q)+t*.21,.103];
   };
   for(let j=0;j<count;j++)e.face(p(j,0),p(j+.956,0),p(j+.956,1),p(j,1),
    j%4===0?0xb59367:j%3===0?0xb29a79:0xc2a17b);
  };
  shell(635.03,649.14,-20.4,12.92,8.07,honey,e.buff,0,2.421);
  const cream=0xf2ece2, frame=0x353934;
  box(0,7.78,-6.46,14.47,.26,13.47,frame);
  box(0,8,-6.46,14.64,.11,13.55,0x333431);
  roof(0,-6.46,14.23,13.12,8.08,3.99,0x57564e);
  box(5.567,7.8,-2.1,.756,4.558,.921,honey,e.buff,2.403);
  box(5.567,12.296,-2.1,.853,.22,1.106,0xb99b73);
  box(5.567,12.51,-2.1,.892,.128,1.168,0x837764);
  // The survey shows two short high strips above the eave, with a dip
  // in the middle. The dark top edges appear as one from the crossing.
  const hood=x=>{
   box(x,8.216,-2.477,2.41,2.188,3.371,0x606765);
   box(x,10.334,-2.433,2.634,.198,3.63,frame);
   for(const s of [-1,1]){
    sash(x+s*.532,8.803,.951,1.335,frame,-.781,2,3,0x465256);
    face([x+s*1.336,10.509,-.619],[x+s*1.336,10.509,-4.316],
     [x,10.889,-4.316],[x,10.889,-1.736],0x515451);
   }
   face([x-1.336,10.509,-.619],[x+1.336,10.509,-.619],[x,10.889,-1.736],[x,10.889,-1.736],0x4a4e4a);
  };
  for(const x of [-2.372,2.372])hood(x);
  for(const x of [-4.39,4.39]){
   for(const y of [1.72,5.16]){
    for(const offset of [-.677,.677])sash(x+offset,y,1.19,1.74,frame,0,3,4,0x445258);
    lintel(x,y+1.82,2.902);
   }
  }
  sash(0,5.11,1.08,1.86,frame,0,2,4,0x485053);
  lintel(0,7.036,1.344);
  // A short central porch, supported on double columns.
  box(0,-.159,.98,5.48,1.264,2.18,0xb9ac99,'concrete',1.9);
  stair(0,3.88,.132,6,3.74,.304,.163);
  for(const s of [-1,1]){
   door(s*.534,1.12,.035,1.014,2.63,0x3d322b,'glazing',.66);
   light(s*1.44,2.71,.19,frame);
   for(const x of [1.83,2.38]){
    pole(s*x,1.115,1.62,.167,3.12,cream,.139);
    box(s*x,1.1,1.62,.42,.23,.42,cream);
    box(s*x,4.01,1.62,.47,.22,.47,cream);
   }
  }
  box(0,4.17,1,5.73,.28,2.36,frame);
  box(0,4.44,1,5.98,.13,2.51,0x343839);
  at(635.03,-26.86,-PI/2);
  hood(.151);
  for(const x of [-4.57,-1.54,1.54,4.57])for(const y of [1.78,5.18]){
   if(x>1&&y<2)continue; // the curved bay occupies this stretch
   sash(x,y,1.23,1.66,frame,0,2,3);
   lintel(x,y+1.741,1.486);
  }
  at(649.134,-26.86,PI/2);
  hood(-.151);
  for(const x of [-4.562,-1.52,1.515,4.552])for(const y of [1.774,5.191])e.rearSash(x,y,1.212,1.586,frame,.021,2,3,0x596868);
  at(642.085,-33.319,PI);
  for(const x of [-4.783,-1.748,1.726,4.764])for(const y of [1.803,5.217])e.rearSash(x,y,1.267,1.572,frame,.019,2,3,0x627075);
  at();
 });
 // The bowed gate sits at the pavement edge. Its center is a little
 // east of the axis of the porch, where the walk turns into the lawn.
 at(642.286,-10.246);
 for(const s of [-1,1]){
  const z=.034*s;
  box(s*.943,.113,0,.084,1.217,.087,graphite);
  box(s*.943,1.324,0,.113,.073,.113,black);
  box(s*.457,.235,z,.912,.048,.053,black);
  const p=(i,y)=>[s*(.024+i*.109),.948+.237*(i/8)**2+y,z+.028];
  for(let i=0;i<=8;i++){
   const [x,y]=p(i,0);
   box(x,.176,z,i?.019:.038,y-.091,.034,graphite);
   if(i)face(p(i-1,0),p(i,0),p(i,.045),p(i-1,.045),black);
  }
 }
 at();
}

function pharmacy(h,e){
 const {at,wall,box}=h;
 const {apron,shell,display,door,oldSash,legend,visit,face}=e;
 apron(652.66,665.74,-10.8);
 // The two shops share five tall upstairs windows and two white pediments.
 h.level(659.752,-10.256,()=>{
  shell(652.87,665.59,-10.33,17.66,6.92,0xf4e1d5,'redbrick',3.13);
  // The masonry between recessed frames is visible in the narrow
  // spaces between the white jambs and the outer brick piers.
  wall(0,-.144,-.392,12.586,3.321,0xb79786,'redbrick',5.849,1.547);
  box(0,6.91,-8.83,12.81,.091,17.76,0xa89e8c);
  box(0,6.68,.08,12.88,.14,.26,chalk);
  for(const x of [-4.94,-2.45,0,2.45,4.94]){
   oldSash(x,4.07,1.37,1.91,.005,0xfffff7);
   box(x,3.98,.08,1.52,.1,.18,chalk);
   box(x,6.01,.06,1.52,.13,.14,0xddd3c1);
  }
  for(const x of [-6.17,-.42,1.34,6.15])box(x,.02,0,.31,3.12,.29,0xf4e1d5,'redbrick',2.3);
  // West window with a recessed right-hand entry.
  display(-4.16,.131,.032,3.77,2.51,chalk,0,3,.48);
  door(-1.45,.195,-.28,1.22,2.445,0x403c35,'glazing',.8);
  for(const x of [-2.197,-.757])box(x,.125,-.11,.157,2.56,.53,chalk);
  box(-3.51,2.63,.056,5.38,.49,.298,chalk);
  legend('Santé  Integrative  Pharmacy',-3.51,2.675,.213,5.13,.382,'#353630','#fff1d5','500');
  // Gooseneck sign lamps above Santé Pharmacy and Varsity Liquors fascias.
  for(const x of [-5.1,-3.51,-1.9,2.05,3.95]){
   box(x,3.26,.34,.04,.04,.46,graphite);
   h.pole(x,3.12,.54,.12,.1,graphite,.035,8);
   h.pole(x,3.09,.54,.075,.028,0xffe4ad,.075,6);
  }
  // Liquor store with a separate central upstairs entrance.
  for(const x of [.44,5.32]){
   door(x,.187,-.156,1.05,2.395,0x403933,'glazing',.74);
   for(const s of [-1,1])box(x+s*.595,.14,.033,.15,2.62,.35,chalk);
   box(x,2.61,.055,1.48,.507,.33,chalk);
   face([x-.84,3.08,.237],[x+.84,3.08,.237],[x,3.67,.237],[x,3.67,.237],chalk);
  }
  legend('234',.44,2.72,.232,.62,.28,'#eeeada','#38342e','500');
  display(2.997,.132,.049,3.11,2.475,chalk,1,3,.48);
  box(2.997,2.61,.082,3.28,.47,.22,chalk);
  legend('VARSITY  LIQUORS',2.997,2.633,.2,3.21,.407,'#e4e4d8','#243227','700','Arial');
  visit('Santé Integrative Pharmacy','234',655.73,-10.29,5.17,[662.225,-1.894,.626,.121]);
  visit('Varsity Liquors','234',662.58,-10.28,4.52);
  at(652.87,-19.16,-PI/2);
  // The street-facing brick turns a short way into a white service wall.
  box(-2.079,-.164,.003,13.353,6.957,.064,0xf3f2ed,plaster,2.6);
  e.sash(6.826,4.204,1.054,1.692,0xfcf9eb,.026,2,3);
  display(6.635,.136,.195,3.141,2.45,chalk,0,2,.423);
  box(6.635,2.572,.169,3.283,.481,.14,chalk);
  for(const x of [-7.042,-3.823,-.669,2.603])for(const [y,t] of [[1.688,1.124],[4.262,1.288]]){
   wall(x,y-.052,.063,2.359,t+.118,0x9e9b90);
   wall(x,y,.076,2.266,t,0x40484b,'lite');
   wall(x,y,.098,.051,t,black);
   box(x,y-.083,.079,2.441,.079,.107,chalk);
  }
 });
 h.level(663.525,-34.135,()=>shell(659.27,667.78,-27.94,19.8,6.56,0xddd8ce));
 for(let j=0;j<7;j++){
  const z=-17.331-j*.725;
  h.plant(652.535,z,.63,.51,0x789153,6);
  h.plant(652.643,z,1.278+.185*sin(2*j),.517,0x789352,6);
 }
}

// The green side opening at 236 has a closed lower panel. Its small
// rectangular light and three horizontal bars fit inside the brick arch.
function chestnutSideDoor(h,e){
 const {box,wall}=h;
 const {face}=e;
 const x=-.793,r=.49,head=2.571,leaf=-.069,green=0x286353;
 // One shallow stone sill sits in the reveal. The pavement slopes across it.
 box(x,.043,-.036,r*2,.334,.176,0xb7a991,'concrete',.86);
 wall(x,.372,leaf,r*2,head-.371,green);
 wall(x,.379,leaf+.005,.969,.108,0x245948);
 wall(x,.485,leaf+.011,.972,.015,0x3d7462);
 wall(x,head-.104,leaf+.006,.975,.018,0x143f35);
 const point=(a,radius,v)=>[x+radius*cos(a),head+radius*sin(a),v];
 const count=23;
 for(let i=0;i<count;i++){
  const a=PI*i/count,b=PI*(i+1)/count;
  const p=point(a,r,.035),q=point(b,r,.035);
  face([x,head,leaf],point(a,r,leaf),point(b,r,leaf),[x,head,leaf],green);
  face(point(a,r,leaf),p,q,point(b,r,leaf),0x8c704d);
  // Close the brick spandrels up to the second storey. Each wedge is
  // slightly proud of the mortar and covers the joint beside the reveal.
  // Use wall coordinates at all four corners so the brick courses stay
  // horizontal as the lower edge turns through the arch.
  const u=t=>(t[0]+4.05)/2.1,v=t=>(t[1]+.155)/2.1,top=3.34;
  h.quad(h.xyz(...q),h.xyz(...p),h.xyz(p[0],top,.035),h.xyz(q[0],top,.035),
    0xfff3db,e.buff,1,1,.85,[u(q),v(q),u(p),v(p),u(p),3.495/2.1,u(q),3.495/2.1]);
  const s=a+.006,t=b-.006;
  face(point(s,r,.049),point(s,r+.112,.049),point(t,r+.112,.049),point(t,r,.049),
    [0xc8a475,0xccaa80,0xc29d70,0xd2b387][i%4]);
 }
 wall(x,head-.019,leaf+.012,.654,.387,0x14352f);
 wall(x,head+.002,leaf+.018,.618,.342,0x555f60,'lite',.618,.342,.5);
 for(const sign of [-1,1])wall(x+sign*.214,head+.005,leaf+.023,.035,.339,0x938f84);
 for(const offset of [.078,.164,.25])box(x,head+offset,leaf+.042,.621,.012,.014,0xbfbdb0);
}

function salon(h,e){
 const {at,box,wall,solids}=h;
 const {apron,display,door,arc,sash,legend,gable,dormer,visit,planter}=e;
 const left=665.59,right=678.26,front=-9.96,mid=(left+right)*.5,w=right-left;
 const tan=0xfff3db;
 apron(left,678.361,-25.281);
 // The service strip opens toward the back as Chestnut bends east.
 e.paving([678.361,.136,-11.57],[678.369,.136,-11.57],[680.174,.136,-25.281],[678.361,.136,-25.281],0xf6ede1,'concrete',.945,7.791);
 h.level(677.393,-10.844,()=>{
  at(mid,front);
  // The gable faces Nassau. Both dormers are on the buff brick side.
  box(0,3.34,-7.65,w,3.62,15.3,tan,e.buff,2.1);
  solids.push([left,front-15.3,right,front]);
  box(0,-.148,-14.8,w,3.488,.94,tan,e.buff,2.1);
  gable(0,0,w,15.3,6.96,3.86,tan,e.buff,0x43413d,chalk,.237);
  box(0,6.78,-7.65,w+.281,.192,15.6,chalk);
  sash(0,7.97,.76,1.29,chalk,0,2,2);
  for(const x of [-5.15,-2.65,-1.58,1.22,2.24,4.73]){
   sash(x,4.4,.853,1.46,chalk,0,1,2);
   box(x,4.31,.07,1.02,.09,.15,chalk);
   box(x,5.88,.05,1.02,.1,.12,0xdfd5be);
  }
  // Keep the blind arch between the two windows. The upper corner is square.
  for(const x of [-6.16,-.362,1.057,4.52])box(x,.02,-.035,.344,3.32,.27,tan,e.buff,2.1);
  display(-3.226,.124,-.083,5.321,2.68,chalk,2,3,.412,tan);
  box(-3.216,2.78,.017,5.512,.59,.31,0xf1efe2);
  door(.333,.22,-.122,1.056,2.201,chalk,'lite',.535);
  wall(.333,2.405,-.119,1.142,.933,tan,e.buff,.522,.435);
  arc(.333,2.405,-.101,.541,.075,chalk);
  display(2.771,.128,.013,3.156,2.412,chalk,2,1,.425,tan);
  box(3.718,2.515,.058,5.391,.777,.334,0xeeede5);
  legend('T H E O S',3.442,2.693,.237,2.3,.401,'#eeeae0','#242b2a','700','Arial');
  for(const x of [2.5,4.4]){
   box(x,3.36,.36,.04,.04,.44,graphite);
   h.pole(x,3.22,.56,.11,.09,graphite,.03,8);
   h.pole(x,3.19,.56,.07,.025,0xffe4ad,.07,6);
  }
  box(0,3.287,.092,w+.27,.131,.513,chalk);
  box(0,3.407,.091,w+.39,.085,.59,0xd8d2bd);
  at(right,front-7.65,PI/2);
  // Both dormers belong above the brick. The arch aligns with the
  // northern window pair, before the taller porch gable.
  box(-2.6665,-.155,-.079,2.767,3.495,.228,tan,e.buff,2.1);
  box(3.678,-.155,-.079,7.962,3.495,.228,tan,e.buff,2.1);
  for(const x of [-5.824,-3.846,-2.925,-1.265,-.321])sash(x,4.37,.782,1.49,chalk,0);
  for(const x of [-3.3855,-.793])box(x,4.231,.091,1.934,.094,.237,0xb59f81);
  for(const x of [-4.693,-.793])dormer(x,-1.129,7.093,2.443,1.817,.604,0xf6eccf);
  chestnutSideDoor(h,e);
  box(1.755,.115,.089,.137,6.668,.109,0xe8e2d8);
  display(-5.029,.135,-.041,1.963,2.39,chalk,2,1,.581,tan);
  wall(-5.029,-.141,.011,1.963,.815,tan,e.buff,1.963/2.1,.815/2.1,.85);
  box(-5.795,2.523,.071,3.823,.775,.316,0xedece6);
  legend('T H E O S',-5.843,2.697,.24,2.12,.421,'#eeeae0','#242b2a','700','Arial');
  // The white fascia stops at the salon display. The brick continues
  // unbroken above the arched side opening.
  box(-5.795,3.293,.092,3.864,.125,.51,chalk);
  box(-5.795,3.409,.092,3.939,.08,.588,0xd8d2bd);
  // The pale plaster projects just past the masonry cornice. The tree
  // hides the north end, so only the visible window groups are placed.
  const pale=0xf3eddd,green=0x21463a;
  box(4.817,-.206,.053,5.642,7.92,.506,pale,plaster,2.59);
  box(4.817,6.794,-1.254,5.642,.924,3.011,pale,plaster,2.59);
  gable(4.817,.306,5.642,6.178,7.714,3.09,pale,plaster,0x43413d,chalk,.148);
  for(const x of [4.032,5.602])sash(x,7.839,.657,1.37,chalk,.306);
  for(const x of [2.783,3.631])sash(x,5.22,.739,1.489,chalk,.306);
  sash(2.928,1.91,.912,1.59,chalk,.306);
  door(4.669,1.382,.335,.946,2.241,green,'lite',.786);
  for(const s of [-1,1])wall(4.669+.124*s,1.671,.368,.028,1.749,green);
  for(let i=1;i<5;i++)wall(4.669,1.652+.35*i,.367,.746,.03,green);
  // Angled green door recessed behind two corner reveals.
  at(right-.841,front-.841,PI/4);
  for(const s of [-1,1]){
   box(s*.986,.083,-.053,.417,2.44,.256,tan,e.buff,2.18);
   box(s*.709,.137,-.182,.169,2.412,.486,chalk);
  }
  door(0,.205,-.286,1.297,2.279,0x244839,'glazing',.882);
  for(const x of [-.187,.187])wall(x,.526,-.247,.031,1.765,0x39574a);
  for(let j=0;j<4;j++)wall(0,.843+j*.371,-.246,1.127,.039,0x39574a);
  box(0,.036,.105,1.943,.167,.879,0xbe9272,'masonry',1.37);
 });
 planter(677.063,-9.469,.32);
 visit('Theo’s of Princeton Salon','236',677.14,-10.387,4.62,[681.98,-2.49,.55,.127]);
 // The lower wing sits behind both the shop and its gabled side porch.
 h.level(675.125,-30.033,()=>{
  e.shell(667.737,675.119,-25.182,9.822,5.925,0xffedbd,e.lap);
  at(675.119,-30.093,PI/2);
  e.pitched(0,0,9.822,7.382,5.925,2.186,0xffedbd,e.lap);
 });
}

function terrace(h,e){
 const {at,box,wall,pole,shadow}=h;
 const {shell,sash,door,stair,pitched,face,legend,hedge,patio,umbrella,visit}=e;
 const linen=0xfff0be,shutters=0x78848a,brick=0xd5ae96;
 h.level(699.74,-11.96,()=>{
  shell(694.26,705.22,-14.216,10.459,6.539,linen,e.lap);
  pitched(0,0,10.96,10.459,6.539,1.451,linen,e.lap);
  box(0,-.148,-5.157,11.02,1.395,10.411,brick,'redbrick',2.04);
  box(-3.3,7.72,-4.342,.812,1.384,.939,0xd39780,'redbrick',2.1);
  box(-3.3,9.08,-4.342,1.003,.104,1.082,0xa49e8d);
  // Clapboard lines and pairs of blue-gray shutters on the upper story.
  for(const x of [-4.299,-2.15,0,2.15,4.299]){
   if(x!==0)sash(x,1.691,1.119,1.504,chalk,0,2,3,0x74848a,shutters);
   sash(x,4.44,1.119,1.517,chalk,0,2,3,0x78818c,shutters);
  }
  for(let i=0;i<9;i++)box(-5.12+i*1.28,6.164,.132,.088,.283,.307,chalk);
  door(0,1.379,.108,1.324,2.041,black,'glazing',.836);
  for(const s of [-1,1]){
   box(s*.783,1.29,.076,.191,2.352,.179,chalk);
   pole(s*1.018,2.893,.185,.083,.239,graphite);
  }
  box(0,3.439,.09,1.874,.191,.267,chalk);
  legend('SC HOUSE',0,3.694,.104,3.161,.475,'#982932','#f8e9dd','600','Arial');
  for(const s of [-1,1]){
   box(s*.95,4.28,.24,.04,.04,.38,graphite);
   pole(s*.95,4.15,.4,.11,.09,graphite,.03,8);
   pole(s*.95,4.12,.4,.065,.025,0xffe4ad,.065,6);
  }
  box(0,1.16,.316,2.26,.235,.685,0xb7aea0);
  stair(0,2.255,.458,5,2.192,.32,.187);
 });
 // Two steps through a break in the terrace railing align with the main door.
 at();
 box(697.13,.031,-12.302,14.83,.426,4.765,0xc4af98,'masonry',1.48);
 // This wedge follows the bend in the sidewalk, opening out toward Nassau.
 face([689.272,.457,-9.912],[689.723,.457,-9.912],[689.723,.457,-14.664],[689.69,.457,-14.664],0xc4af98,'masonry',.295,3.229);
 face([689.272,.031,-9.912],[689.272,.457,-9.912],[689.69,.457,-14.664],[689.69,.031,-14.664],0xc4af98,'masonry',.298,3.229);
 e.apron(688.971,692.48,-22.42);
 box(699.74,.066,-9.799,1.988,.229,.469,0xb6b1a9);
 box(699.74,.073,-9.977,1.989,.396,.231,0xb6b1a9);
 for(const [a,b] of [[689.296,698.697],[700.783,704.52]]){
  const n=Math.ceil((b-a)/1.82);
  box((a+b)/2,.086,-9.873,b-a,.354,.179,0xb5b1a9);
  box((a+b)/2,.396,-9.868,b-a,.067,.245,0xd3cdc0);
  box((a+b)/2,1.08,-9.871,b-a,.051,.057,0x827e75);
  for(let j=0;j<=n;j++){
   const X=a+j*(b-a)/n;
   box(X,.389,-9.882,.253,.83,.247,brick,'redbrick',1.542);
   box(X,1.194,-9.882,.281,.076,.26,0x605953);
   if(j===0||j===n){
    box(X,1.27,-9.882,.11,.19,.11,graphite);
    wall(X,1.31,-9.825,.065,.11,0xffe4ad);
   }
  }
  for(let j=0;j<(b-a)/.168;j++)wall(a+j*.168,.45,-9.854,.024,.634,0x837f77);
 }
 for(const [x,angle] of [[689.296,-.0866],[704.48,0]]){
  at(x,-9.87,angle);
  box(0,.13,-2.361,.153,.332,4.738,0xb5b1aa);
  box(0,1.09,-2.361,.065,.046,4.738,graphite);
  for(const z of [-1.607,-3.24,-4.76])box(0,.365,z,.224,.817,.24,brick,'redbrick',1.52);
  for(let j=0;j<26;j++)box(0,.442,-.16-.176*j,.026,.647,.026,0x595a54);
 }
 for(const x of [690.829,693.264,695.74,701.887,703.577]){
  patio(x,-11.667,.462,PI/2);
  umbrella(x,-11.667,.46,0xad243a,1.055,x!==693.264&&x!==695.74);
 }
 hedge(692.273,698.217,-13.519,1.187,.903);
 hedge(701.241,704.42,-13.521,1.181,.943);
 // The conservatory follows Chestnut. Curved glass wraps into the roof,
 // with a framed return at each end above the brick base.
 h.level(690.082,-18.429,()=>{
  at(690.082,-18.429,-PI/2-.132);
  box(0,-.132,-2.481,7.506,1.496,4.955,brick,'redbrick',1.92);
  box(0,1.32,-2.476,7.47,.894,4.924,0x972332);
  const profile=(s,t)=>[s,2.188+1.427*sin(t),-1.208+1.208*cos(t)];
  for(let j=0;j<7;j++){
   const a=j*PI/14,b=(j+1)*PI/14;
   face(profile(-3.73,a),profile(3.73,a),profile(3.73,b),profile(-3.73,b),0x50849a,'lite');
   for(const side of [-3.732,3.732]){
    const p=profile(side,a),q=profile(side,b);
    face([side,2.184,p[2]],p,q,[side,2.184,q[2]],0x58798b,'lite');
   }
   for(let k=0;k<=8;k++){
    const u=-3.72+.931*k;
    const rib=(y,t)=>{const p=profile(y,t);p[1]+=.015;p[2]+=.017;return p};
    face(rib(u-.02,a),rib(u+.02,a),rib(u+.02,b),rib(u-.02,b),0x897346);
   }
  }
  box(0,3.594,-3.071,7.48,.099,3.76,0x706649);
  for(const side of [-3.738,3.738]){
   box(side,2.178,-3.078,.042,1.433,3.765,0x58798b,'lite');
   box(side,2.132,-2.479,.047,.078,4.941,0x897346);
   box(side,2.187,-1.199,.053,1.421,.059,0x897346);
   for(const v of [-2.45,-3.709])box(side,2.187,v,.053,1.421,.07,0x897346);
  }
  for(let j=0;j<=8;j++)box(-3.723+j*.93,1.299,.018,.043,.895,.031,0x8f784e);
 });
 at();shadow(691.325,.144,-16.624,4.93,8.82);
 visit('SC House','238',699.74,-14.151,10.96,[697.638,1.05,-.136,.121]);
}

function violins(h,e){
 const {at,box,wall,plant,shadow}=h;
 const {shell,gable,sash,door,stair,legend,turf,apron,visit}=e;
 const blue=0x9aa8ae,brown=0x5c524b;
 // The street-side outline includes an oriel. Rays through BOTH doors
 // from the two June stations put their common wall about 2.4 m behind it.
 const x=712.581,z=-14.644,stepX=712.516,stepZ=-9.825,y=1.145;
 turf(704.59,718.87,-9.55,-30);
 apron(stepX-.851,stepX+.851,-12.711,-9.55);
 h.level(stepX,stepZ,()=>{
  shell(706.32,718.842,z,11.14,6.762,blue,e.lap);
  box(-2.081,-.206,-9.981,8.356,6.641,7.881,blue,e.lap,2.452);
  box(-2.081,6.386,-9.981,8.559,.193,7.977,brown);
  e.pitched(0,0,12.465,6.188,6.762,1.839,blue,e.lap,brown);
  box(0,6.682,-7.31,12.549,.237,7.773,brown);
  // Window pair and small lantern sit on the projection under the gable.
  box(-3.573,-.142,1.155,3.214,6.908,2.37,blue,e.lap,2.4);
  gable(-3.573,2.341,3.219,14.164,6.762,2.079,blue,e.lap,brown,chalk,.178);
  box(-3.573,6.546,2.323,3.295,.178,.202,chalk);
  box(-3.573,-.139,1.167,3.257,1.189,2.402,0x928672,'concrete',1.513);
  for(const s of [-1,1]){
   sash(-3.573+s*.342,4.422,.528,1.171,chalk,2.345,1,2);
   sash(-3.573+s*.396,1.931,.639,1.181,chalk,2.345,1,2);
  }
  e.light(-3.573,3.346,2.398);
  for(const u of [-.466,1.956,4.297])sash(u,4.74,.975,1.486,chalk,.005);
  box(2.227,6.424,.074,7.978,.137,.236,chalk);
  at(707.401,z+1.155,-PI/2);
  for(const level of [1.554,4.326])e.rearSash(-.024,level,1.079,1.468,chalk,.024,1,2);
  at(706.32,z-4.983,-PI/2);
  for(const u of [-2.882,1.08,3.862])for(const level of [1.52,4.301])e.rearSash(u,level,1.015,1.457,chalk,.034,1,2);
  at(x,z);
  // The narrow eastern light has a transom. No third entrance is
  // established by the frontal view. Keep the panel and its high sill.
  for(const [u,w,tint] of [[-.485,.976,0x777c7c],[1.945,.968,black]]){
   box(u,y-.038,.032,w+.329,2.244,.094,chalk);
   door(u,y,.094,w,2.077,tint,'glazing',u>0?.81:.496);
   box(u,3.283,.112,w+.371,.125,.196,chalk);
  }
  e.light(-1.294,2.796,.169);
  box(4.301,y-.042,.035,1.014,2.485,.084,chalk);
  wall(4.301,1.206,.089,.831,1.891,0x4b5c61,'glazing');
  wall(4.301,3.178,.089,.831,.277,0x414f50,'lite');
  legend('Princeton|Violins',1.95,3.415,.168,1.564,.911,'#20211f','#efdfae','italic 500');
  legend('240',.731,2.731,.123,.448,.178,'#f5efdf','#40403d');
  // A common landing gives both doors a direct approach.
  box(1.961,-.169,1.282,7.233,y+.133,2.724,0xb3ac9e,'concrete',1.614);
  box(1.961,y-.104,1.302,7.269,.104,2.732,0xc0b8ab,'concrete',1.473);
  // Pale stone cap and a short return leave the stair head clear.
  box(1.914,y+.021,2.598,2.072,.126,.223,chalk);
  box(1.914,y-.047,2.598,2.072,.082,.199,0xaca597);
  box(2.842,y-.05,2.303,.198,.197,.443,chalk);
  stair(stepX-x,stepZ-z,.145,6,1.693,.364,(y-.145)/6,0xaea597);
 });
 at();
 // The planting beds are triangular in section. Keep each high edge
 // flush to the level landing even on the sloping shoulder.
 const grade=h.grade(stepX,stepZ);
 function bank(a,b,back,top){
  const w=b-a,edge=x=>top+grade-h.grade(x,back);
  const c=.135,front=-9.623;
  e.face([a,c,front],[b,c,front],[b,edge(b),back],[a,edge(a),back],0x8b9c5e,'grass',w/1.77,1.36);
  for(const u of [a,b])e.face([u,c,front],[u,c,back],[u,edge(u),back],[u,edge(u),back],0x68733e);
  const n=Math.ceil(w/.528);
  for(let j=0;j<n;j++){
   const u=a+w*(j+.5)/n;
   plant(u,-10.641,.625,.543,0x769650,6);
   plant(u,-11.288,.885,.456,0x6a874d,6);
  }
 }
 bank(705.347,stepX-.895,-11.945,1.024);
 bank(stepX+.896,718.592,-12.016,1.03);
 shadow(712.38,.149,-11.799,12.979,4.513);
 visit('Princeton Violins','240',714.526,-14.524,5.318,[707.877,1.595,-.39,.11]);
}

function sandwich(h,e){
 const {at,box,wall,pole}=h;
 const {shell,sash,apron,door,display,arc,legend,pitched,visit,planter,face}=e;
 apron(718.87,737.56,-11.1);
 // 242 has three floors and a light band close to the parapet. The arched
 // white door on the right is separate from the shop entrance.
 const orange=0xe39b55,red=0xf1d0ba;
 h.level(721.351,-9.743,()=>{
  shell(718.87,725.77,-9.832,14.16,9.211,red,'redbrick',3.224);
  box(0,9.184,-7.074,6.96,.098,14.27,0x524d44);
  wall(0,8.541,.019,6.887,.22,0xc8b18d);
  for(const y of [4.081,6.685]){
   for(const x of [-2.12,2.12]){
    sash(x,y,.796,1.343,chalk,0,1,2,0x837d71);
    box(x,y-.08,.06,.96,.09,.15,chalk);
    box(x,y+1.36,.05,.96,.1,.12,0xd4c6b2);
   }
   for(const x of [-.438,.438]){
    sash(x,y,.784,1.355,chalk,0,1,2,0x747471);
    box(x,y-.08,.06,.94,.09,.15,chalk);
    box(x,y+1.37,.05,.94,.1,.12,0xd4c6b2);
   }
  }
  for(const x of [-3.302,1.603,3.311])box(x,.044,-.06,.274,3.187,.227,red,'redbrick',2.152);
  box(2.433,2.326,-.071,1.438,.91,.235,red,'redbrick',2.16);
  wall(2.362,-.117,-.237,2.112,3.362,red,'redbrick',.983,1.562);
  for(const s of [-1,1])box(2.443+s*.62,-.11,-.034,.086,2.469,.26,chalk);
  door(2.443,.27,-.147,1.062,2.053,chalk,'lite',.39);
  wall(2.443,.456,-.109,.646,1.123,chalk);
  arc(2.443,2.315,.056,.509,.048,chalk,0x454e52);
  display(-2.253,.246,.034,1.805,2.268,black,3,2,.499,orange);
  display(.384,.246,.034,2.021,2.268,black,3,3,.499,orange);
  door(-.969,.368,-.065,.972,2.146,black,'glazing',.819);
  box(-.969,.144,.11,1.21,.108,.58,0xcec5b7);
  box(-.969,.242,.043,1.158,.126,.36,0xe1dbd0);
  // Orange horizontal boards continue below the divided shop windows.
  box(-.871,2.505,.028,4.693,.708,.137,orange);
  for(let j=0;j<3;j++){
   wall(-.871,2.649+j*.156,.105,4.674,.014,0x955929);
   wall(-2.254,.364+j*.122,.078,1.77,.013,0x965838);
   wall(.381,.364+j*.122,.078,2.015,.013,0x965838);
  }
  box(-.925,2.521,.115,1.71,.696,.091,black);
  legend('HOAGIE|HAVEN',-.925,2.548,.169,1.642,.636,'#ffe797','#211d1a','900','Georgia');
  box(0,3.185,.103,6.983,.133,.414,black);
  box(0,3.309,.127,7.027,.074,.519,0x2f2e2d);
  for(const x of [-2.748,-.955,.994]){
   box(x,3.548,.256,.037,.036,.612,graphite);
   box(x,3.437,.53,.042,.136,.05,graphite);
   pole(x,3.34,.53,.135,.14,graphite,.062,6);
   pole(x,3.305,.53,.08,.03,0xffe4ad,.08,6);
  }
  // The party wall above the pizza shop is painted rather than bare brick.
  at(725.77,-16.912,PI/2);
  wall(0,5.327,.013,14.124,3.869,0xefeae1,'stucco',4.871,1.328);
  sash(-5.915,6.685,.807,1.334);
 });
 visit('Hoagie Haven','242',721.424,-9.768,4.635,[719.734,1.896,-.144,.175]);

 // Pizza Den fills the old, much lower roof bay immediately to the east.
 h.level(728.971,-9.782,()=>{
  shell(725.77,732.177,-9.831,13.738,5.728,0xe4e1d5,'stucco',3.005);
  pitched(0,0,6.409,13.738,5.728,1.06,0xefe9dc,'stucco',0x66584b);
  for(const x of [-1.949,0,1.95])sash(x,3.647,.78,1.337,chalk);
  const frame=0x343334;
  for(const s of [-1,1]){
   display(1.95*s,.143,-.044,2.218,2.576,frame,3,1,.357);
   box(s*3.072,-.131,-.021,.216,3.125,.288,frame);
   box(s*.742,-.131,-.087,.215,3.124,.444,frame);
   e.light(s*.721,1.994,.183,0x745b3b);
  }
  box(0,2.617,-.008,6.329,.42,.194,frame);
  door(0,.184,-.157,1.26,2.308,0xe1c586,'glazing',.423);
  wall(0,.392,-.123,.789,1.708,0xe2c994);
  box(0,2.415,.111,1.261,.512,.198,0x665447);
  legend('PIZZA|DEN',0,2.411,.223,.956,.516,'#e0c178','#312c2f','800','Georgia');
  box(0,2.973,.091,6.388,.133,.423,black);
  for(const s of [-1,1]){
   box(s*1.25,3.26,.28,.04,.04,.44,graphite);
   pole(s*1.25,3.13,.47,.11,.09,graphite,.03,8);
   pole(s*1.25,3.10,.47,.07,.025,0xffe4ad,.07,6);
  }
 });
 // A small public menu board projects between the dining window and door.
 at(730.141,-9.263,-.199);
 box(0,.183,0,.532,.793,.061,0x564636);
 wall(0,.247,.039,.454,.646,0xc6bfa8);
 for(let j=0;j<4;j++)wall(0,.337+.132*j,.043,.281,.024,graphite);
 face([-.242,.182,-.367],[.242,.182,-.367],[.242,.926,0],[-.242,.926,0],0x6c5b4b);
 h.trunks.push([730.141,-9.36,.229]);
 planter(727.814,-9.438,.296);
 visit('Pizza Den','242 1/2',728.943,-9.815,6.171,[727.517,1.124,-.127,.102]);
}

function teaAndBurgers(h,e){
 const {at,box,wall}=h;
 const {apron,shell,gable,sash,oldSash,display,legend,door,arc,face,visit}=e;
 // 244. A shallow red metal roof shades a narrow, predominantly glazed front.
 const pale=0xe1dfdc;
 h.level(735.88,-10.251,()=>{
  shell(732.179,737.54,-10.287,17.126,6.697,pale,'stucco',3.234);
  gable(0,0,5.367,17.131,6.697,1.427,pale,'stucco',0x6d635d,0xf3ece0);
  for(const x of [-1.256,1.2])sash(x,4.363,.915,1.454,chalk);
  oldSash(0,6.796,.432,.733);
  for(const x of [-2.55,2.546])box(x,-.131,.137,.17,3.368,.317,black);
  display(-1.022,.141,.092,2.92,2.413,black,4,3,.312);
  display(1.996,.141,.092,.905,2.413,black,4,1,.298);
  // Continue both jambs to the recessed door plane. At sidewalk
  // angles the glass otherwise reveals the ground behind the counter.
  for(const s of [-1,1])box(1.022+s*.536,-.113,-.023,.101,2.669,.251,black);
  door(1.022,.168,-.104,.997,2.352,black,'glazing',.866);
  // Translucent drink colors on small panels, not copies of the menu.
  for(let j=0;j<5;j++){
   const x=-1.996+j*.975;
   wall(x,1.965,.118,.887,.457,[0x5f9599,0xb19d65,0x84725a,0xa7654f,0x5f9286][j]);
   for(const off of [-.166,0,.166])wall(x+off,2.062,.126,.095,.206,0xffefb5);
  }
  legend('FRESH|Ó TEA',-.962,.954,.134,.779,.815,'#468d90','#f9f5ea','600','Arial');
  box(0,2.514,.11,5.228,.682,.177,0x2f2e2c);
  for(let j=0;j<3;j++)wall(0,2.621+j*.17,.216,5.151,.02,0x575552);
  openNotice(h,e,-.126,.884);
  box(0,3.187,.533,5.392,.143,1.21,0x342f2e);
  face([-2.707,3.315,1.122],[2.707,3.315,1.122],[2.328,3.689,0],[-2.328,3.689,0],0x963d33);
  for(let j=0;j<=8;j++){
   const x=-2.674+j*.67;
   face([x,3.332,1.142],[x+.028,3.332,1.142],[x*.87+.028,3.703,.012],[x*.87,3.703,.012],0x6c312f);
  }
  for(const s of [-1,1])face([s*2.697,3.319,1.122],[s*2.329,3.689,0],[s*2.679,3.299,0],[s*2.679,3.299,0],0x853533);
  at(737.54,-18.85,PI/2);
  for(const x of [-5.423,-.784,4.058])sash(x,4.544,.742,1.25);
  oldSash(-3.619,1.153,.755,1.135);
 });
 visit('Fresh Ó Tea','244',734.838,-10.19,5.128,[734.139,1.072,-.066,.118]);
 apron(737.541,739.781,-32,-9.549,0xc4bfc0,'asphalt',.105);
 apron(738.927,748.272,-10.449);

 // 246. A shallow peaked parapet rises above two slightly canted window
 // bands. The two steeper gables face the Ivy Inn court farther back.
 const red=0xc62b33, coal=0x28272a, white=0xbfcbd1;
 h.level(743.6325,-9.92,()=>{
  shell(739.462,747.803,-9.96,5.7,10.151,white,plaster,3.889);
  box(0,3.801,-2.821,8.393,.267,5.723,coal);
  box(0,10.079,-2.912,8.376,.104,5.755,0x5b5a56);
  const top=[[-4.173,10.249],[-3.204,10.654],[.06,11.256],[3.244,10.618],[4.171,10.249]];
  for(let j=1;j<top.length;j++){
   const [a,p]=top[j-1],[b,q]=top[j];
   for(const z of [-.219,.017]){
    face([a,10.083,z],[b,10.083,z],[b,q,z],[a,p,z],white,plaster,(b-a)/2.43,.557);
    const v=z+.026;
    face([a,p-.019,v],[b,q-.019,v],[b,q+.117,v],[a,p+.117,v],0xe5e6e1);
   }
   face([a,p+.115,-.241],[b,q+.115,-.241],[b,q+.115,.049],[a,p+.115,.049],0x747a7d);
  }
  for(const y of [4.814,7.543]){
   box(0,y-.179,.143,4.558,1.926,.335,white,plaster,2.452);
   box(0,y-.173,.215,4.588,.148,.387,chalk);
   for(const u of [-1.686,-.564,.564,1.686])sash(u,y,.921,1.521,chalk,.316);
   for(const s of [-1,1]){
    at(743.6325+s*2.841,-9.798,s*.244);
    box(0,y-.179,-.112,1.184,1.92,.236,white,plaster,2.452);
    box(0,y-.173,-.061,1.205,.148,.311,chalk);
    sash(0,y,.871,1.521,chalk,.011);
   }
   at(743.6325,-9.96);
  }
  box(0,.065,-.929,8.215,3.817,1.651,coal);
  box(-3.172,.077,.009,1.897,3.765,.191,coal);
  door(-3.123,.21,.115,1.033,2.252,coal,'lite',.375);
  for(const s of [-1,1])box(-3.123+s*.602,.153,.144,.102,2.278,.105,red);
  arc(-3.123,2.397,.178,.554,.108,red);
  box(-1.929,.098,.046,.654,3.749,.217,coal);
  door(-.927,.19,-.041,1.24,2.483,red,'glazing',.823);
  box(-.111,.115,.241,.238,2.827,.542,red);
  legend('246',-.109,1.612,.529,.192,.208,'#c62b33','#201d1a','800','Arial');
  display(1.806,.172,.479,3.603,2.844,red,3,2,.464,coal);
  box(1.821,3.022,.236,4.145,.294,.732,red);
  for(const x of [-1.667,3.818])box(x,-.156,.194,.221,3.413,.81,red);
  box(1.096,3.245,.264,5.815,.18,.99,red);
  legend('BurgerRunn',1.017,3.486,.136,2.446,.424,'#272629','#f39379','800','Arial');
  for(const x of [-.35,1.02,2.4]){
   box(x,3.96,.3,.04,.04,.44,coal);
   h.pole(x,3.83,.5,.11,.09,coal,.03,8);
   h.pole(x,3.80,.5,.07,.025,0xffe4ad,.07,6);
  }
  // Carry the dark plinth around the angled view from the Ivy Inn.
  box(4.034,-.163,.156,.284,4.006,.541,coal);
  at(747.797,-12.786,PI/2);
  wall(0,-.137,.035,5.686,3.987,coal);
  display(-2.389,.156,.162,.815,2.81,red,3,1,.495,coal);
  box(-2.402,2.945,.122,.928,.372,.217,red);
  shell(739.735,747.741,-15.663,11.344,7.72,white,plaster);
  for(const x of [-2.26,.674,2.246])sash(x,4.94,.881,1.446,chalk);
  at(747.744,-21.335,PI/2);
  for(const x of [-2.829,2.837]){
   gable(x,0,5.658,7.997,7.72,2.553,white,plaster,0x5d6060,chalk,.112);
   sash(x,5.252,.941,1.371,chalk);
   sash(x,8.1,.716,.679,chalk);
  }
  fireEscape(h,e);
 });
 visit('BurgerRunn','246',744.673,-9.418,5.583,[739.7,-2.57,-.628,.132]);
}

// The steep diagonal is visible in the narrow opening beside the tea
// shop. Two landings remain entirely above the private service passage.
function fireEscape(h,e){
 const {box}=h,metal=0x474648;
 h.at(739.462,-12.81,-PI/2);
 for(const [u,y,w] of [[2.077,6.693,1.533],[-1.347,4.056,1.52]]){
  e.door(u,y+.071,.049,.924,2.114,metal,'lite',.721);
  box(u,y-.135,.61,w,.14,1.238,metal);
  for(const t of [.419,.908])box(u,y+t,1.218,w,.038,.044,metal);
  for(let j=-4;j<=4;j++)box(u+j*w/8,y,1.212,.036,.932,.047,metal);
  const end=u+Math.sign(u)*w/2;
  for(let j=1;j<=6;j++)box(end,y,j*.193,.047,.945,.036,metal);
  box(end,y+.898,.616,.062,.046,1.255,metal);
  e.face([u,y-1.167,.022],[u,y-1.073,.022],[u,y-.129,1.162],[u,y-.129,1.053],metal);
 }
 for(let j=0;j<13;j++){
  const f=j/13;
  h.floor(-.674+f*2.092,4.056+f*2.637,.667,.212,1.027,0x626366);
 }
 for(const z of [.173,1.184]){
  for(const t of [-.111,.414,.918]){
   const a=4.056+t,b=6.693+t,thick=t<0?.159:.045;
   e.face([-.674,a,z],[1.418,b,z],[1.418,b+thick,z],[-.674,a+thick,z],metal);
  }
  for(let j=0;j<9;j++)box(-.674+j*.2615,4.036+j*.3296,z,.042,.978,.041,metal);
 }
}

// Red tube letters inside the vertical blue window board.
function openNotice(h,e,x,y){
 h.box(x,y,.181,.283,.949,.039,0x203f87);
 const red=0xfd423c;
 for(let j=0;j<4;j++){
  const z=.211,v=y+.746-j*.216;
  h.wall(x-.073,v,z,.022,.155,red);
  if(j!==2)h.wall(x+.073,v+(j===1?.078:0),z,.022,j===1?.079:.155,red);
  if(j!==3)h.wall(x,v+.14,z,.155,.018,red);
  if(j===1||j===2)h.wall(x,v+.073,z,.136,.017,red);
  if(j===0||j===2)h.wall(x,v,z,.154,.017,red);
  if(j===3)e.face([x-.069,v+.149,z],[x-.048,v+.149,z],[x+.073,v,z],[x+.05,v,z],red);
 }
}
