// Links articles and equipment pages to each other, from the content in tools/articles.mjs.
// Safe to run again after any edit: node tools/link-articles.mjs
//   Articles: byline, 60-second takeaways, jump links, author credentials, equipment card.
//   Equipment pages: three related engineering guides above the quote form.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLES, AUTHORS, EQUIPMENT, GUIDES } from './articles.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(root, path, 'index.html'), 'utf8');
const up = (path) => '../'.repeat(path.split('/').length);
const esc = (s) => s.replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;');
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const slug = (s) => plain(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '');
const block = (name, html) => `<!-- ${name} -->${html}<!-- /${name} -->`;
const strip = (html, name) => {
  const own = `<!-- ${name} -->[\\s\\S]*?<!-- /${name} -->`;
  // The guides block sits on a line of its own.
  return html.replace(new RegExp(name === 'guides' ? `[ \\t]*${own}\\n?` : own, 'g'), '');
};
const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const fail = (msg) => { console.error(msg); process.exitCode = 1; };

// The page's hero photo, or the first photo in its text.
const img = (path, base) => {
  const page = read(path);
  const m = page.match(/class="shot"><img src="(?:\.\.\/)*([^"]+)" width="(\d+)" height="(\d+)"/);
  const tag = m || page.match(/<div class="prose article">[\s\S]*?(<img [^>]+>)/)?.[1];
  if (!tag) return '<span class="noimg"></span>';
  const [src, w, h] = m ? m.slice(1) : ['src', 'width', 'height'].map((a) => tag.match(new RegExp(`${a}="(?:\\.\\./)*([^"]+)"`))[1]);
  return `<img src="${/^https?:/.test(src) ? '' : base}${src}" width="${w}" height="${h}" alt="" loading="lazy">`;
};
const save = (path, before, after) => {
  if (after === before) return 0;
  writeFileSync(join(root, path, 'index.html'), after);
  return 1;
};

/* ---------- Articles ---------- */
const SKIP_HEADING = /^(coating gun products available|need (any|expert|some)? ?help|any questions|contact us|we can help|reliant can help|what next|updated content|summary|conclusion|introduction)/i;

function jumpLinks(path, body, sections) {
  // Ids this tool added earlier are marked with data-jump, so drop them and start clean.
  body = body.replace(/ id="[^"]*" data-jump/g, '');
  const used = new Set([...body.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]).concat('content', 'quote', 'takeaways', 'author'));
  const links = [];
  const add = (label) => {
    const base = slug(label) || 'section';
    let id = base;
    for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
    used.add(id);
    // A heading repeated further down keeps one link.
    if (!links.some(([, l]) => l === label)) links.push([id, label]);
    return ` id="${id}" data-jump`;
  };
  if (sections) {
    const wanted = Object.entries(sections);
    const norm = (s) => plain(s).replace(/[‘’]/g, "'").toLowerCase();
    body = body.replace(/<(p|li|h[2-4])\b([^>]*)>([\s\S]*?)<\/\1>/g, (all, tag, attrs, inner) => {
      const i = wanted.findIndex(([, start]) => norm(inner).startsWith(norm(start)));
      if (i < 0) return all;
      const [[label]] = wanted.splice(i, 1);
      return `<${tag}${add(label)}${attrs}>${inner}</${tag}>`;
    });
    wanted.forEach(([label]) => fail(`${path}: no paragraph found for "${label}"`));
  } else {
    const useful = (inner) => plain(inner) && !SKIP_HEADING.test(plain(inner));
    const count = [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].filter((m) => useful(m[1])).length;
    const level = count >= 3 ? '2' : '[23]';
    body = body.replace(new RegExp(`<(h${level})\\b([^>]*)>([\\s\\S]*?)</\\1>`, 'g'), (all, tag, attrs, inner) => {
      if (!useful(inner) || / id=/.test(attrs)) return all;
      return `<${tag}${add(plain(inner))}${attrs}>${inner}</${tag}>`;
    });
  }
  if (links.length < 2) return [body.replace(/ id="[^"]*" data-jump/g, ''), ''];
  const list = links.map(([id, label]) => `<li><a href="#${id}">${esc(label.replace(/:$/, ''))}</a></li>`).join('');
  // Folded on phones, where a long list would push the article down. The script runs before first paint.
  return [body, `<details class="jump" open><summary>Jump to a section</summary><nav aria-label="Sections in this article"><ul>${list}</ul></nav></details><script>if(matchMedia('(max-width:700px)').matches)document.currentScript.previousElementSibling.open=false</script>`];
}

