// Elevations are metres relative to the model's Palmer Square datum.
// A road, the adjacent sidewalk, a streamed lot and the camera all use
// the same pair of triangles. The diagonal runs from low X,Z to high X,Z.
const {min,max,floor,ceil}=Math;
function surface({x:left,z:north,step,heights}){
 const rows=heights.length-1,cols=heights[0].length-1;
 return (x,z)=>{
  const s=max(0,min(cols,(x-left)/step)),t=max(0,min(rows,(z-north)/step));
  const i=min(cols-1,floor(s)),j=min(rows-1,floor(t));
  const a=s-i,b=t-j,n=heights[j],m=heights[j+1];
  return a>=b?(1-a)*n[i]+(a-b)*n[i+1]+b*m[i+1]:(1-b)*n[i]+(b-a)*m[i]+a*m[i+1]
 }
}

export function gradeAt(grid){
 const coarse=surface(grid);
 if(!grid.front)return coarse;
 const fine=surface(grid.front),{z:north,heights,step}=grid.front;
 const south=north+step*(heights.length-1);
 return (x,z)=>z>=north&&z<=south?fine(x,z):coarse(x,z)
}

export function resolution({step,front}){
 if(!front)return ()=>step;
 const north=front.z,south=north+front.step*(front.heights.length-1);
 return (lo,hi)=>hi>north&&lo<south?front.step:step
}

// Move the architecture and paving after indexing step heights. This
// leaves horizontal collision tests and measured stair rises in metres
// above local grade. The same transformation runs in the lighting export.
export function raiseTown(scene,grade){
 for(const obj of scene.children){
  if(!obj.isMesh||!obj.name||obj.isInstancedMesh)continue;
  const g=obj.geometry,p=g.attributes.position.array,uv=g.attributes.uv?.array;
  let changed=false;
  let index=0;
  function slope(end){
   for(;index<end;index+=3){
    const h=grade(p[index],p[index+2]);
    if(h){p[index+1]+=h;changed=true}
   }
  }
  for(const {start,end,anchor} of g.userData.levels||[]){
   slope(start*3);
   const floorY=grade(...anchor);
   // The builder appends level spans a quad at a time. Extend both
   // bottom vertices of a wall by the same amount. Independent offsets
   // pinch its courses along the diagonal on steep sites.
   for(;index<end*3;){
    const i=index;
    if(i+12<=end*3&&p[i+1]<=0&&p[i+4]===p[i+1]&&p[i+7]>0&&p[i+10]>0&&
       p[i]===p[i+9]&&p[i+2]===p[i+11]&&p[i+3]===p[i+6]&&p[i+5]===p[i+8]){
     const h=min(floorY,grade(p[i],p[i+2])-.42,grade(p[i+3],p[i+5])-.42);
     const j=2*(i/3);
     // Extend repeating wall textures below the original base without
     // rescaling brick courses or dragging artwork out of its atlas.
     if(h<floorY&&uv&&uv[j+1]===uv[j+3]&&uv[j+5]-uv[j+3]>1&&uv[j+7]-uv[j+1]>1){
      uv[j+1]+=(h-floorY)*(uv[j+7]-uv[j+1])/(p[i+10]-p[i+1]);
      uv[j+3]+=(h-floorY)*(uv[j+5]-uv[j+3])/(p[i+7]-p[i+4])
     }
     p[i+1]+=h;p[i+4]+=h;p[i+7]+=floorY;p[i+10]+=floorY;
     if(h||floorY)changed=true;
     index+=12;
     continue
    }
    // A gable, a sign or a non-rectangular face can have separate
    // bottom elevations. Leave each of those vertices independent.
    const next=min(i+12,end*3);
    for(;index<next;index+=3){
     const y=p[index+1];
     const h=y<=0?min(floorY,grade(p[index],p[index+2])-.42):floorY;
     p[index+1]=h+y;
     if(h)changed=true
    }
   }
  }
  slope(p.length);
  if(changed){
   g.computeVertexNormals();
   g.boundingBox=null;g.boundingSphere=null
  }
 }
}

