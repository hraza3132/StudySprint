"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/button";
import { cardCountLabel } from "@/lib/deck-summary";
import { deckPath } from "@/lib/paths";

/** End of a session. Takes focus so it is announced. Ticket 06 adds misses. */
export function SessionSummary({ deckId, studied }: { deckId: string; studied: number }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section className="flex flex-1 flex-col justify-center gap-6">
      <div className="flex flex-col gap-2">
        <h1 ref={headingRef} tabIndex={-1} className="text-4xl font-bold tracking-tight outline-none">
          Session complete
        </h1>
        <p className="text-lg text-ink-muted">
          You went through {cardCountLabel(studied)}. Their new boxes are saved.
        </p>
      </div>
      <Link href={deckPath(deckId)} className={buttonClass("primary", "self-start")}>
        Back to deck
      </Link>
    </section>
  );
}
