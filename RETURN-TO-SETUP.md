# Fix: keep users on setup after they sign in

## The bug
Reported by Jack on 2026-12-11, with a screen recording.

1. A user on `lamlab.ai/start` taps **Continue with Google** or **Create account**.
2. They sign in. Then they see "Finishing Google sign-in…".
3. They land on the **dashboard** ("Paused at Account. Setup is not complete."), or on the **"Who is this for?"** picker, which sends them to the clinical page.
4. They never get back to setup, so we lose them.

## The fix
| Step | What happens |
|---|---|
| Before leaving for Clerk | Save the setup URL and the next step (`rememberSetup`) |
| Clerk sign-up / sign-in | Clerk is told to come back to that URL (`forceRedirectUrl`) |
| Back on `/start` | Open the saved step and carry on, without a "Resume setup" screen |
| While setup is open | Hide the "Who is this for?" picker (`inSetup`) |
| When setup is finished | Clear the saved URL (`clearSetup`) |

## 1. Add the helper
Copy `setup-return.ts` to `src/lib/setup-return.ts`.

## 2. On the `/start` account step
Pass the return URL to the Clerk buttons (Google, Create account, Sign in):

```tsx
import { rememberSetup } from "@/lib/setup-return";

const back = rememberSetup("connect"); // the step after Account

<SignUpButton mode="redirect" forceRedirectUrl={back} signInForceRedirectUrl={back}>
  Create account
</SignUpButton>
<SignInButton mode="redirect" forceRedirectUrl={back} signUpForceRedirectUrl={back}>
  Sign in
</SignInButton>
```

If Google is a custom button using `signUp.authenticateWithRedirect`, pass `redirectUrlComplete: back`.

## 3. On the sign-in and sign-up pages
In `src/components/auth/AuthPageFrame.tsx` (or wherever `<SignIn />` and `<SignUp />` render):

```tsx
import { afterAuthUrl } from "@/lib/setup-return";

<SignIn forceRedirectUrl={afterAuthUrl("/cognition/dashboard")} />
<SignUp forceRedirectUrl={afterAuthUrl("/cognition/dashboard")} />
```

People who did not come from setup still go to the dashboard, as today.

## 4. On `/start` after returning
Read `?step=` and open that step. When `resumed=1` and the user is signed in, skip the Account step and show the next one.

## 5. Hide the "Who is this for?" picker during setup
Where the picker opens:

```tsx
import { inSetup } from "@/lib/setup-return";
if (inSetup()) return null;
```

## 6. Clerk dashboard check
Paths → make sure no **"after sign-up URL"** set there overrides the code. Leave the defaults blank, or set them to `/start`.

## 7. Test (fresh browser profile, phone size)
1. `/start` → Continue with Google → finish sign-in → lands back on setup at the next step.
2. Same with Create account (email code).
3. Same with Sign in for an existing user.
4. The "Who is this for?" picker does not appear at any point in 1–3.
5. Sign in from the normal `/sign-in` page (not from setup) → still lands on the dashboard.

## Notes
- These are drop-in snippets. The exact file names in the app may differ; the names above come from the earlier fix (`AuthPageFrame.tsx`).
- Only `/start` paths are allowed as return targets, so this cannot be used to redirect to another site.
