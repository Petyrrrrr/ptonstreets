import * as T from '../streets/three.js';
// A removable July 2024 occlusion. The current hotel entrance stays visible by default.
export function makeInnCoach(scene){
 const parked=scene.getObjectByName('Blender coach'),group=new T.Group();
 group.position.set(-61.36,.012,-106.54);
 group.scale.set(.962,.943,1);
 group.name='Palmer Square • July coach';scene.add(group);
 const g=new T.InstancedBufferGeometry();g.setIndex(parked.geometry.index);
 for(const [name,value]of Object.entries(parked.geometry.attributes))if(name!=='tint')g.setAttribute(name,value);
 g.setAttribute('tint',new T.InstancedBufferAttribute(new Float32Array([3.39,3.21,3.03]),3));g.instanceCount=1;
 const coach=new T.InstancedMesh(g,parked.material,1);coach.setMatrixAt(0,new T.Matrix4());
 coach.receiveShadow=true;group.add(coach);
 const face=document.createElement('canvas');face.width=512;face.height=704;
 const c=face.getContext('2d');
 c.fillStyle='#f3f0e4';c.fillRect(0,0,512,704);
 c.textBaseline='middle';c.fillStyle='#853a31';c.font='italic bold 127px Helvetica';c.fillText('A1',35,143);
 c.font='italic 900 112px Helvetica';c.fillStyle='#302d29';c.fillText('Limo',176,151);
 c.font='20px Helvetica';c.textAlign='center';c.fillStyle='#625d53';c.fillText('For People Going Places',254,224);
 for(let y of [272,309,430,461,602,625]){c.fillStyle='#c7c4ba';c.fillRect(0,y,512,3);c.fillStyle='#fafafa';c.fillRect(0,y+3,512,2)}
 c.fillStyle='#88847e';c.font='bold 29px Helvetica';c.fillText('M C I',254,541);
 const tex=new T.CanvasTexture(face);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const plate=new T.Mesh(new T.PlaneGeometry(2.02,2.646),new T.MeshLambertMaterial({map:tex}));
 plate.position.set(0,2.141,6.803);group.add(plate);
 const red=new T.MeshBasicMaterial({color:0xf79c57}),steel=new T.MeshStandardMaterial({color:0x484541});
 function part(x,y,z,w,h,d,mat){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);group.add(mesh)}
 for(let d of [-1,1]){
  part(.52*d,3.523,6.733,.608,.041,.116,red);
  part(1.094*d,1.657,6.791,.196,.74,.045,steel);
  for(let j of [0,1,2])part(1.094*d,1.372+j*.248,6.828,.142,.08,.03,red)
 }
 const shade=new T.Mesh(new T.PlaneGeometry(4.27,17.8).rotateX(-Math.PI/2),scene.getObjectByName('shade').material);
 shade.position.y=.034;shade.renderOrder=4;group.add(shade);
 return group
}
