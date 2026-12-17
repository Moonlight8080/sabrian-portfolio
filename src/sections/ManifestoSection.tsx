import { useEffect, useMemo, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Reference-matched Word-by-Word Scroll-Scrubbed Manifesto (`ref-1440-manifesto.png`):
 * Centered Plus Jakarta Sans statement scrubbed from muted dusty-blush (AA-readable >= 7:1)
 * to luminous #F8F3F1 with soft blush glow as the user scrolls.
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
            color: "#F8F3F1",
            textShadow: "0 0 24px rgba(253, 226, 232, 0.55)",
            duration: 0.45,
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
      className="relative flex min-h-[72vh] items-center justify-center bg-[var(--bg-canvas)] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div
        ref={manifestoRef}
        data-testid="manifesto-stage"
        className="mx-auto max-w-[960px] text-center"
      >
        <p
          data-testid="manifesto-text"
          className="font-body text-[clamp(1.85rem,4.4vw,3.65rem)] font-bold leading-[1.24] tracking-[-0.035em]"
        >
          {words.map((word, idx) => (
            <span key={`${lang}-${idx}`}>
              <span
                className="manifesto-word inline-block transition-colors duration-200"
                style={{ color: "rgba(253, 226, 232, 0.62)" }}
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
