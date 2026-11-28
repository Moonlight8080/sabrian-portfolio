import type { HighlightMetric } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { LineDraw } from "@/components/motion/line-draw";

interface HighlightsSectionProps {
  highlights: HighlightMetric[];
}

export function HighlightsSection({ highlights }: HighlightsSectionProps) {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="bg-[#0B1220] py-20 text-warm-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">
                02 / Professional Highlights
              </p>
              <h2
                id="highlights-heading"
                className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-warm-white sm:text-4xl lg:text-5xl"
              >
                Measurable impact across fieldwork &amp; administration
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal variant="fade-up" delayMs={100}>
              <p className="text-sm leading-relaxed text-ink-dark-muted sm:text-base">
                Each figure below reflects a distinct operational milestone—from
                national census enumeration using BPS FASIH to digital archive
                and documentation improvements.
              </p>
            </Reveal>
          </div>
        </div>

        <LineDraw accent="cobalt" className="my-10" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((metric, idx) => (
            <Reveal
              key={metric.id}
              variant="fade-up"
              delayMs={idx * 90}
              durationMs={560}
              className="flex"
            >
              <article className="group flex w-full flex-col justify-between border border-white/12 bg-[#111827] p-6 transition-colors duration-200 hover:border-cobalt/70">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.15em] text-cyan uppercase">
                    {metric.organizationTag}
                  </p>

                  <div className="mt-5 font-display text-5xl font-bold tracking-tight text-warm-white sm:text-[3.5rem]">
                    <CountUp
                      target={metric.rawValue}
                      suffix={metric.suffix}
                      durationMs={680}
                    />
                  </div>

                  <h3 className="mt-3 font-display text-base font-semibold text-warm-white">
                    {metric.title}
                  </h3>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-sm leading-relaxed text-ink-dark-muted">
                    {metric.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
