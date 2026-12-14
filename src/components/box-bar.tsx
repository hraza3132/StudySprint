import { BOXES, MAX_BOX, MIN_BOX } from "@/lib/study";
import { boxCountLabel, boxCountsText } from "@/lib/deck-summary";
import { boxBg } from "@/components/ui/box-colors";

/**
 * Slim stacked bar: one segment per non-empty box, width proportional to its
 * card count, light (box 1) to dark (box 5). 2px paper gaps between segments,
 * 4px rounded outer ends. Each segment has a hover tooltip.
 */
export function BoxBar({ boxCounts }: { boxCounts: number[] }) {
  const total = boxCounts.reduce((a, b) => a + b, 0);
  if (total === 0) return null;

  return (
    <span
      role="img"
      aria-label={`Cards by box: ${boxCountsText(boxCounts)}`}
      className="flex h-2 w-full gap-[2px]"
    >
      {boxCounts.map((n, i) => {
        const box = i + MIN_BOX;
        return n === 0 ? null : (
          <span
            key={box}
            title={boxCountLabel(box, n)}
            style={{ flexGrow: n }}
            className={`${boxBg(box)} min-w-1 basis-0 first:rounded-l-[4px] last:rounded-r-[4px]`}
          />
        );
      })}
    </span>
  );
}

/** One key for every bar in a list: the box colours, labelled at the ends. */
export function BoxBarLegend() {
  return (
    <p className="flex items-center gap-2 text-sm text-ink-muted">
      <span>Box {MIN_BOX}</span>
      <span aria-hidden="true" className="flex gap-[2px]">
        {BOXES.map((box) => (
          <span key={box} className={`${boxBg(box)} h-2 w-5 first:rounded-l-[4px] last:rounded-r-[4px]`} />
        ))}
      </span>
      <span>Box {MAX_BOX}</span>
      <span className="sr-only">: lighter is newer to you, darker is well learned</span>
    </p>
  );
}
