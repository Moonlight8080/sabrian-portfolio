import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { NavItem } from "@/types/profile";
import { ExternalLink } from "@/components/ui/external-link";

interface SiteFooterProps {
  preferredName: string;
  location: string;
  linkedInUrl: string;
  tagline: string;
  navItems: NavItem[];
}

export function SiteFooter({
  preferredName,
  location,
  linkedInUrl,
  tagline,
  navItems,
}: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B1220] text-warm-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold tracking-tight text-warm-white">
              Sabrian Eka Putra{" "}
              <span className="font-mono text-xs font-normal tracking-widest text-cyan uppercase">
                ({preferredName})
              </span>
            </p>
            <p className="mt-2 max-w-sm text-sm text-ink-dark-muted">
              HR Administration, IT Support &amp; Information Systems practitioner
              based in {location}.
            </p>
            <p className="mt-3 font-serif text-base italic text-cyan">
              &ldquo;{tagline}&rdquo;
            </p>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-dark-muted uppercase">
              Sections
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-ink-dark-muted transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:text-right">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-dark-muted uppercase">
              Connect
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-sm md:items-end">
              <li>
                <ExternalLink
                  href={linkedInUrl}
                  className="inline-flex items-center gap-1.5 text-warm-white transition-colors hover:text-cyan"
                >
                  LinkedIn Profile
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ink-dark-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} Sabrian Eka Putra. Built with intentional
            design and verified career records.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-warm-white uppercase transition-colors hover:text-cyan"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
