import { describe, expect, it } from "vitest";
import { validateDeck } from "./validation";

describe("validateDeck", () => {
  it("accepts a name and returns it trimmed", () => {
    expect(validateDeck({ name: "  Spanish verbs  " })).toEqual({
      ok: true,
      value: { name: "Spanish verbs" },
    });
  });

  it.each([
    ["missing", {}],
    ["not a string", { name: 42 }],
    ["empty", { name: "" }],
    ["whitespace-only", { name: "   \t\n " }],
  ])("rejects a %s name", (_label, input) => {
    expect(validateDeck(input)).toEqual({
      ok: false,
      errors: { name: "Deck name is required." },
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);
    expect(validateDeck({ name })).toEqual({ ok: true, value: { name } });
  });

  it("rejects a name of 101 characters", () => {
    expect(validateDeck({ name: "a".repeat(101) })).toEqual({
      ok: false,
      errors: { name: "Deck name must be 100 characters or fewer." },
    });
  });

  it("measures the length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeck({ name: `   ${name}   ` })).toEqual({
      ok: true,
      value: { name },
    });
  });
});
