import { useI18n } from "../i18n";
import TechIcon from "./TechIcon";

const technologies = [
  { name: "JavaScript", color: "text-[#f7df1e]" },
  { name: "React", color: "text-[#087ea4] dark:text-[#61dafb]" },
  { name: "TypeScript", color: "text-[#3178c6]" },
  { name: "Node.js", color: "text-[#38843b]" },
  { name: "Git", color: "text-[#f05032]" },
];

export default function TechStack() {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="tech-stack"
      className="mx-auto max-w-7xl px-4 pb-12 sm:px-8 lg:pb-16"
    >
      <h2
        id="tech-stack"
        className="flex items-center justify-center gap-3 text-center text-sm font-semibold tracking-widest text-foreground"
      >
        <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-emerald" />
        {t("home.techStack")}
        <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-violet" />
      </h2>

      <ul role="list" className="mt-5 flex flex-wrap justify-center gap-3">
        {technologies.map(({ name, color }) => (
          <li
            key={name}
            className="flex items-center gap-2 rounded-full border border-violet-chip bg-surface px-4 py-2 text-sm font-semibold text-foreground"
          >
            <TechIcon name={name} className={`h-6 w-6 shrink-0 ${color}`} />
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}