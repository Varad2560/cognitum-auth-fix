// setup-return.ts
// Keeps a user on the setup flow when they sign in or create an account mid-setup.
//
// Bug (Jack's screen recording, 2026-12-11): a user on /start taps
// "Continue with Google" or "Create account", signs in, and lands on the
// dashboard ("Setup is not complete"), the "Who is this for?" picker or the
// clinical home page. They never get back to setup.
//
// Fix: remember the exact setup URL before leaving for Clerk, tell Clerk to
// come back to it, and skip the "Who is this for?" picker while setup is open.
//
// Copy this file to src/lib/setup-return.ts in the lamlab.ai app.
// See RETURN-TO-SETUP.md for where each function is called.

const KEY = "lamlab:setup-return";
const SETUP_PATH = "/start";

/** Only same-site paths that start with /start are allowed (no open redirects). */
function isSetupPath(path: string | null | undefined): path is string {
  if (!path || !path.startsWith("/") || path.startsWith("//")) return false;
  return path === SETUP_PATH || path.startsWith(SETUP_PATH + "?") || path.startsWith(SETUP_PATH + "/");
}

/**
 * Call on /start, just before sending the user to Clerk.
 * `step` is the step they should see after signing in, e.g. "connect".
 * Returns the URL to give Clerk as the redirect target.
 */
export function rememberSetup(step: string): string {
  const url = new URL(window.location.href);
  url.searchParams.set("step", step);
  url.searchParams.set("resumed", "1");
  const path = url.pathname + url.search;
  try {
    sessionStorage.setItem(KEY, path);
  } catch {
    /* private mode: the URL alone still works */
  }
  return path;
}

/** The setup URL to return to, if the user left setup to sign in. */
export function pendingSetup(): string | null {
  try {
    const path = sessionStorage.getItem(KEY);
    return isSetupPath(path) ? path : null;
  } catch {
    return null;
  }
}

/** Call once setup is finished (or the user closes it on purpose). */
export function clearSetup(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
}

/**
 * Use as Clerk's redirect target. Falls back to /start, never to the
 * dashboard or the home page, when the user came from setup.
 */
export function afterAuthUrl(defaultUrl: string): string {
  return pendingSetup() ?? defaultUrl;
}

/** True while a setup is in progress: hide the "Who is this for?" picker. */
export function inSetup(): boolean {
  return pendingSetup() !== null;
}
