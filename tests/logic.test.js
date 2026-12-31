/*
 * logic.test.js — tests of the calculations. Run with: node --test tests/*.test.js
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { logic, missions, quizQuestions, quizResults, storage } = require('./load-app.js');

const ids = quizQuestions.map((question) => question.id);
const newQuiz = () => logic.startQuiz(ids, [], Math.random);

test('texts are filled in and numbers use Arabic digits only in Arabic', () => {
  assert.equal(logic.fillText('{a} of {b} {c}', { a: 1, b: 2 }), '1 of 2 {c}');
  assert.equal(logic.formatNumber(2026, 'ar'), '٢٠٢٦');
  assert.equal(logic.formatNumber(2026, 'en'), '2026');
  assert.equal(logic.formatNumber(0, 'ar'), 'صفر');
  assert.equal(logic.formatNumber(0, 'en'), '0');
});

test('the date is the local one, also just before midnight', () => {
  assert.equal(logic.dateKey(new Date(2026, 11, 30, 23, 59)), '2026-12-30');
  assert.equal(logic.dateKey(new Date(2027, 0, 5, 0, 1)), '2027-01-05');
});

test('missions stay the same all day and change the next day', () => {
  const idsOn = (date) => logic.pickDailyMissions(missions, date).map((item) => item.mission.id);
  assert.deepEqual(idsOn(new Date(2027, 0, 5, 0, 1)), idsOn(new Date(2027, 0, 5, 23, 59)));
  const today = idsOn(new Date(2027, 0, 5));
  const tomorrow = idsOn(new Date(2027, 0, 6));
  today.forEach((id, index) => assert.notEqual(id, tomorrow[index]));
});

test('a whole year always finds three missions, and in ten days nothing is repeated', () => {
  const seen = new Set();
  for (let day = 1; day <= 366; day++) {
    for (const item of logic.pickDailyMissions(missions, new Date(2027, 0, day))) assert.ok(item.mission.id);
  }
  for (let day = 1; day <= 10; day++) seen.add(logic.pickDailyMissions(missions, new Date(2027, 0, day))[0].mission.id);
  assert.equal(seen.size, 10);
});

test('marking and unmarking a mission leaves the points as they were', () => {
  let done = logic.toggleMission({}, '2027-01-05', 'ahmed');
  done = logic.toggleMission(done, '2027-01-05', 'both');
  done = logic.toggleMission(done, '2027-01-06', 'fatma');
  assert.equal(logic.totalPoints(done), 40);
  done = logic.toggleMission(done, '2027-01-05', 'both');
  assert.equal(logic.totalPoints(done), 20);
});

// Answers a whole test: guessOf(index) says what the other person guesses.
function finishQuiz(quiz, guessOf) {
  return quiz.questionIds.reduce((state, id, index) => (
    { ...state, answers: [...state.answers, 0, guessOf(index)], revealed: index + 1 }), quiz);
}

test('each question goes through answer, guess and result, in that order', () => {
  let quiz = newQuiz();
  assert.equal(quiz.questionIds.length, 6);
  const kinds = [];
  for (let step = logic.quizStep(quiz); step.kind !== 'result'; step = logic.quizStep(quiz)) {
    kinds.push(step.kind);
    quiz = step.kind === 'reveal' ? { ...quiz, revealed: quiz.revealed + 1 } : { ...quiz, answers: [...quiz.answers, 0] };
  }
  assert.deepEqual(kinds, Array(6).fill(['answer', 'guess', 'reveal']).flat());
});

test('score: all equal gives 6, all different gives 0, half gives 3', () => {
  assert.equal(logic.quizResult(finishQuiz(newQuiz(), () => 0)).score, 6);
  assert.equal(logic.quizResult(finishQuiz(newQuiz(), () => 1)).score, 0);
  assert.equal(logic.quizResult(finishQuiz(newQuiz(), (index) => index % 2)).score, 3);
});

test('nobody sees the secret mission of the other person, and both see the same one for two', () => {
  for (let day = 1; day <= 30; day++) {
    const date = new Date(2027, 0, day);
    const [hisOwn, hisShared] = logic.missionsFor('ahmed', missions, date);
    const [herOwn, herShared] = logic.missionsFor('fatma', missions, date);
    assert.ok(missions.ahmed.includes(hisOwn.mission));
    assert.ok(missions.fatma.includes(herOwn.mission));
    assert.equal(hisShared.mission, herShared.mission);
  }
});

test('a second test uses first the questions that have not appeared', () => {
  const first = newQuiz();
  const second = logic.startQuiz(ids, first.questionIds, Math.random);
  const unused = ids.filter((id) => !first.questionIds.includes(id));
  unused.forEach((id) => assert.ok(second.questionIds.includes(id)));
});

test('every possible score has a diagnosis', () => {
  for (let score = 0; score <= 6; score++) assert.ok(logic.pickDiagnosis(quizResults, score));
});

test('a test in progress is kept only if its numbers make sense', () => {
  const quiz = { ...newQuiz(), answers: [0, 1, 2], revealed: 1 };
  assert.deepEqual(storage.cleanProgress({ quiz }).quiz, quiz);
  assert.equal(storage.cleanProgress({ quiz: { ...quiz, revealed: 3 } }).quiz, null);
  assert.equal(storage.cleanProgress({ quiz: { ...quiz, answers: Array(9).fill(0) } }).quiz, null);
  // The first version of the app saved tests without "revealed".
  assert.equal(storage.cleanProgress({ quiz: { questionIds: quiz.questionIds, answers: [], first: 'ahmed' } }).quiz, null);
});

test('damaged saved data does not break the app', () => {
  for (const damaged of [null, 7, 'x', [], { visited: 3, done: 'x', quiz: { answers: [] } }, { language: 'fr', done: { a: 5 } }]) {
    const progress = storage.cleanProgress(damaged);
    assert.equal(progress.language, 'ar');
    assert.deepEqual(progress.done, {});
    assert.equal(progress.quiz, null);
  }
});
