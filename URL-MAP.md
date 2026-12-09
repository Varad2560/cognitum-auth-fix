# URL map: live lamlab.ai → new Cognitum site (v7)

Checked against the live site on Dec 9, 2026. "Built" = exists in `cognitum-site-v7` and runs on `localhost:8827`. File names are the preview's; Jo picks the final paths at switch-over.

## Main pages

| Live URL | Leads to in v7 | Status |
|---|---|---|
| `/cognition` (product home) | `index.html` | Built (v4 landing) |
| `/pricing` | `pricing.html` (plan picker, prices and plan details from live) | **Built** |
| `/docs` | `docs/` (same URL) (Developer platform home: 17 guides in 6 groups, slash commands, Science link) | **Built** |
| `/science` | `science.html` | **Built** |
| `/start?intent=personal` (Start free / Get Pro) | `start.html` (Which AI → Google sign-in → Connect; real logos; no key step for Claude/ChatGPT) | **Built** (sign-in is faked in the preview) |
| `/sign-in` | stays live | Keep |
| `/builders` (Teams: "Book a managed pilot" on live pricing) | stays live | Keep. Note: v4 sent Teams to Calendly; v5 now matches live `/builders` |

## Docs articles (17, in live order)

| Live URL | Title | Leads to in v7 | Status |
|---|---|---|---|
| `/docs/set-up-in-two-minutes` | Set up Cognition in two minutes | `docs/set-up-in-two-minutes/` (same URL) | **Built** |
| `/docs/use-cognition-in-chatgpt-and-claude` | Use Cognition in ChatGPT and Claude | `docs/use-cognition-in-chatgpt-and-claude/` (same URL) | **Built** |
| `/docs/your-first-skill` | Your first skill: turn one fix into forever | `docs/your-first-skill/` (same URL) | **Built** |
| `/docs/the-mental-model` | The mental model: a judgment layer, not a memory store | `docs/the-mental-model/` (same URL) | **Built** |
| `/docs/plasticity-and-decay` | Plasticity and decay: why good skills rise and stale ones fade | `docs/plasticity-and-decay/` (same URL) | **Built** |
| `/docs/save-tokens` | How Cognition saves you tokens (with the math) | `docs/save-tokens/` (same URL) | **Built** |
| `/docs/persistent-context` | Stop re-explaining yourself: persistent project context | `docs/persistent-context/` (same URL) | **Built** |
| `/docs/get-unstuck-faster` | Get unstuck faster: decision trees, orchestration, and the stuck trigger | `docs/get-unstuck-faster/` (same URL) | **Built** |
| `/docs/call-cognition-from-your-own-code` | Call Cognition from your own code | `docs/call-cognition-from-your-own-code/` (same URL) | **Built** |
| `/docs/metrics-api` | Read your team's Cognition metrics | `docs/metrics-api/` (same URL) | **Built** |
| `/docs/build-skills-that-get-reused` | Build skills your team will actually reuse | `docs/build-skills-that-get-reused/` (same URL) | **Built** |
| `/docs/one-brain-every-agent` | One brain, every agent: extrapolating Cognition across hosts and teammates | `docs/one-brain-every-agent/` (same URL) | **Built** |
| `/docs/troubleshooting` | Troubleshooting: connection, stale tools, keys, and recall | `docs/troubleshooting/` (same URL) | **Built** |
| `/docs/trust-and-inspect` | Trust but verify: the ledger, stats, health, and privacy | `docs/trust-and-inspect/` (same URL) | **Built** |
| `/docs/enterprise-cloud-signup` | Sign up your team for Cognition enterprise cloud | `docs/enterprise-cloud-signup/` (same URL) | **Built** |
| `/docs/for-non-technical-teammates` | Cognition for non-technical teammates | `docs/for-non-technical-teammates/` (same URL) | **Built** |
| `/docs/roll-out-to-your-team` | Roll Cognition out to your team without the mess | `docs/roll-out-to-your-team/` (same URL) | **Built** |
| `/docs` command and tool reference (interactive) | Slash commands + ~70 tools | `docs/` shows the 11 slash commands; full reference still links to live | To do: needs a description for each command |

## Nav (live header: Use cases, Benchmarks, Science, Security, Pricing, Docs, Sign in, Get started)

| Live link | Leads to in v7 | Status |
|---|---|---|
| Logo "Cognition" → `/` | `index.html` | Built |
| Use cases → `/use-cases` | not in v7 nav | Open: ask Jack whether it stays |
| Benchmarks → `/benchmarks` | not in v7 nav | Open |
| Science → `/science` | `science.html` | **Built** |
| Security → `/security` | not in v7 nav | Open |
| Pricing → `/pricing` | `pricing.html` | **Built** |
| Docs → `/docs` | `docs/` | **Built** |
| Sign in → `/sign-in` | stays live | Keep |
| Get started → `/start?intent=personal` | stays live ("Start free") | Keep |

v5 nav on every page: Home, Pricing, Docs, Science + Sign in + Start free (mobile menu the same).

## Footer (live columns)

| Live link | Leads to in v7 | Status |
|---|---|---|
| Product: Overview `/cognition` | `index.html` (Home) | Built |
| Product: Get started `/start` | stays live | Keep |
| Product: Use cases, Compare, Team memory `/team-brain`, Ask your agent `/ask` | not in v7 footer | Open |
| Product: Pricing `/pricing` | `pricing.html` | **Built** |
| Evidence: Benchmarks, Security, Value `/value` | not in v7 footer | Open |
| Evidence: The science `/science` | `science.html` | **Built** |
| Developers: Install `/cognition/install` | stays the live installer (tool and OS picker), linked from Docs home, each article's side nav and the footer | Keep live |
| Developers: Docs `/docs` | `docs/` | **Built** |
| Developers: Claude Code `/developers/claude-code`, Agents & MCP `/developers/agents` | not in v7 | Open: belong in the Developer platform later |
| Developers: Managed pilot (Calendly) | stays live | Keep |
| Company: The Lab `/`, News, Careers, Privacy, Terms, Cookies | Privacy and Terms stay live; others not in v7 footer | Open |
| Docs-page footer extras: Compare, Benchmarks, Brand `/brand`, Support `/support/chat`, Creator program | not in v7 | Open |

## Notes
- The live setup article has **no image**; nothing was invented. The Science page carries the real figures (loaded from lamlab.ai/science/*.png).
- Live pages also show a "Cognition 1.7.6" news bar and a "Who is this for?" pop-up; left out of v5 (ask Jack).
- Two pricing FAQ answers kept from v4 are not stated on live pricing ("What happens when I hit 25 skills", "Who sees my team's lessons"): check with Jack before launch.
