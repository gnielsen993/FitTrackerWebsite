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
    ring.max = total;
    ring.value = value;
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
    unit.textContent = 'Rest · sec';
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

// Wide layouts pair the nearest paragraph with a pinned phone.
// On compact screens the same buttons change both parts together.
(() => {
  const tour = document.querySelector('.walkthrough');
  const steps = [...tour.querySelectorAll('[data-step]')];
  const phases = [...tour.querySelectorAll('[data-phase]')];
  const screens = [...tour.querySelectorAll('[data-shot]')];
  const wide = matchMedia('(min-width: 801px) and (min-height: 650px)');
  let selected = -1;
  function select(index) {
    if (selected === index) return;
    selected = index;
    steps.forEach((step, i) => {
      step.setAttribute('aria-pressed', String(i === index));
      screens[i].hidden = i !== index;
      phases[i].classList.toggle('current', i === index);
    });
  }
  function follow() {
    if (!wide.matches) return;
    const distance = phases.map(phase => {
      const box = phase.getBoundingClientRect();
      return Math.abs(box.top + box.height / 2 - innerHeight / 2);
    });
    select(distance.indexOf(Math.min(...distance)));
  }
  steps.forEach((step, i) => step.addEventListener('click', () => {
    select(i);
    if (wide.matches) phases[i].scrollIntoView({ block: 'center' });
  }));
  tour.classList.add('interactive');
  tour.querySelector('.chapters').hidden = false;
  select(0);
  follow();
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow);
})();
