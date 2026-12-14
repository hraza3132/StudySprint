import type { Card } from "@/lib/data/cards";
import { BoxPips } from "@/components/ui/box-pips";

/** One card on the deck page, drawn as a small index card. */
export function CardRow({ card }: { card: Card }) {
  return (
    <li className="index-card flex flex-col gap-3 px-4 pt-2 pb-4">
      <div className="flex min-h-7 items-center justify-between gap-4">
        <span className="text-lg font-semibold break-words">{card.front}</span>
        <BoxPips box={card.box} />
      </div>
      <p className="break-words text-ink-muted">{card.back}</p>
    </li>
  );
}
