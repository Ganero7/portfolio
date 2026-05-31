import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { Project } from "@/content/projects";

/**
 * Projektkarte für die Startseite (zeigt Kurzinfos + Link zur Detailseite).
 */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card card-hover flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-accent-600 dark:text-accent-400">
            {project.shortTitle}
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {project.summary}
      </p>

      {/* Key highlights */}
      <ul className="mt-5 space-y-2">
        {project.highlights.map((h) => (
          <li
            key={h}
            className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      {/* Technologien (erste 6) */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.slice(0, 6).map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
        {project.technologies.length > 6 && (
          <span className="tag">+{project.technologies.length - 6}</span>
        )}
      </div>

      <div className="mt-6 pt-2">
        <Link
          href={`/projects/${project.slug}`}
          className="btn-primary w-full sm:w-auto"
        >
          Details ansehen
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
