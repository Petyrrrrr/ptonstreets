// South Stanworth Drive between Bayard Lane and East Stanworth Drive.
// Stations So01-So03, June 2026 field notes. Positions are built on two
// mapped centerline segments (7 m carriageway, 1.8 m verge). How far each
// feature sits along the street is a visual estimate from one direction
// only. Stanworth Lane (x = -352) keeps its own crossings, stop bars and
// N/S stops. Nothing here is placed within 15 m of that junction.
const {PI,hypot,atan2}=Math;

// s runs east from the first point. d is positive to the south (+Z), on
// the right of eastbound traffic.
function segment([x,z],[u,v]){
 const len=hypot(u-x,v-z),ux=(u-x)/len,uz=(v-z)/len;
 return {ux,uz,at:(s,d=0)=>[x+ux*s-uz*d,z+uz*s+ux*d]}
}
// Way 448509233 reversed. The Bayard side runs to the Stanworth Lane node.
const west=segment([-431.35,-615.62],[-357.98,-628.94]);
// Way 11640672. This is the leg ahead of So03 heading east.
const east=segment([-280.23,-628.01],[-267.37,-626.86]);

// Visual estimates in metres along each segment. Edit these if a second
// view or a measurement places them more precisely.
const CROSS=3.5;       // zebra centre, about 17 m east of So03
const STALL=[52,58.1]; // outline box, about 12-18 m east of So02

// So03 east: a white zebra across the street. Bars are spaced the same
// way as the generic crossings in road-markings.js (6 bars over 7 m).
function crossing(p,paint,mark){
 const [cx,cz]=east.at(CROSS);
 if((paint.crossings||[]).some(([x,z])=>hypot(x-cx,z-cz)<8))return;
 const n=6,step=(7-.29)/n;
 for(let i=0;i<n;i++){
  const d=(i+.5-n/2)*step;
  mark(east.at(CROSS-1.153,d),east.at(CROSS+1.153,d),.491,p.white,.027)
 }
}

// So03 east: a yellow pedestrian diamond on the right, with a small black
// diagonal arrow on yellow below it. The back of a sign stands opposite.
// Its face was not seen, so it repeats the near assembly (inferred).
// Symbols only, no lettering. Sizes are standard 30 in / 24x12 in.
function warnings(g,p){
 const ink='#1f2120',amber='#f1c232';
 const walker=p.plate('South Stanworth pedestrian',256,256,c=>{
  c.fillStyle=amber;c.strokeStyle=ink;c.lineWidth=5;c.beginPath();
  for(const q of [[128,4],[252,128],[128,252],[4,128]])c.lineTo(...q);
  c.closePath();c.fill();c.stroke();
  c.fillStyle=ink;c.beginPath();c.arc(134,70,15,0,2*PI);c.fill();
  c.lineWidth=17;c.lineCap='round';c.lineJoin='round';
  for(const row of [[[130,96],[120,150]],[[120,150],[98,196]],[[120,150],[150,198]],
                    [[96,128],[118,104],[146,112],[164,138]]]){
   c.beginPath();for(const q of row)c.lineTo(...q);c.stroke()
  }
 },true);
 const arrow=p.plate('South Stanworth arrow',256,128,(c,w,h)=>{
  c.fillStyle=amber;c.fillRect(0,0,w,h);
  c.strokeStyle=ink;c.lineWidth=5;c.strokeRect(6,6,w-12,h-12);
  c.lineWidth=13;c.beginPath();c.moveTo(166,28);c.lineTo(106,88);c.stroke();
  c.fillStyle=ink;c.beginPath();
  c.moveTo(84,110);c.lineTo(92,70);c.lineTo(124,102);c.closePath();c.fill()
 });
 // Each post stands on the approach side of the zebra, at d = 5.2. That
 // is outside the walkable band (d < 5.06) and inside the verge (5.3).
 // The south post faces west, the north post faces east.
 for(const [s,d,k] of [[CROSS-1.4,5.2,-1],[CROSS+1.4,-5.2,1]]){
  const [x,z]=east.at(s,d);
  g.at(x,z,atan2(k*east.ux,k*east.uz));
  g.pole(0,.128,0,.034,2.95,0x7c827b,.031,7);
  const back=(u,v)=>g.xyz(u,2.671+v,.045);
  g.quad(back(-.381,0),back(0,.381),back(.381,0),back(0,-.381),0x8f9390);
  g.wall(0,2.29,.06,.762,.762,0xffffff,walker);
  p.face(arrow,0,1.95,.048,.61,.305,.023);
  g.trunks.push([x,z,.069])
 }
 g.at()
}

// So02 east: a white outline box in the left (north) lane, short of the
// paired zebra at Stanworth Lane. The north curb is where cars park
// parallel (So01, So02), so this is drawn as one marked parallel stall.
// It ends about 16 m short of the Lane node, clear of its crossings.
function stall(p,mark){
 const [a,b]=STALL,w=.1,[l,r]=[-3.33,-1.03];
 for(const d of [l,r])mark(west.at(a-w/2,d),west.at(b+w/2,d),w,p.white,.025);
 for(const s of [a,b])mark(west.at(s,l),west.at(s,r),w,p.white,.025)
}

// Not modelled (outside the mapped 7 m carriageway or not located):
// the head-in bays and blue accessible markings set into the lawns
// (So01, So02, So03), the hedges, rails, lamp, pavilion and cars.
export function southReview(g,p,paint,mark){
 g.at();
 crossing(p,paint,mark);
 warnings(g,p);
 stall(p,mark);
 g.at();
 return paint
}
