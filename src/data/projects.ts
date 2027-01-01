import type { Lang } from "../i18n/dict";

export type Localized = Record<Lang, string>;

export type Project = {
  id: string;
  title: Localized;
  description: Localized;
  tech: string[];
  image?: string;
  placeholder?: string;
  demoUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    id: "ice-cream",
    title: { pl: "Ice Cream", en: "Ice Cream" },
    description: {
      pl: "Strona grupowa – sklep z lodami (responsive, animacje).",
      en: "Group project – an ice-cream shop site (responsive, animations).",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://mariusz-72.github.io/ice-cream-project-group-07/",
    image: `${import.meta.env.BASE_URL}assets/projects/ice-cream.jpg`,
  },
  {
    id: "bookshelf",
    title: { pl: "Bookshelf", en: "Bookshelf" },
    description: {
      pl: "Projekt grupowy – aplikacja do przeglądania książek.",
      en: "Group project – browse books with a clean UI.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
    demoUrl: "https://kglanos.github.io/goit-project-js/",
    image: `${import.meta.env.BASE_URL}assets/projects/bookshelf.jpg`,
  },
  {
    id: "website",
    title: { pl: "Web Studio", en: "Web Studio" },
    description: {
      pl: "Indywidualny projekt: sekcje, nawigacja, layout RWD.",
      en: "Solo project: sections, navigation, responsive layout.",
    },
    tech: ["HTML", "CSS"],
    demoUrl: "https://malwina9086.github.io/goit-markup-hw-08/",
    image: `${import.meta.env.BASE_URL}assets/projects/web-site.jpg`,
  },
  {
    id: "cat-breeds",
    title: { pl: "Cat Breeds Search", en: "Cat Breeds Search" },
    description: {
      pl: "Wyszukiwarka ras kotów korzystająca z publicznego API.",
      en: "Cat breeds search powered by a public API.",
    },
    tech: ["JavaScript", "REST API", "HTML", "CSS"],
    demoUrl: "https://malwina9086.github.io/goit-js-hw-10/",
    image: `${import.meta.env.BASE_URL}assets/projects/cats.jpg`,
  },
  {
    id: "image-finder",
    title: { pl: "Image Finder", en: "Image Finder" },
    description: {
      pl: "Wyszukiwanie obrazów po słowach kluczowych.",
      en: "Find images by keywords.",
    },
    tech: ["JavaScript", "REST API", "HTML", "CSS"],
    demoUrl: "https://malwina9086.github.io/goit-js-hw-11/",
    image: `${import.meta.env.BASE_URL}assets/projects/image-finder.jpg`,
  },
];

export const featuredProjects: Project[] = [
  ...projects.filter((project) => project.id === "bookshelf"),
  {
    id: "my-portfolio",
    title: {
      pl: "My Portfolio",
      en: "My Portfolio",
    },
    description: {
      pl: "Responsywne, dwujęzyczne portfolio stworzone w React i TypeScript, z trybem jasnym i ciemnym.",
      en: "A responsive, bilingual developer portfolio built with React and TypeScript, featuring light and dark modes.",
    },
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    demoUrl: "https://malwina9086.github.io/mals-portfolio/",
    repoUrl: "https://github.com/Malwina9086/mals-portfolio",
  },
];