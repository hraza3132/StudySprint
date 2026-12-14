import { describe, expect, it } from "vitest";
import { BOXES } from "@/lib/study";
import { boxBg } from "./box-colors";

// Guard: the colour list must cover exactly the box range (MIN_BOX..MAX_BOX).
describe("boxBg", () => {
  it("gives every box its own colour class", () => {
    const classes = BOXES.map(boxBg);
    expect(classes).toEqual(["bg-box-1", "bg-box-2", "bg-box-3", "bg-box-4", "bg-box-5"]);
  });

  it.each([0, 6])("throws for a box outside the range (%i)", (box) => {
    expect(() => boxBg(box)).toThrow(/box/i);
  });
});
