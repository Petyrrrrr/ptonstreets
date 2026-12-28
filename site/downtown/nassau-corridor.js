// The new section keeps the original rectified downtown grid. Distances are
// measured along the grid, z < 0 faces the shops. See evidence/nassau-network.md.
export const bayardX=-427.91,harrisonX=1297.39;
export const taper=x=>Math.min(1,Math.max(0,(x-237.74)/(310-237.74)));
export const curbAt=x=>8.5-2.5*taper(x);
export const backOfWalk=x=>-13.5+3.9*taper(x);

// [station, north carriageway width, south width, displayed street names].
// Widths are visual estimates. The Tulane throat is offset between the two
// mapped walls. A zero width preserves a continuous walk on that side.
export const junctions=[
 [bayardX,12,0,'Bayard Ln'],
 [-370.12,0,7.5,'','Mercer St'],
 [-354.66,0,6.8,'','Mercer St'],
 [-338.21,3.7,0,''],
 [-299.67,4.6,10,'Bank St','University Pl'],
 [100.32,0,4.6,'','Chancellor Way'],
 [112,3.6,0,'S Tulane St'],
 [237.74,9,14.4,'Vandeventer Ave','Washington Rd'],
 [491.24,9,0,'Moore St'],
 [492.10,0,3.22,''], // Exit between 195 and 199, offset from Moore
 [518.39,0,7,'','Charlton St'],
 [626.78,7,0,'Moran Ave'],
 [659.78,0,7,'','Olden St'],
 [683.67,7,0,'Chestnut St'],
 [806.94,7,0,'Pine St'],
 [870.79,7,0,'Maple St'],
 [912.05,0,7,'','Murray Pl'],
 [952.50,7,0,'Linden Ln'],
 [1055.86,7,7,'Barsky Ct','Princeton Ave'],
 [1102.56,7,0,'Queenston Pl'],
 [1191.87,7,0,'Evelyn Pl'],
 [harrisonX,11.6,11.2,'N Harrison St','Harrison St']
];
export function endOfApron(x){return -backOfWalk(x)}
export const frontageLimits=[[-434,-288],[23.95,1303]];

