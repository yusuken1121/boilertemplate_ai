import { describe, expect, it } from "vitest"
import {
  isEmailAllowed,
  isGoogleEmailAllowed,
  parseAllowedEmails,
} from "./allowed-accounts"

describe("parseAllowedEmails", () => {
  it("splits, trims, and lowercases a comma-separated list", () => {
    expect(parseAllowedEmails(" Ada@Example.COM, bob@example.com ")).toEqual([
      "ada@example.com",
      "bob@example.com",
    ])
  })

  it("drops empty entries and duplicates", () => {
    expect(parseAllowedEmails("a@example.com,, A@example.com,")).toEqual([
      "a@example.com",
    ])
  })

  it("returns an empty list for a blank string", () => {
    expect(parseAllowedEmails("  ")).toEqual([])
  })
})

describe("isEmailAllowed", () => {
  const allowed = parseAllowedEmails("ada@example.com")

  it("lets every address through when the list is empty", () => {
    expect(isEmailAllowed("anyone@example.com", [])).toBe(true)
  })

  it("accepts a listed address regardless of case", () => {
    expect(isEmailAllowed("Ada@Example.COM", allowed)).toBe(true)
  })

  it("rejects an address that is not on the list", () => {
    expect(isEmailAllowed("eve@example.com", allowed)).toBe(false)
  })

  it("rejects a missing address when the list is active", () => {
    expect(isEmailAllowed(null, allowed)).toBe(false)
  })
})

describe("isGoogleEmailAllowed", () => {
  it("refuses every Google account until the allowlist is filled", () => {
    expect(isGoogleEmailAllowed("ada@example.com", [])).toBe(false)
  })

  it("accepts a listed Google address", () => {
    expect(isGoogleEmailAllowed("ada@example.com", ["ada@example.com"])).toBe(
      true,
    )
  })
})
