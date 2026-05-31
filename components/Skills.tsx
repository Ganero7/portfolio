import {
  Code2,
  Layout,
  Database,
  ServerCog,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/content/site";
import Reveal from "./Reveal";

// Icon je Kategorie (Reihenfolge passend zu skillGroups in content/site.ts).
const icons = [Code2, Layout, Database, ServerCog, Sparkles, Wrench];

/**
 * Skills-Bereich, gruppiert nach Kategorien.
 */
export default function Skills() {
  return (
    <section id="skills" className="section bg-slate-50/60 dark:bg-slate-900/30">
      <div className="container-page">
        <Reveal>
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Technologien &amp; Fähigkeiten</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title} delay={(i % 3) * 0.08}>
                <div className="card card-hover h-full">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
