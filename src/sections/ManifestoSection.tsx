import { useEffect, useMemo, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const HIGHLIGHT_TOKENS = new Set([
  "people,",
  "processes,",
  "data,",
  "technology",
  "organized,",
  "reliable,",
  "measurable.",
  "manusia,",
  "proses,",
  "teknologi",
  "rapi,",
  "andal,",
  "terukur.",
]);

/**
 * Word-by-word scroll-scrubbed Manifesto (Motion Scene 6) + Editorial About Profile & Verified Outcomes.
 * Inactive words stay AA-readable (--muted-readable) and transition word-by-word to primary ink / cobalt on scroll.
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
        const isAccent = node.dataset.accent === "true";
        tl.to(
          node,
          {
            color: isAccent ? "var(--accent)" : "var(--text-primary)",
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
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Scroll-Scrubbed Word-by-Word Manifesto */}
        <div ref={manifestoRef} data-testid="manifesto-stage" className="py-4 sm:py-8">
          <h2
            id="about-heading"
            data-testid="manifesto-text"
            className="max-w-5xl font-display text-[clamp(1.85rem,4.5vw,3.6rem)] font-bold leading-[1.18] tracking-[-0.03em]"
          >
            {words.map((word, idx) => {
              const isAccent = HIGHLIGHT_TOKENS.has(word.toLowerCase());
              return (
                <span key={`${lang}-${idx}`}>
                  <span
                    className="manifesto-word inline-block transition-colors duration-200"
                    data-accent={isAccent ? "true" : "false"}
                    style={{ color: "var(--muted-readable)" }}
                  >
                    {word}
                  </span>
                  {idx < words.length - 1 ? " " : ""}
                </span>
              );
            })}
          </h2>
        </div>

        {/* Architectural Divider + Editorial Narrative & Verified Metrics */}
        <div className="mt-14 grid grid-cols-1 gap-12 border-t border-[var(--border)] pt-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {t.about.heading}
            </h3>
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}
            </div>
            <ul className="grid grid-cols-1 gap-2.5 border-t border-[var(--border)] pt-5 text-sm font-medium text-[var(--text-primary)] sm:grid-cols-2">
              {t.about.focusItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {t.about.metricsHeading}
            </p>
            <dl className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {t.about.metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="font-display text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums sm:col-span-3">
                    {metric.value}
                  </dt>
                  <dd className="sm:col-span-9">
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {metric.context}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
