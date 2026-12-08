// Pricing plan picker. Every plan detail below is copied from the live lamlab.ai/pricing (checked Dec 9, 2026).
(function () {
  const root = document.getElementById('picker');
  if (!root) return;
  const ROWS = ['New skills', 'Memory', 'People', 'Decision-pattern modeling', 'Setup'];
  const FREE = ['25 per month', 'Personal, follows your agents', 'Just you', '—', 'Self-guided, in minutes'];
  const PLANS = {
    free: { kick: 'Individuals / start here', name: 'Free', desc: 'Learn how teammates work, save reusable skills, and keep agent judgment local, with a clear monthly skill cap.',
      vals: FREE, cta: ['Start free', 'https://www.lamlab.ai/start?intent=personal'],
      bill: [['Forever', '$0', '', '25 new skills each month']], note: 'Retrieval stays free. Upgrade to Pro when you outgrow the cap.' },
    pro: { kick: 'Individuals / unlimited', name: 'Pro', desc: 'For individuals and small teams that want unlimited skill saves, decision patterns, and lightweight shared memory.',
      vals: ['Unlimited skill saves', 'Personal or lightweight shared', 'Up to five in the same brain', 'Yes', 'Product-led adoption'], cta: ['Get Pro', 'https://www.lamlab.ai/start?intent=personal'],
      bill: [['Monthly', '$9.99', '/mo', '14 days free']], note: '14 days free, then $9.99/mo. Cancel anytime.' },
    teams: { kick: '5+ people / managed', name: 'Teams', desc: 'For organizations that want shared memory across people and agents, with managed onboarding and the controls needed for team deployment.',
      vals: ['Shared organizational memory', 'Multiple agents and team workflows', '5 or more', 'Security and approval controls', 'Managed pilot and onboarding'], cta: ['Book a managed pilot', 'https://www.lamlab.ai/builders'],
      bill: [['Flat fee', '$199', '', 'Dedicated deployment support']], note: 'One clear price for the managed team offering.' },
  };
  const $ = id => document.getElementById(id);
  function show(key) {
    const p = PLANS[key];
    root.dataset.plan = key;
    root.querySelectorAll('[data-plan]').forEach(b => b.setAttribute('aria-selected', b.dataset.plan === key));
    $('pkKick').textContent = p.kick; $('pkName').textContent = p.name; $('pkDesc').textContent = p.desc; $('pkCol').textContent = p.name;
    $('pkRows').innerHTML = ROWS.map((r, i) => `<tr><td>${r}</td><td>${FREE[i]}</td><td class="sel">${p.vals[i]}</td></tr>`).join('');
    $('pkBill').innerHTML = p.bill.map(([t, price, per, tag]) =>
      `<div class="bill is-on"><span class="bill-t">${t}</span><span class="bill-p">${price}<small>${per}</small></span><span class="bill-tag">${tag}</span></div>`).join('');
    $('pkCta').textContent = p.cta[0]; $('pkCta').href = p.cta[1];
    $('pkNote').textContent = p.note;
  }
  root.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => show(b.dataset.plan)));
  show('pro');
})();
