import { projects } from "@/content/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

/**
 * Bereich mit den hervorgehobenen Projekten (Karten -> Detailseiten).
 */
export default function FeaturedProjects() {
  return (
    <section id="projects" className="section">
      <div className="container-page">
        <Reveal>
          <span className="section-eyebrow">Projekte</span>
          <h2 className="section-title">Ausgewählte Projekte</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Praktische Anwendungen aus eigener Initiative – mit Fokus auf echten
            Nutzen, Automatisierung und sauberer Umsetzung.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
