// Footer wordmark: a light follows the pointer; the bot walks to sit above it. Touch / idle: the light drifts on its own.
(() => {
  const m = document.querySelector('.foot-mark'); if (!m) return;
  const bot = m.querySelector('.foot-bot'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const place = (px, py) => { cx = px; cy = py;
    const r = m.getBoundingClientRect();
    m.style.setProperty('--x', px + 'px'); m.style.setProperty('--y', (py - 72) + 'px');
    const w = bot.offsetWidth; m.style.setProperty('--bx', Math.max(0, Math.min(r.width - w, px - w / 2)) + 'px');
  };
  let hovering = false, t0 = performance.now(), cx = 0, cy = 0, from = null, fromT = 0;
  const BLEND = 280, ease = t => 1 - Math.pow(1 - t, 3); // on leave: ease-out from where things are back into the idle drift
  // no cursor follow: the light and the bot only drift on their own
  // idle drift while the footer is on screen and nobody is pointing at it
  let raf, seen = false;
  new IntersectionObserver(([en]) => { seen = en.isIntersecting; if (seen && !still) loop(); }).observe(m);
  const loop = () => { cancelAnimationFrame(raf); const step = now => {
      if (!seen) return;
      if (!hovering) { m.classList.add('is-auto'); const r = m.getBoundingClientRect(), k = (Math.sin((now - t0) / 2600) + 1) / 2; let tx = r.width * (0.1 + 0.8 * k), ty = r.height * 0.7;
        if (from) { const q = (now - fromT) / BLEND; if (q < 1) { const e = ease(q); tx = from.x + (tx - from.x) * e; ty = from.y + (ty - from.y) * e; } else { from = null; bot.style.transitionDuration = ''; } }
        place(tx, ty); }
      raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  place(m.offsetWidth / 2, m.offsetHeight * .7);
})();
