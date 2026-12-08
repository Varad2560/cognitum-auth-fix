// Shared mobile menu: one source for every page.
(function () {
  const right = document.querySelector('.site-header .nav-right');
  if (!right) return;
  const root = document.body.dataset.root || '';
  const here = location.pathname.split('/').pop() || 'index.html';
  const links = [
    [root + 'index.html', 'Home'], [root + 'pricing.html', 'Pricing'],
    [root + 'docs/index.html', 'Docs'], [root + 'science.html', 'Science'], ['https://www.lamlab.ai/sign-in', 'Sign in'],
  ];
  const btn = document.createElement('button');
  btn.className = 'menu-toggle'; btn.type = 'button';
  btn.setAttribute('aria-label', 'Menu'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span>';
  right.appendChild(btn);

  const sheet = document.createElement('div');
  sheet.className = 'menu-sheet'; sheet.setAttribute('role', 'navigation'); sheet.setAttribute('aria-label', 'Mobile');
  sheet.innerHTML = links.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`).join('') +
    '<a class="button button-primary" href="https://www.lamlab.ai/start?intent=personal">Start free</a>';
  document.querySelector('.site-header').appendChild(sheet);

  const set = (open) => { document.body.classList.toggle('menu-open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
})();

// Page transition between our own pages: fade content out, then navigate; the next page fades in.
(function () {
  const root = document.documentElement;
  root.classList.add('pt-ready');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || reduced || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return; // same page (#section links scroll normally)
    e.preventDefault();
    root.classList.add('pt-leaving');
    setTimeout(() => { location.href = url.href; }, 170);
  });
  // Back/forward cache: make sure content is visible again
  window.addEventListener('pageshow', (e) => { if (e.persisted) root.classList.remove('pt-leaving'); });
})();
