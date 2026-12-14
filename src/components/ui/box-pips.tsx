// The Leitner box count moves to the study logic module in ticket 05.
const BOXES = [1, 2, 3, 4, 5] as const;

/** Leitner box as visible text ("Box 2") plus five pips filled up to it. */
export function BoxPips({ box }: { box: number }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 pt-1 text-sm text-ink-muted">
      <span>Box {box}</span>
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        {BOXES.map((n) => (
          <span
            key={n}
            className={
              "size-2 rounded-full " +
              (n <= box ? "bg-accent" : "border border-accent/70")
            }
          />
        ))}
      </span>
    </span>
  );
}
