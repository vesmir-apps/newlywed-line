/*
 * config.js — the names of the couple, the first language and whose app this is.
 *
 * Change a name here and it changes in the whole interface. (The jokes written
 * in js/data/ do not repeat the names, so they do not need changes.)
 * No dependencies. Loaded first.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.config = {
  defaultLanguage: 'ar', // 'ar' (Arabic) or 'en' (English)
  // There are two apps with the same code. ahmed/index.html and fatma/index.html say
  // whose they are in <html data-owner="...">. The tests run without a page.
  owner: globalThis.document?.documentElement.dataset.owner || 'ahmed',
  names: {
    ahmed: { ar: 'أحمد', en: 'Ahmed' },
    fatma: { ar: 'فاطمة', en: 'Fatma' },
  },
};
