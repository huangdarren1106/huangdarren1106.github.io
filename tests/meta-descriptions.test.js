const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const meta = (slug) =>
  JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'pages', slug, 'page.json'), 'utf8'));

test('bubble chart and charts pages have a real description, not a copy of the title', () => {
  for (const slug of ['spotify-bubble-chart', 'spotify-charts']) {
    const { title, description } = meta(slug);
    assert.notStrictEqual(description, title, `${slug} description repeats the title`);
    assert.ok(description.length >= 110 && description.length <= 160, `${slug} description is ${description.length} chars`);
  }
  assert.match(meta('spotify-bubble-chart').description, /top artists and genres/);
  assert.match(meta('spotify-charts').description, /global, regional, viral, city and genre charts/);
});
