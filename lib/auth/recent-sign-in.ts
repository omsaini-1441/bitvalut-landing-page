export const RECENT_SIGN_IN_MS = 10 * 60 * 1000;

export function hasRecentSignIn(
  lastSignInAt: string | null | undefined,
  now = Date.now(),
) {
  if (!lastSignInAt) return false;
  const signedInAt = Date.parse(lastSignInAt);
  if (!Number.isFinite(signedInAt)) return false;
  const age = now - signedInAt;
  return age >= -60_000 && age <= RECENT_SIGN_IN_MS;
}

export const recentSignInMessage =
  "For safety, sign out and sign in again, then retry. Saving, revealing, and deleting a recovery key stays available for 10 minutes after sign-in.";
