import * as T from '../streets/three.js';
import {compactAttributes} from './geometry.js';

// Keep the baker's order until every per-vertex lighting value is applied.
// Only the triangle indices are regrouped. Neighbouring render tiles share
// all their immutable vertex buffers and materials.
function split(surface,size){
 const g=surface.geometry,src=g.index.array,p=g.attributes.position.array;
 const tiles=new Map(),byFace=new Uint32Array(src.length/3),groups=[];
 for(let i=0;i<src.length;i+=3){
  const a=3*src[i],b=3*src[i+1],c=3*src[i+2];
  const x=(p[a]+p[b]+p[c])/3,z=(p[a+2]+p[b+2]+p[c+2])/3;
  const id=Math.floor(x/size)*65536+Math.floor(z/size);
  let tile=tiles.get(id);
  if(!tile){
   tile={id:groups.length,count:0,box:new T.Box3()};
   tiles.set(id,tile);groups.push(tile)
  }
  byFace[i/3]=tile.id;
  tile.count+=3;
  const {min,max}=tile.box;
  min.x=Math.min(min.x,p[a],p[b],p[c]);
  min.y=Math.min(min.y,p[a+1],p[b+1],p[c+1]);
  min.z=Math.min(min.z,p[a+2],p[b+2],p[c+2]);
  max.x=Math.max(max.x,p[a],p[b],p[c]);
  max.y=Math.max(max.y,p[a+1],p[b+1],p[c+1]);
  max.z=Math.max(max.z,p[a+2],p[b+2],p[c+2])
 }
 if(groups.length<=1)return;
 let start=0;
 const ordered=new src.constructor(src.length);
 const index=new T.BufferAttribute(ordered,1);
 for(const tile of groups){
  tile.cursor=start;
  const geometry=new T.BufferGeometry();
  for(const [key,attribute]of Object.entries(g.attributes))geometry.setAttribute(key,attribute);
  geometry.setIndex(index);geometry.setDrawRange(start,tile.count);
  geometry.boundingBox=tile.box;
  geometry.boundingSphere=tile.box.getBoundingSphere(new T.Sphere());
  const part=new T.Mesh(geometry,surface.material);
  part.name=surface.name;
  part.renderOrder=surface.renderOrder;
  part.castShadow=surface.castShadow;part.receiveShadow=surface.receiveShadow;
  surface.parent.add(part);
  start+=tile.count
 }
 for(let i=0;i<src.length;i+=3){
  const tile=groups[byFace[i/3]],offset=tile.cursor;
  ordered[offset]=src[i];ordered[offset+1]=src[i+1];ordered[offset+2]=src[i+2];
  tile.cursor+=3
 }
 surface.removeFromParent()
}

export function spatialBatches(scene){
 for(const obj of scene.children.slice()){
  if(!obj.isMesh||obj.isInstancedMesh||!obj.geometry.index)continue;
  compactAttributes(T,obj.geometry);
  const length=obj.geometry.index.count;
  if(length<9000)continue;
  split(obj,length>360000?48:144)
 }
}

// A parked car on Harrison should not force the submission of every
// vehicle in Palmer Square. Model vertices remain shared across groups.
export function propTiles(poses){
 const groups=new Map();
 for(const p of poses){
  const key=Math.floor(p[1]/92)*65536+Math.floor(p[3]/92);
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(p)
 }
 return groups.values()
}
