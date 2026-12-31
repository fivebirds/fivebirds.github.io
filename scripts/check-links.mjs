// Fails if any internal link, asset or #anchor in dist/ points nowhere.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = 'dist';
const origin = 'https://fivebirds.org';
const files = readdirSync(dist, { recursive: true }).map((f) => join(dist, f));
const pages = files.filter((f) => f.endsWith('.html'));
const feeds = files.filter((f) => f.endsWith('.xml'));
const read = (f) => readFileSync(f, 'utf8');
const ids = new Map(pages.map((f) => [f, [...read(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])]));
const errors = [];
let count = 0;

function check(from, base, raw) {
  const url = new URL(raw.replaceAll('&amp;', '&'), base);
  if (url.origin !== origin) return;
  count += 1;
  const path = join(dist, decodeURIComponent(url.pathname));
  const target = existsSync(path) && statSync(path).isDirectory() ? join(path, 'index.html') : path;
  if (!existsSync(target)) errors.push(`${from}: ${raw} does not exist`);
  else if (target === join(path, 'index.html') && !url.pathname.endsWith('/'))
    errors.push(`${from}: ${raw} needs a trailing slash`);
  else if (url.hash && !ids.get(target)?.includes(decodeURIComponent(url.hash.slice(1))))
    errors.push(`${from}: ${raw} has no matching id`);
}

for (const file of pages) {
  const name = relative(dist, file).split(sep).join('/');
  const base = `${origin}/${name.replace(/index\.html$/, '')}`;
  for (const id of new Set(ids.get(file)))
    if (ids.get(file).filter((x) => x === id).length > 1) errors.push(`${name}: id "${id}" is used twice`);
  for (const [, url] of read(file).matchAll(/\s(?:(?:href|src)="(?!mailto:)|content="(?=https?:))([^"]+)"/g))
    check(name, base, url);
}
for (const file of feeds)
  for (const [, url] of read(file).matchAll(/<(?:loc|link)>([^<]+)</g)) check(relative(dist, file), origin, url);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Links OK: ${count} internal links on ${pages.length} pages.`);
