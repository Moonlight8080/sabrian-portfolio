import { ArrowDownRight, ArrowRight, Download, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";

export function HeroSection() {
  const { t } = useLanguage();
  const portrait = profileConfig.portrait;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="hero-spotlight-bg relative overflow-x-clip border-b border-[var(--border-subtle)]"
    >
      {/* Subtle overhead sapphire light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-40 max-w-3xl bg-gradient-to-b from-[var(--accent-soft)] via-transparent to-transparent opacity-80 blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 sm:pt-7 lg:px-8 lg:pt-8 lg:pb-14">
        {/* Top Meta Bar: Role Badge & Location */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-xs">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent-vivid)]"
              aria-hidden="true"
            />
            <span>{t.hero.currentRoleBadge}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.hero.location}</span>
          </div>
        </div>

        {/* Monumental Editorial Display Headline */}
        <div className="mt-5 text-center sm:mt-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            {t.hero.eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="mt-2 font-display text-[clamp(2.25rem,7.2vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[var(--text-primary)]"
          >
            {t.hero.headlineLine1}{" "}
            <span className="text-[var(--accent)]">{t.hero.headlineLine2}</span>
          </h1>
        </div>

        {/* Latasya-Inspired 3-Column Editorial Spread */}
        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-7">
          {/* Left Column: Greeting, Positioning & Personal Tagline */}
          <div className="order-2 flex flex-col justify-between gap-5 lg:order-1 lg:col-span-4">
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                {t.hero.greeting}{" "}
                <span className="text-[var(--accent)]">{t.hero.introNameHighlight}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                {t.hero.introLeft}
              </p>
            </div>

            <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-serif-editorial text-lg italic leading-snug text-[var(--text-primary)] sm:text-xl">
              “{t.hero.tagline}”
            </blockquote>

            <ul
              aria-label="Core professional pillars"
              className="flex flex-wrap gap-2"
            >
              {t.hero.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {pillar}
                </li>
              ))}
            </ul>
          </div>

          {/* Center Column: Real Studio Portrait (Full Headroom + Hands Preserved) */}
          <div className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:order-2 lg:col-span-4 lg:max-w-none">
            <figure className="relative overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[var(--bg-subtle)]">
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
                    className="h-full w-full object-cover object-[50%_24%]"
                  />
                </picture>
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-2.5 pt-2.5 pb-1 text-[11px] font-medium text-[var(--text-secondary)]">
                <span className="min-w-0 truncate">{t.hero.portraitCaptionReal}</span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
                  B.Sc. IS
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Operational Focus & Primary CTAs */}
          <div className="order-3 flex flex-col justify-between gap-6 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
              {t.hero.introRight}
            </p>

            <div className="flex flex-col gap-3">
              <a
                href={profileConfig.cv.src}
                download={profileConfig.cv.downloadName}
                data-testid="hero-download-cv"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-6 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.downloadCvCta}</span>
              </a>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href="#experience"
                  data-testid="hero-view-experience"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                >
                  <span>{t.hero.viewExperienceCta}</span>
                  <ArrowDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#projects"
                  data-testid="hero-explore-projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-[13px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <span>{t.hero.exploreProjectsCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
