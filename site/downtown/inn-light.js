// Local bounce under the barrel vault. The Blender occlusion term models
// contact, while the two outside openings supply diffuse daylight. Compute
// on the static vertex buffer once, independent of walk speed and camera.
export function shadeArcade(scene){
 const {abs,max,min,exp}=Math;
 for(const obj of scene.children){
  if(!obj.isMesh||obj.isInstancedMesh||!obj.material.vertexColors||
     obj.material.isMeshBasicMaterial||obj.material.transparent)continue;
  const {position:p,normal:n,color:c}=obj.geometry.attributes;
  if(!c)continue;
  const masonry=obj.name==='Inn buff brick',soffit=obj.name==='Inn painted soffit';
  for(let i=0;i<c.count;i++){
   const x=p.getX(i)+64,z=p.getZ(i)+106.4,y=p.getY(i),u=abs(x),v=abs(z);
   if(u>7.94||v>6.1||y>4.604||y<.016)continue;
   const nx=abs(n.getX(i)),nz=abs(n.getZ(i)),ny=abs(n.getY(i));
   const outside=min(1,max(0,(v-4.3)/1.67));
   const portal=v>=5.96&&nz>.7;
   // Narrow bays have a second source of light through the road opening.
   const wall=max(0,min(1,(u-5.04)*.49));
   const road=min(1,max(0,(5.8-u)*1.2));
   const lateral=(.24+.14*road)*nx,base=.34+lateral+.096*wall;
   const wash=exp(-((u-6.2)**2)*.76-((z-3.652*Math.round(z/3.652))**2)*1.18);
   const direct=portal?1:outside**2;
   let f=portal?1:base+(1-base)*direct;
   if(masonry&&!portal)f*=.72+.235*outside;
   if(y<.22)f*=.76+.17*ny;
   if(y>3.29&&u>4.47&&!portal)f*=.71;
   if(soffit)f=.43+.28*direct+.12*wash;
   if(ny>.92&&y<.22)f=.49+direct*.41;
   const lamp=wash*(.053+.135*Math.min(1,y*.4));
   c.setXYZ(i,c.getX(i)*(f+lamp),c.getY(i)*(f+lamp*.7),c.getZ(i)*(f+lamp*.45))
  }
  c.needsUpdate=true
 }
}
