import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import TypingCodeWindow from "./TypingCodeWindow";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 pt-4 sm:px-8 md:pt-8 lg:grid-cols-2 lg:gap-12 lg:py-16">
      <div className="min-w-0 text-center lg:text-left">
        <div className="reveal">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-chip bg-emerald-placeholder px-3 py-1.5 text-sm font-medium text-emerald">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-emerald" />
            {t("home.availability")}
          </p>

          <h1 className="mt-6 text-2xl font-medium sm:text-3xl">
            {t("home.greeting")}{" "}
            <span className="mx-auto mt-1 block w-fit bg-gradient-to-r from-emerald to-violet bg-clip-text text-[clamp(3rem,15vw,5rem)] font-extrabold leading-tight tracking-tight text-transparent lg:mx-0">
              Malwina.
            </span>
          </h1>

          <p className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
            {t("home.subtitle")}
          </p>

          <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground lg:mx-0">
            {t("home.lead")}
          </p>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
          <Link to="/work" className="button-primary px-5 py-3 active:scale-95">
            {t("home.cta.work")}
          </Link>

          <Link to="/contact" className="button-secondary border-violet px-5 py-3 active:scale-95">
            {t("home.cta.contact")}
          </Link>
        </div>

        <p lang="en" className="mt-6 inline-flex items-center gap-3 text-sm font-medium tracking-wide text-foreground">
          <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-gradient-to-r from-emerald to-violet" />
          From Code to Creation
        </p>
      </div>

      <div className="reveal reveal-delay-2 mx-auto w-full min-w-0 max-w-[560px]">
        <TypingCodeWindow />
      </div>
    </section>
  );
}