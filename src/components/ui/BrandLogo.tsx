import { cn } from "@/lib/utils";

interface BrandLogoProps {
  inverted?: boolean;
  size?: "nav" | "footer";
  className?: string;
}

/**
 * Reference lowercase brand wordmark (`sabrian.`) with breathing rose period dot.
 */
export function BrandLogo({
  inverted = false,
  size = "nav",
  className,
}: BrandLogoProps) {
  return (
    <span
      data-testid="brand-monogram"
      className={cn(
        "inline-flex items-baseline font-body font-extrabold lowercase leading-none tracking-[-0.03em] select-none",
        size === "footer" ? "text-[2.25rem]" : "text-[1.08rem]",
        inverted ? "text-[var(--footer-text)]" : "text-[#FDE2E8]",
        className
      )}
    >
      sabrian
      <span
        aria-hidden="true"
        className={cn(
          "ml-0.5",
          inverted ? "text-[var(--footer-accent)]" : "text-[#FF7597] animate-dot-pulse"
        )}
      >
        .
      </span>
    </span>
  );
}
