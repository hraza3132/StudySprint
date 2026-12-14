import { MIN_BOX } from "@/lib/study";
import { boxBg } from "@/components/ui/box-colors";

/**
 * How many of a deck's cards sit in each box, as five labelled counts.
 * The colour chip above each label matches the deck's bar on the home page.
 */
export function BoxBreakdown({ boxCounts }: { boxCounts: number[] }) {
  return (
    <dl
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${boxCounts.length}, minmax(0, 1fr))` }}
    >
      {boxCounts.map((n, i) => {
        const box = i + MIN_BOX;
        return (
          <div
            key={box}
            className="flex flex-col gap-1 rounded-md border border-ink/10 bg-card px-2 py-2 sm:px-3"
          >
            <dt className="flex flex-col gap-1.5 text-sm text-ink-muted">
              <span aria-hidden="true" className={`${boxBg(box)} h-1.5 rounded-[4px]`} />
              Box {box}
            </dt>
            <dd className="text-2xl font-bold tabular-nums">{n}</dd>
          </div>
        );
      })}
    </dl>
  );
}
