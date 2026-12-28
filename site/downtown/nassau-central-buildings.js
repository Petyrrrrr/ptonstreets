// Shared architectural details for the Nassau frontages between Witherspoon
// and Moore. Dimensions are in meters. Start a new elevation with at(0,z),
// keeping its X values in the same coordinates as the streets and lot lines.
import {shopWindows,upperWindows} from './nassau-window-atlas.js';

export function centralBuildings(h){
 const {at,xyz,quad,wall,floor,box,canvas,solids,directory,backOfWalk}=h;
 const {abs,ceil,hypot,round,max,min}=Math;
 const cream=0xeae4d8;
 const letters=[],pane=shopWindows(h),reflection=upperWindows(h);

 // Text is drawn once per unique inscription. A shared alpha-tested atlas
 // keeps small signs and address numbers in one material per 64 inscriptions.
 function text(str,x,y,z,w,height,color=cream,font='700 92px Arial'){
   const a=x-w/2,b=x+w/2;
   letters.push({str,font,color,anchor:h.levelAt?.(),points:[xyz(a,y,z),xyz(b,y,z),xyz(b,y+height,z),xyz(a,y+height,z)]})
 }
 function finish(){
   const faces=new Map();
   for(const item of letters){
     const key=item.str+' '+item.font;
     if(!faces.has(key))faces.set(key,[]);
     faces.get(key).push(item)
   }
   const entries=[...faces.values()];
   for(let start=0;start<entries.length;start+=64){
     const page=entries.slice(start,start+64);
     const width=2048,height=128*ceil(page.length/4);
     const scale=.75;
     const key=canvas('Nassau central signs '+start,width*scale,height*scale,c=>{
       c.save();c.scale(scale,scale);
       page.forEach(([{str,font}],i)=>{
         c.save();c.font=font;c.textAlign='center';c.textBaseline='middle';
         c.translate(i%4*512+256,Math.floor(i/4)*128+67);
         const metrics=c.measureText(str);
         c.scale(480/(metrics?.width||480),1);
         c.strokeStyle='#fff';c.lineWidth=1.731;c.lineJoin='round';c.strokeText(str,0,0);
         c.fillStyle='#fff';c.fillText(str,0,0);c.restore()
       })
       c.restore()
     },'leaf');
     const material=h.mats?.get(key);
     if(material)material.alphaTest=.353;
     page.forEach((set,i)=>{
       const s=(i%4*512+6)/width,t=1-(Math.floor(i/4)*128+4)/height;
       const u=s+500/width,v=t-120/height;
       for(const {points,color,anchor} of set){
        const draw=()=>quad(...points,color,key,1,1,1,[s,v,u,v,u,t,s,t]);
        if(anchor)h.level(...anchor,draw);else draw()
       }
     })
   }
   at()
 }
 function addShop(name,number,left,right,z=0){
   const [x,,front]=xyz((left+right)/2,0,z),[u,,v]=xyz((left+right)/2,0,z+1);
   const address=typeof number==='number'?number+' Nassau St':number;
   directory.push({name,address,x,z:front,nx:u-x,nz:v-front,width:right-left})
 }

 // Back of the walk tapers east of Vandeventer. Take up the difference
 // between the public pavement and the line of each individual building.
 function pave(left,right,z,material='concrete',color=0xddd6cb){
   h.walks?.push([left,z,right,max(backOfWalk(left),backOfWalk(right))+.241]);
   // Bend the paving where the back edge of the sidewalk levels off.
   // Keep a single open walking area across the join.
   if(left<310&&right>310){
     apron(left,310,z,material,color);
     apron(310,right,z,material,color)
   }else apron(left,right,z,material,color)
 }
 function apron(left,right,z,material,color){
   const a=backOfWalk(left)+.025,b=backOfWalk(right)+.025;
   const y=.095;
   quad([left,y,a],[right,y,b],[right,y,z],[left,y,z],color,material,1,1,1,
     [left/2.2,a/2.2,right/2.2,b/2.2,right/2.2,z/2.2,left/2.2,z/2.2])
 }
 // The upper floor reaches the street wall. The lower block stops behind
 // the recessed openings, leaving a shallow well for doors and shop glass.
 function building(left,right,z,depth,height,color,
                   {key='brickwork',base=3.6,recess=.85,paving=true,frontLevel=false}={}){
   const x=(left+right)/2,w=right-left;
   if(paving)pave(left,right,z-.9);
   at(0,z);
   // On long lots the roof sits level with the upper windows at the
   // front. The path through a recessed entrance still follows the walk.
   function shell(){
     if(base){
       box(x,0,-(depth+recess)/2,w,base,depth-recess,color,key,2.24);
       for(const u of [left+.05,right-.05])box(u,0,-recess/2,.1,base,recess,color,key,2.24)
     }
     box(x,base,-depth/2,w,height-base,depth,color,key,2.24)
   }
   if(frontLevel)level(x,z,shell);else shell();
   if(base)floor(x,.149,-recess/2,w,recess+.11,0xc7bcaa,'concrete',w/2.3,.43);
   solids.push([left,z-depth,right,z])
 }
 function stroke(x,y,u,v,z,width,color){
   const l=hypot(u-x,v-y),a=(v-y)*width/(2*l),b=(x-u)*width/(2*l);
   quad(xyz(x+a,y+b,z),xyz(u+a,v+b,z),xyz(u-a,v-b,z),xyz(x-a,y-b,z),color)
 }
 function cornice(left,right,y,color,reach=.42,teeth=0){
   const x=(left+right)/2,w=right-left;
   box(x,y,reach*.18,w,.136,reach*.56,color);
   box(x,y+.131,reach*.29,w+.07,.087,reach*.75,color);
   box(x,y+.214,reach*.42,w+.12,.095,reach*1.16,color);
   for(let i=0;i<teeth;i++)box(left+w*(i+.5)/teeth,y-.13,reach*.245,w/teeth*.46,.15,reach*.65,color)
 }

 // A single painted panel keeps the ten separate slats legible nearby
 // and mipmaps their shadows together in the long views along Nassau.
 const louver=canvas('Louvered shutters',48,320,c=>{
   for(let i=0;i<10;i++){
     const y=i*32;
     c.fillStyle='#aeafaf';c.fillRect(0,y,48,32);
     c.fillStyle='#dadbd9';c.fillRect(0,y+4,48,16);
     c.fillStyle='#fefefc';c.fillRect(0,y+20,48,6);
     c.fillStyle='#858585';c.fillRect(0,y+26,48,4)
   }
   c.fillStyle='#292a2a70';c.fillRect(0,0,3,320);c.fillRect(45,0,3,320)
 });
 // Thin frames, shutters, blinds and muntins on a solid projecting sill.
 function sash(x,y,w,height,{frame=cream,z=0,glass=0x485453,rows=4,cols=2,
                          shutters=0,sill=frame,lintel=0,blind=0}={}){
   const a=x-w/2,b=x+w/2;
   wall(x,y-.063,z+.034,w+.206,height+.2,0x463f39);
   wall(x,y-.044,z+.05,w+.159,height+.163,frame);
   reflection(x,y,z+.071,w,height,glass,.617);
   if(blind>0)wall(x,y+height*(1-blind),z+.078,w,height*blind,0xada99a,'lite',1,1,.77);
   for(let i=1;i<cols;i++)wall(a+i*w/cols,y,z+.09,i*2===cols?.044:.024,height,frame);
   for(let i=1;i<rows;i++)wall(x,y+height*i/rows-.018,z+.094,w,i*2===rows?.057:.023,frame);
   if(shutters)for(const u of [a-.323,b+.323]){
     wall(u,y-.014,z+.049,.447,height+.096,shutters);
     wall(u,y+.053,z+.065,.347,height-.053,shutters,louver)
   }
   if(sill)box(x,y-.111,z+.109,w+.318,.112,.293,sill);
   if(lintel)box(x,y+height+.109,z+.071,w+.324,.171,.206,lintel)
 }
 // A single shop scene can span several panes. Keep the perspective of
 // a long storefront by repeating the scene only after a full bay.
 function picture(x,y,z,w,height,tint,subject,j,ao,lo,hi){
   const a=x-w/2,b=x+w/2;
   pane([xyz(a,y,z),xyz(b,y,z),xyz(b,y+height,z),xyz(a,y+height,z)],tint,subject,j,ao,lo,hi)
 }
 function variant(x,z){
   const [u,,v]=xyz(x,0,z);
   return round(abs(u*3+v*7))
 }
 // Only the front and two returns of a glazing bar are exposed.
 // The other three faces are embedded in the sill, head and glass.
 function glazingBar(x,y,z,w,h,d,color,vertical=true){
   const a=x-w/2,b=x+w/2,f=z+d/2,o=z-d/2,t=y+h;
   wall(x,y,f,w,h,color,'base',w,h,.85);
   if(vertical){
     quad(xyz(b,y,f),xyz(b,y,o),xyz(b,t,o),xyz(b,t,f),color,'base',d,h,.85);
     quad(xyz(a,y,o),xyz(a,y,f),xyz(a,t,f),xyz(a,t,o),color,'base',d,h,.85)
   }else{
     floor(x,t,z,w,d,color,'base',w,d);
     floor(x,y,z,w,-d,color,'base',w,d)
   }
 }
 function display(left,right,top,frame,{bottom=.53,z=0,glass='glazing',tint=0xe3e2da,
                   panes=max(1,round((right-left)/1.6)),rows=1,rail=2.42,plinth=frame,toGround=false}={}){
   const w=right-left,x=(left+right)/2,step=(w-.092)/panes;
   const count=min(panes,max(1,round(.747*w/(top-bottom-.085))));
   const base=variant(x,z),foot=toGround?0:.137,sill=toGround?0:.148;
   box(x,foot,z-.042,w,top-foot,.187,frame);
   box(x,sill,z+.028,w,bottom-.002-sill,.182,plinth);
   for(let j=0;j<panes;j++){
     const u=left+.046+step*(j+.5);
     const tile=Math.floor(j*count/panes);
     const begin=ceil(tile*panes/count),end=ceil((tile+1)*panes/count);
     const key=Array.isArray(glass)?glass[tile%glass.length]:glass;
     picture(u,bottom,z+.076,step-.054,top-bottom-.085,tint,key,base+tile,.74,
             (j-begin)/(end-begin),(j+1-begin)/(end-begin))
   }
   for(let j=0;j<=panes;j++)glazingBar(left+.046+step*j,bottom-.016,z+.097,j&&j<panes?.048:.092,top-bottom+.016,.082,frame);
   for(let j=1;j<rows;j++)wall(x,bottom+(min(rail||top,top)-bottom)*j/rows,z+.125,w,.033,frame);
   if(rail&&rail<top-.125)glazingBar(x,rail,z+.107,w,.073,.085,frame,false);
   box(x,bottom-.081,z+.097,w,.096,.239,frame)
 }
 // Side lights turn into the recess. The door can be a single leaf or
 // a pair of leaves. Depth is local to the shop, positive toward Nassau.
 function entry(x,width,top,frame,{doors=1,z=-.59,flare=.22,glass='glazing',tint=0xd8d5cc,
                    panel=.397,handle=0xb69e76,transom=2.38}={}){
   const w=width-2*flare,left=x-w/2,base=variant(x,z);
   for(const s of [-1,1]){
     const a=x+s*w/2,b=x+s*width/2;
     quad(xyz(a,.162,z),xyz(b,.162,.044),xyz(b,top,.044),xyz(a,top,z),frame);
     const p=s<0?.065:.604;
     pane([xyz(a,.514,z+.021),xyz(b,.514,.065),xyz(b,top-.109,.065),xyz(a,top-.109,z+.021)],
          tint,glass,base+1,.61,p,p+.317);
     box(b,.146,.076,.087,top-.146,.134,frame)
   }
   box(x,.151,z-.04,w,top-.151,.127,frame);
   for(let j=0;j<doors;j++){
     const u=left+(j+.5)*w/doors,t=u+(doors===1||!j?1:-1)*(w/(doors*2)-.147);
     // The entrance looks down a clear aisle with merchandise to its sides.
     picture(u,panel,z+.031,w/doors-.128,top-panel-.092,tint,
             glass==='vacant'?glass:'glazing',base,.559,j/doors,(j+1)/doors);
     box(t,.973,z+.137,.035,.49,.052,handle,'brass');
     for(let y of [1,1.405])box(t,y,z+.095,.035,.035,.1,handle,'brass')
   }
   if(transom&&top>transom+.083)glazingBar(x,transom,z+.061,w,.087,.093,frame,false);
   box(x,.131,z+.083,w,.081,.329,0xa39788);
   box(x,panel-.067,z+.063,w,.055,.059,frame);
   for(let j=0;j<=doors;j++)glazingBar(left+j*w/doors,.171,z+.049,.068,top-.169,.094,frame)
 }
 function awning(x,w,y,color,{reach=1.14,rise=.74,valance=.21,side=true,z=.103}={}){
   const a=x-w/2,b=x+w/2;
   quad(xyz(a,y+valance,reach),xyz(b,y+valance,reach),xyz(b,y+rise,z),xyz(a,y+rise,z),color);
   box(x,y,reach,w,valance+.008,.044,color);
   wall(x,y+.019,reach+.029,w,.014,0xc5b79e);
   if(side)for(const u of [a,b])quad(xyz(u,y,z),xyz(u,y+rise,z),xyz(u,y+valance,reach),xyz(u,y,reach),color);
   for(const s of [-1,1])box(x+s*(w/2-.08),y+.044,(z+reach)/2,.033,.035,abs(reach-z),0x77766c)
 }
 // A segmental arch with optional radial bars. The curved face and
 // inner lining remain visible from both ends of a narrow side street.
 function arch(x,y,z,r,frame,{rise=r,width=.105,fill=0x4d5855,rays=0,depth=.077,steps=14}={}){
   const point=(i,t,d)=>xyz(x+(r+t)*Math.cos(Math.PI*i/steps),y+(rise+t)*Math.sin(Math.PI*i/steps),z+d);
   for(let i=0;i<steps;i++){
     if(fill)quad(xyz(x,y,z-depth),point(i,0,-depth),point(i+1,0,-depth),xyz(x,y,z-depth),fill,'lite');
     quad(point(i,0,0),point(i,width,0),point(i+1,width,0),point(i+1,0,0),frame);
     quad(point(i,0,0),point(i+1,0,0),point(i+1,0,-depth),point(i,0,-depth),frame)
   }
   for(let i=0;i<rays;i++){
     const a=(i+1)*Math.PI/(rays+1);
     stroke(x,y,x+r*Math.cos(a),y+rise*Math.sin(a),z-depth+.023,.032,frame)
   }
 }
 function pitched(left,right,y,peak,run,color,{key='base',ridge=-run/2,over=.265,end=cream,endKey='stucco',metal=false}={}){
   const a=left-over,b=right+over,back=-run-over;
   const length=hypot(peak-y,over-ridge),u=(b-a)/2.5,v=length/2.5;
   quad(xyz(a,y,over),xyz(b,y,over),xyz(b,peak,ridge),xyz(a,peak,ridge),color,key,u,v);
   quad(xyz(b,y,back),xyz(a,y,back),xyz(a,peak,ridge),xyz(b,peak,ridge),color,key,u,v);
   for(const x of [left,right])quad(xyz(x,y,-run),xyz(x,y,0),xyz(x,peak,ridge),xyz(x,peak,ridge),end,endKey,run/2.5,(peak-y)/2.5);
   box((a+b)/2,peak-.052,ridge,b-a,.097,.151,color);
   if(metal){
     const count=ceil((b-a)/.479);
     for(let i=0;i<=count;i++){
       const x=a+(b-a)*i/count;
       quad(xyz(x,y,over),xyz(x+.029,y+.032,over+.031),xyz(x+.029,peak+.032,ridge+.031),xyz(x,peak,ridge),color)
     }
   }
 }
 function pot(x,z,r=.32,{base=.146,tub=0x59534b,foliage=0x81975e,square=false,flowers=false}={}){
   const [u,,v]=xyz(x,0,z);
   if(square){
     box(x,base,z,r*1.961,r*1.82,r*1.961,tub);
     box(x,base+r*1.711,z,r*2.048,r*.214,r*2.048,tub)
   }else{
     h.pole(x,base,z,r*.63,r*1.78,tub,r,9);
     h.pole(x,base+r*1.669,z,r*1.058,r*.247,tub,r*1.017,9)
   }
   h.plant(u,v,base+r*2.51,r*1.018,foliage,7);
   if(flowers)for(let j=0;j<9;j++){
     const a=2.39996*j;
     wall(x+.837*r*Math.cos(a),base+r*(2.467+.395*Math.sin(a*3.27)),z+r*.907,.116,.104,j%3?0xcc5149:0xefb593)
   }
   h.trunks.push([u,v,r])
 }
 // Stand each long roof on a common datum. The source-geometry check
 // runs before terrain is available and uses the same flat coordinates.
 const level=h.level||((x,z,draw)=>draw());
 return {...h,level,text,addShop,pave,building,stroke,cornice,sash,reflection,picture,display,entry,awning,arch,pitched,pot,finish}
}
