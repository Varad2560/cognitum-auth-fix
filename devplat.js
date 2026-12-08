// Developer platform: fills the docs index, the article side nav, "On this page" and prev/next from docs-data.js,
// and wires every Copy button. Works on any page; each part only runs if its slot exists.
(function () {
  const all = window.DOCS.flatMap(g => g.items.map(d => ({ ...d, group: g.group })));
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const ext = d => d.built ? '' : ' <span class="dp-ext" title="Opens the current live page">live ↗</span>';

  // Docs home: grouped guide cards
  const idx = document.getElementById('dp-guides');
  if (idx) idx.innerHTML = window.DOCS.map(g => `
    <section class="dp-group"><h3>${g.group}</h3><div class="dp-cards">${g.items.map(d => `
      <a class="dp-card${d.built ? ' is-built' : ''}" href="${docHref(d)}">
        <span class="dp-meta">${d.aud} · ${d.min} min${ext(d)}</span>
        <b>${esc(d.title)}</b><span class="dp-desc">${esc(d.desc)}</span><span class="dp-read">Read →</span></a>`).join('')}
    </div></section>`).join('');

  // Article: side nav + prev/next
  const slug = document.body.dataset.doc;
  const side = document.getElementById('dp-side');
  if (side) side.innerHTML = `<details class="dp-side-box"><summary>All guides</summary><a class="dp-install" href="https://www.lamlab.ai/cognition/install">Installer: pick your tool and OS ↗</a>` + window.DOCS.map(g => `
    <p class="dp-side-group">${g.group}</p><ul>${g.items.map(d => `<li><a href="${docHref(d)}"${d.slug === slug ? ' aria-current="page"' : ''}>${esc(d.title)}${ext(d)}</a></li>`).join('')}</ul>`).join('') + '</details>';
  // Starts collapsed so phones see the article first; opened on wide screens where it sits beside the article.
  if (side && matchMedia('(min-width:1021px)').matches) side.querySelector('details').open = true;
  const pn = document.getElementById('dp-prevnext');
  if (pn && slug) {
    const i = all.findIndex(d => d.slug === slug), prev = all[i - 1], next = all[i + 1];
    const card = (d, dir) => d ? `<a class="dp-pn dp-pn-${dir}" href="${docHref(d)}"><span>${dir === 'prev' ? '← Previous' : 'Next →'} · ${d.group}</span><b>${esc(d.title)}</b></a>` : '<span></span>';
    pn.innerHTML = card(prev, 'prev') + card(next, 'next');
  }

  // "On this page": built from the article's h2s
  const toc = document.getElementById('dp-toc');
  if (toc) {
    const hs = [...document.querySelectorAll('.dp-article h2[id]')];
    toc.innerHTML = '<p>On this page</p><ul>' + hs.map(h => `<li><a href="#${h.id}">${h.textContent}</a></li>`).join('') + '</ul>';
    const links = [...toc.querySelectorAll('a')];
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id)); }),
      { rootMargin: '-90px 0px -70% 0px' });
    hs.forEach(h => io.observe(h));
  }

  // Copy buttons on code blocks
  document.querySelectorAll('.dp-code').forEach(fig => {
    const b = fig.querySelector('.dp-copy'); if (!b) return;
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(fig.querySelector('pre').innerText.trim()); b.textContent = 'Copied'; }
      catch { b.textContent = 'Select and copy'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1600);
    });
  });
})();
