import { ChevronLeft, ChevronRight } from "lucide-react";
import { CARD_TITLE_MAP, type NavCard } from "./card-sections";

// ── Prev / next (in-flow so it never covers card text on phones) ──
export function PrevNextNav({
  prevCard,
  nextCard,
  setLocation,
}: {
  prevCard: NavCard;
  nextCard: NavCard;
  setLocation: (to: string) => void;
}) {
  return (
    <nav aria-label="Card navigation" className="grid grid-cols-2 gap-2 pt-2">
      {[
        { card: prevCard, dir: "Previous", testId: "button-prev" },
        { card: nextCard, dir: "Next", testId: "button-next" },
      ].map(({ card, dir, testId }) => (
        <button
          key={dir}
          type="button"
          onClick={() => {
            window.scrollTo(0, 0);
            setLocation(`/card/${card.id}`);
          }}
          data-testid={testId}
          // Exactly the visible "Previous · TC102 …" text, separator included,
          // so the name contains the label (WCAG 2.5.3 label in name)
          aria-label={`${dir} · ${card.id} ${CARD_TITLE_MAP[card.id] ?? card.id}`}
          className={`flex items-center gap-2 rounded-2xl px-3.5 py-3 transition-all active:scale-[0.98] min-w-0 ${dir === "Next" ? "flex-row-reverse text-right" : "text-left"}`}
          style={{
            minHeight: 56,
            background: "var(--fg-03)",
            border: "1px solid var(--fg-07)",
          }}
        >
          {dir === "Next" ? (
            <ChevronRight
              className="w-4 h-4 flex-shrink-0"
              style={{ color: "var(--fg-50)" }}
              aria-hidden="true"
            />
          ) : (
            <ChevronLeft
              className="w-4 h-4 flex-shrink-0"
              style={{ color: "var(--fg-50)" }}
              aria-hidden="true"
            />
          )}
          <span className="min-w-0 flex-1" aria-hidden="true">
            <span
              className="block text-[0.8125rem] font-semibold uppercase tracking-[0.08em]"
              style={{ color: "var(--fg-50)" }}
            >
              {dir} · {card.id}
            </span>{" "}
            <span className="block text-[0.8125rem] font-semibold leading-snug text-foreground/85 line-clamp-2 mt-0.5">
              {CARD_TITLE_MAP[card.id] ?? card.id}
            </span>
          </span>
        </button>
      ))}
    </nav>
  );
}
