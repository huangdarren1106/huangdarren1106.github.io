const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const read = (...p) => fs.readFileSync(path.join(__dirname, '..', ...p), 'utf8');
const labelYears = (html) => [...html.matchAll(/(Top Artists|Spotify Wrapped|Banner Size|&copy;)\s+(\d{4})/g)].map((m) => `${m[1]} ${m[2]}`);

test('nav and footer year labels in layout.njk, raw feed.html and their built pages match the shared partials', () => {
  const year = read('src', 'partials', 'footer.html').match(/&copy; (\d{4})/)[1];
  const files = [['views', 'layout.njk'], ['src', 'raw', 'feed.html'], ['docs', 'top-spotify-artists.html'], ['docs', 'spotify-top-songs-right-now.html'], ['docs', 'feed.html']];
  for (const file of files) {
    const page = file.join('/');
    const labels = labelYears(read(...file));
    assert.ok(labels.length > 0, `${page} has no year labels`);
    for (const label of labels) assert.ok(label.endsWith(year), `${page}: "${label}" is not ${year}`);
  }
});
