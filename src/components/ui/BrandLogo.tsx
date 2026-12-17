import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "short" | "full";
  inverted?: boolean;
  className?: string;
}

/**
 * Original architectural SEP monogram + lowercase `sabrian.` short mark
 * (or full `SABRIAN EKA PUTRA` wordmark) with Electric Cobalt final dot.
 */
export function BrandLogo({
  variant = "short",
  inverted = false,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 40 40"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
        fill="none"
        data-testid="brand-monogram"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          className={cn(
            inverted
              ? "fill-[var(--accent-solid)]"
              : "fill-[#17191E] dark:fill-[#22252D]"
          )}
        />
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="9"
          stroke={inverted ? "var(--footer-accent)" : "var(--primary)"}
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <path
          d="M17.5 12H12.5C10.8 12 9.5 13.3 9.5 15C9.5 16.7 10.8 18 12.5 18H16.5C18.2 18 19.5 19.3 19.5 21V24.5C19.5 26.4 18 28 16 28H10.5"
          stroke="#F4F5F2"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 28V12H27.8C30 12 31.5 13.5 31.5 15.7C31.5 17.9 30 19.4 27.8 19.4H23"
          stroke="#F4F5F2"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23 20H28.5"
          stroke={inverted ? "#FFFFFF" : "var(--primary)"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="30"
          cy="26.5"
          r="2.4"
          fill={inverted ? "var(--footer-accent)" : "var(--primary)"}
        />
      </svg>

      {variant === "short" ? (
        <span
          className={cn(
            "font-display text-lg font-bold lowercase leading-none tracking-[-0.03em]",
            inverted ? "text-[var(--footer-text)]" : "text-[var(--text-primary)]"
          )}
        >
          sabrian
          <span
            className={cn(
              inverted ? "text-[var(--footer-accent)]" : "text-[var(--primary)]"
            )}
            aria-hidden="true"
          >
            .
          </span>
        </span>
      ) : (
        <span
          className={cn(
            "font-display text-sm font-bold uppercase leading-none tracking-[0.12em]",
            inverted ? "text-[var(--footer-text)]" : "text-[var(--text-primary)]"
          )}
        >
          SABRIAN EKA PUTRA
          <span
            className={cn(
              inverted ? "text-[var(--footer-accent)]" : "text-[var(--primary)]"
            )}
            aria-hidden="true"
          >
            .
          </span>
        </span>
      )}
    </span>
  );
}
