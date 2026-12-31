/*
 * main.js — starts the app: decides which screen to show and reacts to buttons.
 *
 * Screens are chosen by the end of the address: #home, #missions, #test, #brake,
 * #sos-<incident> or #<stop id>. The Back button of the phone works because of this.
 * Loaded last. Depends on all the other files.
 */
(function () {
  const { app, storage, logic, helpers, install, stops, emergencies, quizQuestions } = NewlywedLine;
  const { lineView, missionsView, testView, brakeView } = NewlywedLine;
  const { text } = helpers;

  // ===== Saving =====

  function updateProgress(changes) {
    app.progress = { ...app.progress, ...changes };
    app.savingWorks = storage.save(app.progress);
  }

  // ===== Choosing the screen =====

  const currentPage = () => location.hash.slice(1) || 'home';

  function screenFor(page) {
    if (page === 'missions') return missionsView.screen();
    if (page === 'test') return testView.screen();
    if (page === 'brake') return brakeView.list();
    const incident = emergencies.find((item) => `sos-${item.id}` === page);
    if (incident) return brakeView.incident(incident);
    const stop = stops.find((item) => item.id === page);
    if (stop) return lineView.stopScreen(stop);
    return lineView.home(); // also for unknown addresses
  }

  // ===== Drawing =====

  // Parts that surround every screen: language, name, menu and footer.
  function drawFrame(page) {
    const language = helpers.language();
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = text('appName');
    document.getElementById('app-name').textContent = text('appName');
    const languageButton = document.getElementById('language');
    languageButton.textContent = text('switchLanguage');
    languageButton.setAttribute('aria-label', text('switchLanguageLabel'));
    languageButton.lang = language === 'ar' ? 'en' : 'ar';
    document.getElementById('gift').textContent = text('gift');

    const menu = document.getElementById('menu');
    menu.setAttribute('aria-label', text('mainMenu'));
    for (const link of menu.querySelectorAll('a')) {
      link.querySelector('span').textContent = text(link.dataset.label);
      const section = link.hash.slice(1);
      const isStop = stops.some((stop) => stop.id === page);
      const active = section === page || (section === 'home' && isStop) || (section === 'brake' && page.startsWith('sos-'));
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function draw() {
    const page = currentPage();
    drawFrame(page);
    document.getElementById('view').innerHTML = screenFor(page);
  }

  // Draws and goes to the top; the focus on the title helps screen readers.
  function showNewScreen() {
    const stop = stops.find((item) => item.id === currentPage());
    if (stop && !app.progress.visited.includes(stop.id)) {
      updateProgress({ visited: [...app.progress.visited, stop.id] });
    }
    draw();
    window.scrollTo(0, 0);
    document.querySelector('#view h1').focus({ preventScroll: true });
  }

  // Draws again without moving, and returns the focus to the same button.
  function redrawInPlace(buttonId) {
    draw();
    document.getElementById(buttonId)?.focus({ preventScroll: true });
  }

  // ===== Actions of the buttons =====

  const actions = {
    install() {
      if (install.ask()) return;
      const explanation = document.getElementById('install-steps');
      explanation.textContent = text(install.isApplePhone() ? 'installStepsApple' : 'installSteps');
      // On small phones the menu at the bottom would cover the explanation.
      explanation.scrollIntoView({ block: 'center' });
    },

    'toggle-mission'(button) {
      const today = logic.dateKey(new Date());
      updateProgress({ done: logic.toggleMission(app.progress.done, today, button.dataset.owner) });
      redrawInPlace(button.id);
    },

    'start-test'() {
      const previousIds = app.progress.lastQuiz ? app.progress.lastQuiz.questionIds : [];
      const allIds = quizQuestions.map((question) => question.id);
      updateProgress({ quiz: logic.startQuiz(allIds, previousIds, Math.random) });
      showNewScreen();
    },

    // The same button serves for the answer of the owner and for the guess.
    answer(button) {
      const quiz = app.progress.quiz;
      updateProgress({ quiz: { ...quiz, answers: [...quiz.answers, Number(button.dataset.option)] } });
      showNewScreen();
    },

    'next-question'() {
      const quiz = { ...app.progress.quiz, revealed: app.progress.quiz.revealed + 1 };
      const changes = { quiz };
      if (logic.quizStep(quiz).kind === 'result') {
        const { score, total } = logic.quizResult(quiz);
        changes.lastQuiz = { score, total, questionIds: quiz.questionIds };
      }
      updateProgress(changes);
      showNewScreen();
    },

    'undo-answer'() {
      const quiz = app.progress.quiz;
      updateProgress({ quiz: { ...quiz, answers: quiz.answers.slice(0, -1) } });
      showNewScreen();
    },

    'quit-test'() {
      updateProgress({ quiz: null });
      showNewScreen();
    },
  };

  // ===== Start =====

  app.progress = storage.load();
  app.savingWorks = storage.save(app.progress);

  document.getElementById('view').addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (button) actions[button.dataset.action](button);
  });

  document.getElementById('language').addEventListener('click', () => {
    updateProgress({ language: helpers.language() === 'ar' ? 'en' : 'ar' });
    draw();
  });

  // Changing the missions if the app stayed open past midnight.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && ['home', 'missions'].includes(currentPage())) draw();
  });

  install.start(draw); // once installed, drawing again removes the button
  window.addEventListener('hashchange', showNewScreen);
  showNewScreen();
})();
