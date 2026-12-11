const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const head = fs.readFileSync(path.join(__dirname, '..', 'src', 'pages', 'spotify-stats', 'head.html'), 'utf8');
const block = (head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];

test('spotify-stats structured data is valid JSON and describes the app', () => {
  const data = JSON.parse(block);
  assert.strictEqual(data['@type'], 'WebApplication');
  assert.strictEqual(data.name, 'Spotify Stats');
  assert.strictEqual(data.offers.price, '0');
  assert.strictEqual(data.url, 'https://huangdarren1106.github.io/spotify-stats');
});

test('spotify-stats marks up no review or rating that the page does not show', () => {
  const data = JSON.parse(block);
  assert.strictEqual(data.review, undefined);
  assert.strictEqual(data.aggregateRating, undefined);
});
