import { Link } from "react-router-dom";
import { useI18n } from "../i18n";

export default function AboutMe() {
  const { t } = useI18n();

  const cards = [
    {
      title: t("home.about.development"),
      description: t("home.about.developmentText"),
      path: "M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
    },
    {
      title: t("home.about.solving"),
      description: t("home.about.solvingText"),
      path: "M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8H9Zm1 3h4m-3 2h2",
      violet: true,
    },
    {
      title: t("home.about.learning"),
      description: t("home.about.learningText"),
      path: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    },
  ];

  return (
    <section
      aria-labelledby="about-me"
      className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-8 lg:py-16"
    >
      <p className="text-sm font-semibold tracking-widest text-emerald">
        {t("home.about.label")}
      </p>

      <h2
        id="about-me"
        className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
      >
        {t("home.about.heading")}{" "}
        <span className="mx-auto block w-fit bg-gradient-to-r from-emerald to-violet bg-clip-text leading-tight text-transparent">
          {t("home.about.highlight")}
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
        {t("home.about.description")}
      </p>

      <ul role="list" className="mt-8 grid gap-5 md:grid-cols-3">
        {cards.map(({ title, description, path, violet }) => (
          <li
            key={title}
            className={`rounded-2xl border bg-surface p-5 motion-safe:transition-colors lg:p-8 ${
              violet
                ? "border-violet-chip hover:border-violet/50"
                : "border-emerald-chip hover:border-emerald/50"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`mx-auto h-12 w-12 rounded-xl p-2.5 ${
                violet
                  ? "bg-violet-placeholder text-violet"
                  : "bg-emerald-placeholder text-emerald"
              }`}
            >
              <path d={path} />
            </svg>

            <h3 className="mt-4 text-xl font-semibold text-foreground">
              {title}
            </h3>

            <p className="mt-2 text-muted-foreground">
              {description}
            </p>
          </li>
        ))}
      </ul>

      <Link
        to="/resume"
        className="button-secondary mt-8 px-5 py-3 motion-reduce:transition-none"
      >
        {t("home.about.cta")}
      </Link>
    </section>
  );
}