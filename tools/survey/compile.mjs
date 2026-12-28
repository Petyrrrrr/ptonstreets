import {inn} from './inn.mjs';
import {nassau} from "./nassau.mjs";
import fs from 'node:fs';
const root='../../site/downtown/';
const town=JSON.parse(fs.readFileSync('../../site/streets/town.json')), frames=JSON.parse(fs.readFileSync('../../evidence/frames.json'));
const ring=id=>town.buildings.find(b=>b[0]===id)[1][0];
const survey={
 units:'metres, X along Nassau toward Witherspoon, Z toward campus. Street faces use local compass directions.',
 method:'Rectified footprint edges from the map extract, frontage order from Palmer Square, details interpreted by eye from street images. Dimensions, relative heights, setbacks, unit boundaries and camera positions are estimates.',
 sources:{shops:'https://palmersquare.com/shop/',dining:'https://palmersquare.com/dine/',plan:'https://palmersquare.com/wp-content/uploads/2025/05/website_directory.pdf',cafe:'https://princetonsoupandsandwich.com/pages/princeton',bowls:'https://www.playabowls.com/location/princeton',frame:'https://www.framebridge.com/pages/princeton',images:'July 20 2024 © Grab and KartaView Contributors, CC BY-SA 4.0. Additional visual reference at 30 Palmer Square East from supplied Street View screenshot.'},
 plots:Object.fromEntries([78,422,182,441,81,131,132,133,134].map(id=>[id,ring(id)])),
 zones:{},unitsById:{},photos:[]
};
const unit=(id,name,address,plot,face,span,photos=[],style=0,use=1)=>survey.unitsById[id]={name,address,plot,face,span,photos,style,use};
const E=' Palmer Square East',W=' Palmer Square West',H=' Hulfish St';
const snap=n=>Math.round(n*10)/10;
let [a,b,c,d,e]=ring(78),z0=snap((b[1]+c[1])/2),east=b[0].toFixed(1)*1,west=snap(c[0]);
const zone=(id,plot,bounds,height)=>survey.zones[id]={plot,bounds,height};
zone('inn',78,[west,z0,east,-108.5],20.2);
zone('court',78,[-121.4,snap((d[1]+e[1])/2),west,-121],14.8);
zone('westInn',78,[-139.1,-168.9,-121.4,-121.3],13.2);
unit('soup','Princeton Soup & Sandwich Company','30'+E,78,'N',[west,east],['B1685','B1688','B1691','B1694','B1639']);
Object.assign(survey.unitsById.soup,{returnZ:[z0,-159],porch:[6.19,10.34,1.75,3.33],arches:[[3.16,4.94],[13.18,4.75]],view:[-69.7,-180.55,2.535,.149],trees:[[-82.32,-174.38],[-84.39,-174.4]],lamp:[-70.31,-174.53]});
unit('frame','FRAMEBRIDGE','28'+E,78,'E',[-159,-145],['B1594','B1619'],2,3);
unit('hotel','NASSAU INN','10 Palmer Square',78,'E',[-112.4,-100.4],['B1565','B1569'],5,3);
survey.unitsById.hotel.view=[-65.03,-106.4,Math.PI/2,.057];
zone('east',422,[-56.7,-170.8,-40.9,-64],14.53);
unit('playa','PLAYA BOWLS','10'+H,422,'N',[-56.7,-40.9],['B1650','R1634','R1628']);
Object.assign(survey.unitsById.playa,{returnZ:[-170.8,-158.9],arcade:[5.36,4.12,4.68],view:[-63.65,-179.9,-2.405,.14]});
unit('toys','jaZams','25'+E,422,'W',[-158.9,-116.45],['R1575','R1597','R1614'],0,2);
unit('teresa','TERESA CAFFÉ','23'+E,422,'W',[-112.4,-100.4],['R1568'],1,0);
survey.unitsById.teresa.note='June 2026 panorama shows number 23 under the east arcade opposite the Inn. Position and recess depth are estimated.';
survey.unitsById.teresa.view=[-63.30,-106.4,-Math.PI/2,.08];
zone('alo',441,[-124,-203,-106.8,-188.6],11.6);
zone('garage',182,[-105.65,-201.5,-50,-186.85],15.35);
survey.zones.garage.portal={center:-63.25,spring:3.576,rise:.374,width:4.1,photos:['F1522','F1541','F1564','F1577','F1583','R1645']};
zone('halo',81,[-49.77,-197.5,-34,-186.9],10.3);
zone('terrace',null,[-157,-207,-130,-196],11.2);
for(const [id,name,n,plot,range,key,p,k] of [
 ['alo','alo',23,441,[-124,-106.8],'R1700',5,1],
 ['rhone','RHONE',19,182,[-105.65,-96],'R1687',5,1],
 ['ref','REFORMATION',15,182,[-96,-85],'R1679',2,1],
 ['brandy','BRANDY MELVILLE',11,182,[-85,-66.06],'F1637',3,1],
 ['pub','HALO PUB',9,81,[-49.77,-41.9],'R1645',5,0],
 ['cake','HALO FÊTE',5,81,[-41.9,-34],'R1645',6,0],
 ['med','MEDITERRA',29,null,[-157,-130],null,1,0]
])unit(id,name,n+H,plot,'S',range,key?[key]:[],p,k);
for(const [id,n,from,to] of [[131,8.7,-133.1,-121],[132,9.9,-144.6,-133.1],[133,8.3,-151.1,-144.6],[134,11.4,-173.4,-151.1]])zone('p'+id,id,[-169.9,from,-156.7,to],n);
for(const [id,name,n,plot,face,from,to,p,k] of [
 ['lace','LACE SILHOUETTES',51,131,'E',-127,-121,6,1],['olsson','OLSSON’S FINE FOODS',53,131,'E',-133.1,-127,0,0],
 ['optic','MORGENTHAL FREDERICS',57,132,'E',-138.9,-133.1,5,2],['g','gorjana',59,132,'E',-144.6,-138.9,2,2],
 ['row','ROWAN',63,133,'E',-151.1,-144.6,7,2],['bar','BARBOUR',67,134,'E',-158.6,-151.1,0,1],
 ['john','JOHNNY WAS',69,134,'E',-166.4,-158.6,1,1],['nic','NIC + ZOE',73,134,'E',-173.4,-166.4,3,1],
 ['blue','bluemercury',72,78,'W',-168.9,-151.4,3,2],['lindt','Lindt Chocolate',68,78,'W',-151.4,-134.8,5,0],
 ['tap','YANKEE DOODLE TAP ROOM','10B',78,'W',-134.8,-121.3,0,0]
])unit(id,name,n+W,plot,face,[from,to],[],p,k);
// Survey of both sides of the west lane. Limits in increasing Z, front first in X.
survey.sources.west='Palmer Square West, June 2026. Visual interpretation of the user-provided image, a frontal storefront view and adjacent panoramas. The reference photograph is separate from the materials.';
survey.sources.lindt='https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.3504149,-74.661965&heading=93.44&pitch=-1.93&fov=75';
const westSide={
  lindt:{span:[-150.2,-138.4],edge:-137.74,view:[-146.70,-145.25,-2.1608,-.060],eaves:3.78,archHeight:3.626,door:2.1,canopy:3.64,porticoEnd:8.38,bays:2},
  tap:{span:[-138.4,-121.3],edge:-129.14,view:[-140.36,-137.04,-1.62,.086],terrace:[-137.42,-135.99,-129.1,-123.01],chimney:[-130.7,-132.10,10.35]},
  blue:{span:[-168.9,-154.7],edge:-138.36,view:[-146.55,-160.81,-1.521,.11],passage:[-154.7,-150.2]},
  lace:{span:[-126.15,-120.97],edge:-154.65},olsson:{span:[-132.36,-126.15],edge:-156.13},optic:{span:[-139.98,-132.36],edge:-156.13},
  g:{span:[-144.71,-139.98],edge:-156.39},row:{span:[-151.15,-144.71],edge:-156.39,view:[-145.44,-146.24,1.446,.103]},
  bar:{span:[-157.94,-151.15],edge:-156.52},john:{span:[-165.6,-157.94],edge:-156.65},nic:{span:[-173.4,-165.6],edge:-156.65}
};
for(const [id,value]of Object.entries(westSide))Object.assign(survey.unitsById[id],value);
zone('westInn',78,[-124.61,-168.9,-121.4,-121.3],7.06);
zone('p131',131,[-167.9,-126.15,-154.65,-120.97],7.092);
zone('p132',132,[-169.9,-139.98,-156.13,-126.15],6.02);
zone('p133',133,[-169.9,-151.15,-156.39,-139.98],6.53);
zone('p134',134,[-169.9,-157.94,-156.52,-151.15],6.15);
zone('northCorner',134,[-169.9,-173.4,-156.65,-157.94],9.8);
survey.zones.court.height=7.54;
zone('courtNorth',78,[-117.42,-143,-89.2,-135.66],10.18);
zone('courtUpper',78,[-99.2,-135.66,-89.2,-121.01],10.12);
survey.align={reference:"https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=40.3504149,-74.661965&heading=93.44&pitch=-1.93&fov=75",size:[2088,1188],cameraHeight:2.43,fov:55,landmarks:{entrance:[443,465],canopy:[407,334],rightPost:[1245,727],chimney:[1158,80],lamp:[1456,354],step:[461,842],awn:[910,556],dormer:[973,205],gable:[136,125]},notes:'Pixel locations estimated by eye for the reference composition. Street-level reference camera lowers to pedestrian eye height on movement.'};

