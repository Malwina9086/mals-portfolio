import { useReveal } from "../components/useReveal";
import { linkedInUrl } from "../data/links";
import { useI18n } from "../i18n";

export default function ContactPage() {
  const { t } = useI18n();
  useReveal();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8 text-center reveal">
        <h1 className="text-3xl font-bold">{t("contact.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("contact.subtitle")}</p>
      </header>
      <div className="text-center reveal reveal-delay-1">
        <a
          className="inline-flex rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground hover:opacity-90"
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("contact.linkedin")}
        </a>
      </div>
    </section>
  );
}
