// Copies the header, closing call and footer from index.html into every other page.
// Run after editing any of them on the homepage: node tools/sync-shell.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const home = readFileSync(join(root, 'index.html'), 'utf8');
const parts = [
  ['<a class="skip"', '<main id="content">'],
  ['  <section class="closing">', '</main>'],
  ['<footer class="footer dark">', '</html>'],
];
const cut = (html, [from, to]) => {
  const start = html.indexOf(from);
  return start < 0 ? null : [start, html.indexOf(to, start)];
};

let changed = 0;
for (const entry of readdirSync(root, { recursive: true })) {
  const file = join(root, entry);
  const path = relative(root, file).split(sep);
  if (path.at(-1) !== 'index.html' || path.length === 1 || path[0].startsWith('.')) continue;
  const up = '../'.repeat(path.length - 1);
  const before = readFileSync(file, 'utf8');
  let html = before;
  for (const part of parts) {
    const at = cut(html, part);
    if (!at) continue;
    const block = home.slice(...cut(home, part))
      .replace(/(href|src|action)="(?!https?:|tel:|mailto:|#)(?:\.\/)?([^"]*)"/g, (_, attr, url) => `${attr}="${up}${url}"`);
    html = html.slice(0, at[0]) + block + html.slice(at[1]);
  }
  if (html !== before) { writeFileSync(file, html); changed += 1; }
}
console.log(`${changed} pages updated`);
