import { describe, expect, it } from "vitest";
import { BOXES, countByBox, dropCard, sessionNote, toQueueCard, missCountLabel, nextBox, nextQueue, sortQueue } from "./study";

describe("sessionNote", () => {
  it("says every card is saved when none were skipped", () => {
    expect(sessionNote(0)).toBe("Every card is now answered correctly, and its box is saved.");
  });

  it("owns up to cards deleted mid-session", () => {
    expect(sessionNote(1)).toBe(
      "1 card was deleted during the session and skipped. Every other card is answered correctly, and its box is saved.",
    );
    expect(sessionNote(3)).toBe(
      "3 cards were deleted during the session and skipped. Every other card is answered correctly, and its box is saved.",
    );
  });
});

describe("toQueueCard", () => {
  it("keeps only what the browser needs to show a card", () => {
    const card = {
      id: "c1",
      deck_id: "d1",
      front: "Hola",
      back: "Hello",
      box: 3,
      created_at: "2026-01-01T00:00:00Z",
    };
    expect(toQueueCard(card)).toEqual({ id: "c1", front: "Hola", back: "Hello" });
  });
});

describe("BOXES", () => {
  it("lists the Leitner boxes in order", () => {
    expect(BOXES).toEqual([1, 2, 3, 4, 5]);
  });
});

describe("countByBox", () => {
  it("counts zero cards in every box for an empty deck", () => {
    expect(countByBox([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("counts how many cards sit in each box, box 1 first", () => {
    expect(countByBox([1, 2, 1, 4, 1, 2, 5])).toEqual([3, 2, 0, 1, 1]);
  });

  it.each([0, 6, 2.5, -1, NaN])("throws on a box outside 1–5 (%s)", (box) => {
    expect(() => countByBox([1, box])).toThrow(/box/i);
  });
});

describe("missCountLabel", () => {
  it.each([
    [0, "no misses"],
    [1, "1 miss"],
    [2, "2 misses"],
    [12, "12 misses"],
  ])("labels %i as %s", (n, label) => {
    expect(missCountLabel(n)).toBe(label);
  });
});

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

describe("nextQueue", () => {
  const ids = (queue: { id: string }[]) => queue.map((c) => c.id);
  const q = (...names: string[]) => names.map((id) => ({ id }));

  it("removes a card answered correctly", () => {
    expect(ids(nextQueue(q("a", "b", "c"), "a", true))).toEqual(["b", "c"]);
  });

  it("moves a missed card to the end, keeping the others in order", () => {
    expect(ids(nextQueue(q("a", "b", "c"), "a", false))).toEqual(["b", "c", "a"]);
  });

  it("empties once every card has been answered correctly", () => {
    let queue = q("a", "b");
    queue = nextQueue(queue, "a", true);
    queue = nextQueue(queue, "b", true);
    expect(queue).toEqual([]);
  });

  it("keeps bringing back a card missed several times until it is answered correctly", () => {
    // Always answer the card at the front, as the study page does.
    const answers: [string, boolean][] = [
      ["a", false], // a missed -> b, a
      ["b", true], //  b right  -> a
      ["a", false], // a missed again, only card left -> a
      ["a", false], // and again -> a
      ["a", true], //  finally right -> empty
    ];
    let queue = q("a", "b");
    const seen: string[] = [];
    for (const [id, correct] of answers) {
      expect(queue[0].id).toBe(id);
      seen.push(id);
      queue = nextQueue(queue, id, correct);
    }
    expect(seen).toEqual(["a", "b", "a", "a", "a"]);
    expect(queue).toEqual([]);
  });

  it("leaves the input queue unchanged", () => {
    const queue = q("a", "b");
    nextQueue(queue, "a", false);
    expect(ids(queue)).toEqual(["a", "b"]);
  });

  it("returns the queue unchanged for a card that isn't in it", () => {
    expect(ids(nextQueue(q("a", "b"), "zzz", false))).toEqual(["a", "b"]);
    expect(ids(nextQueue(q("a", "b"), "zzz", true))).toEqual(["a", "b"]);
  });
});

describe("dropCard", () => {
  const q = (...names: string[]) => names.map((id) => ({ id }));

  it("removes a card that no longer exists, keeping the rest in order", () => {
    expect(dropCard(q("a", "b", "c"), "b").map((c) => c.id)).toEqual(["a", "c"]);
  });

  it("leaves the input queue unchanged", () => {
    const queue = q("a", "b");
    dropCard(queue, "a");
    expect(queue.map((c) => c.id)).toEqual(["a", "b"]);
  });
});
