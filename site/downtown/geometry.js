// Collect geometry directly in fixed-size typed blocks. During a long
// build, growing a single ordinary array repeatedly makes large copies.
class Column {
 constructor(Type){
  this.Type=Type;
  this.blocks=[];
  this.length=0;
  this.next=256;
  this.cursor=0
 }
 push(...values){
  for(let i=0;i<values.length;i++){
   if(!this.block||this.cursor===this.block.length){
    this.block=new this.Type(this.next);
    this.next=Math.min(65536,this.next*2);
    this.blocks.push(this.block);
    this.cursor=0
   }
   this.block[this.cursor++]=values[i]
  }
  this.length+=values.length
 }
 finish(Type=this.Type){
  const result=new Type(this.length);
  let start=0;
  for(const block of this.blocks){
   const chunk=block.subarray(0,Math.min(this.length-start,block.length));
   result.set(chunk,start);
   start+=chunk.length
  }
  this.blocks.length=0;
  this.block=null;
  return result
 }
}
export function makeLayer(){
 return {p:new Column(Float32Array),uv:new Column(Float32Array),
   color:new Column(Float32Array),i:new Column(Uint32Array)}
}
export function finishLayer(T,layer){
 const g=new T.BufferGeometry();
 for(const [key,column,size]of [['position',layer.p,3],['uv',layer.uv,2],['color',layer.color,3]]){
  g.setAttribute(key,new T.BufferAttribute(column.finish(),size))
 }
 const Type=layer.p.length/3<65535?Uint16Array:Uint32Array;
 g.setIndex(new T.BufferAttribute(layer.i.finish(Type),1));
 g.computeVertexNormals();
 return g
}

// Run after computing normals, lighting and any local colour adjustments.
// Use normalized shorts only where they represent the entire source range.
// Positions, texture coordinates and vertex order keep their full precision.
export function compactAttributes(T,g){
 for(const key of ['normal','color']){
  const attr=g.attributes[key];
  if(!attr||attr.isInterleavedBufferAttribute||!(attr.array instanceof Float32Array))continue;
  const signed=key==='normal',low=signed?-1:0,scale=signed?32767:65535;
  const src=attr.array,values=signed?new Int16Array(src.length):new Uint16Array(src.length);
  let i=0;
  for(;i<src.length;i++){
   const v=src[i];
   if(!(v>=low&&v<=1))break;
   values[i]=Math.round(v*scale)
  }
  if(i===src.length)g.setAttribute(key,new T.BufferAttribute(values,attr.itemSize,true))
 }
 return g
}

// The drawings are static. Keep their colour bytes for WebGL, including
// context restoration, and release each temporary 2D surface immediately.
// A typed texture has no dependency on the canvas compositor at upload.
export function paintedTexture(T,width,height,draw){
 const canvas=document.createElement('canvas');
 // Keep drawing coordinates and UVs unchanged. Supersized canvases are
 // retained on both CPU and GPU, plus mipmaps. Spare small labels and
 // thin strips so their narrowest strokes still get a full pixel.
 const scale=width*height>65536&&Math.min(width,height)>=128 ? .75 : 1;
 const w=canvas.width=Math.round(width*scale),h=canvas.height=Math.round(height*scale);
 const context=canvas.getContext('2d',{willReadFrequently:true});
 context.scale(w/width,h/height);
 draw(context,width,height);
 // Scene audits have no DOM rasterizer. They exercise the drawing and
 // mesh code but never attempt a framebuffer upload.
 if(context.canvas!==canvas)return new T.CanvasTexture(canvas);
 const {data}=context.getImageData(0,0,w,h);
 canvas.width=canvas.height=1;
 const map=new T.DataTexture(new Uint8Array(data.buffer,data.byteOffset,data.byteLength),w,h);
 map.flipY=true;map.generateMipmaps=true;
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
 map.needsUpdate=true;
 return map
}
