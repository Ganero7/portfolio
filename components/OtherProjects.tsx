import { otherProjects } from "@/content/projects";
import ExpandableProjectCard from "./ExpandableProjectCard";
import Reveal from "./Reveal";

/**
 * Bereich mit weiteren (nicht hervorgehobenen) Projekten als kompakte,
 * aufklappbare Karten. Wird nur gerendert, wenn es solche Projekte gibt.
 */
export default function OtherProjects() {
  if (otherProjects.length === 0) return null;

  return (
    <section id="weitere-projekte" className="section pt-0">
      <div className="container-page">
        <Reveal>
          <h2 className="section-title">Weitere Projekte</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Kompakter Überblick – mit einem Klick lassen sich die vollständigen
            Details direkt hier aufklappen.
          </p>
        </Reveal>

        <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
          {otherProjects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.1}>
              <ExpandableProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
