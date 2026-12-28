// Shared street-facing roofs, side elevations and raised porch forms
// for the row from Green and Quarry to Maclean Street.
import {balustrade} from './nassau-stoops.js';
const {PI,ceil}=Math;
const cream=0xf2ecd9,brick=0xc38767,stone=0xb5a797,slate=0x666361;

// A projecting gable or the end of a simple pitched roof. Set the back
// at the intersection with a roof of the same height for a cross-gable.
export function gable(g,half,y,peak,d,color,trim=cream,start=.067,key=g.siding){
 const {xyz,quad,stroke}=g,edge=half+.15,z=start+.182;
 for(const s of [-1,1]){
   quad(xyz(s*edge,y,z),xyz(0,peak,z),xyz(0,peak,-d),xyz(s*edge,y,-d),slate,'masonry',half/1.87,d/1.918);
   stroke(s*edge,y-.062,0,peak-.059,z+.023,.227,trim)
 }
 for(const v of [start,-d])
   quad(xyz(-half,y,v),xyz(half,y,v),xyz(0,peak,v),xyz(0,peak,v),color,key,half*2/(key===g.siding?1.289:2.128),(peak-y)/(key===g.siding?1.289:2.128))
}

export function returns(g,x,z,a,w,d,h,{base=0,skipSouth=false,trim=cream}={}){
 const {at,xyz,wall,windowsInRow}=g;
 const count=Math.max(2,Math.round(d/4.183)),s=Math.min(1.66,(h-base)/3.42);
 for(const side of [-1,1]){
   if(side<0&&skipSouth)continue;
   const [u,,v]=xyz(side*w/2,0,-d/2);
   at(u,v,a+side*PI/2);
   for(const y of [base+.569,base+.577+(h-base)/2])
     windowsInRow(0,d,y,s,count,3,{inset:.936});
   wall(0,h-.216,.025,d,.188,trim);
   at(x,z,a)
 }
 const [u,,v]=xyz(0,0,-d);
 at(u,v,a+PI);
 for(const y of [base+.574,base+.593+(h-base)/2])
   windowsInRow(0,w,y,s,Math.max(2,Math.round(w/3.39)),2);
 at(x,z,a);
 for(const dir of [-1,1])wall(dir*(w-.142)/2,base,.027,.14,h-base,trim)
}

export function porch(g,{half,top,deck,d,step,width,posts,tint=cream,round=false,
                  angle=.479,brackets=false,hip=false,postWidth=.165}){
 const {xyz,quad,box,pole,wall}=g,edge=half+.124;
 box(0,0,d/2,2*half,deck-.018,d,brick,'redbrick',2.116);
 box(0,deck-.135,d/2,2*half+.159,.147,d+.184,stone);
 box(0,top,d/2,2*half+.19,.169,d+.231,tint);
 const inset=hip?.984:0,y=top+.163,peak=y+angle;
 quad(xyz(-edge,y,d+.214),xyz(edge,y,d+.214),xyz(edge-inset,peak,-.067),xyz(-edge+inset,peak,-.067),slate,'masonry',half,d*.45);
 for(const s of [-1,1]){
   quad(xyz(s*edge,y,d+.214),xyz(s*edge,y,0),xyz(s*(edge-inset),peak,-.067),xyz(s*(edge-inset),peak,-.067),hip?slate:tint);
   for(const height of [deck+.179,deck+.897])box(s*(half-.098),height,d/2,.081,.078,d-.119,tint);
   const n=ceil(d/.193);
   for(let j=1;j<n;j++){
     const u=s*(half-.095),v=j*(d-.118)/n;
     quad(xyz(u,deck+.215,v-.026),xyz(u,deck+.215,v+.026),xyz(u,deck+.891,v+.026),xyz(u,deck+.891,v-.026),tint)
   }
 }
 for(const x of posts){
   const depth=d-.112;
   if(round){
     pole(x,deck+.583,depth,.119,top-deck-.682,tint,.086,8);
     box(x,deck,depth,.243,.592,.243,tint);
     box(x,deck+.56,depth,.273,.116,.272,tint)
   }else box(x,deck,depth,postWidth,top-deck,postWidth,tint);
   box(x,top-.135,depth,.259,.14,.259,tint);
   if(brackets)for(const b of [-1,1]){
     if(Math.abs(x+b*.411)>half)continue;
     g.stroke(x,top-.383,x+b*.442,top,depth,.094,tint);
     wall(x+b*.198,top-.221,depth+.042,.062,.216,tint)
   }
 }
 balustrade(g,-half+.083,step-width/2,deck,d-.108,tint);
 balustrade(g,step+width/2,half-.083,deck,d-.108,tint)
}

