// Read the same editable records as the viewer build. No network or build required.
import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';

const read = file => JSON.parse(readFileSync(new URL('../' + file, import.meta.url)));
const { order, levels } = read('evidence/map.json');
const sections = order.map(id => read('evidence/sections/' + id + '.json'));

export function briefs(port = 8788) {
  return sections.map(area => {
    const { id, name, level, nextReview, scope, remaining, changes, pair, photos, panoramas, files } = area;
    const shared = sections.filter(other => other.id !== id && other.files.some(f => files.includes(f)));
    return {
      id, name, status: levels[level], nextReview, remaining, scope, changes,
      record: 'evidence/sections/' + id + '.json',
      scene: files.map(file => 'site/downtown/' + file),
      overlaps: shared.map(other => other.id),
      views: pair.map((p, i) => ({
        direction: p.dir, date: p.date, observation: p.observation,
        model: 'http://127.0.0.1:' + port + '/downtown/?review=' + id + (i ? '&reverse=1' : ''),
        reference: p.url, pose: p.pose, horizontalFov: p.horizontalFov ?? 88
      })),
      extraViews: panoramas ?? [],
      photos: photos.map(({ label, date, src, source }) => ({
        label, date, path: posix.join('site/downtown', src), source
      }))
    };
  });
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { json: { type: 'boolean' }, port: { type: 'string', default: '8788' } }
  });
  const port = Number(values.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535 || positionals.length > 1) {
    throw Error('Usage: npm run brief -- [section] [--port 8788] [--json]');
  }
  const all = briefs(port);
  const [id] = positionals;
  const a = all.find(section => section.id === id);
  if (id !== undefined && !a) throw Error('Unknown section. Choose one of ' + order.join(', '));
  if (values.json) return console.log(JSON.stringify(a ?? all, null, 2));
  if (!a) {
    console.log('Princeton Walk · Suggested reviews. Check open issues and PRs for active work.');
    for (const item of all) console.log(item.id.padEnd(15), item.nextReview);
    console.log('\nRead AGENTS.md. Run npm run brief -- west for one section, or substitute another ID.');
    return;
  }
  console.log(a.id + ' · ' + a.name + ' · ' + a.status);
  console.log('\nNext review  ' + a.nextReview);
  console.log('Previous work  ' + a.changes);
  console.log('Uncertain  ' + a.remaining);
  console.log('\n' + a.record + '\n' + a.scene.join('\n'));
  if (a.overlaps.length) {
    const first = a.overlaps.slice(0, 8);
    const more = a.overlaps.length - first.length;
    console.log('Shares scene files with  ' + first.join(', ') +
      (more ? ' and ' + more + ' more. Use --json for all section IDs.' : ''));
  }
  console.log('\nStart the viewer with npm start' + (port === 8788 ? '' : ' -- ' + port));
  for (const v of a.views) {
    console.log('\n' + v.direction + ' · ' + v.date + ' · ' + v.observation);
    console.log(v.model + '\n' + v.reference);
  }
  for (const p of a.extraViews) console.log(p.label, p.url);
  if (a.photos.length) console.log('\nLocal photos\n' + a.photos.map(p => p.date + '  ' + p.path).join('\n'));
  console.log('\nCompare both directions and walk the join. Record uncertainty. See AGENTS.md for the build, npm test and handoff.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
