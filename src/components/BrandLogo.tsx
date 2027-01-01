import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

export default function BrandLogo() {
  const { lang } = useI18n();

  return (
    <Link
      to="/"
      aria-label={
        lang === "pl"
          ? "Malwina – strona główna"
          : "Malwina – home page"
      }
      className="group inline-flex shrink-0 items-center gap-3"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet bg-surface motion-safe:transition-colors group-hover:bg-violet-placeholder"
      >
        <span className="bg-gradient-to-r from-emerald to-violet bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
          M.
        </span>
      </span>

      <span
        aria-hidden="true"
        className="brand-signature text-2xl text-foreground"
      >
        Malwina.
      </span>
    </Link>
  );
}