export function nassauGround(h){
 const {quad,at,floor}=h;
 const pavement=0xf7efe3;
 const y=.145,stone=0xc8c4b9;
 function strip(a,b,sa,sb,ta,tb,height,color,k,scale){
  const uv=[a/scale,sa/scale,b/scale,sb/scale,b/scale,tb/scale,a/scale,ta/scale];
  quad([a,height,sa],[b,height,sb],[b,height,tb],[a,height,ta],color,k,1,1,1,uv)
 }
 // Keep common cross sections under the road and sidewalk on the taper.
 function spans(a,b,draw){
  const cuts=[a,237.74,310,b].filter(n=>n>=a&&n<=b).sort((l,r)=>l-r);
  for(let j=1;j<cuts.length;j++){
   const lo=cuts[j-1],hi=cuts[j],n=Math.ceil((hi-lo)/6);
   for(let i=0;i<n;i++)draw(lo+(hi-lo)*i/n,lo+(hi-lo)*(i+1)/n)
  }
 }
 function walk(a,b,s){
  spans(a,b,(l,r)=>{
   const c=s*curbAt(l),d=s*curbAt(r),e=-s*backOfWalk(l),f=-s*backOfWalk(r);
   const n=s===-1;
   strip(l,r,n?c:e,n?d:f,n?e:c,n?f:d,y,pavement,'concrete',1.75);
   quad([l,0,c],[r,0,d],[r,y,d],[l,y,c],stone);
   strip(l,r,c,d,c+s*.185,d+s*.185,y+.002,stone,'base',1);
   strip(l,r,c-s*.03,d-s*.03,c-s*.31,d-s*.31,.014,0xbdb6ad,'concrete',1.7);
   strip(l,r,c+s*.19,d+s*.19,c+s*.214,d+s*.214,y+.003,0x978e80,'base',1);
  });
  // Deliberate short joints keep the pavement legible from eye height.
  for(let x=Math.ceil(a/1.78)*1.78;x<b;x+=1.78){
   const c=curbAt(x),d=-backOfWalk(x);
   floor(x,y+.003,s*(c+d)/2,.017,d-c,0xb2ab9d)
  }
  // The east end has a narrow grass buffer. Keep crosswalk landings
  // and the service aprons open. Brick replaces it along the south row.
  const lawns=s<0?
   [[889,902.66],[907.61,945.6],[959.3,982.17],[989.07,1019.41],[1025,1050],
    [1062,1088.89],[1110.36,1186.29],[1197.9,1224.41],[1240.67,1286.13],
    [1310.83,1332.92],[1363.93,1462.3],[1478.91,1594]]:
   [[896.1,903.04],[962.7,1006.86],[1014.5,1049.2],[1062.6,1083.92],
    [1095.2,1134.8],[1140.61,1208.6],[1221.9,1267.9],[1311.08,1325.53],
    [1338.6,1361.7],[1376.97,1446.1],[1450,1594]];
  for(const [l,r] of lawns)if(l<b&&r>a){
   const paver=l===1338.6;
   spans(Math.max(a,l),Math.min(b,r),(u,v)=>{
    strip(u,v,s*6.226,s*6.226,s*7.52,s*7.52,.151,
       paver?0xc7a99b:0xcbd7ac,paver?'masonry':'grass',paver?2.02:5.5)
   })
  }
 }
 function corner(x,dir,s,r){
  if(!r)return;
  const cx=x+dir*r;
  const p=(t,h,w=r)=>{
   const u=cx-dir*w*Math.sin(t);
   return [u,h,s*(curbAt(u)+r-w*Math.cos(t))]
  };
  const back=([u])=>[u,y,s*endOfApron(u)];
  const uv=q=>[q[0]/1.75,q[2]/1.75];
  for(let i=0;i<8;i++){
   const u=i*Math.PI/16,v=(i+1)*Math.PI/16;
   const l=p(u,y),m=p(v,y),a=back(l),b=back(m);
   quad(p(u,0),p(v,0),m,l,stone);
   quad(l,m,b,a,pavement,'concrete',1,1,1,[...uv(l),...uv(m),...uv(b),...uv(a)]);
   const top=t=>p(t,y+.002,r-.17);
   quad(p(u,y+.002),p(v,y+.002),top(v),top(u),stone)
  }
  const c=curbAt(x),d=endOfApron(x);
  quad([x,0,s*(c+r)],[x,0,s*d],[x,y,s*d],[x,y,s*(c+r)],stone)
 }
 at();
 // The network supplies the oblique Bayard and Stockton fork.
 for(const [start,end] of [[-417.75,-288],[23.95,1595]]){
  spans(start,end,(a,b)=>{
   const p=curbAt(a),q=curbAt(b);
   strip(a,b,p,q,-p,-q,.002,0xcccac5,'asphalt',11)
  });
  for(const s of [-1,1]){
   let last=start;
   for(const [x,north,south] of junctions){
    const w=s<0?north:south;
    if(!w||x<start||x>end)continue;
    const c=curbAt(x),d=endOfApron(x),r=Math.min(2.24,w*.29,d-c-.35);
    const l=x-w/2,u=x+w/2;
    walk(last,Math.max(last,l-r),s);
    // Both sides of the apron follow the narrowing road at Vandeventer.
    spans(l-r,u+r,(a,b)=>strip(a,b,s*curbAt(a),s*curbAt(b),s*endOfApron(a),s*endOfApron(b),.004,0xbfbdb9,'asphalt',10));
    if(l-r>=start)corner(l,-1,s,r);
    corner(u,1,s,r);last=u+r
   }
   walk(last,end,s)
  }
 }
 at()
}
