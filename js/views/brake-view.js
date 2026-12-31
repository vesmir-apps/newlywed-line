/*
 * brake-view.js — the emergency brake: list of incidents and steps of each one.
 * Depends on: helpers.js, emergencies.js.
 */
NewlywedLine.brakeView = (function () {
  const { helpers, emergencies } = NewlywedLine;
  const { text, pick } = helpers;

  const seriousNote = () => `<p class="small">${text('brakeSerious')}</p>`;

  function list() {
    return `
      <div class="brake"><div class="band narrow">
        <h1 tabindex="-1">${text('brakeTitle')}</h1>
        <p class="lead">${text('brakeIntro')}</p>
        <div class="choices">${emergencies.map((item) => `<a href="#sos-${item.id}">${pick(item.name)}</a>`).join('')}</div>
        ${seriousNote()}
      </div></div>`;
  }

  function incident(item) {
    const safety = item.safety
      ? `<p class="safety"><strong>${text('brakeSafety')}.</strong> ${pick(item.safety)}</p>` : '';
    return `
      <div class="brake"><div class="band narrow">
        <h1 tabindex="-1">${pick(item.name)}</h1>
        ${safety}
        <ol class="steps">${item.steps.map((step) => `<li>${pick(step)}</li>`).join('')}</ol>
        <a class="button" href="#brake">${text('brakeOther')}</a>
        ${seriousNote()}
      </div></div>`;
  }

  return { list, incident };
})();
