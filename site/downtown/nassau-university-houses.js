// Three smaller houses between Aaron Burr Hall and the mansards. Widths
// come from the mapped street fronts. See evidence/central-campus.md.
import {stairs,balustrade} from './nassau-stoops.js';
const {PI,sin,cos,hypot}=Math;
const white=0xf4efe4,slate=0x636361,green=0x244236,stone=0xada398;

export function universityHouses(g){
 g.apron(287.55,9.743,304.435,11.321,0xd7ccba);
 g.apron(304.349,9.299,318.142,10.046,0xd9cdbd,'concrete',.111);
 g.apron(318.073,9.304,334.367,9.948,0xd3c8b2,'concrete',.114);
 whiteHouse(g);
 blueHouse(g);
 peachHouse(g);
 g.at()
}

function shell(g,l,n,r,s,d,h,peak,tone,deck,trim=white,roof=slate){
 const {at,xyz,box,wall,windowsInRow}=g;
 const x=(l+r)/2,z=(n+s)/2,a=PI+Math.atan2(n-s,r-l),w=hypot(l-r,n-s);
 const half=w/2;
 at(x,z,a);
 g.body(w,d,h,tone);
 box(0,-.036,-d/2,w+.064,deck+.046,d+.054,stone,g.ashlar,2.641);
 g.pitched(-half,half,h,peak,d,roof,{key:'masonry',end:tone,over:.242});
 box(0,h-.168,.067,w+.383,.176,.391,trim);
 for(const side of [-1,1]){
   wall(side*(half-.083),deck,.019,.166,h-deck,trim);
   const [u,,v]=xyz(side*half,0,-d/2);
   at(u,v,a+side*PI/2);
   for(const y of [deck+.648,deck+.648+(h-deck)/2])windowsInRow(0,d,y,1.659,3,0);
   wall(0,h-.173,.031,d,.169,trim);
   g.light(0,h+.114,.721,1.056,2,.106);
   at(x,z,a)
 }
 return {x,z,a,w}
}

function whiteHouse(g){
 const {box,light}=g,h=6.781,deck=.912;
 shell(g,290.25,14.15,301.69,14.11,8.969,h,8.938,0xfff9ee,deck,white,0x757b79);
 box(.386,.009,-10.218,10.231,2.971,2.597,0xeee8d9,g.siding,1.29);
 box(.386,2.941,-10.218,10.472,.143,2.837,slate);
 for(const u of [-4.324,-2.162,0,2.162,4.324]){
   for(const y of [1.478,4.351]){
     if(!u&&y<3)continue;
     light(u,y,.986,1.832,0,.063,green);
     box(u,y-.071,.086,1.166,.081,.179,white)
   }
 }
 light(0,deck,1.211,2.257,6,.075);
 box(0,3.171,.119,1.493,.162,.302,white);
 box(0,.062,.421,1.712,deck-.054,.933,0x8c8a84);
 stairs(g,0,deck,.862,1.674,5,1.538,{landing:1.288,tint:0x828885,rail:0x5d625e});
 // The June view resolves a chimney on the right end of the ridge.
 box(4.624,h+.061,-4.191,.733,2.887,.799,0xc7a187,'redbrick',2.174);
 box(4.624,h+2.887,-4.191,.882,.139,.913,0x965e4b);
 g.landmarks.campus159=g.xyz(0,h,.077)
}

function blueHouse(g){
 const {at,xyz,box,quad,light,pole,wall}=g;
 const deck=.639,h=7.066,blue=0x648da5;
 const {x,z,a,w}=shell(g,308.37,12.57,316.46,12.48,6.554,h,9.167,blue,deck);
 // A lower rear range extends farther west than the narrow street front.
 const [u,,v]=xyz(1.057,0,-6.375);
 at(u,v,a+.0453);
 g.body(10.731,9.712,6.347,blue);
 g.pitched(-5.366,5.366,6.347,7.609,9.712,slate,{ridge:-3.327,end:blue,key:'masonry'});
 for(const y of [1.269,4.132])light(4.163,y,1.118,1.671,2);
 at(x,z,a);
 const c=2.375;
 for(const t of [-c,0,c]){
   for(const y of [1.262,4.408]){
     if(t>0&&y<2)continue;
     g.sash(t,y,.993,1.887,{rows:4,cols:2,frame:white,blind:t===0?.173:.071})
   }
 }
 light(c,deck,1.141,2.407,8);
 box(c,.055,.536,2.078,deck-.048,1.149,stone,'concrete',2.274);
 const top=3.341;
 for(const s of [-1,1]){
   const t=c+s*.905;
   pole(t,deck+.145,.953,.124,top-deck-.232,white,.096,8);
   for(const y of [deck,top-.162])box(t,y,.953,.299,.179,.285,white)
 }
 // White barrel-shaped portico with the slim arched front rim.
 const p=(i,v,dr=0)=>xyz(c+(1.112+dr)*cos(i*PI/12),top+(.554+dr)*sin(i*PI/12),v);
 for(let j=0;j<12;j++){
   quad(p(j,1.297),p(j+1,1.297),p(j+1,-.04),p(j,-.04),slate);
   quad(p(j,1.309,.024),p(j+1,1.309,.024),p(j+1,1.309,-.159),p(j,1.309,-.159),white);
   quad(p(j,1.287,-.159),p(j+1,1.287,-.159),p(j+1,.041,-.159),p(j,.041,-.159),0xd5c9b4)
 }
 wall(c,top-.171,.057,1.938,.171,white);
 stairs(g,c,deck,1.103,1.823,3,.987,{rails:false,landing:.546});
 g.addShop('Morford & Dodds Realty',163,-w/2,w/2);
 g.landmarks.campus163=p(6,1.309,.024)
}

