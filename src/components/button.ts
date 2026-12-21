const base =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border font-medium whitespace-nowrap transition-[background-color,border-color,color] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px [&_svg]:size-4 [&_svg]:shrink-0";

const sizes = {
  default: "h-8 px-2.5 text-sm",
  sm: "h-7 px-2.5 text-[0.8rem]",
} as const;

const variants = {
  default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
  outline: "border-border bg-background text-foreground hover:bg-muted",
  secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
} as const;

/** Classes for a link styled as the reference's button. Pair with a `data-button` attribute. */
export function buttonClass(variant: keyof typeof variants, size: keyof typeof sizes = "default"): string {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}
