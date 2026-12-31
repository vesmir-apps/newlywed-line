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
  assert.equal(read('offline-files.js'), expected, 'run: python3 tools/build_all.py');
});

test('every file that the pages load is saved for offline use', () => {
  const offlineList = read('offline-files.js');
  for (const page of ['index.html', 'ahmed/index.html', 'fatma/index.html']) {
    const loaded = [...read(page).matchAll(/(?:src|href)="([^"#]+)"/g)].map((match) => match[1]);
    assert.ok(loaded.length > 3);
    for (const file of loaded) {
      const pathInApp = path.posix.join(path.posix.dirname(page), file);
      assert.ok(offlineList.includes(`"${pathInApp}"`), `not saved: ${pathInApp}`);
    }
  }
});

test('each app says who its owner is and has its own icons, with the size they say', () => {
  for (const owner of ['ahmed', 'fatma']) {
    assert.ok(read(`${owner}/index.html`).includes(`data-owner="${owner}"`));
    for (const icon of JSON.parse(read(`${owner}/manifest.webmanifest`)).icons) {
      assert.ok(icon.src.includes(owner));
      const png = fs.readFileSync(path.join(APP_FOLDER, owner, icon.src));
      // In a PNG file the width and the height are at bytes 16 and 20.
      assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes);
    }
  }
});

test('the two pages are up to date with the template', () => {
  const template = read('tools/page.template.html');
  for (const owner of ['ahmed', 'fatma']) {
    const expected = template.replaceAll('{{owner}}', owner).split('{{shortName}}');
    const page = read(`${owner}/index.html`);
    for (const part of expected) assert.ok(page.includes(part), 'run: python3 tools/build_all.py');
  }
});
