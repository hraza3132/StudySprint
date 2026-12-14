import { describe, expect, it } from "vitest";
import { isUuid, validateCard, validateDeck } from "./validation";

describe("isUuid", () => {
  it.each([
    "6f1c2a3b-4d5e-4f60-8a9b-0c1d2e3f4a5b",
    "6F1C2A3B-4D5E-4F60-8A9B-0C1D2E3F4A5B",
    "00000000-0000-0000-0000-000000000000",
  ])("accepts %s", (id) => {
    expect(isUuid(id)).toBe(true);
  });

  it.each([
    ["a short string", "abc"],
    ["an empty string", ""],
    ["a missing dash", "6f1c2a3b4d5e-4f60-8a9b-0c1d2e3f4a5b"],
    ["a non-hex character", "6f1c2a3b-4d5e-4f60-8a9b-0c1d2e3f4a5z"],
    ["surrounding text", " 6f1c2a3b-4d5e-4f60-8a9b-0c1d2e3f4a5b"],
    ["a non-string", 42],
  ])("rejects %s", (_label, id) => {
    expect(isUuid(id)).toBe(false);
  });
});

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

  it("counts an emoji as one character in a deck name", () => {
    const name = "📚".repeat(100);
    expect(validateDeck({ name })).toEqual({ ok: true, value: { name } });
  });

  it("measures the length after trimming", () => {
    const name = "a".repeat(100);
    expect(validateDeck({ name: `   ${name}   ` })).toEqual({
      ok: true,
      value: { name },
    });
  });
});

describe("validateCard", () => {
  it("accepts a front and back and returns them trimmed", () => {
    expect(validateCard({ front: "  hola ", back: "\thello\n" })).toEqual({
      ok: true,
      value: { front: "hola", back: "hello" },
    });
  });

  it.each([
    ["missing", undefined],
    ["not a string", 7],
    ["empty", ""],
    ["whitespace-only", "  \n "],
  ])("rejects a %s front", (_label, front) => {
    expect(validateCard({ front, back: "hello" })).toEqual({
      ok: false,
      errors: { front: "Front is required." },
    });
  });

  it.each([
    ["missing", undefined],
    ["not a string", null],
    ["empty", ""],
    ["whitespace-only", "\t"],
  ])("rejects a %s back", (_label, back) => {
    expect(validateCard({ front: "hola", back })).toEqual({
      ok: false,
      errors: { back: "Back is required." },
    });
  });

  it("reports both fields when both are invalid", () => {
    expect(validateCard({ front: " ", back: "" })).toEqual({
      ok: false,
      errors: { front: "Front is required.", back: "Back is required." },
    });
  });

  it("accepts a front and back of exactly 200 characters", () => {
    const text = "x".repeat(200);
    expect(validateCard({ front: text, back: text })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });

  it("rejects a front of 201 characters", () => {
    expect(validateCard({ front: "x".repeat(201), back: "ok" })).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer." },
    });
  });

  it("rejects a back of 201 characters", () => {
    expect(validateCard({ front: "ok", back: "x".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer." },
    });
  });

  it("counts an emoji as one character, like the database does", () => {
    const text = "🙂".repeat(200); // 200 characters, 400 UTF-16 units
    expect(validateCard({ front: text, back: "ok" })).toEqual({
      ok: true,
      value: { front: text, back: "ok" },
    });
    expect(validateCard({ front: "ok", back: "🙂".repeat(201) })).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer." },
    });
  });

  it("measures the length after trimming", () => {
    const text = "x".repeat(200);
    expect(validateCard({ front: ` ${text} `, back: `\n${text}\n` })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });
});
