import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Globe, Mail, MapPin, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { isValidEmailFormat, sanitizePlainText } from "@/lib/security";
import { SafeExternalLink } from "@/components/ui/SafeExternalLink";
import { Reveal } from "@/components/ui/Reveal";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (sanitizePlainText(current.name, 100).length < 2) {
      nextErrors.name = t.contact.errors.nameRequired;
    }
    if (!isValidEmailFormat(current.email)) {
      nextErrors.email = t.contact.errors.emailInvalid;
    }
    if (sanitizePlainText(current.subject, 160).length < 2) {
      nextErrors.subject = t.contact.errors.subjectRequired;
    }
    if (sanitizePlainText(current.message, 1500).length < 15) {
      nextErrors.message = t.contact.errors.messageTooShort;
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const cleanName = sanitizePlainText(values.name, 100);
    const cleanEmail = values.email.trim();
    const cleanSubject = sanitizePlainText(values.subject, 160);
    const cleanMessage = sanitizePlainText(values.message, 1500);

    const brief = [
      `Subject: ${cleanSubject}`,
      `From: ${cleanName} (${cleanEmail})`,
      "",
      cleanMessage,
    ].join("\n");

    setPreparedBrief(brief);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    profileConfig.contactEmail && preparedBrief
      ? `mailto:${profileConfig.contactEmail}?subject=${encodeURIComponent(
          sanitizePlainText(values.subject, 160)
        )}&body=${encodeURIComponent(preparedBrief)}`
      : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
          >
            {t.contact.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t.contact.subheading}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Verified Channel */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {t.contact.directChannelHeading}
                </h3>

                <SafeExternalLink
                  href={profileConfig.linkedInUrl}
                  className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 transition-colors hover:border-[var(--accent)]"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-solid)] text-[var(--accent-contrast)]">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-base font-bold text-[var(--text-primary)]">
                        {t.contact.linkedInCta}
                      </span>
                      <span className="block text-xs text-[var(--text-muted)]">
                        {t.contact.linkedInSub}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                </SafeExternalLink>

                <dl className="mt-6 space-y-4 border-t border-[var(--border-subtle)] pt-6 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {t.contact.locationLabel}
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 font-medium text-[var(--text-primary)]">
                      <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      <span>{t.contact.locationValue}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {t.contact.availabilityLabel}
                    </dt>
                    <dd className="mt-1 text-[var(--text-secondary)]">
                      {t.contact.availabilityValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Honest Validated Inquiry Composer */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {t.contact.formHeading}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {t.contact.formHonestNote}
              </p>

              {!preparedBrief ? (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                      >
                        {t.contact.fields.name}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                        placeholder={t.contact.fields.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                      >
                        {t.contact.fields.email}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                        placeholder={t.contact.fields.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                    >
                      {t.contact.fields.subject}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                      placeholder={t.contact.fields.subjectPlaceholder}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                    >
                      {t.contact.fields.message}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      placeholder={t.contact.fields.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    data-testid="contact-submit"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--accent-solid)] px-6 text-sm font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)] cursor-pointer"
                  >
                    {t.contact.submitButton}
                  </button>
                </form>
              ) : (
                <div
                  data-testid="contact-brief-ready"
                  className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5"
                >
                  <p className="font-display text-base font-bold text-[var(--text-primary)]">
                    {t.contact.briefReadyHeading}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {t.contact.briefHonestExplanation}
                  </p>

                  <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-body text-xs leading-relaxed text-[var(--text-primary)]">
                    {preparedBrief}
                  </pre>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--accent-solid)] px-4 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)] cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{copied ? t.contact.copiedFeedback : t.contact.copyMessageButton}</span>
                    </button>

                    <SafeExternalLink
                      href={profileConfig.linkedInUrl}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      <span>{t.contact.openLinkedInWithBrief}</span>
                    </SafeExternalLink>

                    {mailtoHref && (
                      <SafeExternalLink
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
                      >
                        <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span>{t.contact.openEmailClient}</span>
                      </SafeExternalLink>
                    )}

                    <button
                      type="button"
                      onClick={() => setPreparedBrief(null)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.contact.resetForm}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
