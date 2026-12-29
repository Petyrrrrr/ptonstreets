// Review groups keep street names legible at the scale of a neighborhood.
// Group order only affects this index. The evidence and walking routes keep
// their original IDs, sequence and coordinates.
const groups=[
 ['Palmer Square',
  'inn east soup hulfish hulfish-west lindt west arhaus green chambers nassau witherspoon side south green-west graduate alley'],
 ['Bayard Lane & Bank Street',
  'stockton bayard-junction bayard bayard-lane peacock-inn bayard-north bank-street bank-houses robeson-west'],
 ['Chambers & Robeson',
  'chambers-north john-alley palmer-passage chambers-garage corkscrew chambers-upper robeson-field robeson esther-plaza michelle-mews first-baptist green-street john-green john-quarry'],
 ['Spring & Wiggins',
  'dohm garden methodist moore witherspoon-shops griggs library elements arts spring tulane-south tulane-north vandeventer park-place madison wiggins-west wiggins-east'],
 ['East Nassau & Jugtown',
  'st-pauls moran chestnut chestnut-street pine pine-street linden queenston jugtown hook-ladder'],
 ['Stanworth & Oak Lane',
  'bayard-ywca bayard-merwick oak-lane oak-east bayard-stanworth bayard-westcott north-stanworth'],
 ['Witherspoon & Valley Road',
  'green-cemetery quarry-shops shirley-court maclean hillier lytle clay avalon birch homestead john-street community-park guyot tiger-garage firehouse witherspoon-hall valley-road'],
 ['Schools & North Harrison',
  'moore-north westminster walnut-lane high-school performing-arts walnut-fields middle-school ewing harrison-north']
];

// Appended stations arrive a street at a time, sometimes in several passes.
// Keep map order within a street, even for a single row or a partial sheet.
const corridors=[
 ['harrison-x-','North Harrison Street'],
 ['state-x-','State Road'],
 ['ewing-x-','Ewing Street'],
 ['jefferson-x-','Jefferson Road'],
 ['lucas-x-','Mount Lucas Road'],
 ['linden-x-','Linden Lane'],
 ['terhune-x-','Terhune Road'],
 ['valley-x-','Valley Road'],
 ['franklin-x-','Franklin Avenue'],
 ['walnut-x-','Walnut Lane'],
 ['moore-x-','Moore Street'],
 ['spruce-x-','Spruce Street'],
 ['john-x-','John Street'],
 ['harris-x-','Harris Road'],
 ['leigh-x-','Leigh Avenue'],
 ['laurel-x-','Laurel Road'],
 ['birch-x-','Birch Avenue'],
 ['hawthorne-x-','Hawthorne Avenue'],
 ['henry-x-','Henry Avenue'],
 ['stanworth-x-','Stanworth Lane'],
 ['greenview-x-','Greenview Avenue'],
 ['chestnut-x-','Chestnut Street'],
 ['guyot-x-','Guyot Avenue'],
 ['maple-x-','Maple Street'],
 ['dempsey-x-','Dempsey Avenue'],
 ['cuyler-x-','Cuyler Road'],
 ['oakland-x-','Oakland Street'],
 ['hamilton-x-','Hamilton Avenue'],
 ['laurel-circle-x-','Laurel Circle'],
 ['hillside-x-','Hillside Road'],
 ['pauline-x-','Pauline Drive'],
 ['carnahan-x-','Carnahan Place'],
 ['albert-x-','Albert Way'],
 ['turner-x-','Turner Court'],
 ['loomis-x-','Loomis Court'],
 ['hickory-x-','Hickory Court'],
 ['south-x-','South Stanworth Drive'],
 ['north-x-','North Stanworth Drive'],
 ['east-x-','East Stanworth Drive'],
 ['bayard-x-','Bayard Lane'],
 ['pine-x-','Pine Street'],
 ['lytle-x-','Lytle Street'],
 ['clay-x-','Clay Street'],
 ['moran-x-','Moran Avenue'],
 ['quarry-x-','Quarry Street'],
 ['humbert-x-','Humbert Street'],
 ['maclean-x-','Maclean Street'],
 ['wiggins-x-','Wiggins Street'],
 ['vandeventer-x-','Vandeventer Avenue'],
 ['park-place-x-','Park Place'],
 ['willow-x-','Willow Street'],
 ['sylvia-x-','Sylvia Beach Way'],
 ['witherspoon-x-','Witherspoon Lane'],
 ['paul-x-','Paul Robeson Place'],
 ['bank-x-','Bank Street'],
 ['evelyn-x-','Evelyn Place'],
 ['richard-x-','Richard Court'],
 ['mansgrove-x-','Mansgrove Road'],
 ['cherry-hill-x-','Cherry Hill Road'],
 ['chambers-x-','Chambers Street'],
 ['lincoln-x-','Lincoln Court'],
 ['spring-x-','Spring Street'],
 ['red-hill-x-','Red Hill Road'],
 ['sprucecircle-x-','Spruce Circle'],
 ['green-x-','Green Street'],
 ['race-x-','Race Street'],
 ['avalon-x-','Avalon Walk'],
 ['monument-x-','Monument Drive'],
 ['princeton-x-','Princeton Shopping Center'],
 ['passage-x-','Palmer Square passage'],
 ['humbert-lane-x-','Humbert Lane'],
 ['clearview-x-','Clearview Avenue'],
 ['shirley-x-','Shirley Court']
];
const perSheet=8;
export function reviewSheets(areas){
 const lookup=new Map(areas.map(area=>[area.id,area]));
 const sheets=groups.map(([name,ids])=>{
  const rows=ids.split(' ').map(id=>lookup.get(id)).filter(Boolean);
  for(const item of rows)lookup.delete(item.id);
  return {name,rows}
 }).filter(sheet=>sheet.rows.length);
 for(const [prefix,street] of [...corridors,['','Other streets']]){
  const rows=[];
  for(const [id,area] of lookup)if(id.startsWith(prefix)){
   rows.push(area);lookup.delete(id)
  }
  for(let i=0;i<rows.length;i+=perSheet){
   const name=rows.length<=perSheet?street:street+' · '+(1+i/perSheet);
   sheets.push({name,rows:rows.slice(i,i+perSheet)})
  }
 }
 return sheets
}

