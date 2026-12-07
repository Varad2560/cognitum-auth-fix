// Footer wordmark: a light follows the pointer; the bot walks to sit above it. Touch / idle: the light drifts on its own.
(() => {
  const m = document.querySelector('.foot-mark'); if (!m) return;
  const bot = m.querySelector('.foot-bot'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const place = (px, py) => {
    const r = m.getBoundingClientRect();
    m.style.setProperty('--x', px + 'px'); m.style.setProperty('--y', (py - 72) + 'px');
    const w = bot.offsetWidth; m.style.setProperty('--bx', Math.max(0, Math.min(r.width - w, px - w / 2)) + 'px');
  };
  let hovering = false, t0 = performance.now();
  m.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; hovering = true; m.classList.remove('is-auto'); const r = m.getBoundingClientRect(); place(e.clientX - r.left, e.clientY - r.top); });
  m.addEventListener('pointerleave', () => { hovering = false; });
  // idle drift while the footer is on screen and nobody is pointing at it
  let raf, seen = false;
  new IntersectionObserver(([en]) => { seen = en.isIntersecting; if (seen && !still) loop(); }).observe(m);
  const loop = () => { cancelAnimationFrame(raf); const step = now => {
      if (!seen) return;
      if (!hovering) { m.classList.add('is-auto'); const r = m.getBoundingClientRect(), k = (Math.sin((now - t0) / 2600) + 1) / 2; place(r.width * (0.1 + 0.8 * k), r.height * 0.7); }
      raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  place(m.offsetWidth / 2, m.offsetHeight * .7);
})();
