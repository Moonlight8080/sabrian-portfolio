import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { SafeExternalLink } from "@/components/ui/SafeExternalLink";

export function HeroSection() {
  const { t } = useLanguage();
  const { portrait } = profileConfig;

  const portraitAlt = portrait.isPlaceholder
    ? t.hero.portraitAltPlaceholder
    : t.hero.portraitAltReal;
  const portraitCaption = portrait.isPlaceholder
    ? t.hero.portraitCaptionPlaceholder
    : t.hero.portraitCaptionReal;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-10 lg:pb-16">
        {/* Left Identity & Editorial Copy Column */}
        <div className="lg:col-span-7">
          {/* Compact Top Status & Location Bar */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--text-secondary)] shadow-[var(--shadow-sm)]">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-solid)]"
                aria-hidden="true"
              />
              <span>{t.hero.currentRoleBadge}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{t.hero.location}</span>
            </span>
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] sm:text-sm">
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-2 font-display text-4xl font-bold leading-[1.03] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.85rem]"
          >
            <span className="block text-lg font-medium tracking-normal text-[var(--text-muted)] sm:text-xl">
              {t.hero.greeting}
            </span>
            <span className="mt-0.5 block">
              {t.hero.headlineLine1}{" "}
              <span className="text-[var(--accent)]">{t.hero.headlineLine2}</span>
            </span>
          </h1>

          {/* Four Editorial Pillars */}
          <ul
            aria-label="Core pillars"
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[var(--border-subtle)] py-2.5 text-xs font-semibold tracking-wide text-[var(--text-primary)] sm:text-sm"
          >
            {t.hero.pillars.map((pillar, idx) => (
              <li key={pillar} className="inline-flex items-center gap-3">
                <span>{pillar}</span>
                {idx < t.hero.pillars.length - 1 && (
                  <span className="text-[var(--border-strong)]" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:text-[1.05rem]">
            {t.hero.intro}
          </p>

          {/* Recurring Personal Tagline */}
          <blockquote className="mt-4 border-l-2 border-[var(--accent)] pl-3.5">
            <p className="font-serif-editorial text-xl italic text-[var(--text-primary)] sm:text-2xl">
              &ldquo;{t.hero.tagline}&rdquo;
            </p>
          </blockquote>

          {/* Primary & Secondary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 text-sm font-semibold text-[var(--accent-contrast)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#experience"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <span>{t.hero.secondaryCta}</span>
            </a>

            <SafeExternalLink
              href={profileConfig.linkedInUrl}
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-transparent px-4 text-sm font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              <span>{t.hero.linkedInCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </SafeExternalLink>
          </div>
        </div>

        {/* Right Editorial Studio Portrait Column */}
        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-[340px] sm:max-w-[380px] lg:ml-auto lg:mr-0 lg:max-w-[400px]">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-md)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                <picture>
                  {portrait.webpSrc && (
                    <source srcSet={portrait.webpSrc} type="image/webp" />
                  )}
                  <img
                    src={portrait.src}
                    alt={portraitAlt}
                    width={portrait.width}
                    height={portrait.height}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-[50%_24%]"
                  />
                </picture>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 pb-1">
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {profileConfig.fullName}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {profileConfig.preferredName} · {profileConfig.pronouns}
                  </p>
                </div>
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[var(--accent)]">
                  S.Kom · IS
                </span>
              </div>
            </div>

            <figcaption className="mt-2.5 text-center text-xs text-[var(--text-muted)] lg:text-left">
              {portraitCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
