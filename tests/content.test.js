/*
 * content.test.js — checks the texts: nothing missing in either language, ids not
 * repeated, and quotations identical to the source. Run with: node --test tests/*.test.js
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('./load-app.js');
const sources = require('./quote-sources.json'); // full original texts, as downloaded

// Visits every object inside the data and calls check(object, path).
function visit(value, path, check) {
  if (value === null || typeof value !== 'object') return;
  check(value, path);
  for (const [key, child] of Object.entries(value)) visit(child, `${path}.${key}`, check);
}

test('every text exists in Arabic and in English', () => {
  const data = { ui: app.uiText, stops: app.stops, missions: app.missions, medals: app.medals, quiz: app.quizQuestions, results: app.quizResults, sos: app.emergencies };
  let count = 0;
  visit(data, 'data', (item, path) => {
    if (!('ar' in item) && !('en' in item)) return;
    count++;
    // The Arabic note about the meaning is empty on purpose: Arabic shows the original.
    if (!path.endsWith('quoteMeaningNote')) assert.ok(item.ar, `missing Arabic in ${path}`);
    assert.ok(item.en, `missing English in ${path}`);
    if (!/switchLanguage/.test(path)) assert.match(item.ar || 'ا', /[\u0600-\u06ff]/, `not Arabic: ${path}`);
    const names = (text) => (text.match(/\{\w+\}/g) || []).sort().join();
    if (item.ar) assert.equal(names(item.ar), names(item.en), `different {words} in ${path}`);
  });
  assert.ok(count > 250, `only ${count} texts found`);
});

test('ids are unique and each stop has three lines for each person', () => {
  const lists = [app.stops, app.quizQuestions, app.emergencies, Object.values(app.missions).flat()];
  for (const list of lists) assert.equal(new Set(list.map((item) => item.id)).size, list.length);
  for (const stop of app.stops) {
    assert.equal(stop.ahmed.length, 3);
    assert.equal(stop.fatma.length, 3);
    assert.ok(app.quotes[stop.quote], `stop without quotation: ${stop.id}`);
  }
});

test('quotations are identical to the source, word for word', () => {
  // Pause signs (ۖ ۚ ۗ) are help for recitation and are the only thing left out.
  const clean = (text) => text.replace(/[\u200e\u200f\u202a-\u202e]/g, '').replace(/\s*[\u06d6-\u06db]\s*/g, ' ').replace(/\s+/g, ' ');
  assert.equal(Object.keys(app.quotes).length, Object.keys(sources).length);
  for (const [key, quote] of Object.entries(app.quotes)) {
    assert.ok(clean(sources[key]).includes(quote.arabic), `the quotation ${key} does not match its source`);
  }
});

// The app may be published, so it must not say who gives it. The footer text has
// no {word} to fill in, and config.js has no field with the name of the giver.
test('the app does not say who gives the gift', () => {
  assert.deepEqual(Object.keys(app.config).sort(), ['defaultLanguage', 'names', 'owner']);
  for (const footerText of Object.values(app.uiText.gift)) assert.doesNotMatch(footerText, /[{}]/);
});
