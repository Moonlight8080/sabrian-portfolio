import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { SafeExternalLink } from "@/components/ui/SafeExternalLink";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[var(--text-primary)]">
            {profileConfig.fullName} ({profileConfig.preferredName})
          </p>
          <p className="mt-1 font-serif-editorial text-lg italic text-[var(--text-muted)]">
            &ldquo;{t.footer.tagline}&rdquo;
          </p>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            &copy; {year} {profileConfig.fullName}. {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SafeExternalLink
            href={profileConfig.linkedInUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          </SafeExternalLink>

          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
          >
            <ArrowUp className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
