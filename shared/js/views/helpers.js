/*
 * helpers.js — small tools shared by all the screens.
 *
 *   text(key, values)  a text of the interface in the current language; {other} is
 *                      always filled in with the name of the other person
 *   pick(texts)        the right version of any { ar, en } text. Arabic changes when it
 *                      speaks to a woman: arFatma, if present, is used in her app
 *   owner, other       "ahmed" or "fatma": whose app this is, and the other person
 *   number(n)          a number written with the digits of the current language
 * "app" is the shared state of the app: { progress, savingWorks }.
 * Depends on: config.js, ui-text.js, logic.js.
 */
NewlywedLine.app = { progress: null, savingWorks: true };

NewlywedLine.helpers = (function () {
  const { logic, config, uiText, app } = NewlywedLine;

  const language = () => app.progress.language;
  const owner = config.owner;
  const other = owner === 'ahmed' ? 'fatma' : 'ahmed';

  function pick(texts) {
    if (language() === 'ar' && owner === 'fatma' && texts.arFatma) return texts.arFatma;
    return texts[language()];
  }
  const number = (value) => logic.formatNumber(value, language());
  const personName = (person) => pick(config.names[person]);

  function text(key, values = {}) {
    // Numbers are converted here, so the screens can pass them as they are.
    const ready = { other: personName(other) };
    for (const [name, value] of Object.entries(values)) ready[name] = typeof value === 'number' ? number(value) : value;
    return logic.fillText(pick(uiText[key]), ready);
  }

  return { language, owner, other, pick, number, personName, text };
})();
