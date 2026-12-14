import { describe, expect, it } from "vitest";
import { nextBox, sortQueue } from "./study";

const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct answer from box %i to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct answer in box 5, the top box", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("sends a wrong answer from box %i back to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("sortQueue", () => {
  it("puts cards in lower boxes first", () => {
    const cards = [
      card("c", 3, "2026-01-01T00:00:00Z"),
      card("a", 1, "2026-01-03T00:00:00Z"),
      card("e", 5, "2026-01-02T00:00:00Z"),
      card("b", 2, "2026-01-04T00:00:00Z"),
    ];
    expect(sortQueue(cards).map((c) => c.id)).toEqual(["a", "b", "c", "e"]);
  });

  it("orders cards in the same box oldest first", () => {
    const cards = [
      card("new", 2, "2026-03-01T10:00:00Z"),
      card("mid", 2, "2026-02-01T10:00:00Z"),
      card("box1", 1, "2026-04-01T10:00:00Z"),
      card("old", 2, "2026-01-01T10:00:00Z"),
    ];
    expect(sortQueue(cards).map((c) => c.id)).toEqual(["box1", "old", "mid", "new"]);
  });

  it("compares times, not text, when offsets differ", () => {
    // 09:00+02:00 is 07:00Z, so it is older than 08:00Z.
    const cards = [
      card("later", 1, "2026-01-01T08:00:00Z"),
      card("earlier", 1, "2026-01-01T09:00:00+02:00"),
    ];
    expect(sortQueue(cards).map((c) => c.id)).toEqual(["earlier", "later"]);
  });

  it("leaves the input array unchanged", () => {
    const cards = [card("b", 2, "2026-01-01T00:00:00Z"), card("a", 1, "2026-01-01T00:00:00Z")];
    sortQueue(cards);
    expect(cards.map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("returns an empty queue for an empty deck", () => {
    expect(sortQueue([])).toEqual([]);
  });
});
