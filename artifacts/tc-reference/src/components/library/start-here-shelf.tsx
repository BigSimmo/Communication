import { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, LifeBuoy, Route, X } from "lucide-react";
import { CORE_CARD_IDS } from "@/lib/data";
import { buttonClass } from "@/components/ui/button";
import { HomeRow } from "@/components/library/home-row";
import {
  dismissWelcome,
  isWelcomeDismissed,
  readStartOpened,
} from "@/lib/start-path";
import { readRecentCards } from "@/lib/recent-cards";

const TOTAL = CORE_CARD_IDS.length;

/**
 * First part of the Library's next-steps card: a first-run welcome (until
 * dismissed or a card has been opened), then the Start here path row with its
 * progress.
 */
export function StartHereShelf() {
  // Read once per visit; the Library remounts on every return to it.
  const [opened] = useState(() => readStartOpened().length);
  const [welcome, setWelcome] = useState(
    () => !isWelcomeDismissed() && readRecentCards().length === 0,
  );
  const close = () => {
    dismissWelcome();
    setWelcome(false);
  };

  if (welcome) {
    return (
      <section
        aria-labelledby="library-welcome-title"
        data-testid="library-welcome"
        className="relative px-3.5 py-3"
      >
        <h2
          id="library-welcome-title"
          className="pr-9 text-[1rem] font-bold leading-snug"
          style={{ color: "var(--fg-90)" }}
        >
          Say it better, one technique at a time
        </h2>
        <p
          className="mt-1 text-[0.8125rem] leading-[1.45]"
          style={{ color: "var(--fg-70)" }}
        >
          New here? Begin with the {TOTAL} techniques that cover most
          conversations.
        </p>
        <p
          className="mt-1 text-[0.8125rem] leading-[1.45]"
          style={{ color: "var(--fg-60)" }}
          data-testid="library-welcome-scope"
        >
          {/* CLINICAL REVIEW NEEDED */}
          This app helps with words, not clinical risk decisions. Follow your
          local protocol.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <Link
            href="/start"
            onClick={dismissWelcome}
            className={buttonClass("primary", "sm")}
            data-testid="library-welcome-start"
          >
            Start here
          </Link>
          <button
            type="button"
            onClick={close}
            className={buttonClass("quiet", "sm")}
            data-testid="library-welcome-browse"
          >
            Browse everything
          </button>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss welcome"
          className="absolute right-1 top-0.5 w-11 h-11 flex items-center justify-center rounded-full"
          style={{ color: "var(--fg-55)" }}
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </section>
    );
  }

  const done = opened >= TOTAL;
  return (
    <HomeRow
      href="/start"
      testId="library-start-here"
      icon={<Route className="w-4 h-4" />}
      eyebrow={
        done
          ? `Start here, all ${TOTAL} opened`
          : `Start here, ${opened} of ${TOTAL} opened`
      }
      title={
        done
          ? "Revisit the core techniques"
          : `${TOTAL} core techniques, in order`
      }
    >
      <span
        className="mt-1 block h-1 rounded-full overflow-hidden"
        style={{ background: "var(--fg-08)" }}
        aria-hidden="true"
      >
        <span
          className="block h-full rounded-full"
          style={{
            width: `${(opened / TOTAL) * 100}%`,
            background: "var(--brand)",
          }}
        />
      </span>
    </HomeRow>
  );
}

/**
 * "Help me right now": the one amber-edged tile on the Library home, for a
 * reader who is mid conversation and needs the words, not a lesson.
 */
export function HelpNowTile() {
  return (
    <Link
      href="/help"
      data-testid="library-help-now"
      className="w-full min-w-0 flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors active:scale-[0.98] bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)]"
      style={{
        border: "1px solid color-mix(in srgb, var(--brand) 40%, transparent)",
        boxShadow: "var(--shadow-card)",
        minHeight: 64,
      }}
    >
      <span
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: "var(--brand)",
          color: "var(--brand-contrast)",
        }}
        aria-hidden="true"
      >
        <LifeBuoy className="w-[18px] h-[18px]" />
      </span>
      <span className="flex-1 min-w-0">
        <span
          className="block text-[0.9375rem] font-bold leading-snug"
          style={{ color: "var(--fg-90)" }}
        >
          Help me right now
        </span>
        <span
          className="block text-[0.8125rem] leading-[1.4]"
          style={{ color: "var(--fg-70)" }}
        >
          Pick your situation, get three lines to say
        </span>
      </span>
      <ChevronRight
        className="w-4 h-4 flex-shrink-0"
        style={{ color: "var(--fg-55)" }}
        aria-hidden="true"
      />
    </Link>
  );
}
