"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Check } from "lucide-react";
import type { Project } from "@/content/projects";
import ScreenshotGallery from "./ScreenshotGallery";

/**
 * Kompakte Projektkarte mit aufklappbaren Details (für "Weitere Projekte").
 *
 * Standard: Titel, kurze Beschreibung und wichtigste Technologien.
 * Aufgeklappt: Problem, Lösung, Funktionen, Technologien, Gelerntes,
 * optionale Screenshot-Galerie und Link zur Detailseite.
 */
export default function ExpandableProjectCard({
  project,
}: {
  project: Project;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `project-details-${project.slug}`;

  return (
    <article className="card card-hover flex h-full flex-col">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-accent-600 dark:text-accent-400">
          {project.shortTitle}
        </p>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {project.summary}
      </p>

      {/* Wichtigste Technologien als kleine Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.slice(0, 4).map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
        {project.technologies.length > 4 && (
          <span className="tag">+{project.technologies.length - 4}</span>
        )}
      </div>

      {/* Aufklappbare Details */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-5 space-y-5 border-t border-slate-200 pt-5 dark:border-slate-800">
              <DetailBlock title="Problem" text={project.problem} />
              <DetailBlock title="Lösung" text={project.solution} />

              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Wichtigste Funktionen
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {project.features.slice(0, 6).map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Technologien
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Was ich gelernt habe
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.learned.map((l) => (
                    <span key={l} className="tag">
                      {l}
                    </span>
                  ))}
                </div>
              </div>

              {project.screenshots.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Einblicke
                  </h4>
                  <div className="mt-3">
                    <ScreenshotGallery screenshots={project.screenshots} />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Aktionen */}
      <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="btn-secondary"
        >
          {open ? "Details ausblenden" : "Details anzeigen"}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        <Link
          href={`/projects/${project.slug}`}
          className="btn-ghost px-2"
        >
          Projektseite öffnen
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

function DetailBlock({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
        {title}
      </h4>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {text}
      </p>
    </div>
  );
}
