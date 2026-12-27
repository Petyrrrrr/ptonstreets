// Diagram uses the same section endpoints as the walk, with compressed vertical spacing.
export function diagram(areas){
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
  let drawing='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 914 389" role="img" aria-labelledby="title">\n<title id="title">Downtown Princeton model, schematic review areas</title>\n';
  drawing+='<rect width="914" height="389" rx="18" fill="#132b2b"/><g font-family="Arial, sans-serif" fill="#f4f4e9">\n';
  drawing+='<text x="39" y="52" font-size="13" fill="#8cddbd" letter-spacing="3">PRINCETON  /  NJ</text><text x="37" y="96" font-size="34" font-family="Georgia,serif">Downtown walk</text>';
  drawing+='<text x="39" y="124" font-size="15" fill="#c0d0c8">'+areas.length+' sections   ·   '+(2*areas.length)+' directions</text>';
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
    const color=a.level==='audited'?'#78e5bc':'#ffd289';
    const dx=anchor==='middle'?tx:tx+(anchor==='start'?-8:8);
    drawing+='<path stroke="#789693" stroke-width="1.5" d="M'+X+' '+Y+' L'+dx+' '+(ty<Y?ty+6:ty-8)+'"/>';
    drawing+='<circle cx="'+X+'" cy="'+Y+'" r="7" fill="'+color+'" stroke="#132b2b" stroke-width="2"/>';
    drawing+='<text x="'+tx+'" y="'+ty+'" text-anchor="'+anchor+'" font-size="15" font-weight="500">'+label.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>\n';
  }
  return drawing+'</g></svg>\n';
}
