// Signup v4: Sign up / Log in toggle (changes the copy; the same OAuth buttons do both) + art panel slideshow.
(() => {
  const t = document.getElementById('auth-title'), sub = document.getElementById('auth-sub');
  const copy = {
    up: ['Welcome to Cognitum.', 'Sign up with the account you code with. You’ll connect your first agent next.'],
    in: ['Welcome back.', 'Log in with the same GitHub, Google or email you signed up with.']
  };
  document.querySelectorAll('.auth-toggle button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.auth-toggle button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    const [h, p] = copy[b.dataset.mode];
    if (t) t.textContent = h;
    if (sub) sub.textContent = p;
  }));

  const art = document.querySelector('.auth-art'); if (!art) return;
  const cap = art.querySelector('.art-cap'), dots = [...art.querySelectorAll('.art-dots button')];
  const caps = ['Every agent starts<br>with one lesson.', 'Correct it once.<br>Approve it once.', 'Codex remembers<br>what Claude learned.', 'Your project.<br>Your call.'];
  let i = 0, timer;
  const go = n => {
    i = (n + caps.length) % caps.length; art.dataset.on = i;
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    cap.classList.add('is-out'); setTimeout(() => { cap.innerHTML = caps[i]; cap.classList.remove('is-out'); }, 300);
  };
  const auto = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(i + 1), 5000); };
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); }));
  auto();
})();
