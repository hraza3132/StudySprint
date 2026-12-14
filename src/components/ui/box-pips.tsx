const BOXES = [1, 2, 3, 4, 5] as const;

/** Leitner box 1–5 as five pips: filled up to the card's box. */
export function BoxPips({ box }: { box: number }) {
  return (
    <span
      role="img"
      aria-label={`Box ${box} of 5`}
      title={`Box ${box} of 5`}
      className="inline-flex shrink-0 items-center gap-1"
    >
      {BOXES.map((n) => (
        <span
          key={n}
          className={
            "size-2 rounded-full " +
            (n <= box ? "bg-accent" : "border border-accent/40")
          }
        />
      ))}
    </span>
  );
}
