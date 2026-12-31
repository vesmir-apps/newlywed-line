/*
 * test-view.js — screens of the couple test: start, hand over the phone,
 * question and diagnosis. Which one is shown depends on app.progress.quiz.
 * Buttons carry data-action attributes; main.js listens to them.
 * Depends on: helpers.js, logic.js, quiz.js.
 */
NewlywedLine.testView = (function () {
  const { helpers, logic, app, quizQuestions, quizResults } = NewlywedLine;
  const { text, pick, personName } = helpers;

  const findQuestion = (id) => quizQuestions.find((question) => question.id === id);
  const otherPerson = (person) => (person === 'ahmed' ? 'fatma' : 'ahmed');
  const quitButton = () => `<button class="plain" id="quit-test" data-action="quit-test">${text('quitTest')}</button>`;

  function startScreen() {
    const last = app.progress.lastQuiz;
    return `
      <h1 tabindex="-1">${text('testTitle')}</h1>
      <p class="lead">${text('testIntro')}</p>
      ${last ? `<p>${text('testLast', { score: last.score, total: last.total })}</p>` : ''}
      <h2>${text('testWhoFirst')}</h2>
      <div class="choices two">
        <button id="first-ahmed" data-action="start-test" data-person="ahmed">${personName('ahmed')}</button>
        <button id="first-fatma" data-action="start-test" data-person="fatma">${personName('fatma')}</button>
      </div>`;
  }

  function handOverScreen(person) {
    return `
      <div class="hand-over">
        <h1 tabindex="-1">${text('passTitle', { name: personName(person) })}</h1>
        <p class="lead">${text('passText')}</p>
        <button id="ready" data-action="phone-received" data-person="${person}">${text(`passReady_${person}`, { name: personName(person) })}</button>
        ${quitButton()}
      </div>`;
  }

  function questionScreen(step, quiz) {
    const question = findQuestion(step.questionId);
    const isGuess = step.answerer !== step.subject;
    const promptKey = `${isGuess ? 'answerGuess' : 'answerSelf'}_${step.answerer}`;
    const position = (quiz.answers.length % 4) + 1; // questions come in groups of four
    return `
      <p class="prompt ${step.subject}">${text(promptKey, { name: personName(step.answerer), other: personName(otherPerson(step.answerer)) })}
        <span>${text('questionNumber', { number: position, total: 4 })}</span></p>
      <h1 tabindex="-1">${pick(question.text)}</h1>
      <div class="choices">
        ${question.options.map((option, index) => `<button id="option-${index}" data-action="answer" data-option="${index}">${pick(option)}</button>`).join('')}
      </div>
      <div class="test-tools">
        ${logic.canUndoAnswer(quiz) ? `<button class="plain" id="undo" data-action="undo-answer">${text('undoAnswer')}</button>` : ''}
        ${quitButton()}
      </div>`;
  }

  function missedRow(item) {
    const question = findQuestion(item.questionId);
    const guesser = otherPerson(item.subject);
    return `<li><strong>${pick(question.text)}</strong><p>${text(`resultRow_${item.subject}`, {
      subject: personName(item.subject), guesser: personName(guesser),
      truth: pick(question.options[item.truth]), guess: pick(question.options[item.guess]),
    })}</p></li>`;
  }

  function resultScreen(quiz) {
    const result = logic.quizResult(quiz);
    const diagnosis = logic.pickDiagnosis(quizResults, result.score);
    const missed = result.comparisons.filter((item) => !item.correct);
    return `
      <section class="diagnosis">
        <p>${text('resultTitle')}</p>
        <h1 tabindex="-1">${pick(diagnosis.name)}</h1>
        <p class="lead">${pick(diagnosis.text)}</p>
        <p><b>${text('resultScore', { score: result.score, total: result.total })}</b></p>
      </section>
      <h2>${text('resultTopics')}</h2>
      ${missed.length ? `<ul class="missed">${missed.map(missedRow).join('')}</ul>` : `<p>${text('resultPerfect')}</p>`}
      <button id="test-again" data-action="quit-test">${text('testAgain')}</button>`;
  }

  function content() {
    const quiz = app.progress.quiz;
    if (!quiz) return startScreen();
    const step = logic.quizSteps(quiz)[quiz.answers.length];
    if (!step) return resultScreen(quiz);
    if (step.answerer !== quiz.holder) return handOverScreen(step.answerer);
    return questionScreen(step, quiz);
  }

  return { screen: () => `<div class="band narrow">${content()}</div>` };
})();
