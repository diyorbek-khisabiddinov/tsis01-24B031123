const menu = document.querySelector('[data-testid="menu"]');
const nav = document.querySelector('#nav');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a') && menu.getAttribute('aria-expanded') === 'true') {
    const hash = event.target.closest('a').hash;
    closeMenu();
    document.getElementById(hash.slice(1))?.querySelector('h2')?.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

for (const link of document.querySelectorAll('.language a')) {
  const page = link.getAttribute('href');
  function syncHash() {
    link.setAttribute('href', page + window.location.hash);
  }
  syncHash();
  window.addEventListener('hashchange', syncHash);
}

document.documentElement.classList.add('has-js');
