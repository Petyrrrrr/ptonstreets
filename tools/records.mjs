// One hand-edited file per section. Derive the runtime map and human-readable index together.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {checkReviewIndex} from './review-index.mjs';

const read = name => JSON.parse(fs.readFileSync('evidence/' + name + '.json'));
const {order, ...header} = read('map');
const sources = fs.readdirSync('evidence/sections').filter(n=>n.endsWith('.json')).sort();
assert.deepEqual(order.map(id=>id+'.json').sort(), sources, 'Check section filenames and evidence/map.json order');
const areas = order.map(id=>{
  assert.match(id,/^[a-z0-9-]+$/);
  const area = read('sections/'+id);
  assert.equal(area.id,id);
  assert.equal(area.pair.length,2);
  assert(typeof area.nextReview === 'string' && area.nextReview.trim(), id+' needs a focused next review');
  assert(area.files?.length, id+' needs source files');
  for(const file of area.files) {
    assert.match(file,/^[a-z0-9-]+\.js$/);
    assert(fs.existsSync('site/downtown/'+file),id+' source file missing '+file);
  }
  return area;
});
checkReviewIndex(areas);
const runtime = areas.map(({nextReview, ...area}) => area);
fs.writeFileSync('site/downtown/coverage.json', JSON.stringify({...header,areas: runtime}, null, 2)+'\n');

// Keep stable section anchors for field notes. The editable record and
// player already contain the observations, photos and implementation details.
const lines = [
  '# Street review index','',
  'Run `npm start` to open the model links. Select a direction to restore its camera. The dated photo links open Street View. Each section name links to the full record, including other views, changes and the next question.','',
  'For files and overlaps run `npm run brief -- west`, substituting the section ID. Edit [section records](sections/) and run `npm run build` to update this index.',''
];
for(const {id,name,pair} of areas) {
  const views=pair.map((p,i)=>{
    const model='http://127.0.0.1:8788/downtown/?review='+id+(i?'&reverse=1':'');
    return '['+p.dir+']('+model+') (['+p.date+' photo]('+p.url+'))';
  });
  lines.push('## '+id,'','['+name+'](sections/'+id+'.json) · '+views.join(' · '),'');
}
lines.push('---','','© Grab and KartaView Contributors · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Google Street View links open in Maps. See [sources and terms](../SOURCES.md).','');
fs.writeFileSync('evidence/README.md',lines.join('\n'));
import {diagram} from './diagram.mjs';
fs.writeFileSync('evidence/route.svg',diagram(areas));
