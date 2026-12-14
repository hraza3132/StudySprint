import Link from "next/link";
import type { ReactNode } from "react";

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
      {back && (
        <Link
          href={back.href}
          className="inline-flex min-h-11 items-center self-start text-ink-muted underline-offset-4 hover:text-ink hover:underline"
        >
          ← {back.label}
        </Link>
      )}
      <div className="flex flex-col gap-10">{children}</div>
    </main>
  );
}