// Fit the street ends, then place each label in a free rectangle near
// its own marker. Use the hand-set offsets when they still fit. Context
// roads and buildings use the very same metric transform as the labels.
export function chartLayout(rows,extra=[],camera){
 const {max,min,abs,round,cos,sin,PI,hypot}=Math;
 const pts=rows.flatMap(a=>[...a.segments.flat(),a.marker,...(a.views||[])]);
 pts.push(...extra);
 const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);
 const left=min(...xs),right=max(...xs),top=min(...zs),bottom=max(...zs);
 const f=min(2.45,552/max(1,right-left),350/max(1,bottom-top));
 // Reserve a little extra room for labels on the crowded side.
 const middle=(left+right)/2;
 const mean=rows.reduce((sum,a)=>sum+a.marker[0],0)/rows.length;
 const cx=middle+max(-46/f,min(46/f,mean-middle)),cz=(top+bottom)/2;
 const X=x=>330+(x-cx)*f,Y=z=>225+(z-cz)*f;
 const labels=rows.map(area=>{
  const [x,z]=area.marker;
  const w=round(24+area.label.length*9.24);
  return {area,x:X(x),y:Y(z),w}
 });
 const occupied=[{u:35,v:41,w:53,h:68},{u:75,v:420,w:134,h:50}];
 const fixed=pts.map(([x,z])=>({u:X(x),v:Y(z),w:13,h:13}));
 // A distant player should not expand another district's bounds.
 // Reserve the actual 12 px position disk separately from the scale.
 if(camera)fixed.push({u:X(camera[0]),v:Y(camera[1]),w:24,h:24});
 for(const a of rows)for(const [x,z] of a.views||[])fixed.push({u:X(x),v:Y(z),w:28,h:28});
 const overlap=(a,b)=>abs(a.u-b.u)*2<a.w+b.w+7&&abs(a.v-b.v)*2<a.h+b.h+6;
 // Do not route the short connector underneath another label.
 function crosses({x,y,u,v},box){
  if(x===undefined)return false;
  const hx=box.w/2+2,hy=box.h/2+2;
  if(min(x,u)>box.u+hx||max(x,u)<box.u-hx||min(y,v)>box.v+hy||max(y,v)<box.v-hy)return false;
  const dx=u-x,dy=v-y;
  return abs((box.u-x)*dy-(box.v-y)*dx)<=hx*abs(dy)+hy*abs(dx)
 }
 // Give the most crowded intersections first choice of label position.
 const density=a=>labels.filter(b=>hypot((a.x-b.x)*.36,a.y-b.y)<39).length;
 const order=[...labels].sort((a,b)=>density(b)-density(a)||b.w-a.w);
 for(const label of order){
  const {x,y,w,area}=label;
  let best=Infinity,box;
  function candidate(dx,dy,bonus=0){
   const u=round(max(w/2+9,min(651-w/2,x+dx))),v=round(max(21,min(429,y+dy)));
   const b={x,y,u,v,w,h:29};
   const distance=hypot(max(0,abs(x-u)-w/2),max(0,abs(y-v)-14.5));
   const score=distance+.24*hypot(x-u,y-v)+bonus;
   if(score>=best||distance<12||occupied.some(q=>overlap(q,b))||fixed.some(q=>overlap(q,b)))return;
   const cost=score+(occupied.some(q=>crosses(q,b)||crosses(b,q))?440:0);
   if(cost<best){box=b;best=cost}
  }
  candidate(...area.offset,-14);
  for(let radius=14;radius<210;radius+=10){
   if(radius>best+35)break;
   for(let i=0;i<16;i++){
    const angle=i*PI/8;
    candidate((w/2+radius)*cos(angle),(14.5+radius)*sin(angle),i%4?5:0)
   }
  }
  if(!box){
   for(let u=w/2+10;u<652-w/2;u+=8)for(let v=23;v<430;v+=6)candidate(u-x,v-y);
  }
  if(!box)box={u:330,v:225,w,h:29};
  occupied.push(box);Object.assign(label,box)
 }
 const meters=[20,25,50,100,200,250].filter(n=>n*f<=110).at(-1)||20;
 return {cx,cz,f,X,Y,labels,meters}
}
