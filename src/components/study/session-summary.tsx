"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/button";
import { cardCountLabel } from "@/lib/deck-summary";
import { deckPath } from "@/lib/paths";
import { missCountLabel, sessionNote } from "@/lib/study";

/** End of a session: cards studied and total misses. Takes focus so it is announced. */
export function SessionSummary({
  deckId,
  studied,
  misses,
  skipped,
}: {
  deckId: string;
  studied: number;
  misses: number;
  skipped: number;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section className="flex flex-1 flex-col justify-center gap-6">
      <div className="flex flex-col gap-2">
        <h1 ref={headingRef} tabIndex={-1} className="text-4xl font-bold tracking-tight outline-none">
          Session complete
        </h1>
        <p className="text-lg">
          You studied {cardCountLabel(studied)} with {missCountLabel(misses)}.
        </p>
        <p className="text-ink-muted">{sessionNote(skipped)}</p>
      </div>
      <Link href={deckPath(deckId)} className={buttonClass("primary", "self-start")}>
        Back to deck
      </Link>
    </section>
  );
}
