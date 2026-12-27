// Palmer Square East. The street narrows visually as traffic enters the inn.
// July KartaView F1500–1552 and the June 2026 view at 10 Palmer Sq E.
export function innStreet(g){
 const {at,xyz,box,pole,wall,floor,canvas,shadow,quad,trunks,models,streetAsset}=g;
 const {PI,sin,cos,abs,min,max}=Math;
 let seed=83163;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const light=0xe6dfd4,metal=0x383933;
 const edge=[-68.355,-59.67],direction=[-1,1];
 // Each ramp is cut into the sidewalk and returns to sidewalk level behind the curb.
 const stations=[-116.5,-115.48,-114.88,-113.26,-112.74,-111.55,-109.8,-108.05,-107.47,-105.47,-104.88,-103,-101.36,-100.26,-99.74,-97.69,-97.17,-95.2];
 for(let i=0;i<2;i++){
  const x=edge[i],s=direction[i],outer=i?3.78:4.59;
  for(let j=1;j<stations.length;j++){
   const z=stations[j-1],v=stations[j];
   const y=a=>[-114.88,-113.26,-99.74,-97.69].includes(a)||!i&&[-107.47,-105.47].includes(a)?.025:.146;
   const pt=(a,w,b=0)=>[x+s*w,.146+(y(a)-.146)*max(0,1-w/1.16)+b,a];
   const rim=j%3===0?0xaea799:0xbcb5aa;
   quad(pt(z,0),pt(v,0),[x,-.03,v],[x,-.03,z],0x938c81,'concrete',1,.22);
   for(let [l,r,k] of [[0,.182,rim],[.182,1.16,light],[1.16,2.44,light],[2.44,outer,light]])
    quad(pt(z,l),pt(v,l),pt(v,r),pt(z,r),k,'concrete',(v-z)/1.879,(r-l)/1.879);
   if(j!==6&&j!==10){
    for(const [l,r]of [[0,1.16],[1.16,outer]]){
     const strip=(t,d)=>{const a=pt(t,d,.002);a[2]+=.013;return a};
     quad(pt(z,l,.002),strip(z,l),strip(z,r),pt(z,r,.002),0x898476)
    }
   }
   if(y(z)<.04&&y(v)<.04){
    const p=(f,w)=>pt(z+(v-z)*f,w,.004);
    quad(p(.053,.24),p(.947,.24),p(.947,.74),p(.053,.74),0xc19478,'concrete',2,.5);
    for(let k=1;k<18;k++)for(let h=0;h<5;h++){
     const w=.275+h*.095;const hpt=(f,d)=>{const a=p(f,d);a[1]+=.004;return a};
     quad(hpt(k/20+.03,w),hpt(k/20+.052,w),hpt(k/20+.052,w+.034),hpt(k/20+.03,w+.034),0xe8b79a)
    }
   }
  }
 }
 at();
 const path=canvas('Inn crosswalk',512,512,(c,w,h)=>{
  c.fillStyle='#907e73';c.fillRect(0,0,w,h);
  for(let j=0;j<18;j++)for(let i=-1;i<10;i++){
   const a=rand()*19|0;c.fillStyle='rgb('+(166+a)+','+(134+a)+','+(114+a)+')';
   c.fillRect(i*56.888+(j%2)*28.444,j*28.444,55.4,27.5)
  }
  for(let j=0;j<12000;j++){c.fillStyle=j%2?'#211b1440':'#ffdfb528';c.fillRect(rand()*512,rand()*512,1+rand()*2,2)}
 });
 floor(-64.01,.017,-98.71,8.66,2.02,0xefe8db,path,4,1);
 const chalk=0xd7d3c8;
 for(const z of [-97.675,-99.764]){
  for(let j=0;j<59;j++)floor(-68.27+j*.147,.023,z,.147-rand()*.011,.075+rand()*.024,chalk,'concrete',.33,.1)
 }
 // Painted curb marks and parking bays. No painted stalls under the arch.
 for(const [s,start,n] of [[1,-75.88,3],[-1,-119.32,9],[1,-127.04,7]]){
  for(let i=0;i<n;i++){
   const z=start-i*6.35;
   floor(-64+s*3.08,.02,z,2.12,.075,chalk,'concrete',2,.04);
   floor(-64+s*2.01,.021,z,.072,.682,chalk,'concrete',.04,.55)
  }
 }
 for(let side of [-1,1])for(let j=0;j<26;j++){
  const z=-79-j*2.03;
  floor(-64+side*4.228,.012,z,.164,2.015,0x84817c,'asphalt',.035,.552);
  for(let i=0;i<10;i++){
   const u=-64+side*(4.201-rand()**3*.673),v=z+rand()*1.96;
   at(u,v,rand()*PI);floor(0,.018,0,.018+rand()*.06,.016+rand()*.021,[0xab956a,0xd2bc85,0x918f54,0x88714c][i%4])
  }
 }
 at();
 const man=canvas('Inn iron covers',384,384,c=>{
  c.translate(192,192);c.fillStyle='#47433a';c.beginPath();c.arc(0,0,190,0,2*PI);c.fill();
  for(const r of [26,32,64,110,155,174,184]){
   c.lineWidth=5;c.strokeStyle='#776958';c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke()
  }
  for(let j of [1,2,3])for(let i=0;i<j*7;i++){
   let a=i*2*PI/(j*7);c.beginPath();c.arc((j*44+1)*cos(a),(j*44+1)*sin(a),13,0,2*PI);
   c.strokeStyle='#8e8271';c.stroke();c.fillStyle='#39332f';c.fill()
  }
 },'leaf');
 for(const [x,z,d]of [[-65.66,-100.72,.768],[-64.81,-92.92,.62],[-61.81,-106.27,.78],[-70.25,-114.9,.47],[-69.71,-104.56,.13],[-69.6,-110.5,.13]]){
  floor(x,x< -68.38?.155:.028,z,d,d,0xf6ede3,man)
 }
 for(const [x,z,d] of [[-65.08,-121.92,.584],[-66.03,-124.68,.319],[-82.66,-181.02,.723],[-120.14,-178.373,.623]])floor(x,.028,z,d,d,0xf6ede3,man);
 // Short curbside parking meter beside the projecting hotel bays.
 at(-69.345,-122.137,PI/2);
 pole(0,.142,0,.049,1.012,0x64625d,.047,10);
 pole(0,.157,0,.098,.093,metal,.067,10);
 box(0,.986,0,.226,.429,.188,0x40413f);
 box(0,1.134,.101,.175,.197,.025,0x222528);
 box(0,1.245,.123,.143,.062,.023,0x8fa4a2);
 box(0,1.166,.128,.101,.017,.021,0xcccbb6);
 pole(0,1.414,0,.122,.076,0x565855,.076,12);
 trunks.push([-69.345,-122.137,.147]);
 // Faded utility paint around the access cover. Use a local coordinate frame.
 at(-61.57,-105.12,.19);
 for(let i of [-1,1]){
  floor(i*.586,.024,0,.447,.021,0xbb8274);floor(i*.586,.024,.155,.018,.318,0xbb8274);
  for(let j=0;j<3;j++)floor(i*.636,.024,.098+j*.077,.115,.021,0xdd917d)
 }
 const panel=(id,inks,words)=>canvas('Inn sign '+id,240,358,(c,w,h)=>{
  c.fillStyle='#f5f1e3';c.fillRect(0,0,w,h);c.lineWidth=6;c.strokeStyle=inks[0];c.strokeRect(8,8,w-16,h-16);c.textBaseline='middle';c.textAlign='center';
  words.forEach((word,i)=>{c.fillStyle=inks[i%inks.length];c.font='bold '+(i?38:48)+'px Helvetica';c.fillText(word,120,54+250*i/(words.length-1),211)})
 });
 const parking=panel('parking',['#29664e'],['Ⓟ','PAY AT','KIOSK','2 HOUR','→']);
 const hotel=panel('loading',['#96372a','#554e47'],['NO','PARKING','HOTEL','LOADING','ONLY']);
 const nop=panel('stop',['#ac3e2b'],['NO','PARKING','ANYTIME','←']);
 function sign(x,z,a,k,double=false){
  at(x,z,a);trunks.push([x,z,.064]);pole(0,.133,0,.038,2.952,metal,.033,10);
  for(let i=0;i<=(double?1:0);i++){
   const w=i?.339:.467,h=i?.505:.674,y=2.34-i*.67;
   box(0,y,.044,w,h,.032,0x93968a);wall(0,y,.074,w,h,0xffffff,i?nop:k);
   for(const j of [.055,h-.055])box(0,y+j,.081,.016,.016,.017,metal)
  }
 }
 sign(-59.008,-99.52,.21,hotel,true);sign(-59.27,-112.25,PI-.31,hotel,true);
 sign(-59.23,-92.89,-.44,parking);sign(-59.13,-86.25,-.68,parking);
 sign(-69.07,-114.71,1.052,parking);sign(-59.1,-126.17,-.65,parking);
 streetAsset('bike',-58.928,-113.705,-.157,.406);
 streetAsset('bike',-69.354,-93.98,-.813,.682);
 // Woven basket secured to the approach bike.
 at(-69.354,-93.98,-.813);
 for(let j=0;j<8;j++){
  const w=.242+.019*j;
  box(.019,.964+j*.028,-.538,w,.027,.259+j*.012,j%2?0xbd904c:0x986532)
 }
 streetAsset('hydrant',-69.88,-92.594,.98,.21);
 streetAsset('litter',-59.136,-97.713,0,.267);
 streetAsset('litter',-70.989,-98.87,0,.283);
 for(const [z,color,type] of [[-78.92,0xc0bfc1,'sedan'],[-85.25,0x574d4b,'estate'],[-130.18,0xd6d3ca,'estate'],[-136.4,0x40464a,'sedan'],[-142.83,0x65574d,'estate'],[-149.2,0xefece2,'delivery']]){
  const x=z>-91?-60.735:-60.973;
  models.push([type,x,.017,z,0,color]);trunks.push([x,z,1.27]);at(x,z);shadow(0,.04,0,3.51,6.77);shadow(0,.041,0,2.526,5.66)
 }
 for(const [z,color,type] of [[-122.51,0x9f302a,'estate'],[-128.78,0x363a43,'sedan'],[-135.35,0xbdbaa8,'sedan'],[-155,0x626a72,'sedan'],[-163,0x2e3741,'estate']]){
  const x=-66.988;
  models.push([type,x,.017,z,0,color]);trunks.push([x,z,1.27]);at(x,z);shadow(0,.04,0,3.51,6.77);shadow(0,.041,0,2.91,5.91)
 }
 at()
}
