/*
 * offline.test.js — checks what the app needs to be installed and to work without
 * internet. Run with: node --test tests/*.test.js  (it also needs Python 3).
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const APP_FOLDER = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(APP_FOLDER, file), 'utf8');

test('the list of offline files is up to date', () => {
  const expected = execFileSync('python3', [path.join(APP_FOLDER, 'tools/make_offline_list.py'), '--print'], { encoding: 'utf8' });
  assert.equal(read('offline-files.js'), expected, 'run: python3 tools/make_offline_list.py');
});

test('every file that the page loads is saved for offline use', () => {
  const offlineList = read('offline-files.js');
  const loaded = [...read('index.html').matchAll(/(?:src|href)="([^"#]+)"/g)].map((match) => match[1]);
  assert.ok(loaded.length > 15);
  for (const file of loaded) assert.ok(offlineList.includes(`"${file}"`), `not saved: ${file}`);
});

test('the icons of the manifest exist and have the size they say', () => {
  for (const icon of JSON.parse(read('manifest.webmanifest')).icons) {
    const png = fs.readFileSync(path.join(APP_FOLDER, icon.src));
    // In a PNG file the width and the height are at bytes 16 and 20.
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes);
  }
});
