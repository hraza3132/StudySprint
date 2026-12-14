import { describe, expect, it } from "vitest";
import { cardCountLabel, readCardCount } from "./deck-summary";

describe("cardCountLabel", () => {
  it.each([
    [0, "0 cards"],
    [1, "1 card"],
    [2, "2 cards"],
    [37, "37 cards"],
  ])("labels %i as %s", (n, label) => {
    expect(cardCountLabel(n)).toBe(label);
  });
});

describe("readCardCount", () => {
  it("reads the count Supabase returns for cards(count)", () => {
    expect(readCardCount([{ count: 3 }])).toBe(3);
  });

  it("reads a zero count", () => {
    expect(readCardCount([{ count: 0 }])).toBe(0);
  });

  it("treats an empty list as zero cards", () => {
    expect(readCardCount([])).toBe(0);
  });

  it.each([
    ["null", null],
    ["an object", { count: 3 }],
    ["a non-number count", [{ count: "3" }]],
    ["a missing count", [{}]],
  ])("throws on an unexpected shape (%s)", (_label, raw) => {
    expect(() => readCardCount(raw)).toThrow(/card count/i);
  });
});
