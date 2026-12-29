// The recessed entrance at 249 divides the showroom into two broad wings.
// The 2015 roof grid clearly separates three parallel east-west ridges.
import {tiles} from './east-finishes.js';
const {PI}=Math;
const dark=0x4a3328,brick=0xe3b09b,gray=0x525356;

export function eastCycles(h,e){
 const {at,box,wall,floor,streetAsset}=h;
 const {mass,face,door,legend,visit,apron}=e;
 apron(747.862,775.549,9.549,19.811,0xc8bdae,'concrete',.123);
 apron(748.192,756.472,9.544,15.569,0x9a9690,'asphalt',.132);
 at();
 for(const x of [748.472,751.077,753.691,756.274])floor(x,.156,12.955,.079,5.029,0xeee6cc);
 for(const x of [749.829,752.386,754.997])box(x,.138,14.629,1.713,.139,.166,0xc5bfb5);
 const bikes=showroom(h);
 h.level(761.735,19.714,()=>{
  for(const [x,z,w] of [[753.851,17.776,10.55],[769.62,17.804,10.546],[761.735,19.916,5.238]]){
   const entry=w<6,d=27.063-z,t=3.481,r=entry?5.883:6.487;
   at(x,z,PI);
   mass(w,d,t,brick,'redbrick',3.171,1.936);
   const half=w/2+.137,mid=entry?-4.561:-5.687;
   // The back wall is a little higher than the public elevation.
   for(const [b,q] of [[.34,3.325],[-d-.217,4.03]]){
    face([-half,q,b],[half,q,b],[half,r,mid],[-half,r,mid],gray,tiles,w/3.637,Math.hypot(b-mid,q-r)/1.814);
    box(0,q-.151,b,w+.289,.169,.148,dark);
   }
   for(const s of [-1,1]){
    const X=s*(w/2-.005);
    face([X,3.411,0],[X,3.411,mid],[X,r,mid],[X,r,mid],brick,'redbrick',-mid*.483,1.427);
    face([X,3.411,-d],[X,3.411,mid],[X,r,mid],[X,4.113,-d],brick,'redbrick',1.78,1.416);
    box(X-s*.321,-.149,.012,.652,3.452,.553,brick,'redbrick',1.744);
   }
   if(entry){
    wall(0,.131,-.163,4.025,2.584,dark);
    for(const s of [-1,1]){
     door(s*.544,.17,-.071,1.021,2.393,dark,'glazing',.827);
     wall(s*1.413,.437,-.082,.651,2.093,0x566468,'lite');
     box(s*1.772,.101,-.042,.091,2.71,.112,dark);
    }
    box(0,2.593,.016,4.102,.591,.243,dark);
    // Two small hanging boards at the entrance. The trade name and
    // letters are an interpretation of the partly hidden lettering.
    for(const s of [-1,1]){
     const u=s*.591;
     for(const v of [-.371,.371])box(u+v,2.962,.339,.022,.287,.024,0x807a65);
     box(u,2.546,.339,1.131,.502,.044,0xb6b49e);
     legend(s>0?'BICYCLES':'JAY’S CYCLES',u,2.574,.368,1.078,.441,'#164d40','#e7dfb7','700','Arial');
    }
   }else{
    box(0,-.132,.029,9.223,.845,.19,brick,'redbrick',1.915);
    box(0,.656,.077,9.129,.103,.321,0xc9b29e);
    const p=(u,y)=>h.xyz(u,y,-.067),bottom=x<760?.502:.002,top=bottom+.496;
    h.quad(p(-4.592,.744),p(4.592,.744),p(4.592,2.96),p(-4.592,2.96),
     0xffffff,bikes,1,1,.975,[0,bottom,1,bottom,1,top,0,top]);
    for(let i=0;i<7;i++)box((i-3)*1.523,.687,.058,.089,2.37,.139,dark);
    for(const y of [.744,2.478,2.984])box(0,y,.071,9.267,.084,.12,dark);
    box(0,3.038,.131,9.239,.271,.249,dark);
    for(let i=-5;i<=5;i+=2)box(i*.761,2.734,.073,.043,.472,.114,dark);
    for(const u of [-3.1,0,3.1]){
     box(u,3.26,.36,.04,.04,.44,dark);
     h.pole(u,3.14,.55,.11,.09,dark,.03,8);
     h.pole(u,3.11,.55,.068,.025,0xffe4ad,.068,6);
    }
   }
  }
 });
 // Bikes and packing boxes in front of the left showroom. Keep the
 // forecourt open opposite the entry and the three parking spaces.
 for(const [x,z,yaw] of [[759.422,16.232,.939],[764.374,16.206,.953],
  [766.917,16.136,1.336],[769.462,16.037,1.112],[771.992,16.106,1.054],
  [768.247,14.711,.369],[769.126,14.189,.349],[770.029,13.806,.327]]){
  streetAsset('bike',x,z,yaw,.522);
 }
 for(const [x,z,yaw] of [[773.435,16.512,3.217],[775.193,16.231,2.978]]){
  at(x,z,yaw);
  box(0,.107,0,1.488,.771,.304,0xb19978);
  legend('TREK',0,.337,.165,.87,.288,null,'#302b26','bold italic','Arial');
  for(const i of [-1,1])box(i*.594,.099,0,.044,.79,.318,0xd8c4a6);
 }
 for(const x of [757.621,765.526,774.419])e.planter(x,14.838,.623,.125);
 e.hedge(764.306,771.617,10.724,.622,.848);
 e.hedge(757.214,759.451,11.661,.759,.804);
 visit('Jay’s Cycles','249',761.742,19.693,26.256,[761.244,2.314,PI+.029,.088]);
 at();
}

