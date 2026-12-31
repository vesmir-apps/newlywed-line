/*
 * logic.js — the calculations of the app: daily missions, points, medals, test.
 *
 * Nothing here touches the screen or the storage. Every function receives data
 * and returns data, so tests/logic.test.js can check them on their own.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.logic = (function () {
  // ===== Configuration =====

  const POINTS = { ahmed: 10, fatma: 10, both: 20 };
  const QUESTIONS_PER_PERSON = 4;
  const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

  // ===== Text =====

  // Replaces {word} in a text with values.word.
  function fillText(text, values) {
    return text.replace(/\{(\w+)\}/g, (whole, key) => (key in values ? values[key] : whole));
  }

  // Egypt writes numbers with Arabic-Indic digits (٠١٢٣), so Arabic uses them.
  // Zero alone is written as a word, because its digit (٠) looks like a full stop.
  function formatNumber(number, language) {
    if (language !== 'ar') return String(number);
    if (number === 0) return 'صفر';
    return String(number).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[digit]);
  }

  // ===== Dates =====

  // "2026-12-30" in the local time of the phone. toISOString() is not used
  // because it gives the date in UTC, which is wrong near midnight.
  function dateKey(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  // Number of the day since 1970, using the local calendar date.
  function dayNumber(date) {
    return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MILLISECONDS_PER_DAY);
  }

  // ===== Missions =====

  // One mission from each list. The lists advance at different speeds so that the
  // same three missions do not always appear together.
  function pickDailyMissions(missions, date) {
    const day = dayNumber(date);
    const cycle = Math.floor(day / missions.ahmed.length);
    return [
      { owner: 'ahmed', points: POINTS.ahmed, mission: missions.ahmed[day % missions.ahmed.length] },
      { owner: 'fatma', points: POINTS.fatma, mission: missions.fatma[(day + cycle) % missions.fatma.length] },
      { owner: 'both', points: POINTS.both, mission: missions.both[(day + 3 * cycle) % missions.both.length] },
    ];
  }

  // "done" is an object like { "2026-12-30": ["ahmed", "both"] }.
  function toggleMission(done, key, owner) {
    const today = done[key] || [];
    const updated = today.includes(owner) ? today.filter((item) => item !== owner) : [...today, owner];
    return { ...done, [key]: updated };
  }

  function totalPoints(done) {
    return Object.values(done).flat().reduce((sum, owner) => sum + (POINTS[owner] || 0), 0);
  }

  // ===== Couple test =====

  // Returns a shuffled copy (Fisher–Yates). "random" can be replaced in the tests.
  function shuffle(list, random) {
    const copy = [...list];
    for (let last = copy.length - 1; last > 0; last--) {
      const other = Math.floor(random() * (last + 1));
      [copy[last], copy[other]] = [copy[other], copy[last]];
    }
    return copy;
  }

  // Starts a test. "holder" is who has the phone in their hands right now.
  // Questions of the previous test go last, so a new test brings new questions.
  function startQuiz(questionIds, first, previousIds, random) {
    const fresh = questionIds.filter((id) => !previousIds.includes(id));
    const used = questionIds.filter((id) => previousIds.includes(id));
    const ordered = [...shuffle(fresh, random), ...shuffle(used, random)];
    return { first, holder: first, questionIds: ordered.slice(0, QUESTIONS_PER_PERSON * 2), answers: [] };
  }

  // The 16 steps of a test. The order needs the phone to change hands only twice:
  //   first answers about self → second guesses, then answers about self → first guesses.
  function quizSteps(quiz) {
    const second = quiz.first === 'ahmed' ? 'fatma' : 'ahmed';
    const aboutFirst = quiz.questionIds.slice(0, QUESTIONS_PER_PERSON);
    const aboutSecond = quiz.questionIds.slice(QUESTIONS_PER_PERSON);
    const makeSteps = (ids, subject, answerer) => ids.map((questionId) => ({ questionId, subject, answerer }));
    return [
      ...makeSteps(aboutFirst, quiz.first, quiz.first),
      ...makeSteps(aboutFirst, quiz.first, second),
      ...makeSteps(aboutSecond, second, second),
      ...makeSteps(aboutSecond, second, quiz.first),
    ];
  }

  // The last answer can be undone only by the person who gave it, so that nobody
  // can go back and see the other's answers.
  function canUndoAnswer(quiz) {
    if (quiz.answers.length === 0) return false;
    return quizSteps(quiz)[quiz.answers.length - 1].answerer === quiz.holder;
  }

  // Compares guesses with real answers once the 16 answers are in.
  function quizResult(quiz) {
    const comparisons = quizSteps(quiz)
      .map((step, index) => ({ ...step, option: quiz.answers[index] }))
      .filter((step) => step.subject === step.answerer)
      .map((truth) => {
        const guessIndex = quizSteps(quiz).findIndex(
          (step) => step.questionId === truth.questionId && step.answerer !== truth.subject
        );
        const guess = quiz.answers[guessIndex];
        return { questionId: truth.questionId, subject: truth.subject, truth: truth.option, guess, correct: truth.option === guess };
      });
    return { comparisons, score: comparisons.filter((item) => item.correct).length, total: comparisons.length };
  }

  // First diagnosis whose limit is not exceeded by the score.
  function pickDiagnosis(results, score) {
    return results.find((result) => score <= result.upTo);
  }

  return {
    POINTS, fillText, formatNumber, dateKey, pickDailyMissions, toggleMission, totalPoints,
    startQuiz, quizSteps, canUndoAnswer, quizResult, pickDiagnosis,
  };
})();
