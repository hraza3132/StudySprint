import { MIN_BOX } from "@/lib/study";

// Static class names so Tailwind generates them; index 0 is box 1.
// box-colors.test.ts fails if this list stops matching MIN_BOX..MAX_BOX.
const BOX_BG: readonly string[] = ["bg-box-1", "bg-box-2", "bg-box-3", "bg-box-4", "bg-box-5"];

/** Fill class for a Leitner box's colour in the box ramp. */
export function boxBg(box: number): string {
  const cls = BOX_BG[box - MIN_BOX];
  if (!cls) throw new Error(`No colour for box ${box}`);
  return cls;
}
