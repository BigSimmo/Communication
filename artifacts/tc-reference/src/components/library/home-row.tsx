import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

/** One compact row inside the Library home's next-steps card. */
export function HomeRow({
  href,
  testId,
  icon,
  eyebrow,
  title,
  children,
}: {
  href: string;
  testId: string;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  /** Extra line under the title, e.g. a progress bar. */
  children?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className="flex w-full min-w-0 min-h-[52px] items-center gap-3 px-3.5 py-2 text-left transition-colors hover:bg-[var(--surface-card-hover)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[color:var(--brand)]"
    >
      <span
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: "color-mix(in srgb, var(--brand) 12%, transparent)",
          color: "var(--brand-text)",
        }}
        aria-hidden="true"
      >
        {icon}
      </span>
      <span className="flex-1 min-w-0">
        <span
          className="block text-[0.8125rem] font-semibold leading-4"
          style={{ color: "var(--fg-55)" }}
        >
          {eyebrow}
        </span>
        <span
          className="block text-[0.875rem] font-semibold leading-snug truncate"
          style={{ color: "var(--fg-90)" }}
        >
          {title}
        </span>
        {children}
      </span>
      <ChevronRight
        className="w-4 h-4 flex-shrink-0"
        style={{ color: "var(--fg-55)" }}
        aria-hidden="true"
      />
    </Link>
  );
}
