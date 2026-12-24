import type { CSSProperties } from "react";

/** The white card surface used by Library and Start here, as an inline style
    so it wins over the unlayered grey of .settings-card. */
export const SURFACE_CARD: CSSProperties = {
  background: "var(--surface-card)",
  border: "1px solid var(--fg-07)",
  boxShadow: "var(--shadow-card)",
};
