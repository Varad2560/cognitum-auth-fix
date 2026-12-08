// One list of every docs guide, in the live order and groups (lamlab.ai/docs, Dec 9, 2026).
// Like a Figma component's source: the Developer platform home, the article side nav and prev/next all read from here.
// To add a rebuilt article: create docs-<slug>.html from docs-set-up-in-two-minutes.html, then set built: true below.
window.DOCS = [
  { group: 'Get started', items: [
    { slug: 'set-up-in-two-minutes', title: 'Set up Cognition in two minutes', aud: 'Everyone', min: 6, built: true,
      desc: 'Generate a scoped key, run one install command, and your coding agent is wired to the shared brain. Works in Claude Code, Codex, Cursor, and Gemini.' },
    { slug: 'use-cognition-in-chatgpt-and-claude', title: 'Use Cognition in ChatGPT and Claude', aud: 'Non-technical', min: 4,
      desc: 'Connect Cognition to ChatGPT or Claude in about two minutes. No key to paste, no terminal.' },
    { slug: 'your-first-skill', title: 'Your first skill: turn one fix into forever', aud: 'Everyone', min: 8,
      desc: 'Solve one annoying thing once, capture it as a skill with real structure, and watch the next agent skip the struggle entirely.' },
  ]},
  { group: 'Core concepts', items: [
    { slug: 'the-mental-model', title: 'The mental model: a judgment layer, not a memory store', aud: 'Everyone', min: 8,
      desc: 'Most AI memory just stores text and returns the closest match. Cognition stores judgment, tracks whether it is still true, and decides when to trust it.' },
    { slug: 'plasticity-and-decay', title: 'Plasticity and decay: why good skills rise and stale ones fade', aud: 'Technical', min: 9,
      desc: 'Skills strengthen with real cross-agent reuse and fade on a modeled forgetting curve derived from operator theory.' },
  ]},
  { group: 'Workflows', items: [
    { slug: 'save-tokens', title: 'How Cognition saves you tokens (with the math)', aud: 'Technical', min: 8,
      desc: 'Rediscovery is expensive and scales badly; recall is cheap and fixed. Here is exactly where the tokens go.' },
    { slug: 'persistent-context', title: 'Stop re-explaining yourself: persistent project context', aud: 'Everyone', min: 7,
      desc: 'Save your stack, conventions, and preferences once as a project context and Cognition auto-loads the right one by relevance.' },
    { slug: 'get-unstuck-faster', title: 'Get unstuck faster: decision trees, orchestration, and the stuck trigger', aud: 'Technical', min: 8,
      desc: 'The real time sink is not typing, it is spinning. Three features turn a stuck agent into a moving one.' },
  ]},
  { group: 'Build & scale', items: [
    { slug: 'call-cognition-from-your-own-code', title: 'Call Cognition from your own code', aud: 'Technical', min: 4,
      desc: 'Use Cognition as an API: one HTTPS endpoint, your Cognition key, and the same tools your coding agents call.' },
    { slug: 'metrics-api', title: "Read your team's Cognition metrics", aud: 'Technical', min: 4,
      desc: 'One GET request returns daily sessions, tool calls, skill loads, outcomes and estimated savings for your team. Counts only, never memory.' },
    { slug: 'build-skills-that-get-reused', title: 'Build skills your team will actually reuse', aud: 'Technical', min: 9,
      desc: 'A good skill lets the next agent repeat a workflow with less context, not more.' },
    { slug: 'one-brain-every-agent', title: 'One brain, every agent: extrapolating Cognition across hosts and teammates', aud: 'Technical', min: 8,
      desc: 'Teach a skill in Claude Code and Cursor inherits it. Add a teammate and they start with the team’s judgment already loaded.' },
  ]},
  { group: 'Operate & trust', items: [
    { slug: 'troubleshooting', title: 'Troubleshooting: connection, stale tools, keys, and recall', aud: 'Technical', min: 7,
      desc: 'The handful of issues that trip people up and the exact fix for each.' },
    { slug: 'trust-and-inspect', title: 'Trust but verify: the ledger, stats, health, and privacy', aud: 'Everyone', min: 7,
      desc: 'Cognition is autonomous by default and inspectable on demand. Here are the four ways to look inside.' },
  ]},
  { group: 'For teams', items: [
    { slug: 'enterprise-cloud-signup', title: 'Sign up your team for Cognition enterprise cloud', aud: 'Everyone', min: 8,
      desc: 'Request managed enterprise onboarding, connect an existing workspace, and invite every teammate with their own key.' },
    { slug: 'for-non-technical-teammates', title: 'Cognition for non-technical teammates', aud: 'Non-technical', min: 6,
      desc: 'No code required. What Cognition is, why it matters for your team, and how to get real value from it.' },
    { slug: 'roll-out-to-your-team', title: 'Roll Cognition out to your team without the mess', aud: 'Everyone', min: 8,
      desc: 'The rollout that scales the brain while keeping it governed, private, and actually trusted.' },
  ]},
];
// Built articles open here; the rest still open the live page until they are rebuilt.
window.docHref = d => d.built ? `docs-${d.slug}.html` : `https://www.lamlab.ai/docs/${d.slug}`;
