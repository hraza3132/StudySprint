import type { Card } from "@/lib/data/cards";
import { BoxPips } from "@/components/ui/box-pips";

/** One card on the deck page, drawn as a small index card. */
export function CardRow({ card }: { card: Card }) {
  return (
    <li className="index-card flex flex-col gap-2 px-4 py-3">
      {/* The header rule sits under the question, however many lines it wraps to. */}
      <div className="flex items-start justify-between gap-4 border-b border-accent/35 pb-2">
        <span className="min-w-0 text-lg font-semibold wrap-anywhere">{card.front}</span>
        <BoxPips box={card.box} />
      </div>
      <p className="min-w-0 text-ink-muted wrap-anywhere">{card.back}</p>
    </li>
  );
}
