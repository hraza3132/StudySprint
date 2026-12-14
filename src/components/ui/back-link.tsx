import Link from "next/link";

/** "← Label" link with a 44px tap target; long labels are truncated. */
export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 min-w-0 items-center self-start text-ink-muted underline-offset-4 hover:text-ink hover:underline"
    >
      <span className="truncate">← {label}</span>
    </Link>
  );
}
