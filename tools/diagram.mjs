import {readFileSync} from 'node:fs';
import {reviewSheets} from '../site/downtown/audit-areas.js';

const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const markerColor=area=>area.level==='audited'?'#78e5bc':area.level==='base'?'#a4b8c1':'#ffd289';
const countLabel=areas=>areas.length+' sections  ·  '+areas.reduce((n,a)=>n+a.pair.length,0)+' directions';

// The original schematic stretches Palmer Square horizontally so that
// every central station can keep its own label at README width.
function downtown(areas){
  const x=n=>Math.round(798+n*2.52),y=n=>Math.round(316+n*1.43);
  const pos={
    'hulfish-west':[410,33,'end','Hulfish west'],hulfish:[524,33,'middle','Hulfish'],
    soup:[655,33,'start','Soup & Sandwich'],east:[661,123,'start','Palmer East'],
    inn:[661,177,'start','Nassau Inn'],arhaus:[662,226,'start','Arhaus'],
    south:[530,196,'middle','Square South'],green:[584,264,'start','Green'],
    'green-west':[465,261,'end','West drive'],west:[409,189,'end','Palmer West'],
    lindt:[409,122,'end','Lindt garden'],graduate:[184,247,'middle','Graduate'],
    chambers:[217,352,'middle','Chambers to John'],alley:[327,283,'middle','John St Alley'],
    nassau:[508,352,'middle','Nassau'],witherspoon:[721,352,'middle','Witherspoon'],
    side:[809,246,'middle','Witherspoon N']
  };
  let drawing='<rect width="914" height="389" rx="18" fill="#132b2b"/><g id="downtown" font-family="Arial, sans-serif" fill="#f4f4e9">\n';
  drawing+='<text x="39" y="52" font-size="13" fill="#8cddbd" letter-spacing="3">PRINCETON  /  NJ</text><text x="37" y="96" font-size="34" font-family="Georgia,serif">Downtown walk</text>';
  drawing+='<text x="39" y="124" font-size="15" fill="#c0d0c8">'+countLabel(areas)+'</text>';
  drawing+='<circle cx="46" cy="162" r="6" fill="#78e5bc"/><text x="60" y="167" font-size="14">Includes a matched view</text>';
  drawing+='<circle cx="46" cy="188" r="6" fill="#ffd289"/><text x="60" y="193" font-size="14">Photo review</text>';
  drawing+='<rect x="508" y="242" width="35" height="54" rx="9" fill="#3c6c54"/><rect x="464" y="84" width="150" height="74" rx="12" fill="#204638"/>';
  drawing+='<text x="539" y="115" font-size="14" letter-spacing="1" fill="#97b9a3" text-anchor="middle">PALMER</text><text x="539" y="134" font-size="14" letter-spacing="1" fill="#97b9a3" text-anchor="middle">SQUARE</text>';
  for(const a of areas)for(const line of a.segments){
    drawing+='<polyline fill="none" stroke="#87a5a2" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" points="'+line.map(([u,v])=>x(u)+','+y(v)).join(' ')+'"/>\n';
  }
  for(const a of areas){
    const X=x(a.marker[0]),Y=y(a.marker[1]);
    const [tx,ty,anchor,label]=pos[a.id]||[X+12,Y-14,'start',a.label];
    const color=markerColor(a);
    const dx=anchor==='middle'?tx:tx+(anchor==='start'?-8:8);
    drawing+='<path stroke="#789693" stroke-width="1.5" d="M'+X+' '+Y+' L'+dx+' '+(ty<Y?ty+6:ty-8)+'"/>';
    drawing+='<circle cx="'+X+'" cy="'+Y+'" r="7" fill="'+color+'" stroke="#132b2b" stroke-width="2"/>';
    drawing+='<text x="'+tx+'" y="'+ty+'" text-anchor="'+anchor+'" font-size="15" font-weight="500">'+xml(label)+'</text>\n';
  }
  return drawing+'</g>\n';
}

