"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/content/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import ShowMoreButton from "./ShowMoreButton";

/**
 * Projekte-Bereich: zeigt standardmäßig die ersten zwei Projekte als große
 * Karten. Weitere Projekte werden über einen runden Plus-Button als ebenso
 * große Karten ein-/ausgeblendet (dezente Animation).
 */
export default function FeaturedProjects() {
  const [showMore, setShowMore] = useState(false);

  const visibleProjects = projects.slice(0, 2);
  const hiddenProjects = projects.slice(2);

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
          {visibleProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* Weitere Projekte: gleiche große Karten, per Plus-Button aufklappbar */}
        <AnimatePresence initial={false}>
          {showMore && hiddenProjects.length > 0 && (
            <motion.div
              key="more-projects"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <h3 className="section-title mt-12 text-xl">Weitere Projekte</h3>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {hiddenProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {hiddenProjects.length > 0 && (
          <div className="mt-10 flex justify-center">
            <ShowMoreButton
              expanded={showMore}
              onClick={() => setShowMore((v) => !v)}
              showText="Mehr Projekte anzeigen"
              hideText="Weniger anzeigen"
            />
          </div>
        )}
      </div>
    </section>
  );
}
