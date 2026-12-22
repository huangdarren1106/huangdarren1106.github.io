const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const docs = (f) => fs.readFileSync(path.join(__dirname, '..', 'docs', f), 'utf8');
const tag = (html, re) => (html.match(re) || [])[1];

test('top-spotify-artists keeps the pre-SP-2955 title (SP-2961 revert)', () => {
  const html = docs('top-spotify-artists.html');
  const title = tag(html, /<title>([^<]*)<\/title>/).replace(/&amp;/g, '&');
  assert.match(title, /^Number 1 Artist On Spotify & Top Artists: [A-Z][a-z]+ \d{2}, \d{4}$/);
});

test('top-spotify-artists keeps the pre-SP-2955 description', () => {
  const desc = tag(docs('top-spotify-artists.html'), /<meta name="description" content="([^"]*)"/);
  assert.match(desc, /^Discover the top Spotify artists in [A-Z][a-z]+ \d{2}, \d{4}! Explore \d{4}’s hottest hits/);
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