// Fit the open network and all reviewed segments, including the views
// above Valley Road. One metre has the same scale on both local axes.
function overview(areas,central,roads){
  const streets=roads.filter(r=>r.open).map(r=>r.path);
  const routes=areas.flatMap(a=>a.segments);
  const marks=areas.map(a=>a.marker);
  const points=streets.flat().concat(routes.flat(),marks);
  const xs=points.map(p=>p[0]),zs=points.map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs);
  const scale=Math.min(826/(right-left),840/(bottom-top));
  const round=n=>Math.round(n*10)/10;
  const X=x=>round(457+scale*(x-(left+right)/2));
  const Y=z=>round(860+scale*(z-(top+bottom)/2));
  const path=lines=>lines.map(row=>'M'+row.map(([x,z])=>X(x)+' '+Y(z)).join('L')).join('');
  const meters=250,bar=round(meters*scale);
  const detail=central.flatMap(a=>a.segments.flat());
  const dx=detail.map(p=>X(p[0])),dy=detail.map(p=>Y(p[1]));
  const x0=Math.min(...dx)-4,y0=Math.min(...dy)-8;
  const width=Math.max(...dx)+3-x0,height=Math.max(...dy)+9-y0;
  const frame=`x="${round(x0)}" y="${round(y0)}" width="${round(width)}" height="${round(height)}" rx="6"`;

  // On this rectified grid horizontal Nassau Street runs at 70°.
  // Rotate the geographic north arrow 20° clockwise from local up.
  let drawing=`<rect y="401" width="914" height="935" rx="18" fill="#132b2b"/>
<g id="network" font-family="Arial, sans-serif" fill="#f4f4e9">
<text x="39" y="453" font-size="13" fill="#8cddbd" letter-spacing="3">ALL SECTIONS</text>
<text x="37" y="497" font-size="34" font-family="Georgia,serif">Street network</text>
<text x="39" y="525" font-size="15" fill="#c0d0c8">${countLabel(areas)}</text>
<path d="M39 563h26" stroke="#557c79" stroke-width="2.5" stroke-linecap="round"/>
<text x="76" y="568" font-size="14">Modeled streets</text>
<path d="M39 592h26" stroke="#9cbbb4" stroke-width="3" stroke-linecap="round"/>
<circle cx="46" cy="592" r="4" fill="#ffd289" stroke="#132b2b" stroke-width="1.2"/>
<circle cx="58" cy="592" r="4" fill="#78e5bc" stroke="#132b2b" stroke-width="1.2"/>
<text x="76" y="597" font-size="14">Review stations</text>
<rect x="39" y="613" width="26" height="16" rx="3" fill="#23433b" stroke="#83c4a5" stroke-dasharray="4 3"/>
<text x="76" y="626" font-size="14">Downtown detail above</text>
<g transform="translate(829,492) rotate(20)"><path d="M0 -28L11 16L0 7L-11 16Z" fill="#f4f4e9"/><path d="M0 -28L0 7L11 16Z" fill="#83c4a5"/></g>
<text x="844" y="456" font-size="15" font-weight="bold" text-anchor="middle">N</text>
<text x="827" y="556" text-anchor="middle" font-size="14">${meters} m</text>
<path d="M${round(827-bar/2)} 563v7h${bar}v-7" stroke="#c5d6ca" stroke-width="1.8" fill="none"/>
<rect ${frame} fill="#23433b"/>
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
<path id="streets" stroke="#557c79" stroke-width="1.8" d="${path(streets)}"/>
<path id="reviewed" stroke="#9cbbb4" stroke-width="2.9" d="${path(routes)}"/>
<rect ${frame} stroke="#83c4a5" stroke-dasharray="5 4"/>
</g>
`;

  // Place the longer street names alongside the road, leaving space
  // for the compact cluster of shopfront stations around Palmer Square.
  function type(x,y,name,size,color,angle=0,anchor='middle'){
    const style=`font-size="${size}" text-anchor="${anchor}"`;
    // A second copy gives SVG viewers without paint-order a road mask.
    return `<g transform="translate(${x},${y}) rotate(${angle})">
<text aria-hidden="true" ${style} stroke="#132b2b" stroke-width="4" stroke-linejoin="round">${xml(name)}</text>
<text ${style} fill="${color}">${xml(name)}</text></g>
`
  }
  const streetLabels=[
    ['State Rd  ·  US 206',346,-2076,-59],['Ewing St',897,-2163,65],
    ['Mt Lucas Rd',592,-2014,-45],['N Harrison St',1101,-1732,74],
    ['Cuyler Rd',706,-1760,4],['Terhune Rd',630,-1549],
    ['Jefferson Rd',434,-1655,-87],['Guyot Ave',612,-1125,4],
    ['Walnut Ln',804,-933,-89],['Henry Ave',273,-941,4],
    ['Hawthorne Ave',586,-502,4],['Spruce St',847,-290],
    ['Witherspoon St',82,-709,-89],['John St',-219,-637,-89],
    ['Linden Ln',1052,-146,-85],['Hamilton Ave',850,-392,-2],
    ['Franklin Ave',273,-750,2],['Leigh Ave',-328,-849]
  ];
  for(const [name,x,z,angle] of streetLabels)
    drawing+=type(X(x),Y(z),name,13,'#c0d4cf',angle);
  drawing+=type(X(565),Y(97),'Nassau Street',17,'#f4f4e9');
  drawing+=type(round(x0+width/2),Y(97),'Palmer Square',14,'#8cddbd');

  // Margin offsets are measured from the station in pixels. The full
  // name and date remain available as an SVG title on every marker.
  const labels={
    'valley-road':[-66,-26,'Valley Rd'],'witherspoon-hall':[-88,-10],
    'community-park':[-56,2],birch:[-89,-27,'Birch Ave'],
    'north-stanworth':[-62,12,'N Stanworth Dr'],'bayard-westcott':[-33,-6,'US 206'],
    'oak-east':[-74,22,'Oak Lane'],'bayard-ywca':[-29,17,'YWCA'],
    'robeson-west':[-53,29,'Paul Robeson Pl'],'bayard-north':[-36,14,'Bayard Ln'],
    'bayard-junction':[-41,0],stockton:[-26,21,'Stockton St'],
    'middle-school':[154,-28],'harrison-north':[45,-3,'N Harrison St'],
    ewing:[56,15,'Ewing St'],jugtown:[32,11],
    'high-school':[-32,23,'High School'],'wiggins-west':[22,-20,'Wiggins St']
  };
  let leaders='',names='',pins='';
  for(const a of areas){
    const x=X(a.marker[0]),y=Y(a.marker[1]);
    if(labels[a.id]){
      const [dx,dy,label=a.label]=labels[a.id];
      const tx=round(x+dx),ty=round(y+dy);
      const anchor=dx>0?'start':'end',end=round(tx-Math.sign(dx)*8);
      leaders+=`<path d="M${x} ${y}L${end} ${ty}" stroke="#729089" fill="none"/>
`;
      names+=type(tx,round(ty+5),label,14,'#f4f4e9',0,anchor);
    }
    // Griggs, Library and Elements are only a few pixels apart.
    let radius=4.2;
    for(const b of areas)if(a!==b){
      const d=Math.hypot(X(b.marker[0])-x,Y(b.marker[1])-y);
      radius=Math.min(radius,(d-1)/2);
    }
    const r=round(Math.max(1,radius));
    pins+=`<circle data-section="${a.id}" cx="${x}" cy="${y}" r="${r}" fill="${markerColor(a)}" stroke="#132b2b" stroke-width="1.2"><title>${xml(a.name)} · ${xml(a.pair[0].date)}</title></circle>
`;
  }
  return drawing+leaders+pins+names+`<text x="875" y="1317" text-anchor="end" font-size="11" fill="#abbdba">© OpenStreetMap contributors</text>
</g>
`;
}

export function diagram(areas){
  const central=reviewSheets(areas)[0].rows;
  const source=new URL('../evidence/network/streets.json',import.meta.url);
  const {roads}=JSON.parse(readFileSync(source,'utf8'));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 914 1336" role="img" aria-labelledby="title desc">
<title id="title">Princeton Walk review stations</title>
<desc id="desc">Schematic of the ${central.length} central sections around Palmer Square followed by a map of all ${areas.length} sections on the local street grid.</desc>
${downtown(central)}${overview(areas,central,roads)}</svg>
`;
}
