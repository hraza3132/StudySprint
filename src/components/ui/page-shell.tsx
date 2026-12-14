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
    <main className="mx-auto flex w-full max-w-[40rem] flex-1 flex-col gap-10 px-5 py-10 sm:py-16">
      {back && (
        <Link
          href={back.href}
          className="-mb-6 self-start text-ink-muted underline-offset-4 hover:text-ink hover:underline"
        >
          ← {back.label}
        </Link>
      )}
      {children}
    </main>
  );
}
