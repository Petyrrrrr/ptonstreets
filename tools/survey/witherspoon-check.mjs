import {strict as assert} from 'node:assert';

// The dark stone skirt used to run in front of the recessed shop door.
// At shin height all three door leaves should be behind the limestone
// piers. The middle one is deeper than either of the two shop doors.
function checkPaperThresholds(scene){
 const positions=[156.15,154.03,151.92],front=[-Infinity,-Infinity,-Infinity];
 for(const {geometry} of scene.children){
  const p=geometry.attributes.position.array;
  // Front-facing quads on this elevation are parallel to the YZ plane.
  for(let i=0;i+11<p.length;i+=12){
   const x=p[i];
   if(x< -7.1||x> -6.24||p[i+3]!==x||p[i+6]!==x||p[i+9]!==x)continue;
   if((p[i+1]-.43)*(p[i+7]-.43)>0)continue;
   for(let j=0;j<positions.length;j++){
    const u=positions[j];
    if((p[i+2]+u)*(p[i+8]+u)<0)front[j]=Math.max(front[j],x)
   }
  }
 }
 for(let j=0;j<positions.length;j++)
  assert.ok(Number.isFinite(front[j])&&front[j]< -6.58,'Missing or blocked threshold at '+positions[j]);
 assert.ok(front[1]<Math.min(front[0],front[2])-.11,'Check the recess under the arched fanlight')
}

