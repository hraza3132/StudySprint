import { describe, expect, it } from "vitest";
import { validateCard, validateDeck } from "./validation";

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

  it("measures the length after trimming", () => {
    const text = "x".repeat(200);
    expect(validateCard({ front: ` ${text} `, back: `\n${text}\n` })).toEqual({
      ok: true,
      value: { front: text, back: text },
    });
  });
});
