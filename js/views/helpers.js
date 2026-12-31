/*
 * helpers.js — small tools shared by all the screens.
 *
 *   text(key, values)  a text of the interface in the current language
 *   pick(texts)        the right version of any { ar, en } text
 *   number(n)          a number written with the digits of the current language
 * "app" is the shared state of the app: { progress, savingWorks }.
 * Depends on: config.js, ui-text.js, logic.js.
 */
NewlywedLine.app = { progress: null, savingWorks: true };

NewlywedLine.helpers = (function () {
  const { logic, config, uiText, app } = NewlywedLine;

  const language = () => app.progress.language;
  const pick = (texts) => texts[language()];
  const number = (value) => logic.formatNumber(value, language());
  const personName = (person) => pick(config.names[person]);

  function text(key, values = {}) {
    // Numbers are converted here, so the screens can pass them as they are.
    const ready = {};
    for (const [name, value] of Object.entries(values)) ready[name] = typeof value === 'number' ? number(value) : value;
    return logic.fillText(pick(uiText[key]), ready);
  }

  return { language, pick, number, personName, text };
})();
