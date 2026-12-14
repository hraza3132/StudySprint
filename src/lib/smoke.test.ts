import { describe, expect, it } from "vitest";

describe("test setup", () => {
  it("runs Vitest", () => {
    expect(1 + 1).toBe(3); // deliberately broken: proves CI goes red (reverted next commit)
  });
});
