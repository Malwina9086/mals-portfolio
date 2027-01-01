import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { featuredProjects } from "../data/projects";


export default function FeaturedProjects() {
  const { t, lang } = useI18n();
  return (
    <section
      aria-labelledby="featured-projects"
      className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-8 lg:py-16"
    >
      <p className="text-sm font-semibold tracking-widest text-emerald">
        {t("home.featured.label")}
      </p>

      <h2
        id="featured-projects"
        className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
      >
        {t("home.featured.heading")}{" "}
        <span className="bg-gradient-to-r from-emerald to-violet bg-clip-text text-transparent">
          {t("home.featured.highlight")}
        </span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
        {t("home.featured.description")}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <article
            key={project.id}
            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-violet-chip bg-surface text-left motion-safe:transition-all motion-safe:duration-300 hover:border-violet/50 motion-safe:hover:-translate-y-1"
          >
            <div className="aspect-video overflow-hidden bg-violet-placeholder">
              {project.image ? (
               <img
  src={project.image}
  alt={project.title[lang]}
  loading="lazy"
  className="h-full w-full object-contain"
/>
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-placeholder to-violet-placeholder"
                >
                  <span className="bg-gradient-to-r from-emerald to-violet bg-clip-text text-7xl font-extrabold text-transparent">
                    M.
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald">
                {t(
                  project.id === "bookshelf"
                    ? "home.featured.team"
                    : "home.featured.individual"
                )}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-foreground">
                {project.title[lang]}
              </h3>

              <p className="mt-3 text-muted-foreground">
                {project.description[lang]}
              </p>

              <ul
                role="list"
                className="mt-5 flex flex-wrap gap-2"
              >
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-emerald-chip bg-emerald-placeholder px-3 py-1 text-xs font-medium text-emerald"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary px-4 py-2"
                  >
                    {t("work.demo")}
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary px-4 py-2"
                  >
                    {t("work.repo")}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <Link
        to="/work"
        className="button-secondary mt-8 px-5 py-3 motion-reduce:transition-none"
      >
        {t("home.featured.cta")}
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </Link>
    </section>
  );
}
