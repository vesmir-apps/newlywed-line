/*
 * load-app.js — loads the data and the calculations of the app inside Node, without
 * a browser, so that the tests can use them. Returns the NewlywedLine object.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const FILES = [
  'config.js', 'data/ui-text.js', 'data/stops-early.js', 'data/stops-late.js', 'data/quotes.js',
  'data/missions.js', 'data/quiz.js', 'data/emergencies.js', 'logic.js', 'storage.js',
];

for (const file of FILES) {
  const fullPath = path.join(__dirname, '..', 'shared', 'js', file);
  vm.runInThisContext(fs.readFileSync(fullPath, 'utf8'), { filename: fullPath });
}

module.exports = globalThis.NewlywedLine;