function peachHouse(g){
 const {at,xyz,wall,box,pole,light,stroke,quad}=g;
 const h=7.386,deck=.978;
 const peach=0xf0bc9c,rail=0xc8806a,wood=0x7a4a37;
 const {x,z,a,w}=shell(g,318.99,12.33,331.29,11.84,9.731,h,9.958,peach,deck,green);
 box(0,h-.299,.093,w+.352,.132,.334,wood);
 for(let i=0;i<19;i++){
   const u=(i-9)*.652;
   box(u,h-.571,.141,.099,.292,.394,green);
   stroke(u-.098,h-.428,u+.097,h-.194,.335,.072,wood)
 }
 for(const u of [-4.637,-2.319,0,2.319,4.637])for(const y of [1.511,4.703]){
   if(!u&&y<3)continue;
   light(u,y,1.085,1.922,3,.047,green);
   box(u,y-.074,.083,1.244,.111,.204,green);
   box(u,y+1.916,.061,1.261,.117,.197,green)
 }
 // The double door has a short green pediment below the porch roof.
 wall(0,deck,.038,1.866,2.478,green);
 for(const s of [-1,1]){
   light(s*.402,deck+.034,.804,2.323,7,.069);
   box(s*.877,deck,.091,.119,2.579,.21,green);
   stroke(s*1.097,deck+2.554,0,deck+2.949,.247,.135,green)
 }
 quad(xyz(-1.091,deck+2.564,.165),xyz(1.091,deck+2.564,.165),
      xyz(0,deck+2.935,.165),xyz(0,deck+2.935,.165),green);
 box(0,deck+2.447,.133,2.079,.128,.337,green);
 const width=9.017,top=3.919,d=1.802;
 const lattice=g.canvas('Nassau lattice',128,128,c=>{
   c.fillStyle='#18271f';c.fillRect(0,0,128,128);
   for(const s of [-1,1])for(let j=-4;j<=8;j++){
     c.strokeStyle=s>0?'#49715b':'#325849';c.lineWidth=6;
     c.beginPath();c.moveTo(0,j*32);c.lineTo(128,j*32+128*s);c.stroke()
   }
 });
 box(0,.031,d/2,width,deck-.037,d,0x244a38);
 wall(0,.145,d+.015,width-.121,deck-.229,0xd9d4ba,lattice,12,1);
 box(0,deck-.122,d/2,width+.138,.145,d+.098,rail);
 balustrade(g,-width/2,width/2,deck,d-.056,rail);
 for(const u of [-4.369,-1.454,1.454,4.369]){
   pole(u,deck+.184,d-.151,.115,top-deck-.338,wood,.098,8);
   for(const y of [deck,top-.194])box(u,y,d-.151,.279,.211,.296,wood);
   box(u,.054,d+.022,.157,.838,.06,green)
 }
 box(0,top,d/2,10.338,.167,d+.261,green);
 quad(xyz(-5.225,top+.149,d+.163),xyz(5.225,top+.149,d+.163),xyz(5.225,top+.479,0),
      xyz(-5.225,top+.479,0),slate,'masonry',4.232,.858);
 g.landmarks.campus169=xyz(0,deck+2.949,.247);
 g.addShop('Survey Research Center',169,-w/2,w/2);
 for(const s of [-1,1]){
   at(x,z,a);
   const [u,,v]=xyz(s*width/2,0,d/2);
   at(u,v,a+s*PI/2);
   stairs(g,0,deck,0,1.455,5,1.447,{landing:0,rail:green,tint:0x8f917f})
 }
}
