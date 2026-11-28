import type { KineticStatementItem } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { TextReveal } from "@/components/motion/text-reveal";

interface KineticStatementSectionProps {
  statements: KineticStatementItem[];
  centralNarrative: string;
}

export function KineticStatementSection({
  statements,
  centralNarrative,
}: KineticStatementSectionProps) {
  return (
    <section
      id="narrative"
      aria-label="Core narrative pillars"
      className="border-y border-white/10 bg-[#111827] py-16 text-warm-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs tracking-[0.18em] text-cyan uppercase">
            00 / Operational Philosophy
          </p>
          <p className="font-mono text-xs tracking-[0.12em] text-ink-dark-muted uppercase">
            Multidisciplinary Intersection
          </p>
        </div>

        <LineDraw accent="cobalt" className="mb-10" />

        {/* 4 Distinct Choreographed Kinetic Words */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {statements.map((item, idx) => {
            const variant =
              item.treatment === "mask-up"
                ? "clip-up"
                : item.treatment === "slide-right"
                  ? "slide-right"
                  : item.treatment === "clip-diagonal"
                    ? "scale-soft"
                    : "slide-left";

            return (
              <Reveal
                key={item.word}
                variant={variant}
                delayMs={idx * 90}
                durationMs={620}
              >
                <div className="group grid grid-cols-1 items-baseline gap-3 py-5 sm:grid-cols-12 sm:py-7">
                  <div className="flex items-baseline gap-4 sm:col-span-7 lg:col-span-8">
                    <span className="font-mono text-xs text-cobalt">
                      {item.index}
                    </span>
                    <span className="font-display text-4xl font-bold tracking-tight text-warm-white transition-all duration-300 group-hover:tracking-normal group-hover:text-cyan sm:text-6xl lg:text-7xl">
                      {item.word}
                    </span>
                  </div>
                  <p className="text-sm text-ink-dark-muted sm:col-span-5 sm:text-right lg:col-span-4">
                    {item.caption}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-9">
            <TextReveal
              as="p"
              text={centralNarrative}
              wordDelayMs={38}
              className="font-serif text-2xl leading-snug text-warm-white sm:text-3xl lg:text-4xl"
            />
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <span className="inline-block border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] tracking-wider text-cyan uppercase">
              Systems · People · Clarity
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
