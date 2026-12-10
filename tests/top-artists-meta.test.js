const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const docs = (f) => fs.readFileSync(path.join(__dirname, '..', 'docs', f), 'utf8');
const tag = (html, re) => (html.match(re) || [])[1];

test('top-spotify-artists title names today and the top 10, with a short date', () => {
  const html = docs('top-spotify-artists.html');
  const title = tag(html, /<title>([^<]*)<\/title>/).replace(/&amp;/g, '&');
  assert.match(title, /^Number 1 Artist on Spotify Today & Top 10 Artists: [A-Z][a-z]{2} \d{1,2}, \d{4}$/);
  assert.ok(title.length <= 65, `title is ${title.length} chars`);
});

test('top-spotify-artists description opens with the number 1 artist and has no zero-padded day', () => {
  const desc = tag(docs('top-spotify-artists.html'), /<meta name="description" content="([^"]*)"/);
  assert.match(desc, /^.+ is the number 1 artist on Spotify today \([A-Z][a-z]+ \d{1,2}, \d{4}\)\./);
  assert.doesNotMatch(desc, / 0\d, \d{4}/);
});

test('feedback, subscribe and callback are noindex and out of the sitemap; other pages stay indexable', () => {
  const sitemap = docs('sitemap.xml');
  for (const slug of ['feedback', 'subscribe', 'callback']) {
    assert.match(docs(`${slug}.html`), /<meta name="robots" content="noindex, follow">/);
    assert.doesNotMatch(sitemap, new RegExp(`<loc>https://huangdarren1106.github.io/${slug}</loc>`));
  }
  assert.match(docs('receiptify.html'), /<meta name="robots" content="index, follow">/);
  assert.match(sitemap, /<loc>https:\/\/huangdarren1106.github.io\/receiptify<\/loc>/);
});
