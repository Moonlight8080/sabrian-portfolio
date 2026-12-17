import { useEffect, useRef } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Reference-matched Hero + Coupled Bio Section (`ref-1440-hero.png` & `ref-1440-bio.png`):
 * - Overhead neon light-tube + volumetric pink-burgundy spotlight cone.
 * - Massive 2-line solid `#FDE2E8` Clash Grotesk headline (`HR ADMIN &` / `IT SUPPORT`).
 * - Centered overlapping portrait card + scroll-driven 3D flip reveal into `#about` Bio grid.
 */
export function HeroSection() {
  const { t } = useLanguage();
  const portrait = profileConfig.portrait;

  const heroRef = useRef<HTMLElement>(null);
  const tubeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLElement>(null);
  const bioCardInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Hero Entrance Choreography
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (tubeRef.current) {
        tl.fromTo(
          tubeRef.current,
          { scaleX: 0.35, opacity: 0.25 },
          { scaleX: 1, opacity: 1, duration: 0.75 },
          0
        );
      }

      if (line1Ref.current && line2Ref.current) {
        tl.fromTo(
          [line1Ref.current, line2Ref.current],
          { y: 24 },
          {
            y: 0,
            duration: 0.78,
            stagger: 0.12,
          },
          0.1
        );
      }

      if (heroCardRef.current) {
        tl.fromTo(
          heroCardRef.current,
          { y: 26, scale: 0.92 },
          { y: 0, scale: 1, duration: 0.82 },
          0.22
        );
      }

      // Scroll-driven Hero Transition
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      if (line1Ref.current) {
        scrollTl.to(line1Ref.current, { yPercent: -16, ease: "none" }, 0);
      }
      if (line2Ref.current) {
        scrollTl.to(line2Ref.current, { yPercent: -8, ease: "none" }, 0);
      }
      if (heroCardRef.current) {
        scrollTl.to(
          heroCardRef.current,
          { y: 42, scale: 1.08, rotateY: 14, ease: "none" },
          0
        );
      }
    }, hero);

    // Bio 3D Flip Reveal on Scroll
    let bioCtx: gsap.Context | null = null;
    if (bioRef.current && bioCardInnerRef.current) {
      bioCtx = gsap.context(() => {
        gsap.fromTo(
          bioCardInnerRef.current,
          { rotateY: -22, scale: 0.94 },
          {
            rotateY: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bioRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }, bioRef.current);
    }

    return () => {
      ctx.revert();
      bioCtx?.revert();
    };
  }, []);

  return (
    <>
      {/* Stage 1: Full-Screen Hero with Overhead Light-Tube & Volumetric Spotlight */}
      <section
        id="home"
        ref={heroRef}
        aria-labelledby="hero-heading"
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip bg-[var(--bg-canvas)] px-4 pt-24 pb-12 sm:px-8 sm:pt-28"
      >
        {/* Upper Crimson Ambient Halo + Trapezoidal Volumetric Spotlight Cone */}
        <div
          aria-hidden="true"
          className="hero-tube-halo pointer-events-none absolute inset-x-0 top-10 mx-auto h-[240px] w-full max-w-[1160px]"
        />

        {/* Overhead Neon Light-Tube Bar with Wall Mounts & Anchored Trapezoid Cone */}
        <div className="relative z-10 mb-8 flex w-[86%] max-w-[1060px] flex-col items-center sm:mb-10">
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

        {/* Massive Two-Line Clash Grotesk Blush Headline + Overlapping Portrait Card */}
        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
          <h1
            id="hero-heading"
            data-testid="hero-headline"
            className="hero-neon-text flex flex-col items-center text-center font-display text-[clamp(2.5rem,8.4vw,8.1rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em]"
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

          {/* Overlapping Portrait Card (220x290 desktop / 184x244 mobile) */}
          <div
            ref={heroCardRef}
            data-testid="hero-portrait-frame"
            className="card-3d-scene relative z-30 -mt-7 w-[184px] sm:-mt-12 sm:w-[224px] lg:-mt-16 lg:w-[238px]"
          >
            <div className="overflow-hidden rounded-[22px] border border-[rgba(253,226,232,0.24)] bg-[rgba(35,18,24,0.88)] p-1.5 shadow-[0_24px_56px_rgba(0,0,0,0.72),0_0_32px_rgba(184,50,83,0.28)] backdrop-blur-md">
              <div className="aspect-[22/29] w-full overflow-hidden rounded-[17px] bg-[#1C0F13]">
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

          {/* Subtle Scroll Cue */}
          <p className="mt-7 text-center font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
            SABRIAN EKA PUTRA · {t.hero.location}
          </p>
        </div>
      </section>

      {/* Stage 2: Coupled Reference Bio Grid (`ref-1440-bio.png`) */}
      <section
        id="about"
        ref={bioRef}
        aria-labelledby="bio-heading"
        className="relative bg-[var(--bg-canvas)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_296px_1.2fr] lg:gap-12">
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

            {/* Center Column: 3D Flip Revealed Portrait Card */}
            <div className="card-3d-scene mx-auto w-[250px] sm:w-[290px] lg:w-full">
              <div
                ref={bioCardInnerRef}
                className="overflow-hidden rounded-[24px] border border-[rgba(253,226,232,0.22)] bg-[rgba(35,18,24,0.85)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.72),0_0_30px_rgba(184,50,83,0.24)]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#1C0F13]">
                  <picture>
                    <source srcSet={portrait.webpSrc} type="image/webp" />
                    <img
                      src={portrait.src}
                      alt={t.hero.portraitAltReal}
                      width={portrait.width}
                      height={portrait.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[50%_22%]"
                    />
                  </picture>
                </div>
              </div>
            </div>

            {/* Right Column: Biographical Paragraphs + 3 Glass CTA Pills */}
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
    </>
  );
}
