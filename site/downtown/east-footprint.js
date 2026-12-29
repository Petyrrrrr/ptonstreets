// Collision for convex plans with more than one public face. Spanning the
// entire depth of an angled building with one rectangle per bay can also
// block several metres of sidewalk at the end of the row. Bound each thin
// horizontal slice by the corners and the intersections on both cut lines.
export function blockFootprint(solids,points,maxDepth=.4){
 const north=Math.min(...points.map(p=>p[1])),south=Math.max(...points.map(p=>p[1]));
 const count=Math.ceil((south-north)/maxDepth);
 for(let i=0;i<count;i++){
  const lo=north+(south-north)*i/count,hi=north+(south-north)*(i+1)/count;
  const xs=[];
  for(let j=0;j<points.length;j++){
   const [a,b]=points[j],[c,d]=points[(j+1)%points.length];
   if(b>=lo&&b<=hi)xs.push(a);
   for(const z of [lo,hi]){
    if(z>Math.min(b,d)&&z<Math.max(b,d))xs.push(a+(c-a)*(z-b)/(d-b));
   }
  }
  solids.push([Math.min(...xs),lo,Math.max(...xs),hi]);
 }
}
