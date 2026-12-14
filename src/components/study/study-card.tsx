type StudyCardProps = {
  front: string;
  back: string;
  revealed: boolean;
  onReveal: () => void;
  /** id of the answer text, so the grade buttons can point screen readers at it. */
  answerId: string;
};

const face =
  "flip-face index-card index-card-ruled flex min-h-72 flex-col px-6 py-5 sm:min-h-80 sm:px-10";

/**
 * A large index card. The front is a button (tap to turn it over); the back
 * shows the question small at the top and the answer large below the rule.
 * Whichever face is turned away is `inert`: not focusable, clickable or read.
 */
export function StudyCard({ front, back, revealed, onReveal, answerId }: StudyCardProps) {
  return (
    <div className="flip-scene w-full">
      <div className="flip-card" data-revealed={revealed}>
        <button
          type="button"
          onClick={onReveal}
          inert={revealed}
          className={`${face} flip-face-front cursor-pointer`}
        >
          <span className="flex flex-1 items-center justify-center py-6 text-center text-3xl font-bold wrap-anywhere sm:text-4xl">
            {front}
          </span>
          <span className="text-center text-sm text-ink-muted">Tap the card to see the answer</span>
        </button>

        <div className={`${face} flip-face-back`} inert={!revealed}>
          <p className="border-b border-accent/35 pb-2 text-ink-muted wrap-anywhere">{front}</p>
          <p
            id={answerId}
            className="flex flex-1 items-center justify-center py-6 text-center text-3xl font-bold wrap-anywhere sm:text-4xl"
          >
            {back}
          </p>
        </div>
      </div>
    </div>
  );
}
