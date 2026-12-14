import { MIN_BOX } from "@/lib/study";

// Static class names so Tailwind generates them; index 0 is box 1.
const BOX_BG = ["bg-box-1", "bg-box-2", "bg-box-3", "bg-box-4", "bg-box-5"] as const;

/** Fill class for a Leitner box's colour in the box ramp. */
export function boxBg(box: number): string {
  return BOX_BG[box - MIN_BOX];
}
