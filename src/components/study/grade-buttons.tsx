import type { Ref } from "react";
import { Button } from "@/components/ui/button";

type GradeButtonsProps = {
  disabled: boolean;
  onGrade: (correct: boolean) => void;
  /** The answer text; read out when this group takes focus after the flip. */
  answerId: string;
  ref?: Ref<HTMLDivElement>;
};

/**
 * "Missed it" / "Got it", side by side and full width so both sit under the
 * thumb on a phone. The group takes focus after the card turns over.
 */
export function GradeButtons({ disabled, onGrade, answerId, ref }: GradeButtonsProps) {
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-label="How did you do?"
      aria-describedby={answerId}
      className="grid grid-cols-2 gap-3 rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
    >
      <Button variant="secondary" disabled={disabled} onClick={() => onGrade(false)}>
        Missed it
      </Button>
      <Button variant="primary" disabled={disabled} onClick={() => onGrade(true)}>
        Got it
      </Button>
    </div>
  );
}
