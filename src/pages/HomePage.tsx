import { useReveal } from "../components/useReveal";
import Hero from "../components/Hero";
import TechStack from "../components/TechStack";
import AboutMe from "../components/AboutMe";
import FeaturedProjects from "../components/FeaturedProjects";

export default function HomePage() {
  useReveal();

  return (
    <>
      <Hero />
      <TechStack />
      <AboutMe />
      <FeaturedProjects />
    </>
  );
}