const dir=root+'survey/';
fs.mkdirSync(dir,{recursive:true});
for(const [key,caption] of Object.entries({B1691:'Princeton Soup & Sandwich Company · Hulfish frontage',B1688:'Recessed entrance and outdoor seating',B1685:'The two façades at Palmer Square East',B1701:'Nassau Inn courtyard',B1650:'Playa Bowls · corner arcade',R1645:'Hulfish Garage and Halo Pub',F1637:'Hulfish Street storefronts',R1687:'North side of Hulfish Street'})){
 const meta=frames[key];
 if(!fs.existsSync(dir+key+'.jpg'))throw Error('Missing '+key);
 survey.photos.push({key,caption,...meta,url:'https://kartaview.org/details/'+meta.seq+'/'+meta.index});
}
for(const [k,v]of Object.entries(survey.unitsById))for(const f of v.photos)if(!frames[f]&&!fs.existsSync('../../site/streets/img/'+f+'.jpg'))throw Error(k+' '+f);
survey.nassau=nassau(town);
survey.inn=inn(town);
survey.sources.teresa='https://palmersquare.com/directory/teresa-caffe/';
survey.sources.jazams='https://palmersquare.com/directory/jazams/';
town.survey=survey;
import {neighborhood} from './neighborhood.mjs';
town.network=JSON.parse(fs.readFileSync('../../evidence/network/streets.json'));
town.neighborhood=neighborhood();
fs.writeFileSync(dir+'observations.json',JSON.stringify(Object.fromEntries(Object.entries(frames).map(([key,f])=>[key,{...f,url:'https://kartaview.org/details/'+f.seq+'/'+f.index} ])),null,2));
console.log('Compiled',Object.keys(survey.unitsById).length,'survey units.');
survey.addresses={};
for(const [road,rows] of Object.entries({
 'Palmer Square West':[['VERONICA BEARD',5],['FAHERTY',7],['HERMÈS',17],['MIYA TABLE & HOME',27],['THOMAS SWEET',29],['ROJO’S ROASTERY',33],['the bent spoon',35],['LE LABO',39],['HIGHBAR BOUTIQUE',41],['LILLY PULITZER',45],['DANDELION',47]],
 'Palmer Square East':[['ARHAUS',17],['Triumph Brewing Company',20],['J.CREW',1]],
 'Nassau St':[['Jammin’ Crepes',20],['MORNING GLORY',20],['MILK & COOKIES',20],['SAKRID COFFEE',20],['NASSAU BARBERS',20],['ZOË',30],['lululemon',36],['Madewell',38],['URBAN OUTFITTERS',42],['WARBY PARKER',46],['POLO RALPH LAUREN',54],['MUSEUM STORE',56],['PNC BANK',76],['KUNG FU TEA',80],['PROOF',84],['MTea',86],['HAMILTON',92]],
 'Chambers St':[['GRADUATE PRINCETON',10]],
 'Palmer Square':[['Winberie’s',1]]
}))for(const [name,no]of rows)survey.addresses[name]=no+' '+road;
survey.sources.local='https://www.experienceprinceton.org/directory';
survey.sources.hotel='https://www.hilton.com/en/hotels/pctgpgu-graduate-princeton/hotel-location/';
survey.sources.cookies='https://www.experienceprinceton.org/post/experience-princeton-business-spotlight-on-milk-and-cookies';
survey.sources.barber='https://www.nassaubarbers.com/';
survey.sources.sakrid='https://sakridcoffeeroasters.square.site/';
survey.sources.nassau='Nassau Street includes historical tenants. Store numbers can be shared. Each bay is an estimated subdivision.';
fs.writeFileSync(root+'town.json',JSON.stringify(town));
fs.writeFileSync(dir+'frontages.json',JSON.stringify(survey,null,2));
