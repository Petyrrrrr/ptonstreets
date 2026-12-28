import {strict as assert} from 'node:assert';

// Check the links themselves. A flood fill can get from Palmer Square East
// to Witherspoon via Nassau even when the narrow archway is walled up.
export function checkWitherspoon({heightAt,allowed,directory,network}){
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
 assert.ok(lan?.nz<-.97&&lan.address==='4 Hulfish St','Check the return into Hulfish');
 assert.ok(!allowed(-7.415,-167.168),'The raised salon entrance should stop movement');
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
