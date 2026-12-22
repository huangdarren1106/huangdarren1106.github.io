const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const SITE = 'https://huangdarren1106.github.io';
const pagesDir = path.join(__dirname, '..', 'src', 'pages');

function slugs(dir, base = '') {
  const found = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const sub = path.join(dir, e.name);
    if (fs.existsSync(path.join(sub, 'page.json'))) found.push(path.join(base, e.name));
    else found.push(...slugs(sub, path.join(base, e.name)));
  }
  return found;
}

test('every indexable page has a canonical URL that is its own address', () => {
  const all = slugs(pagesDir);
  assert.ok(all.includes('artists/taylor-swift'));
  for (const slug of all) {
    const meta = JSON.parse(fs.readFileSync(path.join(pagesDir, slug, 'page.json'), 'utf8'));
    if (/noindex/.test(meta.robots || '') || slug === 'callback') continue;
    const url = /^https?:\/\//.test(meta.url) ? meta.url : `${SITE}${meta.url}`;
    const own = slug === 'index' ? SITE : `${SITE}/${slug}`;
    assert.strictEqual(url.replace(/\/$/, ''), own, `${slug} canonical is ${url}`);
  }
});
