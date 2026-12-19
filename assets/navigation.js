// Leave all four links visible when scripts are unavailable.
(() => {
  const header = document.querySelector('.site-header');
  const nav = header.querySelector('nav');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'menu-toggle';
  toggle.textContent = 'Menu';
  nav.id = 'main-nav';
  toggle.setAttribute('aria-controls', nav.id);
  const expanded = () => toggle.getAttribute('aria-expanded') === 'true';
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }
  setOpen(false);
  nav.before(toggle);
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (event.target === toggle) setOpen(!expanded());
    else if (expanded()) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setOpen(false);
  });
  window.matchMedia('(max-width: 920px)').addEventListener('change', () => setOpen(false));
})();
