/*
 * walkthrough.js — uses both apps in a real browser, as Ahmed and Fatma would.
 *
 * It opens its own small server, walks through every screen in both languages, plays
 * a whole test, checks that nobody sees the missions of the other, and tries again
 * without internet. It stops with an error at the first problem.
 * How to use it:  node tests/browser/walkthrough.js [folder for the pictures]
 * It needs Playwright with Chromium.
 */
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const APP_FOLDER = path.join(__dirname, '../..');
const PICTURES = process.argv[2];
const BASE = '/newlywed-line/'; // the same folder as in GitHub Pages
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const STOPS = ['departure', 'quirks', 'kitchen', 'phone', 'budget', 'arguments', 'families', 'ramadan', 'arrival'];
const INCIDENTS = ['forgot', 'silly', 'burnt', 'calm-down', 'visitors', 'homesick', 'purchase'];

function startServer() {
  const server = http.createServer((request, response) => {
    let file = path.join(APP_FOLDER, decodeURIComponent(request.url.split('?')[0]).replace(BASE, '/'));
    if (file.endsWith('/')) file += 'index.html';
    if (!fs.existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'text/plain' }).end(fs.readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, () => resolve(server)));
}

async function go(page, screen) {
  await page.evaluate((hash) => { location.hash = hash; }, screen);
  await page.waitForTimeout(40);
}

const picture = (page, name) => (PICTURES ? page.screenshot({ path: path.join(PICTURES, `${name}.png`), fullPage: true }) : null);

// Texts that must never reach the screen, and nothing wider than the phone.
async function checkScreen(page, name) {
  const { content, extra } = await page.evaluate(() => ({
    content: document.body.innerText, extra: document.documentElement.scrollWidth - innerWidth }));
  assert.doesNotMatch(content, /undefined|null|NaN|[{}]/, name);
  assert.ok(extra <= 0, `${name} is ${extra} pixels too wide`);
}

async function playTest(page, owner) {
  await go(page, 'test');
  await page.click('#start-test');
  for (let question = 0; question < 6; question++) {
    await page.click('#option-0');
    if (question === 0) { // changing one's mind, and closing the app half way
      await page.click('#undo');
      await page.click('#option-1');
      await page.reload();
    }
    if (question === 1) await picture(page, `${owner}-guess`);
    await page.click(question === 0 ? '#option-1' : '#option-2');
    if (question < 2) await picture(page, `${owner}-reveal-${question}`);
    await checkScreen(page, `${owner} test ${question}`);
    await page.click('#next-question');
  }
  assert.match(await page.innerText('.diagnosis'), /١ من ٦|1 of 6/);
  await picture(page, `${owner}-diagnosis`);
  await page.click('#test-again');
}

async function useApp(browser, address, owner) {
  const context = await browser.newContext({ viewport: { width: 360, height: 780 } });
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('response', (response) => response.status() >= 400 && problems.push(response.url()));

  await page.goto(`${address}${owner}/`);
  await page.evaluate(() => navigator.serviceWorker.ready);
  const { ownLines, otherLines, otherMissions } = await page.evaluate(() => {
    const other = NewlywedLine.helpers.other;
    const plain = (text) => text.replace(/<[^>]+>/g, '');
    return {
      ownLines: NewlywedLine.stops.map((stop) => plain(stop[NewlywedLine.config.owner][0].ar)),
      otherLines: NewlywedLine.stops.map((stop) => plain(stop[other][0].ar)),
      otherMissions: NewlywedLine.missions[other].flatMap((mission) => [mission.ar, mission.en]),
    };
  });

  for (const language of ['ar', 'en']) {
    for (const screen of ['home', ...STOPS, 'missions', 'test', 'brake', ...INCIDENTS.map((id) => `sos-${id}`)]) {
      await go(page, screen);
      await checkScreen(page, `${owner} ${language} ${screen}`);
      const content = await page.innerText('body');
      const stop = STOPS.indexOf(screen);
      if (stop >= 0 && language === 'ar') assert.ok(content.includes(ownLines[stop]), `${owner} ${screen}: own ticket missing`);
      if (stop >= 0) assert.ok(!content.includes(otherLines[stop]), `${owner} ${screen}: shows the other ticket`);
      for (const mission of otherMissions) assert.ok(!content.includes(mission), `${owner}: shows a mission of the other`);
      if (['home', 'families', 'missions', 'test', 'sos-calm-down'].includes(screen)) await picture(page, `${owner}-${language}-${screen}`);
    }
    await playTest(page, owner);
    await page.click('#language');
  }

  await go(page, 'missions');
  await page.click(`#mission-${owner}`);
  await page.click('#mission-both');
  await page.reload();
  assert.match(await page.innerText('.score'), /٣٠/, 'points are kept after closing');

  await context.setOffline(true);
  await page.goto(`${address}${owner}/`);
  await go(page, 'arrival');
  assert.ok((await page.innerText('body')).includes(ownLines[8]), 'works without internet');
  await page.goto(address);
  assert.equal(await page.locator('nav a').count(), 2);
  await picture(page, 'door');
  assert.deepEqual(problems, []);
  await context.close();
  console.log(`${owner}: everything works`);
}

(async () => {
  const server = await startServer();
  const browser = await chromium.launch();
  try {
    const address = `http://localhost:${server.address().port}${BASE}`;
    await Promise.all(['ahmed', 'fatma'].map((owner) => useApp(browser, address, owner)));
  } finally {
    await browser.close();
    server.close();
  }
})();
