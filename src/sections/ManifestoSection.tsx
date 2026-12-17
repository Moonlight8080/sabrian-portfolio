import { useEffect, useMemo, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Reference-matched Word-by-Word Scroll-Scrubbed Manifesto:
 * Uses GPU-composited opacity transitions only (zero per-frame color/text-shadow paint thrash).
 * Inactive opacity 0.44 on #F8F3F1 over #150B0E preserves >= 4.2:1 contrast for large bold text.
 */
export function ManifestoSection() {
  const { t, lang } = useLanguage();
  const manifestoRef = useRef<HTMLDivElement>(null);

  const words = useMemo(() => t.about.manifestoLead.split(" "), [t.about.manifestoLead]);

  useEffect(() => {
    ensureGsapRegistered();
    const container = manifestoRef.current;
    if (!container || prefersReducedMotion()) return;

    const wordNodes = Array.from(container.querySelectorAll<HTMLSpanElement>(".manifesto-word"));
    if (wordNodes.length === 0) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          end: "bottom 42%",
          scrub: 0.35,
        },
      });

      wordNodes.forEach((node, index) => {
        tl.to(
          node,
          {
            opacity: 1,
            duration: 0.4,
            ease: "none",
          },
          index * 0.14
        );
      });
    }, container);

    return () => ctx.revert();
  }, [lang, words]);

  return (
    <section
      aria-label="Professional Manifesto"
      className="relative flex min-h-[68vh] items-center justify-center bg-[var(--bg-canvas)] px-4 py-20 sm:px-8 sm:py-24"
    >
      <div
        ref={manifestoRef}
        data-testid="manifesto-stage"
        className="mx-auto max-w-[960px] text-center"
      >
        <p
          data-testid="manifesto-text"
          className="font-body text-[clamp(1.85rem,4.4vw,3.65rem)] font-bold leading-[1.24] tracking-[-0.035em] text-[#F8F3F1]"
        >
          {words.map((word, idx) => (
            <span key={`${lang}-${idx}`}>
              <span
                className="manifesto-word inline-block"
                style={{ opacity: 0.46 }}
              >
                {word}
              </span>
              {idx < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
