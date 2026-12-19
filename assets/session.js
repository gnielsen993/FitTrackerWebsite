// Local example only. No account, storage or workout data.
(() => {
  const sample = document.querySelector('.sample');
  const display = sample.querySelector('output');
  const ring = sample.querySelector('.meter');
  const adjust = sample.querySelectorAll('[data-delta]');
  const record = sample.querySelector('.record');
  const reset = sample.querySelector('.restart');
  const unit = sample.querySelector('.unit');
  const status = sample.querySelector('[role="status"]');
  const intro = status.textContent;
  const restSeconds = 15;
  const maxReps = 12;
  let reps = 8;
  let sets = 0;
  let deadline = 0;
  let timer;

  function update(value, total) {
    display.value = value;
    ring.setAttribute('stroke-dashoffset', 120 * (1 - value / total));
  }

  function ready() {
    clearInterval(timer);
    deadline = 0;
    unit.textContent = 'Reps';
    display.setAttribute('aria-label', 'Reps');
    display.setAttribute('aria-live', 'polite');
    record.textContent = sets ? 'Log next' : 'Log set';
    for (const button of adjust) {
      button.hidden = false;
      const next = reps + Number(button.dataset.delta);
      button.disabled = next < 1 || next > maxReps;
    }
    update(reps, maxReps);
  }

  function tick() {
    const seconds = Math.ceil((deadline - Date.now()) / 1000);
    if (seconds > 0) update(seconds, restSeconds);
    else ready();
  }

  for (const button of adjust) {
    button.addEventListener('click', () => {
      reps += Number(button.dataset.delta);
      ready();
    });
  }

  record.addEventListener('click', () => {
    if (deadline) {
      ready();
      return;
    }
    sets++;
    status.textContent = 'Set ' + sets + ' logged · 135 lb × ' + reps;
    reset.hidden = false;
    unit.textContent = 'Rest';
    display.setAttribute('aria-live', 'off');
    display.setAttribute('aria-label', 'Rest seconds');
    for (const button of adjust) button.hidden = true;
    record.textContent = 'Skip rest';
    deadline = Date.now() + restSeconds * 1000;
    tick();
    timer = setInterval(tick, 250);
  });

  reset.addEventListener('click', () => {
    sets = 0;
    reps = 8;
    status.textContent = intro;
    reset.hidden = true;
    ready();
    record.focus();
  });
  ready();
  sample.hidden = false;
})();

// Keep every screen and caption readable without the selector.
(() => {
  const tour = document.querySelector('.walkthrough');
  const steps = tour.querySelectorAll('[data-step]');
  const note = tour.querySelector('.step-note');
  function show(step) {
    for (const button of steps) button.setAttribute('aria-pressed', String(button === step));
    for (const shot of tour.querySelectorAll('[data-shot]')) {
      shot.hidden = shot.dataset.shot !== step.dataset.step;
      const caption = shot.querySelector('figcaption');
      caption.hidden = true;
      if (!shot.hidden) note.textContent = caption.textContent;
    }
  }
  for (const button of steps) button.addEventListener('click', () => show(button));
  show(steps[0]);
  note.hidden = false;
  tour.querySelector('.chapters').hidden = false;
})();
