import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageSwitchProps {
  className?: string;
}

export function LanguageSwitch({ className }: LanguageSwitchProps) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      data-testid="language-switch"
      className={cn(
        "inline-flex h-11 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setLang("id")}
        aria-pressed={lang === "id"}
        data-testid="lang-btn-id"
        className={cn(
          "min-h-[34px] min-w-[38px] rounded-full px-2.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer",
          lang === "id"
            ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        )}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        data-testid="lang-btn-en"
        className={cn(
          "min-h-[34px] min-w-[38px] rounded-full px-2.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer",
          lang === "en"
            ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        )}
      >
        EN
      </button>
    </div>
  );
}
