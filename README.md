# Cognitum site + sign-in fix

This repo holds the full Cognitum design preview (same files as `Varad2560/cognitum-site`, main) plus the fix for the sign-in bug, so everything is in one place.

## What's here
| Path | What it is |
|---|---|
| `signup.html` + `auth.css` + `auth.js` | The Cognitum sign-in / sign-up design (source of truth for the look) |
| `start.html` | New setup flow (pick your AI, one path) |
| `index.html`, `pricing.html`, `science.html`, `docs/` | Public site pages |
| `clerk-appearance.ts` | Drop-in `authPageAppearance` that applies this design to the live Clerk sign-in |
| `preview.html` | Mock of the Clerk sign-in + email-code steps with that theme |
| `URL-MAP.md` | Which file maps to which live lamlab.ai URL |

Run locally: `python -m http.server 8000`, then open http://localhost:8000.

---

## Return-to-setup fix

Keeps users on setup after Google sign-in or Create account (Jack's report, 2026-12-11). See `RETURN-TO-SETUP.md` and `setup-return.ts`.

---

## Sign-in fix

Fixes the bug Jo reported on 2026-12-11: lamlab.ai/sign-in (Clerk) still shows the old white branding and the old product name.

The design already exists: the Cognitum sign-up screen in `Varad2560/cognitum-site` (`signup.html`, `auth.css`). This repo holds what is needed to apply it to the live Clerk sign-in.

## 1. Clerk dashboard (fixes the Google and email-code steps)
Customization → Branding / Application:
- **Application name:** `Cognitum`
- **Logo:** `assets/cognitum-mark.png`
- **Theme:** dark. Primary colour `#f3e9de`, background `#1b161b`.

These steps (Continue with Google, email code, emails) read the name and logo from the dashboard, so the code change alone will not fix them.

## 2. Code (fixes the sign-in page itself)
In `src/components/auth/AuthPageFrame.tsx`, replace the light `authPageAppearance` with the one in `clerk-appearance.ts`, and set the page background to `#0f0c0f`. Copy `assets/cognitum-mark.png` to `/public`.

## 3. Check
Fresh browser profile → lamlab.ai/sign-in → Continue with Google, then the email-code path. Both should show "Cognitum", the new mark and the dark theme.

## Tokens (from auth.css / landing.css)
| Use | Value |
|---|---|
| Page background | `#0f0c0f` |
| Card | `#1b161b`, border `#2e262d`, radius 24px |
| Heading text (cream) | `#f3e9de` |
| Body text | `#a99aa3` |
| Primary button | `#f3e9de` bg, `#201820` text, pill |
| Secondary button | `#1b171d` bg, `#60515d` border, white text |
| Input | `#171419` bg, `#60515d` border, radius 14px |
| Link / focus | `#e8c1d8` |
| Font | Geist |
