import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "quiet";
type Size = "md" | "sm";

const VARIANT: Record<Variant, string> = {
  primary: "bg-[var(--brand)] text-[var(--brand-contrast)]",
  secondary: "bg-[var(--fg-08)] text-[var(--fg-90)]",
  quiet: "bg-transparent text-[var(--brand-text)]",
};

const SIZE: Record<Size, string> = {
  md: "h-[52px] px-5 text-[1.0625rem] rounded-2xl",
  sm: "h-11 px-4 text-[0.9375rem] rounded-[14px]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const BASE =
  "inline-flex items-center justify-center gap-2 font-bold transition-transform active:scale-[0.98] motion-reduce:transition-none disabled:opacity-50 disabled:pointer-events-none";

/** The button look for a link that acts as a main action. */
export function buttonClass(variant: Variant = "secondary", size: Size = "md") {
  return cn(BASE, VARIANT[variant], SIZE[size]);
}

/**
 * The one button standard: three variants, two sizes, both at least 44px
 * tall. Amber (primary) is for the single main action on a screen.
 */
export function Button({
  variant = "secondary",
  size = "md",
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE, VARIANT[variant], SIZE[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
