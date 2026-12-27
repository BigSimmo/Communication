import { Stethoscope, MessageCircle, ChevronRight } from "lucide-react";
import { LIBRARY_CATEGORIES } from "@/lib/data";
import {
  PLAYBOOK_TEMPLATES,
  type PlaybookTemplate,
} from "@/lib/playbook-templates";

const CARD_TITLES: Record<string, string> = Object.fromEntries(
  Object.values(LIBRARY_CATEGORIES)
    .flat()
    .map((c) => [c.id, c.title]),
);

// Everyday communication comes first. Medical and clinical playbooks are kept
// but sit in their own clearly labelled section so they never mix in.
const GROUPS: {
  section: PlaybookTemplate["section"];
  label: string;
  note?: string;
}[] = [
  { section: "everyday", label: "Everyday conversations" },
  {
    section: "medical",
    label: "Medical & clinical communication",
    note: "For health settings. These are communication prompts and sit alongside local policy and clinical procedures, not in place of them.",
  },
];

// Ready made sequences the user can load into the editor, adjust and save.
export function PlaybookTemplateList({
  onUse,
}: {
  onUse: (template: PlaybookTemplate) => void;
}) {
  return (
    <section aria-labelledby="playbook-templates-heading" className="mt-2">
      <h2
        id="playbook-templates-heading"
        className="text-[0.8125rem] font-bold tracking-[0.08em] uppercase mb-1"
        style={{ color: "var(--fg-50)" }}
      >
        Start from a template
      </h2>
      <p
        className="text-[0.8125rem] leading-relaxed mb-3"
        style={{ color: "var(--fg-55)" }}
      >
        Load a sequence, then reorder or swap cards before you save it.
      </p>
      {GROUPS.map(({ section, label, note }) => {
        const items = PLAYBOOK_TEMPLATES.filter((t) => t.section === section);
        if (items.length === 0) return null;
        const Icon = section === "medical" ? Stethoscope : MessageCircle;
        const headingId = `playbook-section-${section}`;
        return (
          <div
            key={section}
            role="group"
            aria-labelledby={headingId}
            data-testid={`playbook-section-${section}`}
            className={section === "medical" ? "mb-4 mt-6 pt-4" : "mb-4"}
            style={
              section === "medical"
                ? { borderTop: "1px solid var(--fg-07)" }
                : undefined
            }
          >
            <h3
              id={headingId}
              className="flex items-center gap-1.5 text-[0.8125rem] font-semibold mb-2"
              style={{ color: "var(--fg-70)" }}
            >
              <Icon
                className="w-3.5 h-3.5"
                style={{ color: "var(--brand-text)" }}
                aria-hidden="true"
              />
              {label}
            </h3>
            {note && (
              <p
                className="text-[0.8125rem] leading-relaxed mb-2"
                style={{ color: "var(--fg-55)" }}
              >
                {note}
              </p>
            )}
            <ul className="grid gap-2 sm:grid-cols-2">
              {items.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => onUse(t)}
                    data-testid={`playbook-template-${t.id}`}
                    className="w-full h-full text-left flex items-start gap-3 rounded-2xl px-4 py-3.5 transition-transform active:scale-[0.98] bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)]"
                    style={{
                      border: "1px solid var(--fg-07)",
                      boxShadow: "var(--shadow-card)",
                    }}
                  >
                    {/* Named by its content (title, summary and steps), so
                        the name holds the visible text (WCAG 2.5.3) */}
                    <span className="sr-only">Use template:</span>{" "}
                    <span className="flex-1 min-w-0">
                      <span
                        className="block text-[0.875rem] font-semibold leading-snug"
                        style={{ color: "var(--fg-90)" }}
                      >
                        {t.name}
                      </span>{" "}
                      <span
                        className="block text-[0.8125rem] leading-relaxed mt-1"
                        style={{ color: "var(--fg-60)" }}
                      >
                        {t.description}
                      </span>{" "}
                      <span
                        className="block text-[0.8125rem] font-medium mt-2"
                        style={{ color: "var(--fg-50)" }}
                      >
                        {t.cardIds.length} steps:{" "}
                        {t.cardIds
                          .map((id) => CARD_TITLES[id] ?? id)
                          .join(", ")}
                      </span>
                    </span>
                    <ChevronRight
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "var(--fg-55)" }}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
