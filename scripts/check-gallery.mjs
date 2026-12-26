import assert from 'node:assert/strict';
import { readFileSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const root = resolve(process.argv[2] || resolve(project, 'docs'));
const read = file => readFileSync(resolve(root, file), 'utf8');
const parse = src => {
  const match = /^\s*window\.PROGRESS_DATA\s*=\s*(\{[\s\S]*\})\s*;?\s*$/.exec(src);
  assert(match, 'Expected a JSON assignment in data.js');
  return JSON.parse(match[1]);
};
const sha = value => createHash('sha256').update(value).digest('hex');
const snapshot = data => ({
  sites: data.sites.map(s => s.id).sort(),
  photos: Object.fromEntries(data.gallery.map(p => [p.image, [p.siteId, p.date]])),
});
const html = read('index.html');
const app = read('app.js');
const css = read('style.css');
const data = parse(read('data.js'));
const version = [...html.matchAll(/(?:style\.css|data\.js|app\.js)\?v=([\w.-]+)/g)].map(m => m[1]);
assert(version.length === 3 && new Set(version).size === 1, 'Refresh all asset versions together');
assert(data.project.publicationReady === true, 'Do not publish a preview');
assert(html.includes('id="gallery-filters"') && html.includes('id="gallery-hint"') &&
       app.includes('revealPhoto') && app.includes('galleryTabs.scrollBy') &&
       css.includes('grid-auto-rows:max-content') && css.includes('overscroll-behavior-x:contain'),
       'Missing responsive gallery. Restore the approved UI before deploying.');
const current = snapshot(data);
assert(new Set(current.sites).size === current.sites.length, 'Duplicate site ID');
assert(Object.keys(current.photos).length === data.gallery.length, 'Duplicate gallery entry');
// The status fallback and asset versions are regenerated during normal updates.
const structure = html.replace(/\?v=[\w.-]+/g, '?v=VERSION')
  .replace(/(<p id="status-copy"[^>]*>)[^<]*(<\/p>)/, '$1$2');
const layout = {app:sha(app), css:sha(css), html:sha(structure)};
for (const photo of data.gallery) {
  assert(current.sites.includes(photo.siteId), 'Unknown photo site');
  assert(/^gallery\/[a-zA-Z0-9._-]+\.jpe?g$/i.test(photo.image), 'Use a local gallery JPEG');
  assert(lstatSync(resolve(root, photo.image)).isFile(), 'Missing JPEG');
}
const lockPath = resolve(project, 'scripts/gallery-baseline.json');
if (process.argv.includes('--record-reviewed-layout')) {
  const {writeFileSync} = await import('node:fs');
  writeFileSync(lockPath, JSON.stringify({layout, ...current}, null, 2)+'\n');
} else {
  const baseline = JSON.parse(readFileSync(lockPath, 'utf8'));
  assert.deepEqual(layout, baseline.layout, 'UI files differ from the reviewed version. Keep current app.js and style.css for data updates.');
  function preserve(old) {
    for (const id of old.sites) assert(current.sites.includes(id), 'Missing existing site: '+id);
    for (const [file, details] of Object.entries(old.photos))
      assert.deepEqual(current.photos[file], details, 'Missing or reassigned published photo: '+file);
  }
  preserve(baseline);
  if (process.argv[3]) {
    const previous = parse(readFileSync(process.argv[3], 'utf8'));
    preserve(snapshot(previous));
    for (const field of ['asOf','lastActivity']) {
      assert(data.project[field] >= previous.project[field], 'Stale progress: '+field);
    }
  }
}
console.log('Gallery OK:', current.sites.length, 'sites,', data.gallery.length, 'photos');
