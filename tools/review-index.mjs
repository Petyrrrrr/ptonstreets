// The expansion appends stations to the 100 at f857250. Protect their order
// and measurements without freezing field notes, labels or source filenames.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

export const baselineSize=100;
export function checkReviewIndex(areas){
  assert(areas.length>=baselineSize,'Missing original review sections');
  const original=areas.slice(0,baselineSize).map(a=>[
    a.id,a.level,a.segments,a.radius,a.marker,a.pose,a.stop,a.views,
    a.pair.map(p=>[p.pose,p.horizontalFov,p.url,p.dir])
  ]);
  const fingerprint=createHash('sha256').update(JSON.stringify(original)).digest('hex');
  assert.equal(fingerprint,'4a9635d06a2ea06e327536fd67f3b8a78892bdd91b5ce55f7947e790c7f95805',
    'Original 100 reviews changed order, level, camera or extent');

  const ids=new Set(['context']),panos=new Set();
  for(const [i,a] of areas.entries()){
    assert(!ids.has(a.id),'Duplicate or reserved review ID '+a.id);
    ids.add(a.id);
    assert(a.label?.trim()&&a.offset?.length===2&&a.offset.every(Number.isFinite),'Missing map label or offset at '+a.id);
    assert(a.marker?.length===2&&a.marker.every(Number.isFinite),'Missing map marker at '+a.id);
    assert(Number.isFinite(a.radius)&&a.radius>0,'Invalid review radius at '+a.id);
    const [forward,back]=a.pair;
    const pano=new URL(forward.url).searchParams.get('pano');
    assert(!panos.has(pano),'Repeated station panorama at '+a.id);
    panos.add(pano);
    if(i<baselineSize)continue;
    // A roadside pair alone stays partial. Keep the normal calibration path
    // open for new stations with matched local photographs and view checks.
    if(a.level==='audited')assert(a.photos?.length&&a.stop&&a.views?.length,'Missing calibration at '+a.id);
    else assert(a.level==='partial'&&!a.views?.length,'Uncalibrated station must stay partial at '+a.id);
    assert.equal(new URL(back.url).searchParams.get('pano'),pano,'Different station panoramas at '+a.id);
    assert.match(pano,/^[a-zA-Z0-9_-]{22}$/,'Invalid station panorama at '+a.id);
    assert.equal(forward.date,back.date,'Different dates at the same camera '+a.id);
    assert(forward.date?.trim(),'Missing capture date at '+a.id);
    assert.notEqual(forward.observation.trim(),back.observation.trim(),'Repeated opposite observation at '+a.id);
  }
}
