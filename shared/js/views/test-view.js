/*
 * test-view.js — screens of the couple test: start, question, result of each
 * question and diagnosis. Which one is shown depends on app.progress.quiz.
 *
 * The questions of each phone are about its owner, who reads them aloud. The other
 * person never touches this phone: they say their guess and the owner records it.
 * Buttons carry data-action attributes; main.js listens to them.
 * Depends on: helpers.js, logic.js, quiz.js.
 */
NewlywedLine.testView = (function () {
  const { helpers, logic, app, quizQuestions, quizResults } = NewlywedLine;
  const { text, pick, owner, other } = helpers;

  const findQuestion = (id) => quizQuestions.find((question) => question.id === id);
  const quitButton = () => `<button class="plain" id="quit-test" data-action="quit-test">${text('quitTest')}</button>`;
  const undoButton = () => `<button class="plain" id="undo" data-action="undo-answer">${text('undoAnswer')}</button>`;

  function startScreen() {
    const last = app.progress.lastQuiz;
    return `
      <h1 tabindex="-1">${text('testTitle')}</h1>
      <p class="lead">${text('testIntro')}</p>
      <p>${text('testOtherPhone')}</p>
      ${last ? `<p>${text('testLast', { score: last.score, total: last.total })}</p>` : ''}
      <button id="start-test" data-action="start-test">${text('testStart')}</button>`;
  }

  // Used twice for each question: first for the secret answer, then for the guess.
  // The colour of the band changes, so that it is clear whose answer goes in.
  function questionScreen(step, quiz) {
    const question = findQuestion(step.questionId);
    const isGuess = step.kind === 'guess';
    return `
      <p class="prompt ${isGuess ? other : owner}">${text(isGuess ? 'promptGuess' : 'promptAnswer')}
        <span>${text('questionNumber', { number: step.index + 1, total: quiz.questionIds.length })}</span></p>
      <h1 tabindex="-1">${pick(question.text)}</h1>
      <div class="choices">
        ${question.options.map((option, index) => `<button id="option-${index}" data-action="answer" data-option="${index}">${pick(option)}</button>`).join('')}
      </div>
      <div class="test-tools">${isGuess ? undoButton() : ''}${quitButton()}</div>`;
  }

  // The two lines "your answer" and "the guess" of one question.
  function comparisonLines({ questionId, truth, guess }) {
    const { options } = findQuestion(questionId);
    return `<p>${text('revealAnswer', { truth: pick(options[truth]) })}</p>
      <p>${text('revealGuess', { guess: pick(options[guess]) })}</p>`;
  }

  function revealScreen(step, quiz) {
    const comparison = logic.quizResult(quiz).comparisons[step.index];
    const isLast = step.index === quiz.questionIds.length - 1;
    return `
      <p>${pick(findQuestion(step.questionId).text)}</p>
      <h1 tabindex="-1">${text(comparison.correct ? 'revealCorrect' : 'revealWrong')}</h1>
      <div class="reveal ${comparison.correct ? 'correct' : ''}">${comparisonLines(comparison)}</div>
      <div class="test-tools">
        <button id="next-question" data-action="next-question">${text(isLast ? 'seeDiagnosis' : 'nextQuestion')}</button>
        ${undoButton()}
      </div>`;
  }

  function resultScreen(quiz) {
    const result = logic.quizResult(quiz);
    const diagnosis = logic.pickDiagnosis(quizResults, result.score);
    const missed = result.comparisons.filter((item) => !item.correct);
    const missedRow = (item) => `<li><strong>${pick(findQuestion(item.questionId).text)}</strong>${comparisonLines(item)}</li>`;
    return `
      <section class="diagnosis">
        <p>${text('resultTitle')}</p>
        <h1 tabindex="-1">${pick(diagnosis.name)}</h1>
        <p class="lead">${pick(diagnosis.text)}</p>
        <p><b>${text('resultScore', { score: result.score, total: result.total })}</b></p>
      </section>
      <p class="lead">${text('resultSwap')}</p>
      <h2>${text('resultTopics')}</h2>
      ${missed.length ? `<ul class="missed">${missed.map(missedRow).join('')}</ul>` : `<p>${text('resultPerfect')}</p>`}
      <button id="test-again" data-action="quit-test">${text('testAgain')}</button>`;
  }

  function content() {
    const quiz = app.progress.quiz;
    if (!quiz) return startScreen();
    const step = logic.quizStep(quiz);
    if (step.kind === 'result') return resultScreen(quiz);
    if (step.kind === 'reveal') return revealScreen(step, quiz);
    return questionScreen(step, quiz);
  }

  return { screen: () => `<div class="band narrow">${content()}</div>` };
})();
