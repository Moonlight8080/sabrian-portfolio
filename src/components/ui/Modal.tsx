import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  closeLabel: string;
  size?: "default" | "wide";
  children: ReactNode;
}

/**
 * Accessible dialog with GSAP entrance transition (Motion Scene 11).
 */
export function Modal({
  open,
  onClose,
  titleId,
  closeLabel,
  size = "default",
  children,
}: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    ensureGsapRegistered();
    let ctx: gsap.Context | null = null;
    if (!prefersReducedMotion() && backdropRef.current && panelRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, ease: "power2.out" }
        );
        gsap.fromTo(
          panelRef.current,
          { scale: 0.97, y: 12 },
          { scale: 1, y: 0, duration: 0.26, ease: "power3.out" }
        );
      });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      ctx?.revert();
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111216]/75 p-3 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative max-h-[92vh] w-full overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 text-[var(--text-primary)] shadow-[var(--shadow-modal)] sm:p-8",
          size === "wide" ? "max-w-5xl" : "max-w-3xl"
        )}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="sticky top-0 z-10 float-right inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}
