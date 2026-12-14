import type { ReactNode } from "react";
import { BackLink } from "./back-link";

/** Single readable column; optional back link above the content. */
export function PageShell({
  back,
  children,
}: {
  back?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-[40rem] flex-1 flex-col gap-4 px-5 py-8 sm:py-14">
      {back && <BackLink href={back.href} label={back.label} />}
      <div className="flex flex-col gap-10">{children}</div>
    </main>
  );
}
