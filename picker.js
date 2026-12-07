// Pricing plan picker (layout after an "upgrade modal" reference). Prices from lamlab.ai/pricing.
(function () {
  const root = document.getElementById('picker');
  if (!root) return;
  const ROWS = ['New skills a month', 'Recall in new sessions', 'People sharing memory', 'Decision-pattern modeling', 'Setup'];
  const FREE = ['25', 'Free', 'Just you', 'No', 'Self-guided'];
  const PLANS = {
    free: { kick: 'Start with', name: 'Free', desc: 'Try shared memory with your own coding agents.',
      vals: FREE, cta: ['Start free', 'https://www.lamlab.ai/start?intent=personal'],
      bill: [['Forever', '$0', '', 'No card needed']], note: 'Recall never counts toward your 25 skills.' },
    pro: { kick: 'Upgrade to', name: 'Pro', desc: 'Save lessons beyond the monthly cap and share with a few people.',
      vals: ['Unlimited', 'Free', 'Up to 5', 'Yes', 'Self-guided'], cta: ['Start 14-day free trial', 'https://www.lamlab.ai/start?intent=personal'],
      bill: [['Monthly', '$9.99', '/mo', '14 days free']], note: 'Cancel anytime in the trial and you won’t be charged.' },
    teams: { kick: 'Roll out', name: 'Teams', desc: 'Shared memory across people and agents, with a managed rollout.',
      vals: ['Unlimited', 'Free', '5 or more', 'Yes', 'Managed pilot'], cta: ['Book a managed pilot', 'https://calendly.com/josephayinde64/new-meeting'],
      bill: [['Flat fee', '$199', '', 'Managed onboarding']], note: 'Billing details are confirmed on the call.' },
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
