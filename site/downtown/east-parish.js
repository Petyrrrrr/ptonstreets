// Open grounds behind the church. School parking, the service drive and
// the cemetery are scenery beyond the public sidewalk. See NASSAU-EAST.md.
import {ivory,slate} from './east-houses.js';
import {fence} from './east-parks.js';
const {PI}=Math;
const asphalt=0xa6a4a0,white=0xe4e1ce;

export function eastParish(h,e){
 parishLot(h,e);
 cemetery(h,e);
 h.at();
}

function parishLot(h,e){
 const {at,box,floor,models,shadow}=h;
 const {face,pitched}=e;
 const left=494.456,right=616.717;
 at();
 // OSM 401767553. Northern parking rows bend slightly to follow the lot.
 face([495.172,.108,-79.917],[617.963,.108,-80.361],[right,.108,-110.747],[left,.108,-113.106],asphalt,'asphalt',12.224,3.321);
 face([560.551,.106,-72.767],[618.237,.106,-72.061],[617.968,.106,-80.396],[560.554,.106,-80.579],asphalt,'asphalt',5.751,.856);
 face([529.214,.107,-74.128],[535.327,.107,-74.128],[534.858,.107,-83.006],[528.711,.107,-83.006],asphalt,'asphalt',.614,.888);
 for(const [x,z,w] of [[492.606,-91.211,4.037],[614.319,-88.99,3.181],[613.727,-104.066,3.308]]){
  floor(x+w/2,.113,z,w,5.146,asphalt,'asphalt',.49,.519);
 }
 const colors=[0xd8d7cc,0x4f5662,0x2e353d,0x7b8e9a,0x733531,0xc0bfb5,0x6a6c66];
 // The short strips on either side of the drive leading from Nassau stop
 // clear of the covered bay and the major trees along the older boundary.
 const rows=[
  [501.692,-83.339,9,2.72,-.016,[0,2,4,7,8]],
  [561.966,-76.803,20,2.645,-.011,[2,3,5,9,13,15]],
  [503.526,-96.009,16,2.638,-.01,[0,1,3,8,9,11,13]],
  [556.543,-93.495,21,2.61,.008,[1,3,6,11,12,15,20]],
  [556.413,-98.614,21,2.61,.008,[4,7,9,10,16,17,19]],
  [557.14,-108.324,14,2.697,-.009,[0,2,5,11]],
  [609.09,-107.206,2,2.628,-.019,[1]]
 ];
 let n=0;
 for(const [x,z,m,w,angle,selected] of rows){
  at(x,z,angle);
  for(let j=0;j<=m;j++)floor(w*j,.132,0,.076,4.957,white);
  for(const j of selected){
   const p=h.xyz((j+.494)*w,0,.09*(j%4-1.5));
   const key=n%3?'sedan':'estate',color=colors[(n*5+Math.floor(n/4))%colors.length];
   models.push([key,p[0],.125,p[2],angle+(n%3?PI:0),color]);
   shadow((j+.49)*w,.139,.013,2.967,5.91);
   n++;
  }
 }
 // The 2015 ground-relative heights have two regular planes meeting
 // above a short, low structure. Its open sides are uncertain.
 at(602.987,-105.061);
 const w=10.303,d=7.428,t=2.522;
 pitched(0,0,w,d,t,1.264,0xded6c7,e.lap,slate);
 box(0,2.348,-d/2,w+.074,.199,d+.143,0xd7d2c7);
 box(0,.114,-d+.12,w,2.234,.231,0xc3bfb3,e.lap,2.626);
 for(const x of [-5.011,-1.687,1.687,5.011])box(x,.099,-.171,.183,2.283,.194,ivory);
}

function cemetery(h,e){
 const {at,box}=h;
 const {face}=e;
 at();
 // OSM 27339706. The southwest edge of the green lies several metres
 // behind the parking area. The central lane runs through to Spruce.
 face([493.342,.058,-119.124],[615.955,.058,-113.305],[609.734,.058,-245.54],[489.37,.058,-208.121],0xbfcd93,'grass',24.25,22.156);
 face([550.304,.097,-104.178],[554.858,.097,-104.178],[550.076,.097,-230.415],[545.586,.097,-229.012],0xb8b3a8,'asphalt',.488,12.684);
 // The boundary seen from Moran is a low, green chain-link fence.
 // Leave a break at the service lane at the north end.
 fence(h,[[545.08,-225.16],[489.68,-207.92],[493.62,-119.13]],1.127);
 fence(h,[[550.58,-226.88],[609.74,-245.31],[615.94,-113.307]],1.127);
 const xAt=z=>615.94+(z+113.307)*.04696;
 for(let j=0;j<26;j++){
  const z=-116.197-j*4.98,x=xAt(z);
  at(x,z,-PI/2-.047);
  // Short lengths of ivy leave some mesh visible above and below.
  h.wall(0,.254,.073,4.924,.586+.231*Math.sin(j*2.38),0x98b57d,'Clipped hedge',3.112,.897);
  for(let i=0;i<4;i++){
   const q=z-1.77+i*1.24;
   h.plant(xAt(q)+.037,q,.823+.181*Math.sin(j+i*2.37),.576,0x658345,5);
  }
  if(j%4!==0)h.plant(x-1.991,z,1.944,2.056,0x71934e,8);
 }
 for(const [z,y,r] of [[-121.551,10.37,.632],[-152.883,14.471,.697],[-168.461,13.534,.73],
    [-188.305,16.47,.862],[-201.347,12.414,.693],[-218.49,15.416,.715],[-237.819,13.417,.79]]){
  h.tree(xAt(z)-2.016,z,y,r);
 }
 const tone=[0xb1a99a,0xbbbbb3,0x908d88,0xd5cfc2,0xc9c6b9,0xb8b5ab,0x847e78];
 // Anonymous markers suggest the rows visible between the trees. Aggregate
 // bands in the height data guide spacing. No individual grave is identified.
 let seed=47461;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(const east of [false,true]){
  for(let j=0;j<(east?17:15);j++){
   const t=-124.44-j*6.119;
   const center=552.58+.03758*(t+104.28);
   for(let i=0;i<18;i++){
    const x=center+(east?1:-1)*(6.689+i*2.891+random()*.377);
    const z=t+(east?.071:.018)*(x-center)+random()*.449;
    if(z<-204.087-(x-489.37)*.306||random()<.204)continue;
    const w=.511+random()*.655,height=.525+random()*.714;
    const color=tone[Math.floor(random()*tone.length)];
    at(x,z,east?-.071:-.018);
    if(random()<.072){
     box(0,.034,0,w,.267,.491,color);
     box(0,.289,0,w*.646,height+.209,.387,color);
     box(0,.489+height,0,w*.723,.139,.435,color);
    }else{
     const half=w*.5,k=.113;
     // Omit the unseen base. The two sides face the neighboring streets.
     for(const s of [-1,1]){
      face([-half,.035,s*k],[half,.035,s*k],[half,height,s*k],[-half,height,s*k],color);
      face([s*half,.035,-k],[s*half,.035,k],[s*half,height,k],[s*half,height,-k],color);
     }
     face([-half,height,-k],[half,height,-k],[half,height,k],[-half,height,k],color);
    }
   }
  }
 }
}
