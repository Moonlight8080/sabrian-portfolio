import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import type { HeroContent } from "@/types/profile";
import { getButtonClasses } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { MediaSlot } from "@/components/ui/media-slot";

interface HeroSectionProps {
  hero: HeroContent;
  assetManifest: Record<string, boolean>;
}

export function HeroSection({ hero, assetManifest }: HeroSectionProps) {
  const portraitExists = Boolean(assetManifest[hero.portrait.src]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="dark-editorial-grid relative overflow-hidden bg-[#0B1220] pt-12 pb-16 text-warm-white sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle architectural cobalt/cyan structural lines (Beat 01) */}
      <div
        aria-hidden="true"
        className="hero-beat-bg pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-cobalt/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="hero-beat-bg pointer-events-none absolute right-0 top-24 hidden h-72 w-[1px] bg-gradient-to-b from-cyan/40 via-cobalt/20 to-transparent lg:block"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Asymmetric Editorial Typography Column (7 cols) */}
          <div className="lg:col-span-7">
            {/* Beat 01/02 Eyebrow */}
            <div className="hero-beat-eyebrow flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] tracking-[0.18em] text-cyan uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-cyan"
                />
                {hero.greeting}
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-ink-dark-muted uppercase">
                Preferred name: {hero.preferredName} ({hero.pronouns})
              </span>
            </div>

            {/* Beat 02 & 03 Oversized Masked Name */}
            <h1
              id="hero-heading"
              className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.03em] text-warm-white uppercase"
            >
              <span className="hero-beat-name-1 block">Sabrian</span>
              <span className="hero-beat-name-2 mt-1 block text-warm-white">
                Eka Putra<span className="text-cobalt">.</span>
              </span>
            </h1>

            {/* Beat 03b Animated Rule */}
            <div
              aria-hidden="true"
              className="hero-beat-line mt-6 h-[2px] w-36 bg-gradient-to-r from-cobalt via-cyan to-transparent"
            />

            {/* Beat 04 Personal Tagline */}
            <p className="hero-beat-tagline mt-5 font-serif text-2xl leading-snug italic text-cyan sm:text-[1.85rem]">
              &ldquo;{hero.tagline}&rdquo;
            </p>

            {/* Beat 05 Role Label & Introduction */}
            <div className="hero-beat-copy mt-6 space-y-3">
              <p className="font-mono text-xs tracking-[0.14em] text-ink-dark-muted uppercase">
                {hero.roleLabel} ·{" "}
                <span className="text-warm-white">
                  People. Processes. Data. Technology.
                </span>
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-ink-dark-muted sm:text-lg sm:leading-relaxed">
                {hero.intro}
              </p>
            </div>

            {/* Beat 07 CTA Controls */}
            <div className="hero-beat-cta mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={hero.primaryCta.href}
                className={getButtonClasses({
                  variant: "cobalt",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                {hero.primaryCta.label}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <ExternalLink
                href={hero.secondaryCta.href}
                className={getButtonClasses({
                  variant: "outlineDark",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                {hero.secondaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLink>
            </div>

            {/* Location & Quick Meta Strip */}
            <div className="hero-beat-copy mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              {hero.quickMeta.map((meta) => (
                <div key={meta.label}>
                  <p className="font-mono text-[10px] tracking-[0.16em] text-ink-dark-muted uppercase">
                    {meta.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-warm-white">
                    {meta.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Beat 06 Masked Portrait Area (5 cols) */}
          <div className="lg:col-span-5">
            <div className="hero-beat-portrait relative mx-auto max-w-md lg:max-w-none">
              {/* Architectural offset frame accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full border border-cobalt/45 sm:-right-4 sm:-bottom-4"
              />

              <div className="relative border border-white/15 bg-[#111827] p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-dark-muted uppercase">
                  <span>PORTRAIT · {hero.monogram}</span>
                  <span className="inline-flex items-center gap-1.5 text-cyan">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {hero.location}
                  </span>
                </div>

                <MediaSlot
                  asset={hero.portrait}
                  exists={portraitExists}
                  variant="portrait"
                  theme="dark"
                  priority
                  className="aspect-[4/5] w-full"
                />

                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-wider text-ink-dark-muted uppercase">
                  <span>UIN RIL · Information Systems</span>
                  <span className="text-cyan">SE2026 · HR &amp; IT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beat 08 Scroll Discovery Indicator */}
        <div className="hero-beat-scroll mt-14 flex items-center justify-between border-t border-white/10 pt-5">
          <a
            href="#narrative"
            className="group inline-flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-ink-dark-muted uppercase transition-colors hover:text-cyan"
          >
            <span className="flex h-7 w-5 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-cyan">
              <span className="scroll-cue-dot h-1.5 w-1.5 rounded-full bg-cyan" />
            </span>
            <span>Scroll to explore narrative</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-ink-dark-muted uppercase sm:inline">
            Bandar Lampung · Indonesia
          </span>
        </div>
      </div>
    </section>
  );
}
