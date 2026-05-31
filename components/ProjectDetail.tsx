import Link from "next/link";
import { ArrowLeft, Check, AlertCircle, Lightbulb, GraduationCap } from "lucide-react";
import type { Project } from "@/content/projects";
import WorkflowAnimation from "./WorkflowAnimation";
import ScreenshotGallery from "./ScreenshotGallery";
import Reveal from "./Reveal";

/**
 * Detailansicht eines Projekts (genutzt von /projects/[slug]).
 */
export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="pt-28 pb-20 sm:pt-32">
      <div className="container-page">
        {/* Zurück-Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Zurück zu den Projekten
        </Link>

        {/* Kopfbereich */}
        <header className="mt-6 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent-600 dark:text-accent-400">
            {project.shortTitle}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {project.description}
          </p>
        </header>

        {/* Technologien */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        {/* Workflow-Animation (falls vorhanden) */}
        {project.workflow && (
          <section className="mt-14">
            <h2 className="section-title">So funktioniert es</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Der automatisierte Ablauf in fünf Schritten:
            </p>
            <div className="mt-6">
              <WorkflowAnimation steps={project.workflow} />
            </div>
          </section>
        )}

        {/* Problem & Lösung */}
        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card h-full">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400">
                  <AlertCircle className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Problem
                </h2>
              </div>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {project.problem}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card h-full">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Lösung
                </h2>
              </div>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {project.solution}
              </p>
            </div>
          </Reveal>
        </section>

        {/* Features */}
        <section className="mt-14">
          <h2 className="section-title">Funktionen</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Screenshots */}
        <section className="mt-14">
          <h2 className="section-title">Screenshots</h2>
          {/*
            DATENSCHUTZ-HINWEIS:
            Echte Screenshots unter /public/projects/ ablegen und die Pfade in
            content/projects.ts anpassen. Private Firmennamen vorher unkenntlich
            machen. Die Captions beschreiben die Funktion, nicht private Daten.
          */}
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Hinweis: Private Daten in den Screenshots sind aus Datenschutzgründen
            unkenntlich gemacht.
          </p>
          <div className="mt-6">
            <ScreenshotGallery screenshots={project.screenshots} />
          </div>
        </section>

        {/* Was ich gelernt habe */}
        <section className="mt-14">
          <div className="card">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Was ich gelernt habe
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.learned.map((l) => (
                <span key={l} className="tag">
                  {l}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-14 flex flex-wrap gap-3">
          <Link href="/#contact" className="btn-primary">
            Kontakt aufnehmen
          </Link>
          <Link href="/#projects" className="btn-secondary">
            Weitere Projekte
          </Link>
        </div>
      </div>
    </article>
  );
}