// Laser returns predate most cars. Use the grade under the four tyre
// positions to seat a rigid body and its shadow, including on a bend.
export function roadFrame(matrix,x,z,yaw,grade){
 matrix.makeRotationY(yaw);
 if(!grade)return 0;
 const c=Math.cos(yaw),s=Math.sin(yaw);
 const along=(grade(x+s*1.47,z+c*1.47)-grade(x-s*1.47,z-c*1.47))/2.94;
 const across=(grade(x+c*.765,z-s*.765)-grade(x-c*.765,z+s*.765))/1.53;
 const e=matrix.elements;
 // Orthonormal tangent and normal. Keep the body rigid on a side slope.
 if(along||across){
  const a=1/Math.sqrt(1+along*along),b=1/Math.sqrt(1+along*along+across*across);
  e[8]=s*a;e[9]=along*a;e[10]=c*a;
  e[4]=-(s*along+c*across)*b;e[5]=b;e[6]=-(c*along-s*across)*b;
  e[0]=e[5]*e[10]-e[6]*e[9];e[1]=e[6]*e[8]-e[4]*e[10];e[2]=e[4]*e[9]-e[5]*e[8]
 }
 return grade(x,z)
}

// Most of the surface is already clipped to these planes in network.py.
// Authored slabs and road paint can be much longer than one cell. Split
// only the ones crossing a grid line, preserving both texture coordinates
// and vertex shading where the old triangles meet.
export function groundCuts(grid){
 const coarse=cutter(grid.step);
 if(!grid.front)return coarse;
 const fine=cutter(grid.front.step),step=resolution(grid);
 return (l,a,b,c,d,col,u,v,ao,uv,far)=>{
  const dz=step(min(a[2],b[2],c[2],d[2]),max(a[2],b[2],c[2],d[2]));
  return (dz===grid.step?coarse:fine)(l,a,b,c,d,col,u,v,ao,uv,far)
 }
}
function cutter(step){
 function cut(l,ring){
  for(let k=0;k<3;k++){
   let lo=Infinity,hi=-Infinity;
   for(const v of ring){
    const d=k===0?v[0]:k===1?v[2]:v[0]-v[2];
    v[6]=d;lo=min(lo,d);hi=max(hi,d)
   }
   const at=step*ceil((lo+.0002)/step);
   if(at>=hi-.0002)continue;
   const less=[],more=[];
   let prev=ring[ring.length-1];
   for(const v of ring){
    if((prev[6]-at)*(v[6]-at)<0){
     const f=(at-prev[6])/(v[6]-prev[6]);
     const p=[];
     for(let i=0;i<6;i++)p.push(prev[i]+(v[i]-prev[i])*f);
     less.push(p);more.push(p)
    }
    if(v[6]<=at)less.push(v);
    if(v[6]>=at)more.push(v);
    prev=v
   }
   cut(l,less);cut(l,more);
   return
  }
  const first=l.p.length/3;
  for(const [x,y,z,u,v,tint] of ring){
   l.p.push(x,y,z);l.uv.push(u,v);
   l.color.push(rgb[0]*tint,rgb[1]*tint,rgb[2]*tint)
  }
  for(let i=2;i<ring.length;i++)l.i.push(first,first+i-1,first+i)
 }
 let rgb;
 function crosses(a,b,c,d){
  return step*ceil((min(a,b,c,d)+.0002)/step)<max(a,b,c,d)-.0002
 }
 return (l,a,b,c,d,col,u,v,ao,uv,far)=>{
  if(min(a[0],b[0],c[0],d[0])>=-288&&max(a[0],b[0],c[0],d[0])<=32&&
     min(a[2],b[2],c[2],d[2])>=-224&&max(a[2],b[2],c[2],d[2])<=64)return false;
  if(!crosses(a[0],b[0],c[0],d[0])&&!crosses(a[2],b[2],c[2],d[2])&&
     !crosses(a[0]-a[2],b[0]-b[2],c[0]-c[2],d[0]-d[2]))return false;
  rgb=col;
  const tex=uv||[0,0,u,0,u,v,0,v];
  const q=[a,b,c,d].map((p,j)=>[...p,tex[2*j],tex[2*j+1],j<2?ao:far]);
  cut(l,[q[0],q[1],q[2]]);
  cut(l,[q[0],q[2],q[3]]);
  return true
 }
}
