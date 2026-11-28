import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import type { ContactData } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { ExternalLink } from "@/components/ui/external-link";
import { safeExternalUrl } from "@/lib/security";

interface ContactSectionProps {
  contact: ContactData;
  assetManifest: Record<string, boolean>;
}

export function ContactSection({
  contact,
  assetManifest,
}: ContactSectionProps) {
  const cvExists = Boolean(assetManifest[contact.cvPath]);
  const mailtoHref = contact.email
    ? safeExternalUrl(`mailto:${contact.email}`)
    : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="dark-editorial-grid relative bg-[#0B1220] py-20 text-warm-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <LineDraw accent="cobalt" className="mb-12" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">
                09 / Final Chapter &amp; Contact
              </p>
            </Reveal>

            <TextReveal
              as="h2"
              text={contact.headline}
              wordDelayMs={50}
              className="mt-4 font-display text-4xl leading-[1.04] font-bold tracking-tight text-warm-white sm:text-5xl lg:text-6xl"
            />

            <Reveal variant="fade-up" delayMs={120}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-dark-muted sm:text-lg">
                {contact.supportingCopy}
              </p>
            </Reveal>

            <Reveal variant="fade-up" delayMs={180}>
              <p className="mt-6 flex items-center gap-2 font-mono text-xs text-ink-dark-muted">
                <MapPin className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                <span>{contact.location}</span>
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal variant="fade-up" delayMs={140}>
              <div className="space-y-4">
                {/* Primary LinkedIn Destination */}
                <ExternalLink
                  href={contact.linkedInUrl}
                  className="group flex items-center justify-between border border-cobalt bg-cobalt p-5 text-warm-white transition-all duration-200 hover:bg-cobalt-hover"
                >
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-warm-white/80 uppercase">
                      Primary Professional Channel
                    </p>
                    <p className="mt-1.5 font-display text-xl font-bold">
                      Connect on LinkedIn
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-warm-white/90">
                      {contact.linkedInHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </ExternalLink>

                {/* Email Area Ready to Populate Later (No invented email!) */}
                {mailtoHref && contact.email ? (
                  <a
                    href={mailtoHref}
                    className="group flex items-center justify-between border border-white/15 bg-[#111827] p-5 text-warm-white transition-colors hover:border-cyan"
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                        Direct Email
                      </p>
                      <p className="mt-1 font-display text-base font-semibold">
                        {contact.email}
                      </p>
                    </div>
                    <Mail className="h-5 w-5 text-cyan" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="border border-white/12 bg-[#111827] p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                        Direct Email Slot
                      </p>
                      <Mail
                        className="h-4 w-4 text-ink-dark-muted"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-sm text-ink-dark-muted">
                      Direct messaging is routed via LinkedIn. Email slot ready
                      in <code className="text-cyan">src/content/profile.ts</code>.
                    </p>
                  </div>
                )}

                {/* Conditional Downloadable CV Slot */}
                {cvExists ? (
                  <a
                    href={contact.cvPath}
                    download
                    className="flex items-center justify-between border border-white/15 bg-[#111827] p-5 text-warm-white transition-colors hover:border-cyan"
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                        Curriculum Vitae (PDF)
                      </p>
                      <p className="mt-1 font-display text-base font-semibold">
                        Download Sabrian Eka Putra CV
                      </p>
                    </div>
                    <Download className="h-5 w-5 text-cyan" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between border border-dashed border-white/15 bg-[#111827]/60 px-5 py-4 text-xs text-ink-dark-muted">
                    <span>
                      Optional CV PDF slot:{" "}
                      <code className="text-cyan">{contact.cvPath}</code>
                    </span>
                    <Download className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Closing Signature Tagline */}
        <Reveal variant="clip-up" delayMs={160}>
          <div className="mt-16 border-t border-white/10 pt-10 text-center sm:text-left">
            <p className="font-mono text-[11px] tracking-[0.18em] text-ink-dark-muted uppercase">
              Closing Signature
            </p>
            <p className="mt-2 font-serif text-3xl leading-snug italic text-cyan sm:text-4xl">
              &ldquo;{contact.closingTagline}&rdquo;
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
