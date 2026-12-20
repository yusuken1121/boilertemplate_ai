import { optionalEnv } from "@/lib/env"
import { parseAllowedEmails } from "./domain/allowed-accounts"

/** True when both Google OAuth credentials are present. */
export function isGoogleSignInConfigured(): boolean {
  return (
    optionalEnv("AUTH_GOOGLE_ID", "") !== "" &&
    optionalEnv("AUTH_GOOGLE_SECRET", "") !== ""
  )
}

/** True when both GitHub OAuth credentials are present. */
export function isGitHubSignInConfigured(): boolean {
  return (
    optionalEnv("AUTH_GITHUB_ID", "") !== "" &&
    optionalEnv("AUTH_GITHUB_SECRET", "") !== ""
  )
}

export function allowedEmailsFromEnv(): readonly string[] {
  return parseAllowedEmails(optionalEnv("AUTH_ALLOWED_EMAILS", ""))
}
