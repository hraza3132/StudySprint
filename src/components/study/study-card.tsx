import { BoxPips } from "@/components/ui/box-pips";

type StudyCardProps = {
  front: string;
  back: string;
  box: number;
  revealed: boolean;
  onReveal: () => void;
};

const face =
  "flip-face index-card index-card-ruled flex min-h-72 flex-col px-6 py-5 sm:min-h-80 sm:px-10";

/**
 * A large index card. The front is a button (tap to turn it over); the back
 * shows the question small at the top and the answer large below the rule.
 * Whichever face is turned away is `inert`, so it can't be focused or read.
 */
export function StudyCard({ front, back, box, revealed, onReveal }: StudyCardProps) {
  return (
    <div className="flip-scene w-full">
      <div className="flip-card" data-revealed={revealed}>
        <button
          type="button"
          onClick={onReveal}
          inert={revealed}
          aria-label={`${front}. Show answer`}
          className={`${face} flip-face-front cursor-pointer text-left`}
        >
          <span className="flex justify-end">
            <BoxPips box={box} />
          </span>
          <span className="flex flex-1 items-center justify-center py-6 text-center text-3xl font-bold wrap-anywhere sm:text-4xl">
            {front}
          </span>
          <span className="text-center text-sm text-ink-muted">Tap the card to see the answer</span>
        </button>

        <div className={`${face} flip-face-back`} inert={!revealed} aria-hidden={!revealed}>
          <p className="border-b border-accent/35 pb-2 text-ink-muted wrap-anywhere">{front}</p>
          <p className="flex flex-1 items-center justify-center py-6 text-center text-3xl font-bold wrap-anywhere sm:text-4xl">
            {back}
          </p>
        </div>
      </div>
    </div>
  );
}
