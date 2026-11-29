const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const page = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'pages', 'receiptify', 'page.json'), 'utf8'));

test('receiptify title and description fit search results and name the receipt intent', () => {
  assert.ok(page.title.length <= 65, `title is ${page.title.length} chars`);
  assert.ok(page.description.length <= 160, `description is ${page.description.length} chars`);
  assert.match(page.title, /Spotify Receipt/);
  assert.match(page.description, /fan-made/);
});