// Original small canvas viewed behind the window jambs. Use light and
// dark tyres, frames and helmets to distinguish it from a café display.
function showroom(h){
 return h.canvas('Cycle showroom',1024,512,g=>{
  const rect=(x,y,w,t,c)=>{g.fillStyle=c;g.fillRect(x,y,w,t)};
  const line=(a,b,c,w)=>{
   g.strokeStyle=c;g.lineWidth=w;
   g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();
  };
  const wheel=(x,y,r)=>{
   for(const [rad,w,c] of [[r,5,'#201f1d'],[r-2,1.4,'#ada293']]){
    g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(x,y,rad,0,2*PI);g.stroke();
   }
   for(let j=0;j<8;j++)line([x,y],[x+r*Math.cos(j*PI/4),y+r*Math.sin(j*PI/4)],'#a69587',.83);
  };
  const paints=['#cc623e','#c8bc8d','#669087','#ba3928','#8d9baf','#ded1ae'];
  function bicycle(x,y,scale,c,angle=0){
   g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
   const a=[0,0],b=[91,0],d=[38,4],e=[26,-37],f=[74,-38];
   for(const u of [a,b])wheel(...u,26.476);
   for(const [p,q] of [[a,d],[a,e],[e,d],[e,f],[d,f],[f,b]])line(p,q,c,3.87);
   line(e,[22,-49],'#232221',3.69);line([14,-49],[32,-49],'#242424',5.88);
   line(f,[78,-49],'#252525',3.66);line([78,-49],[89,-49],'#232323',3.88);
   g.restore();
  }
  for(let row=0;row<2;row++){
   g.save();g.translate(0,row*256);
   const gradient=g.createLinearGradient(0,0,0,256);
   for(const [p,c] of [[0,'#776950'],[.35,'#43392f'],[.7,'#4a4943'],[1,'#7a6e5e']])gradient.addColorStop(p,c);
   rect(0,0,1024,256,gradient);
   for(let i=0;i<6;i++){
    const x=i*171,k=i+row*2;
    rect(x+29,22,114,6,'#f0dcaa');
    rect(x+13,65,146,82,i%2?'#423a33':'#373330');
    if(k%3===0){
     for(let j=0;j<8;j++)rect(x+16+j*17,69+(j%3)*4,13,43,paints[(k+j)%6]);
     wheel(x+36,136,28);wheel(x+133,122,31);
    }else{
     bicycle(x+36,145,.833,paints[k%6],-.326);
     for(let j=0;j<3;j++)line([x+148-j*20,61],[x+148-j*20,94],'#897767',1.88);
    }
   }
   const count=row?5:6;
   for(let j=0;j<count;j++){
    const x=46+1024*j/count,y=212-8*((j+row)%2),c=paints[(j+row*3)%6];
    bicycle(x,y,row?1.241:1.017,c);
   }
   for(let i=0;i<6;i++)rect(i*171+2,0,161,256,i%2?'rgba(120,152,173,.21)':'rgba(99,133,146,.25)');
   g.restore();
  }
 });
}
