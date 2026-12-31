/*
 * line-view.js — home screen (the line with its stops) and the screen of a stop.
 *
 * Each function returns the HTML of one screen as text; main.js puts it on the page.
 * All texts come from the app's own data files, never from the user, so they can
 * be placed in the HTML directly.
 * Depends on: helpers.js, art.js, logic.js, install.js and the data files.
 */
NewlywedLine.lineView = (function () {
  const { helpers, art, logic, install, app, stops, quotes } = NewlywedLine;
  const { text, pick, personName, language, owner } = helpers;

  // ===== Home =====

  // First stop not opened yet, or undefined when the whole line has been visited.
  const nextStop = () => stops.find((stop) => !app.progress.visited.includes(stop.id));

  function startButton() {
    const next = nextStop();
    if (!next) return `<a class="button" href="#${stops[0].id}">${text('heroAgain')}</a>`;
    if (next === stops[0]) return `<a class="button" href="#${next.id}">${text('heroStart')}</a>`;
    return `<a class="button" href="#${next.id}">${text('heroContinue', { station: pick(next.station) })}</a>`;
  }

  // Only where the app can be installed. The steps are written in #install-steps
  // by main.js when the browser cannot install it with one tap.
  function installButton() {
    if (!install.isPossible()) return '';
    return `<button type="button" class="button plain" id="install" data-action="install">${text('install')}</button>`;
  }

  function stopRow(stop) {
    const visited = app.progress.visited.includes(stop.id);
    const isNext = stop === nextStop();
    const marker = isNext ? art.smallTram() : '';
    return `
      <li class="${visited ? 'visited' : ''} ${isNext ? 'next' : ''}">
        <span class="dot" aria-hidden="true">${marker}</span>
        <a href="#${stop.id}"><strong>${pick(stop.station)}</strong><span>${pick(stop.title)}</span>
        ${visited ? `<small class="visually-hidden">${text('visited')}</small>` : ''}</a>
      </li>`;
  }

  function home() {
    const today = app.progress.done[logic.dateKey(new Date())] || [];
    return `
      <section class="hero">
        ${art.journeyScene(language(), text('heroAlt'), text('appName'))}
        <div class="hero-text band">
          <h1 tabindex="-1">${text('heroTitle')}</h1>
          <p>${text('heroText', { ahmed: personName('ahmed'), fatma: personName('fatma') })}</p>
          <div class="hero-buttons">${startButton()}${installButton()}</div>
          <p id="install-steps" role="status"></p>
        </div>
      </section>
      <div class="band home-columns">
        <section>
          <h2>${text('mapTitle')}</h2>
          <ol class="line-map">${stops.map(stopRow).join('')}</ol>
        </section>
        <aside>
          <section class="staff">
            <h2>${text('staffTitle')}</h2>
            <dl>
              <dt>${personName('ahmed')}</dt><dd>${text('staffAhmed')}</dd>
              <dt>${personName('fatma')}</dt><dd>${text('staffFatma')}</dd>
            </dl>
          </section>
          <a class="panel" href="#missions">
            <h2>${text('todayTitle')}</h2>
            <p>${text('todayDone', { done: today.length, total: 2 })}</p>
            <span class="link">${text('todayOpen')}</span>
          </a>
          <a class="brake-link" href="#brake">${text('brakeTeaser')}</a>
          <p class="small">${text('tramStory')}</p>
        </aside>
      </div>`;
  }

  // ===== One stop of the manual =====

  // Only the ticket of the owner: the other one is heard, not seen.
  // Ahmed always reads first, because some of Fatma's lines answer his.
  function ownTicket(stop) {
    return `
      <p class="read-aloud">${text(`readAloud_${owner}`)}</p>
      <section class="ticket ${owner}">
        <h2>${text('ticketFor', { name: personName(owner) })}</h2>
        <ul>${stop[owner].map((line) => `<li>${pick(line)}</li>`).join('')}</ul>
      </section>
      <p>${text(`afterReading_${owner}`)}</p>`;
  }

  // The verse or hadith: always apart, with its source and without jokes.
  function quoteBlock(quote) {
    const meaning = language() === 'en'
      ? `<p>${quote.meaning}</p><p class="small">${text('quoteMeaningNote')}</p>` : '';
    return `
      <figure class="quote">
        <figcaption>${text(`quoteTitle_${quote.kind}`)}</figcaption>
        <blockquote lang="ar" dir="rtl">${quote.arabic}</blockquote>
        ${meaning}
        <a href="${quote.url}" target="_blank" rel="noopener">${logic.formatNumber(pick(quote.source), language())}</a>
      </figure>`;
  }

  function stopScreen(stop) {
    const index = stops.indexOf(stop);
    const previous = stops[index - 1];
    const following = stops[index + 1];
    return `
      <header class="station-sign">
        <p>${text('stopNumber', { number: index + 1, total: stops.length })}</p>
        <h1 tabindex="-1">${pick(stop.station)}</h1>
        <p class="sign-title">${pick(stop.title)}</p>
      </header>
      <div class="band">
        <p class="lead">${pick(stop.note)}</p>
        <div class="own-ticket">${ownTicket(stop)}</div>
        <div class="serious">
          <section class="advice"><h2>${text('adviceTitle')}</h2><p>${pick(stop.advice)}</p></section>
          ${quoteBlock(quotes[stop.quote])}
        </div>
        <nav class="stop-nav">
          ${previous ? `<a class="button plain" href="#${previous.id}">${text('previousStop')}</a>` : `<a class="button plain" href="#home">${text('backToLine')}</a>`}
          ${following
            ? `<a class="button" href="#${following.id}">${text('nextStop')}: ${pick(following.station)}</a>`
            : `<a class="button" href="#home">${text('backToLine')}</a>`}
        </nav>
      </div>`;
  }

  return { home, stopScreen };
})();
