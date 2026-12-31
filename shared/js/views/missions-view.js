/*
 * missions-view.js — screen of the daily missions, points and medals.
 * Buttons carry data-action attributes; main.js listens to them.
 * Depends on: helpers.js, logic.js, missions.js.
 */
NewlywedLine.missionsView = (function () {
  const { helpers, logic, app, missions, medals } = NewlywedLine;
  const { text, pick, number, owner: appOwner } = helpers;

  function missionCard({ owner, points, mission }, doneToday) {
    const done = doneToday.includes(owner);
    const title = owner === 'both' ? text('missionTogether') : text('missionSecret');
    return `
      <li class="ticket ${owner} ${done ? 'done' : ''}">
        <h2>${title} <span>${text('pointsWorth', { points })}</span></h2>
        <p>${pick(mission)}</p>
        <button id="mission-${owner}" data-action="toggle-mission" data-owner="${owner}" aria-pressed="${done}">
          ${text(done ? 'missionUndo' : 'missionDo')}</button>
      </li>`;
  }

  function medalRow(medal, points) {
    const earned = points >= medal.points;
    // Width of the progress bar, from 0 to 100.
    const percent = Math.min(100, Math.round((points / medal.points) * 100));
    return `
      <li class="${earned ? 'earned' : ''}">
        <strong>${pick(medal.name)}</strong>
        <span>${text(earned ? 'medalEarned' : 'medalAt', { points: medal.points })}</span>
        ${earned ? `<p>${pick(medal.text)}</p>` : `<div class="bar" aria-hidden="true"><i style="width:${percent}%"></i></div>`}
      </li>`;
  }

  function screen() {
    const now = new Date();
    const doneToday = app.progress.done[logic.dateKey(now)] || [];
    const points = logic.totalPoints(app.progress.done);
    return `
      <div class="band">
        <h1 tabindex="-1">${text('missionsTitle')}</h1>
        <p class="lead">${text('missionsIntro')}</p>
        <ul class="missions">${logic.missionsFor(appOwner, missions, now).map((item) => missionCard(item, doneToday)).join('')}</ul>
        <section class="score">
          <p><b>${number(points)}</b> ${text('yourPoints')}</p>
          <div><h2>${text('medalsTitle')}</h2>
          <ol class="medals">${medals.map((medal) => medalRow(medal, points)).join('')}</ol></div>
        </section>
        <p class="small">${text(app.savingWorks ? 'savedHere' : 'notSaved')}</p>
      </div>`;
  }

  return { screen };
})();