function article(path, data) {
  const before = read(path);
  const base = up(path);
  const answers = data.by.answers;
  const author = AUTHORS[answers || data.by];
  const gear = EQUIPMENT[data.gear];
  let html = ['takeaways', 'author', 'gear', 'byline', 'reviewed'].reduce(strip, before);

  // Byline and review date, in the hero
  const byline = `${answers ? 'Answers by' : 'By'} ${author.bio ? `<a href="#author">${author.name}</a>` : `<b>${author.name}</b>`}${author.role ? `, ${author.role}` : ''}`;
  const time = html.match(/<p class="meta"><time/);
  html = time
    ? html.replace('<p class="meta"><time', `${block('byline', `<p class="meta by">${byline}</p>`)}<p class="meta"><time`)
    : html.replace(/(<h1>[\s\S]*?<\/h1>)/, (h1) => h1 + block('byline', `<p class="meta by">${byline}</p>`));
  if (data.reviewed) {
    const { date, by } = data.reviewed;
    if (!/^\d{4}-\d\d-\d\d$/.test(date) || !AUTHORS[by]) return fail(`${path}: "reviewed" needs a YYYY-MM-DD date and an author key`);
    const badge = `<p class="reviewed"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m4 10.5 4 4 8-9"/></svg><span>Last reviewed <time datetime="${date}">${longDate(date)}</time> by ${AUTHORS[by].name}</span></p>`;
    html = html.replace(/(<\/h1>[\s\S]*?)(\n?\s*<\/div>\s*<\/section>)/, (_, a, b) => a + block('reviewed', badge) + b);
  }

  const parts = html.match(/(<div class="prose article">)([\s\S]*?)(<\/div>)(<div class="side">)?(<aside class="side-card dark">[\s\S]*?<\/aside>)(<\/div>)?(<\/div><\/article>)/);
  if (!parts) return fail(`${path}: article layout not found`);
  let body = parts[2];
  // The byline and author box replace names typed into the text.
  const typed = new RegExp(`^(\\s*)<p\\b[^>]*>(?:(?!</p>)[\\s\\S])*</p>`);
  for (let m; (m = body.match(typed));) {
    const text = plain(m[0]);
    if (!/^(by )?(Michael Schuerer|Aaron Anderson)?\s*((President|Customer Service Manager), Reliant Finishing Systems)?$/.test(text) || !text) break;
    body = body.slice(m[0].length);
  }
  if (author.bio) body = body.replace(new RegExp(`<p\\b[^>]*>(?:<[^>]+>)*${author.name} is the founder and president of (?:(?!</p>)[\\s\\S])*</p>\\s*$`), '');

  const [withIds, jump] = jumpLinks(path, body, data.sections);
  const top = `<section class="takeaways" aria-labelledby="takeaways"><h2 id="takeaways">60-second takeaways</h2><ul>${data.take.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="take-gear">Equipment for this job: <a href="${base}${gear.url}/">${gear.name}</a></p></section>${jump}`;
  const bio = author.bio ? block('author', `<section class="author" id="author" aria-label="About the author"><h2>${author.name}</h2><p class="role">${author.role}, Reliant Finishing Systems</p><p>${esc(author.bio)}</p></section>`) : '';
  const more = gear.more.map(([url, name]) => `<li><a href="${base}${url}/">${name}</a></li>`).join('');
  const audit = gear.audit ? `<p class="audit">Want a second look at your whole line? <a href="${base}services/line-audits/#quote">Request a line audit</a></p>` : '';
  const card = block('gear', `<aside class="gear-card" aria-label="Related equipment"><a class="main" href="${base}${gear.url}/">${img(gear.url, base)}<h2>${gear.name}</h2><p>${esc(gear.text)}</p></a><ul>${more}</ul>${audit}</aside>`);
  html = html.replace(parts[0], () => `${parts[1]}${block('takeaways', top)}${withIds}${bio}</div><div class="side">${parts[5]}${card}</div>${parts[7]}`);
  return save(path, before, html);
}

/* ---------- Equipment pages ---------- */
function equipment(path, guides) {
  const before = read(path);
  const base = up(path);
  let html = strip(before, 'guides');
  const at = html.indexOf('  <section class="section ask dark" id="quote">');
  if (at < 0) return fail(`${path}: quote form not found`);
  const rows = [...html.slice(0, at).matchAll(/<section class="section row( steel)?/g)];
  const shade = rows.length && !rows.at(-1)[1] ? ' steel' : '';
  const cards = guides.map(([url, label]) => {
    const title = read(url).match(/<h1>([\s\S]*?)<\/h1>/)[1];
    return `<li><a href="${base}${url}/">${img(url, base)}<p class="meta">${esc(label)}</p><h3>${title}</h3></a></li>`;
  }).join('');
  const section = `<section class="section row${shade} guides"><div class="wrap"><div class="head"><h2>Related engineering guides</h2><a href="${base}resource-library/">Resource library</a></div><ul class="cards">${cards}</ul></div></section>`;
  html = `${html.slice(0, at)}  ${block('guides', section)}\n${html.slice(at)}`;
  return save(path, before, html);
}

let changed = 0;
for (const [path, data] of Object.entries(ARTICLES)) changed += article(path, data) || 0;
for (const [path, guides] of Object.entries(GUIDES)) changed += equipment(path, guides) || 0;
console.log(`${changed} pages updated (${Object.keys(ARTICLES).length} articles, ${Object.keys(GUIDES).length} equipment pages)`);
