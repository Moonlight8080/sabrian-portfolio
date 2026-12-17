import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowRight, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Full-screen editorial Hero (Motion Scenes 1–4):
 * 1. Entrance choreography
 * 2. Clip-mask headline reveal ("HR ADMIN &" solid + "IT SUPPORT" outline)
 * 3. Overlapping real portrait entrance & mask
 * 4. Scroll-driven transition: headline separation, portrait scale & radius morph, canvas tone shift
 */
export function HeroSection() {
  const { t } = useLanguage();
  const portrait = profileConfig.portrait;

  const sectionRef = useRef<HTMLElement>(null);
  const bgToneRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Scenes 1, 2, 3: Coordinated entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.65 },
          0
        );
      }

      if (line1Ref.current && line2Ref.current) {
        tl.fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 28, clipPath: "inset(0 0 100% 0)" },
          {
            yPercent: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.78,
            stagger: 0.1,
          },
          0.08
        );
      }

      if (portraitWrapRef.current) {
        tl.fromTo(
          portraitWrapRef.current,
          { scale: 0.92, y: 18 },
          { scale: 1, y: 0, duration: 0.82 },
          0.18
        );
      }

      if (actionsRef.current) {
        tl.fromTo(
          actionsRef.current,
          { y: 14 },
          { y: 0, duration: 0.58 },
          0.3
        );
      }

      // Scene 4: Scroll-driven hero transformation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      if (line1Ref.current) {
        scrollTl.to(line1Ref.current, { yPercent: -22, xPercent: -3.5, ease: "none" }, 0);
      }
      if (line2Ref.current) {
        scrollTl.to(line2Ref.current, { yPercent: -12, xPercent: 3.5, ease: "none" }, 0);
      }
      if (portraitWrapRef.current) {
        scrollTl.to(
          portraitWrapRef.current,
          {
            scale: 1.1,
            y: -14,
            borderRadius: "14px",
            ease: "none",
          },
          0
        );
      }
      if (bgToneRef.current) {
        scrollTl.to(bgToneRef.current, { opacity: 1, ease: "none" }, 0);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip border-b border-[var(--border)] bg-[var(--bg-canvas)] pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-24 lg:pb-9 xl:pt-28 xl:pb-12"
    >
      {/* Scroll-driven background tone layer */}
      <div
        ref={bgToneRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--bg-surface)] opacity-0"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        {/* Professional Identity Bar Above Headline */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.06em] text-[var(--text-secondary)]">
            <span className="font-display font-bold uppercase tracking-[0.12em] text-[var(--text-primary)]">
              SABRIAN EKA PUTRA
              <span className="text-[var(--primary)]">.</span>
              <span className="ml-2 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                S.KOM · {t.hero.currentRoleBadge}
              </span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {t.hero.location}
            </span>
          </div>
          <div
            ref={ruleRef}
            aria-hidden="true"
            className="mt-3 h-px w-full bg-[var(--border-strong)]"
          />
        </div>

        {/* Center Editorial Composition: Mega-Headline + Overlapping Real Portrait */}
        <div className="relative my-3 flex flex-col items-center sm:my-5 lg:my-4 xl:my-7">
          <h1
            id="hero-heading"
            data-testid="hero-headline"
            className="relative z-10 flex w-full flex-col items-center text-center font-display text-[clamp(2.85rem,9.6vw,8.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em]"
          >
            <span className="block overflow-hidden py-0.5">
              <span
                ref={line1Ref}
                data-testid="hero-line-1"
                className="block text-[var(--text-primary)]"
              >
                {t.hero.headlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span
                ref={line2Ref}
                data-testid="hero-line-2"
                className="headline-outline block"
              >
                {t.hero.headlineLine2}
              </span>
            </span>
          </h1>

          {/* Real Sabrian Studio Portrait Overlapping the Headline Composition */}
          <div
            ref={portraitWrapRef}
            data-testid="hero-portrait-frame"
            className="relative z-20 -mt-2 w-[210px] overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] sm:-mt-6 sm:w-[244px] lg:-mt-9 lg:w-[242px] xl:-mt-14 xl:w-[292px]"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--bg-subtle)]">
              <picture>
                <source srcSet={portrait.webpSrc} type="image/webp" />
                <img
                  src={portrait.src}
                  alt={t.hero.portraitAltReal}
                  width={portrait.width}
                  height={portrait.height}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_22%]"
                />
              </picture>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Rail: Positioning Line + 3 Primary Actions */}
        <div
          ref={actionsRef}
          className="grid grid-cols-1 items-end gap-6 border-t border-[var(--border)] pt-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
              {t.hero.introLeft}
            </p>
            <p className="mt-2 font-serif-editorial text-lg italic text-[var(--text-primary)]">
              “{t.hero.tagline}”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-7 lg:justify-end">
            <a
              href={profileConfig.cv.src}
              download={profileConfig.cv.downloadName}
              data-testid="hero-download-cv"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent-solid)] px-6 text-sm font-semibold text-[var(--accent-contrast)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-solid-hover)]"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.downloadCvCta}</span>
            </a>

            <a
              href="#experience"
              data-testid="hero-view-experience"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{t.hero.viewExperienceCta}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#projects"
              data-testid="hero-explore-projects"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-transparent px-5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <span>{t.hero.exploreProjectsCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
