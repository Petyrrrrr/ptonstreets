import fs from 'node:fs';
import {entrance} from '../../site/downtown/entrances.js';

// LiDAR peaks can be several metres from the real trunk. Keep the crowns
// over a path whenever the stem itself clears the steps and paving.
export function clearEntrances(buildings,trees){
 const {floor,hypot,min,max,abs}=Math;
 const cells=new Map(),blocked=new Set();
 const key=(i,j)=>i*65536+j,cell=x=>floor(x/16);
 for(const tree of trees){
  const k=key(cell(tree[0]),cell(tree[1]));
  if(!cells.has(k))cells.set(k,[]);
  cells.get(k).push(tree)
 }
 for(const row of buildings){
  if(!row.entry||row.entry[1]<=.064)continue;
  const {x,z,dx,dz,width,center,depth,toe,x1,z1,hawthorne}=entrance(row,()=>0);
  const ax=x+dz*(toe-.086),az=z-dx*(toe-.086);
  const bx=x1??ax,bz=z1??az,rx=bx-ax,rz=bz-az,ds=rx*rx+rz*rz;
  const margin=width/2+abs(center)+toe+1;
  const i0=cell(min(x,bx)-margin),i1=cell(max(x,bx)+margin);
  const j0=cell(min(z,bz)-margin),j1=cell(max(z,bz)+margin);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
   for(const tree of cells.get(key(i,j))||[]){
    const [a,b,h]=tree,r=min(.43,max(.068,h*.0131));
    const u=-dx*(a-x)-dz*(b-z),s=dz*(a-x)-dx*(b-z);
    const deck=s>=-r&&s<=depth+r&&abs(u-center)<=width/2+r;
    const steps=toe>depth&&s>=depth-r&&s<=toe+r&&abs(u)<=(hawthorne?.77:min(.841,width*.263))+r;
    if(deck||steps){blocked.add(tree);continue}
    // Hawthorne has a separate curved approach and a second staircase.
    if(hawthorne||ds<.0121)continue;
    const t=max(0,min(1,((a-ax)*rx+(b-az)*rz)/ds));
    if(hypot(a-ax-rx*t,b-az-rz*t)<=.56+r)blocked.add(tree)
   }
  }
 }
 return trees.filter(t=>!blocked.has(t))
}

const data=name=>JSON.parse(fs.readFileSync(new URL('../../evidence/network/'+name+'.json',import.meta.url)));
const core=[
 141233381, // Maclean House
 210375361,210375798,210390774,1328149123,1231803758, // Palmer Square and Inn
 488281775,488281777,488281779,488281785,488281809,488281811,
 297183056,490787017,1342531582, // Hulfish
 488974375,488974377,488974378,488974380,488974381,488974383,488974385,488974387,
 488974389,488974391,488974394,488974396,488974398,488974399, // Witherspoon west
 490614609,490614605,490614604, // Griggs Lot frontage
 335295706, // Arts Council and rear studio
 'r7201592',1190273266, // Princeton High and Houghton Road annex
 490232385,490232386,490232387,490232388, // Princeton Middle School
 'f85681773', // Queenston house is already in the Nassau row
 'f86806855' // demolished at 40–42 North Tulane before June 2026
];

