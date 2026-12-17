import { useEffect, useRef } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { ensureGsapRegistered, gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Single-Portrait Continuous Hero + Bio Stage (`#heroBioStage`):
 * - Renders ONLY ONE portrait element (`#sharedContinuousCard`) reused across `#home` and `#about`.
 * - Glides smoothly via GPU transform (x, y, scale) from `#heroCardAnchor` into `#bioCardPlaceholder`
 *   so the portrait never overlaps About text on desktop or mobile.
 * - Keeps Sabrian's name in a separate, generously spaced identity caption below the Hero portrait
 *   that fades out before the portrait glides downward.
 */
export function HeroSection() {
  const { t } = useLanguage();
  const portrait = profileConfig.portrait;

  const stageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const tubeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const heroAnchorRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLElement>(null);
  const bioSlotRef = useRef<HTMLDivElement>(null);
  const sharedCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const stage = stageRef.current;
    const hero = heroRef.current;
    const heroAnchor = heroAnchorRef.current;
    const bioSlot = bioSlotRef.current;
    const sharedCard = sharedCardRef.current;
    if (!stage || !hero || !heroAnchor || !bioSlot || !sharedCard) return;

    const reduced = prefersReducedMotion();

    const measureSlots = () => {
      const stageRect = stage.getBoundingClientRect();
      const startRect = heroAnchor.getBoundingClientRect();
      const endRect = bioSlot.getBoundingClientRect();
      const baseW = Math.max(endRect.width, 1);
      const baseH = Math.max(endRect.height, 1);
      return {
        startX: startRect.left - stageRect.left,
        startY: startRect.top - stageRect.top,
        startScale: startRect.width / baseW,
        endX: endRect.left - stageRect.left,
        endY: endRect.top - stageRect.top,
        baseW,
        baseH,
      };
    };

    const applyBaseSize = (s: ReturnType<typeof measureSlots>) => {
      sharedCard.style.width = `${s.baseW}px`;
      sharedCard.style.height = `${s.baseH}px`;
    };

    if (reduced) {
      const syncReducedPosition = () => {
        const s = measureSlots();
        applyBaseSize(s);
        const bioTop = bioRef.current ? bioRef.current.getBoundingClientRect().top : 9999;
        const dockedInBio = bioTop < window.innerHeight * 0.65;
        sharedCard.style.transformOrigin = "top left";
        sharedCard.style.transform = dockedInBio
          ? `translate3d(${s.endX}px, ${s.endY}px, 0) scale(1)`
          : `translate3d(${s.startX}px, ${s.startY}px, 0) scale(${s.startScale})`;
      };

      syncReducedPosition();
      window.addEventListener("scroll", syncReducedPosition, { passive: true });
      window.addEventListener("resize", syncReducedPosition, { passive: true });
      return () => {
        window.removeEventListener("scroll", syncReducedPosition);
        window.removeEventListener("resize", syncReducedPosition);
      };
    }

    let slots = measureSlots();
    applyBaseSize(slots);

    const ctx = gsap.context(() => {
      // Initial entrance choreography
      const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (tubeRef.current) {
        entrance.fromTo(
          tubeRef.current,
          { scaleX: 0.4, opacity: 0.3 },
          { scaleX: 1, opacity: 1, duration: 0.65 },
          0
        );
      }

      if (line1Ref.current && line2Ref.current) {
        entrance.fromTo(
          [line1Ref.current, line2Ref.current],
          { y: 20 },
          { y: 0, duration: 0.68, stagger: 0.1 },
          0.08
        );
      }

      // Position single portrait at Hero anchor immediately (zero CLS)
      gsap.set(sharedCard, {
        transformOrigin: "top left",
        x: slots.startX,
        y: slots.startY,
        scale: slots.startScale,
      });

      // Continuous scroll-driven glide from Hero anchor to Bio center slot
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => {
            const s = measureSlots();
            return `+=${Math.max(260, Math.round(s.endY - s.startY + 40))}`;
          },
          scrub: 0.4,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            slots = measureSlots();
            applyBaseSize(slots);
          },
        },
      });

      if (line1Ref.current) {
        scrollTl.to(line1Ref.current, { yPercent: -14, ease: "none" }, 0);
      }
      if (line2Ref.current) {
        scrollTl.to(line2Ref.current, { yPercent: -7, ease: "none" }, 0);
      }
      if (captionRef.current) {
        // Fade separate identity caption out early so gliding portrait never crosses over it
        scrollTl.to(captionRef.current, { opacity: 0, y: -8, duration: 0.22, ease: "none" }, 0);
      }

      scrollTl.fromTo(
        sharedCard,
        {
          x: () => slots.startX,
          y: () => slots.startY,
          scale: () => slots.startScale,
        },
        {
          x: () => slots.endX,
          y: () => slots.endY,
          scale: 1,
          ease: "none",
          duration: 1,
        },
        0
      );
    }, stage);

    const ro = new ResizeObserver(() => {
      slots = measureSlots();
      applyBaseSize(slots);
      ScrollTrigger.refresh();
    });
    ro.observe(stage);

    return () => {
      ro.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div id="heroBioStage" ref={stageRef} className="relative bg-[var(--bg-canvas)]">
      {/* Stage 1: Full-Screen Hero with Overhead Light-Tube & Volumetric Spotlight */}
      <section
        id="home"
        ref={heroRef}
        aria-labelledby="hero-heading"
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip px-4 pt-24 pb-14 sm:px-8 sm:pt-28"
      >
        {/* Upper Crimson Ambient Halo */}
        <div
          aria-hidden="true"
          className="hero-tube-halo pointer-events-none absolute inset-x-0 top-10 mx-auto h-[240px] w-full max-w-[1160px]"
        />

        {/* Overhead Neon Light-Tube Bar with Wall Mounts & Anchored Trapezoid Cone */}
        <div className="relative z-10 mb-7 flex w-[86%] max-w-[1060px] flex-col items-center sm:mb-9">
          <div ref={tubeRef} aria-hidden="true" className="flex w-full items-center justify-center">
            <span className="h-3.5 w-3 rounded-sm border border-[rgba(253,226,232,0.24)] bg-[#2B0F19]" />
            <div className="hero-light-tube h-[5px] flex-1 rounded-full" />
            <span className="h-3.5 w-3 rounded-sm border border-[rgba(253,226,232,0.24)] bg-[#2B0F19]" />
          </div>
          <div
            aria-hidden="true"
            className="hero-spotlight-cone pointer-events-none absolute top-[5px] left-1/2 h-[72vh] w-[125%] max-w-none -translate-x-1/2"
          />
        </div>

        {/* Massive Two-Line Clash Grotesk Blush Headline + Hero Portrait Anchor Slot */}
        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
          <h1
            id="hero-heading"
            data-testid="hero-headline"
            className="hero-neon-text flex flex-col items-center text-center font-display text-[clamp(2.45rem,8.4vw,8.1rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em]"
          >
            <span className="block py-1">
              <span ref={line1Ref} data-testid="hero-line-1" className="block">
                {t.hero.headlineLine1}
              </span>
            </span>
            <span className="block py-1">
              <span ref={line2Ref} data-testid="hero-line-2" className="block">
                {t.hero.headlineLine2}
              </span>
            </span>
          </h1>

          {/* Layout Anchor for the Single Portrait at Hero Position */}
          <div
            id="heroCardAnchor"
            ref={heroAnchorRef}
            aria-hidden="true"
            className="relative z-10 -mt-3 aspect-[22/29] w-[176px] sm:-mt-10 sm:w-[220px] lg:-mt-14 lg:w-[236px]"
          />

          {/* Separate Identity Caption Outside the Portrait Area with Generous Spacing */}
          <div
            ref={captionRef}
            data-testid="hero-identity-caption"
            className="mt-9 flex flex-col items-center text-center sm:mt-11"
          >
            <span
              aria-hidden="true"
              className="mb-3 h-px w-8 bg-gradient-to-r from-transparent via-[#FF7597]/75 to-transparent"
            />
            <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-[#FDE2E8] sm:text-[13px]">
              SABRIAN EKA PUTRA
            </p>
            <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
              {t.hero.location}
            </p>
          </div>
        </div>
      </section>

      {/* Stage 2: Coupled Reference Bio Grid (Single Portrait Docks into Center Slot) */}
      <section
        id="about"
        ref={bioRef}
        aria-labelledby="bio-heading"
        className="relative py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_284px_1.2fr] lg:gap-12">
            {/* Left Column: Cursive `Hey!` + Name Intro */}
            <div className="space-y-4">
              <h2
                id="bio-heading"
                className="font-script -rotate-2 text-[clamp(3.6rem,6.6vw,5.4rem)] leading-none text-[#FDE2E8]"
              >
                Hey!
              </h2>
              <p className="text-base leading-relaxed text-[#F8F3F1]/90 sm:text-lg">
                {t.hero.greeting}{" "}
                <strong className="font-bold text-[#FDE2E8]">
                  {t.hero.introNameHighlight}
                </strong>
                . {t.hero.introLeft}
              </p>
              <p className="font-mono text-xs italic text-[var(--text-muted)]">
                “{t.hero.tagline}”
              </p>
            </div>

            {/* Center Column: Reserved Layout Slot for the Single Shared Portrait (Zero Duplicate Image) */}
            <div
              id="bioCardPlaceholder"
              ref={bioSlotRef}
              aria-hidden="true"
              className="mx-auto aspect-[22/29] w-[224px] sm:w-[258px] lg:w-[280px]"
            />

            {/* Right Column: Biographical Paragraphs + 3 Glass CTA Pills + Metrics */}
            <div className="space-y-5">
              <div className="space-y-3.5 text-sm leading-relaxed text-[#EFE6E4]/90 sm:text-[0.95rem]">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={profileConfig.cv.src}
                  download={profileConfig.cv.downloadName}
                  data-testid="hero-download-cv"
                  className="latasya-glass-btn inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-5 text-xs font-bold"
                >
                  <Download className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
                  <span>{t.hero.downloadCvCta}</span>
                </a>

                <a
                  href="#experience"
                  data-testid="hero-view-experience"
                  className="latasya-glass-btn inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-5 text-xs font-bold"
                >
                  <span>{t.hero.viewExperienceCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
                </a>

                <a
                  href="#projects"
                  data-testid="hero-explore-projects"
                  className="latasya-glass-btn inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-5 text-xs font-bold"
                >
                  <span>{t.hero.exploreProjectsCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
                </a>
              </div>

              {/* Verified Operational Outcomes Strip */}
              <dl className="grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-4">
                {t.about.metrics.map((metric) => (
                  <div key={metric.id}>
                    <dt className="font-display text-2xl font-bold text-[#FDE2E8] tabular-nums">
                      {metric.value}
                    </dt>
                    <dd className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                      {metric.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* THE ONLY PORTRAIT ELEMENT IN THE DOM — Shared Continuously Between Hero and About */}
      <div
        id="sharedContinuousCard"
        ref={sharedCardRef}
        data-testid="hero-portrait-frame"
        className="pointer-events-none absolute top-0 left-0 z-30 will-change-transform"
      >
        <div className="h-full w-full overflow-hidden rounded-[22px] border border-[rgba(253,226,232,0.24)] bg-[rgba(35,18,24,0.9)] p-1.5 shadow-[0_24px_56px_rgba(0,0,0,0.72),0_0_28px_rgba(184,50,83,0.26)]">
          <div className="h-full w-full overflow-hidden rounded-[17px] bg-[#1C0F13]">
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
    </div>
  );
}
