import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        cobalt:
          "bg-cobalt text-warm-white border border-cobalt hover:bg-cobalt-hover hover:border-cobalt-hover shadow-sm",
        outlineDark:
          "bg-transparent text-warm-white border border-white/25 hover:border-cyan hover:text-cyan hover:bg-white/[0.04]",
        outlineLight:
          "bg-transparent text-ink-light border border-[#0B1220]/25 hover:border-cobalt hover:text-cobalt hover:bg-[#0B1220]/[0.03]",
        subtleDark:
          "bg-charcoal-elevated text-warm-white border border-white/15 hover:border-white/30",
      },
      size: {
        sm: "h-9 px-3.5 text-xs tracking-wide",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm",
      },
    },
    defaultVariants: {
      variant: "cobalt",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export function getButtonClasses(
  props?: ButtonVariantProps & { className?: string },
): string {
  return cn(
    buttonVariants({ variant: props?.variant, size: props?.size }),
    props?.className,
  );
}
