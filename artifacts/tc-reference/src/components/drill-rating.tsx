import { useId } from "react";
import { DRILL_RATINGS, type DrillRating } from "@/lib/drill-state";
import { RATING_LABELS, shortGapLabel, spokenGapLabel } from "@/lib/drill-view";

interface DrillRatingProps {
  value: DrillRating | null;
  onChange: (rating: DrillRating) => void;
  /** Days until the card returns for each rating (see previewGaps). */
  gaps: Record<DrillRating, number>;
  /** The question above the buttons. */
  prompt?: string;
}

/**
 * Not yet / Getting there / Confident. Each button says when the technique
 * comes back if you pick it, so the choice is about timing, not a score.
 */
export function DrillRating({
  value,
  onChange,
  gaps,
  prompt = "How does this technique feel?",
}: DrillRatingProps) {
  const promptId = useId();
  return (
    <div
      role="group"
      aria-labelledby={promptId}
      className="flex flex-col gap-2"
      data-testid="drill-rating"
    >
      <p
        id={promptId}
        className="text-[0.8125rem] font-bold uppercase tracking-[0.06em]"
        style={{ color: "var(--fg-60)" }}
      >
        {prompt}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {DRILL_RATINGS.map((rating) => {
          const selected = rating === value;
          return (
            <button
              key={rating}
              type="button"
              aria-pressed={selected}
              aria-label={`${RATING_LABELS[rating]}: ${spokenGapLabel(gaps[rating])}`}
              onClick={() => onChange(rating)}
              data-testid={`drill-rating-${rating}`}
              className="min-h-[52px] px-1 py-2 rounded-[14px] flex flex-col items-center justify-center gap-0.5 text-center transition-transform active:scale-[0.98] motion-reduce:transition-none"
              style={{
                // Selected is navy, as on a chip; amber is the main action.
                background: selected ? "var(--fg-90)" : "var(--fg-08)",
              }}
            >
              <span
                className="text-[0.8125rem] min-[360px]:text-[0.9375rem] leading-tight font-bold"
                style={{
                  color: selected ? "hsl(var(--background))" : "var(--fg-90)",
                }}
              >
                {RATING_LABELS[rating]}
              </span>{" "}
              <span
                className="text-[0.8125rem] leading-tight font-medium"
                style={{
                  color: selected ? "hsl(var(--background))" : "var(--fg-60)",
                }}
              >
                {shortGapLabel(gaps[rating])}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
