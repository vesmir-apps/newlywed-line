/*
 * service-worker.js — makes the app work without internet.
 *
 * What it does: the browser runs this file in the background. It saves a copy of
 * every file in the phone and answers from that copy.
 * How to use it: after changing ANY file of the app, run
 *     python3 tools/build_all.py
 * It writes a new version in offline-files.js. When the app is opened, the phone
 * downloads it in the background and shows it the next time.
 * It is in the main folder because it serves both apps, ahmed/ and fatma/.
 * Depends on: offline-files.js.
 */
importScripts('offline-files.js'); // gives self.OFFLINE = { version, files }

// Other apps share the same github.io address and this storage. The prefix marks
// our own copies, so that only those are deleted.
const PREFIX = 'newlywed-line:';
const CACHE_NAME = PREFIX + self.OFFLINE.version;

// ===== Saving the files =====

// All or nothing: if one file fails, the previous version keeps working.
// "reload" skips the older copies that the browser may have.
async function saveFiles() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(self.OFFLINE.files.map((file) => new Request(file, { cache: 'reload' })));
  // Replaces the previous version now. It is safe with a page open, because the page
  // has already loaded all its files.
  await self.skipWaiting();
}

async function deleteOldCopies() {
  const names = await caches.keys();
  const oldNames = names.filter((name) => name.startsWith(PREFIX) && name !== CACHE_NAME);
  await Promise.all(oldNames.map((name) => caches.delete(name)));
}

self.addEventListener('install', (event) => event.waitUntil(saveFiles()));
self.addEventListener('activate', (event) => event.waitUntil(deleteOldCopies()));

// ===== Answering =====

async function answer(request) {
  const cache = await caches.open(CACHE_NAME);
  // ignoreSearch: an address with ?something at the end is still the same file.
  const saved = await cache.match(request, { ignoreSearch: true });
  return saved || fetch(request);
}

self.addEventListener('fetch', (event) => {
  const isOurs = event.request.url.startsWith(self.registration.scope);
  if (event.request.method === 'GET' && isOurs) event.respondWith(answer(event.request));
});
