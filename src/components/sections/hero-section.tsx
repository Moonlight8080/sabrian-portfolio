import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { HeroContent } from "@/types/profile";
import { getButtonClasses } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/external-link";
import { Hero3DStage } from "@/components/motion/hero-3d-stage";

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
      className="dark-editorial-grid relative overflow-hidden bg-[#0B1220] pt-10 pb-14 text-warm-white sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial Introduction Column */}
          <div className="lg:col-span-7">
            <div className="hero-beat-eyebrow flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-cyan uppercase">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-cyan"
                />
                {hero.greeting}
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] text-ink-dark-muted uppercase">
                {hero.preferredName} ({hero.pronouns}) · {hero.location}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2.35rem,6vw,4.9rem)] leading-[0.96] font-bold tracking-[-0.03em] text-warm-white uppercase"
            >
              <span className="hero-beat-name-1 block">Sabrian</span>
              <span className="hero-beat-name-2 mt-1 block">
                Eka Putra<span className="text-cobalt">.</span>
              </span>
            </h1>

            <div
              aria-hidden="true"
              className="hero-beat-line mt-5 h-[2px] w-32 bg-gradient-to-r from-cobalt via-cyan to-transparent"
            />

            <p className="hero-beat-tagline mt-4 font-serif text-xl leading-snug italic text-cyan sm:text-2xl lg:text-[1.75rem]">
              &ldquo;{hero.tagline}&rdquo;
            </p>

            <div className="hero-beat-copy mt-5 space-y-2.5">
              <p className="font-mono text-xs leading-relaxed tracking-[0.12em] text-warm-white uppercase">
                {hero.roleLabel}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-dark-muted sm:text-base lg:text-lg lg:leading-relaxed">
                {hero.intro}
              </p>
            </div>

            <div className="hero-beat-cta mt-7 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={hero.primaryCta.href}
                className={getButtonClasses({
                  variant: "cobalt",
                  size: "lg",
                  className: "min-h-12 w-full sm:w-auto",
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
                  className: "min-h-12 w-full sm:w-auto",
                })}
              >
                {hero.secondaryCta.label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLink>
            </div>

            <dl className="hero-beat-copy mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
              {hero.quickMeta.map((meta) => (
                <div key={meta.label}>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-dark-muted uppercase">
                    {meta.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-warm-white">
                    {meta.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Interactive 3D Spatial Stage / Portrait Area */}
          <div className="lg:col-span-5">
            <Hero3DStage
              monogram={hero.monogram}
              preferredName={hero.preferredName}
              location={hero.location}
              portrait={hero.portrait}
              portraitExists={portraitExists}
            />
          </div>
        </div>

        {/* Scroll Discovery Indicator */}
        <div className="hero-beat-scroll mt-10 flex items-center justify-between border-t border-white/10 pt-5 sm:mt-14">
          <a
            href="#about"
            className="group inline-flex min-h-10 items-center gap-3 font-mono text-xs tracking-[0.14em] text-ink-dark-muted uppercase transition-colors hover:text-cyan"
          >
            <span className="flex h-7 w-5 items-start justify-center rounded-full border border-white/25 p-1 group-hover:border-cyan">
              <span className="scroll-cue-dot h-1.5 w-1.5 rounded-full bg-cyan" />
            </span>
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-ink-dark-muted uppercase sm:inline">
            People · Processes · Data · Technology
          </span>
        </div>
      </div>
    </section>
  );
}
