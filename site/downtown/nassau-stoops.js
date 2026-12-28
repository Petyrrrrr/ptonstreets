// Shared stair geometry in local elevation coordinates, +Z toward the
// sidewalk. Render the landings without opening private porches to the walk.
const iron=0x34362f,brick=0xc38767;

// Railings parallel to the street, with the stair left open. A return
// on the end posts also reads from a northbound approach along the walk.
export function balustrade(g,start,end,y,z,tint){
 const {wall,box}=g,w=end-start;
 if(w<.097)return;
 for(const h of [y+.183,y+.892])box((start+end)/2,h,z,w,.071,.093,tint);
 const n=Math.ceil(w/.17);
 for(let i=1;i<n;i++)wall(start+w*i/n,y+.198,z,.047,.733,tint)
}

export function stairs(g,x,deck,d,w,n,run,{red=false,landing=1.3,rails=true,tint=0,rail=iron}={}){
 const {box,xyz,quad,pole}=g,front=d+run;
 const material=red?'redbrick':'concrete',color=tint||(red?brick:0xb4aea0);
 const rise=(deck-.095)/n;
 for(let j=0;j<n;j++){
   const depth=run*(1-j/n),y=deck-rise*(n-j);
   box(x,y-.077,d+depth/2,w,rise+.076,depth,color,material,1.976);
   g.floor(x,y+rise+.002,d+depth-.045,w+.051,.144,tint?0xa9a9a2:red?0xae725c:0xbeb8aa)
 }
 if(rails)for(const s of [-1,1]){
   const u=x+s*(w/2-.117),z=front-.086;
   const upper=deck+.958,bottom=1.169;
   for(const dy of [-.521,0]){
     const p=(v,k,l)=>xyz(u+k,v+dy,l);
     quad(p(upper-.039,0,d),p(upper+.039,0,d),p(bottom+.039,0,z),p(bottom-.039,0,z),rail);
     quad(p(upper,-.039,d),p(upper,.039,d),p(bottom,.039,z),p(bottom,-.039,z),rail)
   }
   for(let j=0;j<=2;j++){
     const a=j/2,y=upper+a*(bottom-upper);
     pole(u,y-1.134,d+a*(z-d),.034,1.208,rail,.034,5)
   }
 }
 const point=v=>{const [a,,b]=xyz(x,0,v);return [a,b]};
 if(landing>0)g.path([point(front-.103),point(front+landing)],w+.092,{height:.097})
}
