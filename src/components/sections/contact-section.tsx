import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import type { ContactData } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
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
      className="dark-editorial-grid relative bg-[#0B1220] py-16 text-warm-white sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <LineDraw accent="cobalt" className="mb-10" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">
                06 / Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-tight text-warm-white sm:text-5xl lg:text-6xl"
              >
                {contact.headline}
              </h2>
            </Reveal>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-dark-muted sm:text-lg">
              {contact.supportingCopy}
            </p>

            <p className="mt-5 flex items-center gap-2 font-mono text-xs text-ink-dark-muted">
              <MapPin className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
              <span>{contact.location}</span>
            </p>
          </div>

          <div className="space-y-3.5 lg:col-span-5">
            <ExternalLink
              href={contact.linkedInUrl}
              className="group flex min-h-14 items-center justify-between border border-[#2D4BD6] bg-[#2D4BD6] p-5 text-white transition-colors duration-200 hover:bg-[#233DB8]"
            >
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-white uppercase">
                  Primary Professional Channel
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  Connect on LinkedIn
                </p>
                <p className="mt-0.5 font-mono text-xs text-white">
                  {contact.linkedInHandle}
                </p>
              </div>
              <ArrowUpRight
                className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </ExternalLink>

            {mailtoHref && contact.email ? (
              <a
                href={mailtoHref}
                className="group flex min-h-12 items-center justify-between border border-white/15 bg-[#111827] p-4 text-warm-white transition-colors hover:border-cyan"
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
              <div className="border border-white/12 bg-[#111827] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-cyan uppercase">
                    Direct Email Slot
                  </p>
                  <Mail
                    className="h-4 w-4 text-ink-dark-muted"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-xs text-ink-dark-muted">
                  Direct inquiries routed via LinkedIn. Email address slot ready
                  in <code className="text-cyan">src/content/profile.ts</code>.
                </p>
              </div>
            )}

            {cvExists ? (
              <a
                href={contact.cvPath}
                download
                className="flex min-h-12 items-center justify-between border border-white/15 bg-[#111827] p-4 text-warm-white transition-colors hover:border-cyan"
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
            ) : null}
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center sm:text-left">
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-dark-muted uppercase">
            Closing Signature
          </p>
          <p className="mt-2 font-serif text-2xl leading-snug italic text-cyan sm:text-4xl">
            &ldquo;{contact.closingTagline}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
