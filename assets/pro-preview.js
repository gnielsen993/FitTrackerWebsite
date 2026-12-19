// A page-local example session. Rest uses a deadline so background tabs keep time.
(() => {
  const preview = document.getElementById('try-pro');
  if (!preview) return;
  mountPreviewConsole(preview);
  const get = name => document.getElementById('preview-' + name);
  const bar = createPreviewBar(get('bar'));
  const pairs = [45];
  const reps = get('reps');
  for (let count = 1; count <= 20; count++) reps.add(new Option(count, count));
  const buttons = preview.querySelectorAll('[data-plate]');
  let barWeight = 45;
  let sets = 0;
  let restEnds = 0;
  let interval = null;
  const weight = () => barWeight + 2 * pairs.reduce((sum, plate) => sum + plate, 0);

  function renderBar() {
    const side = [...pairs].sort((a, b) => b - a);
    get('weight').textContent = weight();
    get('entry-weight').textContent = weight();
    for (const option of preview.querySelectorAll('[data-bar]')) {
      option.setAttribute('aria-pressed', String(Number(option.dataset.bar) === barWeight));
    }
    for (const [id, stack] of [['left-plates', [...side].reverse()], ['right-plates', side]]) {
      document.getElementById(id).replaceChildren(...stack.map(value => {
        const disc = document.createElement('i');
        disc.dataset.size = value;
        return disc;
      }));
    }
    const description = [...new Set(side)].map(plate => {
      const count = side.filter(value => value === plate).length;
      return count > 1 ? count + ' × ' + plate + ' lb' : plate + ' lb';
    });
    get('load').textContent = side.length ? 'Each side: ' + description.join(' + ') : 'Empty bar';
    for (const button of buttons) {
      const count = pairs.filter(value => value === Number(button.dataset.plate)).length;
      const badge = button.querySelector('b');
      badge.textContent = count + '×';
      button.setAttribute('aria-label', 'Add a ' + button.dataset.plate + ' lb plate to each side. Currently ' + count + ' per side.');
      badge.hidden = count === 0;
      button.nextElementSibling.hidden = count === 0;
      button.parentElement.classList.toggle('loaded', count > 0);
      button.disabled = pairs.length >= 8;
    }
    get('remove').disabled = !pairs.length;
    bar.setPlates(side, barWeight);
  }

  function renderTimer() {
    const seconds = Math.max(0, Math.ceil((restEnds - Date.now()) / 1000));
    get('clock').classList.toggle('rest-complete', seconds === 0);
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
    barWeight = 45;
    reps.value = '5';
    get('surface').textContent = 'Workout logger';
    get('logger').hidden = false;
    get('activity').hidden = true;
    get('status').textContent = '';
    renderBar();
  }

  for (const button of buttons) {
    button.onclick = () => {
      pairs.push(Number(button.dataset.plate));
      renderBar();
      get('status').textContent = pairs.length === 8 ? 'Preview bar is full.' : '';
    };
  }
  for (const option of preview.querySelectorAll('[data-bar]')) {
    option.onclick = () => { barWeight = Number(option.dataset.bar); renderBar(); };
  }
  for (const minus of preview.querySelectorAll('[data-remove]')) {
    minus.onclick = () => {
      const position = pairs.lastIndexOf(Number(minus.dataset.remove));
      if (position < 0) return;
      pairs.splice(position, 1);
      renderBar();
      if (minus.hidden) minus.previousElementSibling.focus();
      get('status').textContent = '';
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
  const keypadLink = document.querySelector('[data-keypad-link]');
  if (!keypadLink) return;
  keypadLink.href = '#plate-45';
  keypadLink.hidden = false;
  keypadLink.onclick = () => {
    if (get('logger').hidden) reset();
  };
})();

// Keep the Lock Screen deep link usable from other pages and browser history.
(() => {
  const tools = document.querySelector('.toolbox');
  const buttons = [...tools.querySelectorAll('[data-tool]')];
  const panels = [...tools.querySelectorAll('.story')];
  function choose(index) {
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      buttons[i].setAttribute('aria-pressed', String(i === index));
    });
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
  function sync() {
    if (location.hash === '#keep-moving') {
      choose(3);
      tools.scrollIntoView();
    }
  }
  tools.querySelector('.tool-switch').hidden = false;
  choose(0);
  sync();
  window.addEventListener('hashchange', sync);
})();
