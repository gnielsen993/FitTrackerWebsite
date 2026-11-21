// A page-local example session. Rest uses a deadline so background tabs keep time.
(() => {
  const preview = document.getElementById('try-pro');
  if (!preview) return;
  const get = name => document.getElementById('preview-' + name);
  const pairs = [45];
  const reps = get('reps');
  for (let count = 1; count <= 20; count++) reps.add(new Option(count, count));
  const buttons = preview.querySelectorAll('[data-plate]');
  let sets = 0;
  let restEnds = 0;
  let interval = null;
  const weight = () => 45 + 2 * pairs.reduce((sum, plate) => sum + plate, 0);

  function renderBar() {
    const side = [...pairs].sort((a, b) => b - a);
    get('weight').textContent = weight();
    const description = [...new Set(side)].map(plate => {
      const count = side.filter(value => value === plate).length;
      return count > 1 ? count + ' × ' + plate + ' lb' : plate + ' lb';
    });
    get('load').textContent = side.length ? 'Each side: ' + description.join(' + ') : 'Empty bar';
    get('sleeve').replaceChildren(...side.map(plate => {
      const disc = document.createElement('i');
      disc.dataset.size = String(plate);
      return disc;
    }));
    for (const button of buttons) button.disabled = pairs.length >= 8;
    get('remove').disabled = !pairs.length;
  }

  function renderTimer() {
    const seconds = Math.max(0, Math.ceil((restEnds - Date.now()) / 1000));
    get('clock').textContent = seconds ? Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') : 'Rest complete';
    get('skip').hidden = !seconds;
    get('repeat').hidden = Boolean(seconds);
    if (!seconds) {
      clearInterval(interval);
      get('status').textContent = 'Ready to repeat your last set.';
    }
  }

  function startRest(seconds) {
    clearInterval(interval);
    restEnds = Date.now() + seconds * 1000;
    interval = setInterval(renderTimer, 250);
    renderTimer();
  }

  function logSet() {
    sets++;
    get('surface').textContent = 'Lock Screen preview';
    get('logger').hidden = true;
    get('activity').hidden = false;
    get('last').textContent = 'Set ' + sets + ' logged · ' + weight() + ' lb × ' + reps.value;
    get('repeat').textContent = 'Repeat ' + weight() + ' × ' + reps.value;
    get('status').textContent = 'Set ' + sets + ' logged. Preview rest starts at 15 seconds.';
    startRest(15);
    get('add').focus();
  }

  function reset() {
    clearInterval(interval);
    pairs.splice(0, pairs.length, 45);
    sets = 0;
    reps.value = '5';
    get('surface').textContent = 'Workout logger';
    get('logger').hidden = false;
    get('activity').hidden = true;
    get('status').textContent = '';
    renderBar();
  }

  for (const button of buttons) {
    button.setAttribute('aria-label', 'Add a ' + button.dataset.plate + ' lb plate to each side');
    button.onclick = () => {
      pairs.push(Number(button.dataset.plate));
      renderBar();
      get('status').textContent = pairs.length === 8 ? 'Preview bar is full.' : '';
    };
  }
  get('remove').onclick = () => { pairs.pop(); renderBar(); get('status').textContent = ''; };
  get('log').onclick = logSet;
  get('repeat').onclick = logSet;
  get('add').onclick = () => {
    startRest(Math.max(0, Math.ceil((restEnds - Date.now()) / 1000)) + 30);
    get('status').textContent = 'Added 30 seconds of rest.';
  };
  get('skip').onclick = () => { restEnds = 0; renderTimer(); get('repeat').focus(); };
  get('reset').onclick = reset;
  reset();
  preview.hidden = false;
  document.querySelector('[data-preview-link]').hidden = false;
})();