// Keep outlines for the local map regardless of which renderer provides
// the elevation. Never duplicate a building when adding a hand-modelled row.
export function neighborhood(){
 const custom=new Set([...core,...data('west-ids'),...data('central-ids'),...data('east-ids')]);
 const plans=data('footprints');
 const lots=new Map(data('gardens').map(([id,x,z,drive,plants])=>
  [id+'/'+x+'/'+z,[drive,plants]]));
 const buildings=[],detailed=[];
 for(const row of plans){
  // June 2026 clearance at the YWCA, and 40–42 N Tulane Street.
  if(row.id===1020038641||row.id==='f86806855')continue;
  // The secondary footprints include the open PHS track, a tennis
  // court, a tree and a patch beside the field. Keep the OSM sport
  // geometry and the new bleachers, with no inferred buildings.
  if(['f86965140','f84879116','f86256267','f86596185'].includes(row.id))continue;
  // Looking across the outdoor YMCA court in June 2026, both
  // positions show grass and a low open pavilion behind the hoops.
  // The older secondary rings would put houses on that apron.
  if(row.id==='f86346797'||row.id==='f85312195')continue;
  if(custom.has(row.id))detailed.push([row.id,row.plan[0]]);
  else{
   // Only place inferred gardens next to the matching automatic house.
   // A hand model immediately retires its generic porch and yard.
   const garden=lots.get(row.id+'/'+row.roof[3]+'/'+row.roof[4]);
   if(garden)row.garden=garden;
   // The June 2026 wooded lot on Hawthorne has an unbroken stone
   // wall. Suppress the inferred drive through it and retain the shrubs.
   if(row.id===496762399&&garden)row.garden=[null,garden[1]];
   // Do not run an inferred path through a continuous, surveyed fence
   // or wall at Robeson, Evelyn, Ewing, Hulfish or Community Park.
   if(['f87460764','f86895859','f87441945',496762394,490787016,'f86718070'].includes(row.id)){
    row.entry.length=4;
    if(row.id==='f86718070')row.entry[1]=0;
    delete row.garden
   }
   // Two June 2023 views show a low hip and a broad porch on this
   // surveyed front, replacing the fallback gable. See nassau-network.md.
   if(row.id===496762400){
    row.roof[1]=1.64;row.roof[2]='hip';
    row.entry[2]=7.668
   }
   buildings.push(row)
  }
 }
 // The firehouse wing and forecourt replace a low cluster on the older
 // point grid. Keep all unsurveyed canopy outside this lot.
 const omit=[[-182.5,-289.5],[-213.5,-282.5],[-141.5,-283.5], // Robeson stoops
             [109.5,-911.5], // Henry garage island tree
             [-124.5,-282.5], // Esther Plaza turret
             [-174.5,-306.5], // pair of pines at First Baptist
             [-488.5,-575.5],[-502.5,-650.5],[-498.5,-625.5], // Stanworth replacement lawns
             [741.5,39.5],[727.5,42.5], // office court
             [806.5,-370.5],[822.5,-368.5],[748.5,-605.5],[736.5,-585.5], // campus pines
             [677.5,-561.5],[664.5,-553.5],[836.5,-503.5], // choir college
             [671.5,-385.5],[490.5,-316.5], // Hamilton replacement pines
             [493.5,-529.5], // Moore garage drive
             [213.5,-75.5], // garage beside the theatre on Vandeventer
             [105.5,-156.5],[105.5,-173.5], // Spring garage service lane
             [1189.5,-261.5], // lamp pole on Spruce Circle
             [1194.5,-105.5], // replacement planting by the north Evelyn gable
             [1191.5,-86.5], // the two smaller trees on the circle
             [724.5,-941.5],[757.5,-938.5], // young trees by the field and school entrance
             [688.5,-785.5],[704.5,-785.5], // lobby walk
             [680.5,-722.5],[704.5,-707.5], // school rain garden
             [-2.5,-236.5],[-3.5,-221.5], // terrace and shop displays
             [24.5,-201.5],[36.5,-200.5],[45.5,-200.5], // clear library aisle in 2024 and June 2026
             [42.5,-188.5],[42.5,-179.5], // restaurant trees now have trunks and pavement openings
             [1.5,-314.5],[1.5,-304.5], // trees on the raised Arts Council beds
             [19.5,-849.5], // timber utility pole at the loading drive in June 2026
             [46.5,-894.5], // bridge between 277 and 281 Witherspoon
             [45.5,-1086.5], // front steps at 319
             [31.5,-1217.5], // pole and cables beside the park chargers in June 2026
             [52.5,-1360.5], // narrow street tree outside Princeton First Aid
             [85.5,-1353.5],[104.5,-1353.5],[81.5,-1365.5], // new construction, Valley Road
             [58.5,-1208.5],[64.5,-1231.5], // concrete apron outside the firehouse
             [845.5,21.5],[831.5,25.5], // forecourt planting beds east of Olden
             [1398.5,-272.5],[1216.5,-173.5],[1233.5,-172.5],[1289.5,31.5], // Harrison
             [703.5,-554.5],[1251.5,-106.5]]; // church and 24 N Harrison
 const clearings=[
  [703,-80,719,-63],[-538,-19,-446,-8],[-562,-16,-557,-1],
  [-544,-6,-434,1], // gravel promenade
  [20,-95,146.44,-36], // central parking courts
  [108,-908,220,-858.9] // Henry garage roof and parapet
 ];
 const landscape=data('landscape');
 const paint=data('paint');
 // Hand-authored Princeton Shopping Center, Walgreens, Nomad Pizza & 275 N Harrison Avalon zone.
 const inShoppingCenter=(x,z)=>z>=-1408&&z<=-918&&x<=1366&&x>1143.75+.16264*(z+975);
 landscape.bays=landscape.bays.filter(([x,z])=>!inShoppingCenter(x,z));
 for(const key of ['lot','drive','path']){
  if(!landscape.patches[key])continue;
  landscape.patches[key]=landscape.patches[key].filter(([outer])=>{
   const cx=outer.reduce((s,p)=>s+p[0],0)/outer.length;
   const cz=outer.reduce((s,p)=>s+p[1],0)/outer.length;
   return !inShoppingCenter(cx,cz)
  })
 }
 const excluded=new Set([...omit,...landscape.omit].map(([x,z])=>x*65536+z));
 delete landscape.omit;
 const trees=clearEntrances(buildings,data('canopy').filter(([x,z])=>
  !inShoppingCenter(x,z)&&!clearings.some(([a,b,c,d])=>x>=a&&x<=c&&z>=b&&z<=d)&&!excluded.has(x*65536+z)));
 const relief=data('heights');
 console.log('Surroundings:',buildings.length,'automatic outlines,',detailed.length,'custom lots,',trees.length,'canopy peaks.');
 return {buildings,detailed,trees,relief,landscape,paint}
}