// Short runs to private doors. The side faces remain visible to someone
// approaching along the street. Only draw sides, risers and treads.
export function walkup(g,x,y,d,w,n,run,{landing=0,tone=stone,tread=0xc2b5a2,
                           rail=0,red=false,brickWalk=false,base=.062}={}){
 const {wall,floor,xyz,quad}=g,lo=base;
 const pitch=run/n,rise=(y-lo)/n,left=x-w/2,right=x+w/2;
 for(let i=0;i<n;i++){
   const u=d+pitch*i,v=u+pitch,top=y-rise*i;
   floor(x,top,(u+v)/2,w+.016,pitch+.006,tread);
   wall(x,top-rise,v,w,rise+.011,tone,red?'redbrick':'base',w/1.979,rise/1.979);
   for(const k of [left,right])quad(xyz(k,lo-.029,u),xyz(k,lo-.029,v),
     xyz(k,top,v),xyz(k,top,u),tone,red?'redbrick':'base',pitch/1.98,top/1.98)
 }
 if(landing>0){
   const pt=t=>{const [u,,v]=xyz(x,0,t);return [u,v]};
   g.path([pt(d+run-.068),pt(d+run+landing)],w+.073,{height:.087,
     key:brickWalk?'brickwork':'concrete',color:brickWalk?0xc99269:0xd4ccbc})
 }
 if(rail)for(const s of [-1,1]){
   const u=x+(w/2-.087)*s;
   for(const t of [0,.5,1]){
     const base=y-(y-lo)*t,z=d+.027+(run-.079)*t;
     wall(u,base-.084,z,.059,1.021,rail);
     quad(xyz(u,base-.083,z-.029),xyz(u,base-.083,z+.029),
          xyz(u,base+.936,z+.029),xyz(u,base+.936,z-.029),rail)
   }
   const f=(x0,z0)=>xyz(u+x0,y+.893,z0),b=(x0,z0)=>xyz(u+x0,lo+.896,z0);
   quad(f(-.037,d),f(.037,d),b(.037,d+run),b(-.037,d+run),rail);
   quad(xyz(u,y+.856,d),xyz(u,y+.93,d),xyz(u,lo+.933,d+run),xyz(u,lo+.859,d+run),rail)
 }
}

// Compact street row with a raised base, side returns and the street
// elevation left clear for the window and porch arrangement of each lot.
export function frameHouse(g,x,z,a,w,d,h,peak,tone,{base=.664,key=g.siding,
           side=false,trim=cream,roof=slate,chimney=0}={}){
 const {at,body,box,wall}=g;
 at(x,z,a);
 body(w,d,h,tone,key);
 if(peak>h){
   if(side)g.pitched(-w/2,w/2,h,peak,d,roof,{end:tone,endKey:key===g.plaster?key:'stucco',over:.162,key:'masonry'});
   else gable(g,w/2,h,peak,d+.081,tone,trim,.063,key)
 }else box(0,h-.114,-d/2,w+.147,.179,d+.142,roof);
 if(chimney)box(chimney,h-.135,-d/2,.598,peak-h+.879,.611,brick,'redbrick',2.163);
 returns(g,x,z,a,w,d,h,{base,trim});
 wall(0,0,.021,w,base+.005,stone,'stucco',w/2.15,base/2.15);
 wall(0,h-.163,.033,w,.167,trim);
 if(side)g.floor(0,h+.026,.082,w+.163,.291,trim)
}
