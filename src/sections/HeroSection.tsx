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
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[var(--text-secondary)] shadow-[var(--shadow-sm)]">
            <span
              className="h-2 w-2 rounded-full bg-[var(--accent-solid)]"
              aria-hidden="true"
            />
            <span>{t.hero.currentRoleBadge}</span>
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block text-xl font-medium tracking-normal text-[var(--text-muted)] sm:text-2xl">
              {t.hero.greeting}
            </span>
            <span className="mt-1 block">{t.hero.headlineLine1}</span>
            <span className="block text-[var(--accent)]">{t.hero.headlineLine2}</span>
          </h1>

          {/* Four Editorial Pillars */}
          <ul
            aria-label="Core pillars"
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[var(--border-subtle)] py-3 text-sm font-semibold tracking-wide text-[var(--text-primary)] sm:text-base"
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

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {t.hero.intro}
          </p>

          {/* Recurring Personal Tagline */}
          <blockquote className="mt-6 border-l-2 border-[var(--accent)] pl-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {t.hero.taglineLabel}
            </p>
            <p className="mt-1 font-serif-editorial text-2xl italic text-[var(--text-primary)] sm:text-[1.75rem]">
              &ldquo;{t.hero.tagline}&rdquo;
            </p>
          </blockquote>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--accent-solid)] px-6 text-sm font-semibold text-[var(--accent-contrast)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--accent-solid-hover)]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <SafeExternalLink
              href={profileConfig.linkedInUrl}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </SafeExternalLink>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.hero.location}</span>
          </p>
        </div>

        {/* Right Editorial Portrait Column */}
        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-md lg:ml-auto lg:mr-0">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 shadow-[var(--shadow-md)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
                <img
                  src={portrait.src}
                  alt={portraitAlt}
                  width={portrait.width}
                  height={portrait.height}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 px-1.5 pb-1">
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

            <figcaption className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {portraitCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