// Check the links themselves. A flood fill can get from Palmer Square East
// to Witherspoon via Nassau even when the narrow archway is walled up.
export function checkWitherspoon({heightAt,allowed,directory,network,scene}){
 checkPaperThresholds(scene);
 const exit=network.roads.find(r=>r.id===736539048);
 assert.ok(exit?.open&&exit.oneWay,'Missing the service exit at 195 Nassau');
 const bayard=network.footways.find(r=>r.name==='Bayard Lane');
 assert.ok(bayard?.path.length>=20,'Missing the western walk on Bayard');
 const routes=[
  ['Bayard west sidewalk',bayard.path],
  ['First Baptist crossing',[[-175.116,-330.83],[-175.116,-299.07]]],
  ['Palmer Square passage',[[-64.09,-114.399],[-40.954,-114.399],[-37.16,-112.481],
    [-25.882,-112.471],[-8,-112.193],[0,-112.16]]],
  ['Witherspoon west sidewalk',[[-6.992,-51.7],[-6.858,-79.46],[-6.289,-91.101],
    [-5.519,-96.5],[-5.671,-110.6],[-5.371,-119],[-4.434,-130],[-4.298,-140],
    [-3.258,-163],[-3.184,-174.28],[-39.831,-174.211]]],
  ['Paper Source and the inside of the Hulfish corner',[[-5.229,-151.8],[-5.229,-171.592],
    [-8.972,-171.592],[-12.4,-172.98],[-26.4,-173.16]]],
  ['Griggs driveway',[[-25.8,-179.99],[-25.8,-193.44],[-24.605,-206.544],[-17.392,-206.697],[-17.392,-213.566]]],
  ['Griggs pay station',[[-8.092,-179.382],[-8.092,-187.867],[-8.092,-188.78],[-12.33,-188.722]]],
  ['Griggs path to Witherspoon',[[-13.254,-188.72],[-13.254,-198.53],[-12.56,-204.766],[-6.453,-204.602],[-2.061,-204.454]]],
  ['West side of Witherspoon',[[-3.257,-172.85],[-3.184,-184.484],[-2.493,-194.777],
    [-1.911,-207.04],[-2.227,-213.385],[-2.316,-222.45],[-2.489,-227.176],[-1.168,-232.916],
    [-1.202,-245.665],[-.91,-255.683],[1.103,-258.75],[1.534,-263.811],[-2.121,-269.243]]],
  ['Path beside 74',[[-1.377,-249.072],[-18.464,-249.072]]],
  ['Arts Council pavement',[[1.46,-276.461],[1.231,-290.678],[1.258,-303.383],[1.804,-313.94],[1.805,-326.994],[1.842,-333.247]]],
  ['First entry stair',[[1.46,-287.022],[-3.35,-287.022],[-3.36,-289.234],[-5.51,-289.294]]],
  ['Second entry stair',[[1.173,-294.173],[-3.188,-294.173],[-3.368,-289.989]]],
  ['Arts Council studio',[[1.697,-311.941],[-5.854,-311.941],[-6.051,-313.14],[-7.003,-313.668],[-7.143,-324.087]]],
  ['195 Nassau exit',[[492.1,0],...exit.path]]
 ];
 let samples=0;
 for(const [name,path] of routes)for(const offset of [-.34,0,.34]){
  for(let i=1;i<path.length;i++){
   const [x,z]=path[i-1],[u,v]=path[i],h=Math.hypot(u-x,v-z),n=Math.ceil(h/.039);
   for(let j=0;j<=n;j++){
    const a=x+(u-x)*j/n+offset*(v-z)/h,b=z+(v-z)*j/n-offset*(u-x)/h;
    assert.ok(allowed(a,b)&&Number.isFinite(heightAt(a,b)),name+' blocked at '+[a,b]);
    samples++
   }
  }
 }
 const west=[
  'Small World Coffee','Chez Alice','Jules Thin Crust','Mamoun’s Falafel','Olives',
  'Mandalay Trading Co.','The Alchemist & Barrister','Purinsu Ramen','O’Bagel',
  'Dvaraka Indian Cuisine','Paper Source','Casa Aziz Salon','Elements','A Little Taste of Cuba',
  'Arts Council of Princeton'
 ];
 // The pub wall used to run through the approach to the French doors.
 // There is a recess beside the tables, with a low bench across from it.
 assert.ok(allowed(-9.25,-113.21)&&!allowed(-9.25,-113.62),'Check the pub return behind the menu');
 assert.ok(!allowed(-12.82,-113.23)&&allowed(-12.82,-112.78),'Check the first alley table');
 assert.ok(!allowed(-20,-111.77)&&allowed(-20,-112.04),'Check the bench along the south wall');
 assert.ok(allowed(-3.355,-121.55)&&!allowed(-3.355,-120.54),'Check the lamp by the pub entrance');
 let previous=0;
 for(const name of west){
  const matches=directory.filter(d=>d.name===name);
  assert.equal(matches.length,1,'Expected a single finder entry for '+name);
  const [entry]=matches;
  assert.ok(entry.nx>.97&&entry.x<0&&entry.z<previous,'Check shop order at '+name);
  previous=entry.z
 }
 const lan=directory.find(d=>d.name==='Lan Ramen');
 const mistral=directory.find(d=>d.name==='Mistral');
 assert.ok(mistral?.nz>.97&&mistral.address==='66 Witherspoon St','Check the Griggs entrance');
 assert.ok(!allowed(-15,-186.669)&&!allowed(-4.6,-209.806),'Retain iron fences around Griggs');
 assert.ok(!allowed(.101,-218.64),'Cafe tables block movement');
 // The door beside No. 70 sits behind both the ochre shop and the stone
 // pier. The narrow paved approach must stop at the door, clear of both walls.
 assert.ok(allowed(-5.18,-226.36)&&!allowed(-6.22,-226.36),'Check the recess beside No. 70');
 assert.ok(!allowed(-5.18,-225.14)&&!allowed(-5.18,-227.86),'Retain the two sides of the recess');
 assert.ok(allowed(-4,-229.245)&&!allowed(-5,-229.245),'Check the No. 70 shop threshold');
 assert.ok(allowed(-3.3,-220.72)&&!allowed(-4.06,-220.72),'Keep the walk clear of the Elements steps');
 assert.ok(lan?.nz<-.97&&lan.address==='4 Hulfish St','Check the return into Hulfish');
 assert.ok(!allowed(-7.415,-167.168)&&!allowed(-7.74,-169.311),
   'Keep the raised salon steps and the adjacent well out of the public walk');
 for(const [x,z] of [[-2.671,-151.812],[-2.499,-158.799],[-2.21,-165.11],[-7.771,-172.649]])
  assert.ok(!allowed(x,z),'Missing collision at the curb fixture at '+[x,z]);
 assert.ok(!allowed(-43.835,-117.229),'The covered passage must retain its north wall');
 for(const s of [287.022,294.173,311.941]){
  const count=s>300?5:4;
  const end=count===5?-2.431:-1.721;
  for(let i=0;i<=count;i++){
   const x=end+.369*(count-i+.5);
   const expected=.157+.702*i/count;
   assert.ok(allowed(x,-s)&&Math.abs(heightAt(x,-s)-expected)<.002,'Arts Council stair '+s+' tread '+i)
  }
 }
 assert.ok(!allowed(-.549,-290.661),'The central brick planter separates the stairs');
 console.log('Witherspoon, passage, Bayard, First Baptist and 195 Nassau',samples,'clear samples')
}
