// Only the website preview changes. Nothing is stored.
(() => {
  const studio = document.querySelector('.palette');
  const options = [...studio.querySelectorAll('[data-theme]')];
  const looks = [...studio.querySelectorAll('[data-look]')];
  const descriptions = [
    'Forest pairs teal with black. Included free.',
    'Dracula adds a flash of purple. With Pro.',
    'Barbie brings bright pink to your log. With Pro.'
  ];
  function select(index) {
    document.body.dataset.palette = options[index].dataset.theme;
    studio.querySelector('.color-name').textContent = looks[index].querySelector('img').alt.split(' ').pop();
    document.getElementById('theme-description').textContent = descriptions[index];
    options.forEach((option, i) => {
      option.setAttribute('aria-pressed', String(i === index));
      looks[i].setAttribute('aria-pressed', String(i === index));
      looks[i].dataset.place = ['center', 'right', 'left'][(i - index + 3) % 3];
    });
  }
  options.forEach((option, i) => {
    option.addEventListener('click', () => select(i));
    looks[i].disabled = false;
    looks[i].addEventListener('click', () => select(i));
  });
  let start;
  const gallery = studio.querySelector('.lookbook');
  gallery.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  gallery.addEventListener('touchend', event => {
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = start.clientX - touch.clientX;
    if (Math.abs(dx) > Math.max(48, Math.abs(start.clientY - touch.clientY))) {
      const current = looks.findIndex(item => item.dataset.place === 'center');
      select((current + (dx > 0 ? 1 : 2)) % 3);
    }
    start = null;
  });
  studio.querySelector('.theme-options').hidden = false;
  select(0);
})();
