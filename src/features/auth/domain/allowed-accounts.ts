/**
 * Who may use the app when an allowlist is configured.
 *
 * An empty list means "no restriction" so a fresh clone still signs in with
 * the seeded account. Google sign-in is the exception: it refuses everyone
 * until the list is filled, because a Google button with no allowlist would
 * admit any Google account.
 */

export function parseAllowedEmails(raw: string): readonly string[] {
  const seen = new Set<string>()

  for (const part of raw.split(",")) {
    const email = part.trim().toLowerCase()
    if (email !== "") seen.add(email)
  }

  return [...seen]
}

export function isAllowlistActive(allowed: readonly string[]): boolean {
  return allowed.length > 0
}

export function isEmailAllowed(
  email: string | null | undefined,
  allowed: readonly string[],
): boolean {
  if (!isAllowlistActive(allowed)) return true
  if (email === null || email === undefined) return false

  return allowed.includes(email.trim().toLowerCase())
}

/** Google admits nobody until at least one address is on the list. */
export function isGoogleEmailAllowed(
  email: string | null | undefined,
  allowed: readonly string[],
): boolean {
  return isAllowlistActive(allowed) && isEmailAllowed(email, allowed)
}
