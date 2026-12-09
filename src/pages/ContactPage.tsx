import { useState } from "react";
import { useI18n } from "../i18n";
import { useReveal } from "../components/useReveal";
import { openMailto } from "../utils/mailto";

const EMAIL_TO = "twojemail@example.com";

type Errors = { name?: string; email?: string; message?: string };

export default function ContactPage() {
  useReveal();
  const { t } = useI18n();
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setOk(false);
    setErrors({});

    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const from = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "contact.error.name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) next.email = "contact.error.email";
    if (message.length < 10) next.message = "contact.error.message";

    if (Object.keys(next).length) {
      setErrors(next);
      setSending(false);
      return;
    }

    const subject = "Portfolio inquiry";
    const body = `Hi Malwina,

${message}

— ${name} (${from})`;

    openMailto(EMAIL_TO, subject, body);

    (e.currentTarget as HTMLFormElement).reset();
    setOk(true);
    setSending(false);
  };

  return (
    <section className="container mx-auto px-6 py-24 flex flex-col items-center">
      <header className="mb-8 text-center reveal">
        <h1 className="text-3xl md:text-4xl font-semibold">{t("contact.title")}</h1>
        <p className="text-muted-foreground mt-2">{t("contact.subtitle")}</p>
      </header>

      <div className="reveal reveal-delay-1 w-full max-w-2xl">
        <div className="rounded-2xl border border-border bg-surface p-8 shadow-md">
          <h2 className="text-xl font-semibold text-center mb-6">{t("contact.form.header")}</h2>

          {ok && (
            <div className="mb-4 rounded-xl bg-emerald-placeholder text-foreground px-4 py-2 border border-emerald-chip text-center">
              {t("contact.success")}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <input
                id="name"
                aria-label={t("contact.form.name")}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                name="name"
                required
                placeholder={t("contact.form.name")}
                className="field w-full px-4 py-3"
              />
              {errors.name && <p id="name-error" className="mt-1 text-sm text-danger">{t(errors.name)}</p>}
            </div>

            <div>
              <input
                id="email"
                aria-label={t("contact.form.email")}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                type="email"
                name="email"
                required
                placeholder={t("contact.form.email")}
                className="field w-full px-4 py-3"
              />
              {errors.email && <p id="email-error" className="mt-1 text-sm text-danger">{t(errors.email)}</p>}
            </div>

            <div>
              <textarea
                id="message"
                aria-label={t("contact.form.message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                name="message"
                rows={5}
                required
                placeholder={t("contact.form.message")}
                className="field w-full px-4 py-3"
              />
              {errors.message && <p id="message-error" className="mt-1 text-sm text-danger">{t(errors.message)}</p>}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={sending}
                className={[
                  "button-primary px-6 py-3 active:scale-95 disabled:opacity-50",
                  "shadow-sm hover:shadow",
                ].join(" ")}
              >
                {sending ? "…" : t("contact.send")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
