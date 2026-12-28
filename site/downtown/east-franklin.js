// The court at 278 Franklin. A roof inferred from the outer ring alone
// covers the courtyard and sets the ridge roughly three meters too high.
import {anchor,ivory} from './east-houses.js';
const {PI,sin,cos}=Math;
const brick=0xf1c3ad,roof=0x626461,green=0x506455,wall=0xe7dabf;

export function eastFranklin(h,e,insert){
 const {move,point}=anchor(h,1098.145,-684.515,.1252);
 const {box}=h;
 // The transverse rear roof connects the two shallower gables either
 // side of the central opening in OSM relation 13709987.
 move(-.381,-8.267);
 e.mass(21.487,8.242,2.814,brick,'redbrick');
 e.pitched(0,0,21.487,8.242,2.797,1.151,brick,'redbrick',roof,ivory);
 move(-.381,-16.519,PI);
 for(const x of [-8.944,-5.517,-2.994,1.212,5.723,8.173])insert(3,x,.894,.046,1.661,1.274);
 for(const s of [-1,1]){
  const x=s<0?-6.146:6.627,w=s<0?8.997:8.171;
  const y=s<0?2.694:2.739,rise=s<0?1.169:1.178;
  move(x,0);
  e.mass(w,8.351,y,brick,'redbrick');
  e.gable(0,0,w,11.548,y-.019,rise,s<0?0xd7d6c4:green,e.lap,roof,ivory,.347);
  box(0,y-.225,.171,w+.729,.246,.392,ivory);
  for(const f of [-1,1]){
   const X=(w*.5+.347)*f,Y=y+rise-.019;
   e.face([X,y-.326,.353],[X,y-.192,.353],[0,Y-.111,.353],[0,Y-.248,.353],ivory);
  }
  const n=s<0?5:3,mid=s<0?-1.645:.469,bay=s<0?.805:1.315;
  h.wall(mid,.388,.044,n*bay+.234,2.079,ivory);
  for(let j=0;j<n;j++){
   const u=mid+(j-(n-1)/2)*bay;
   h.wall(u,.477,.067,bay-.085,1.908,0x48545a,'lite');
  }
  box(mid,.347,.105,n*bay+.28,.097,.183,ivory);
  move(x+s*w*.5,-4.157,s*PI/2);
  for(const u of [-2.343,.375,2.339])insert(4,u,.953,.059,1.208,1.251);
  move(x-s*w*.5,-5.976,-s*PI/2);
  insert(3,0,.59,.058,2.87,1.877);
 }
 move(.491,-.156);
 e.mass(4.384,3.771,2.593,brick,'redbrick');
 insert(10,-.563,.143,.063,1.159,2.167);
 h.wall(.879,.184,.062,1.398,2.098,ivory);
 h.wall(.879,.25,.078,1.27,1.957,0x4e5152,'lite');
 // Keep the underside open. Two outer supports sit against the wall
 // and the nearer pair lands inside the nearer arc of the driveway.
 const center=-.974;
 move();
 box(center,2.411,2.461,8.044,.226,5.064,ivory);
 box(center,2.617,2.461,8.124,.06,5.147,roof);
 for(const s of [-1,1]){
  for(const [u,v] of [[3.768,.429],[2.195,4.932]]){
   box(center+s*u,-.131,v,.186,2.587,.19,ivory);
  }
  const u=s<0?-9.674:8.723,w=s<0?4.798:6.518;
  box(u,-.176,3.791,w,1.579,.172,wall);
  box(u,1.366,3.791,w+.07,.088,.252,ivory);
  box(u+s*(w*.5-.084),-.175,1.593,.17,1.577,4.366,wall);
 }
 // Use one annulus and extend it to the back edge of the walk.
 // Each paved strip has its own bearing at the meeting with the verge.
 const pavement=0x999893;
 const arc=(s,i,r)=>[center+s*r*sin(i*PI/20),.109,8.412-r*cos(i*PI/20)];
 for(const s of [-1,1]){
  const a=4.334,b=7.638;
  for(let i=0;i<10;i++){
   e.face(arc(s,i,a),arc(s,i,b),arc(s,i+1,b),arc(s,i+1,a),pavement,'asphalt',.332,.098);
  }
  const edge=r=>[center+s*r,.109,15.678+.2033*(center+s*r)];
  e.face(arc(s,10,a),arc(s,10,b),edge(b),edge(a),pavement,'asphalt',.332,.744);
 }
 e.face([-.992,.132,-.146],[.444,.132,-.146],[.444,.132,1.035],[-.992,.132,1.035],0xd0c8bb,'concrete');
 for(const [u,v,y,width] of [[-.984,10.819,13.44,.915],[7.566,7.94,11.249,.834],
   [-10.218,2.213,14.573,.738],[8.994,12.153,16.877,.789]]){
  e.gardenTree(...point(u,v),y,width);
 }
 h.at();
}
