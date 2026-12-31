/*
 * storage.js — saves and loads the progress in this browser (localStorage).
 *
 * Nothing is sent over the internet. If the browser does not allow saving, or
 * the saved data is damaged, the app starts clean instead of failing.
 * Depends on: config.js (default language and owner), quiz.js.
 */
NewlywedLine.storage = (function () {
  // One for each person, in case both apps are opened on the same device.
  const STORAGE_KEY = `newlywed-line-${NewlywedLine.config.owner}-v2`;

  function emptyProgress() {
    return {
      language: NewlywedLine.config.defaultLanguage,
      visited: [],     // ids of the stops already opened
      done: {},        // missions done: { "2026-12-30": ["ahmed", "both"] }
      quiz: null,      // test in progress, or null
      lastQuiz: null,  // { score, total, questionIds } of the last finished test
    };
  }

  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

  // Keeps only the parts of the saved data that have the expected shape.
  function cleanProgress(saved) {
    const progress = emptyProgress();
    if (!isObject(saved)) return progress;
    if (saved.language === 'ar' || saved.language === 'en') progress.language = saved.language;
    if (Array.isArray(saved.visited)) progress.visited = saved.visited.filter((id) => typeof id === 'string');
    if (isObject(saved.done)) {
      for (const [day, owners] of Object.entries(saved.done)) {
        if (Array.isArray(owners)) progress.done[day] = owners;
      }
    }
    if (isValidQuiz(saved.quiz)) progress.quiz = saved.quiz;
    if (isObject(saved.lastQuiz) && Array.isArray(saved.lastQuiz.questionIds)) progress.lastQuiz = saved.lastQuiz;
    return progress;
  }

  // A test can only continue if its questions still exist and its numbers make sense:
  // the open question has between zero and two answers.
  function isValidQuiz(quiz) {
    if (!isObject(quiz) || !Array.isArray(quiz.answers) || !Array.isArray(quiz.questionIds)) return false;
    const knownIds = NewlywedLine.quizQuestions.map((question) => question.id);
    const openAnswers = quiz.answers.length - quiz.revealed * 2;
    return quiz.questionIds.length > 0 && quiz.questionIds.every((id) => knownIds.includes(id))
      && Number.isInteger(quiz.revealed) && quiz.revealed >= 0 && quiz.revealed <= quiz.questionIds.length
      && openAnswers >= 0 && openAnswers <= (quiz.revealed === quiz.questionIds.length ? 0 : 2);
  }

  function load() {
    try {
      return cleanProgress(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch (error) {
      return emptyProgress(); // storage blocked or damaged data
    }
  }

  // Returns true if it could save, so the interface can warn when it could not.
  function save(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch (error) {
      return false;
    }
  }

  return { load, save, cleanProgress };
})();
