/*
 * config.js — the names of the couple and the first language, all in one place.
 *
 * Change a name here and it changes in the whole interface. (The jokes written
 * in js/data/ do not repeat the names, so they do not need changes.)
 * No dependencies. Loaded first.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.config = {
  defaultLanguage: 'ar', // 'ar' (Arabic) or 'en' (English)
  names: {
    ahmed: { ar: 'أحمد', en: 'Ahmed' },
    fatma: { ar: 'فاطمة', en: 'Fatma' },
  },
};
