import { GraduationCap, Code2, Workflow } from "lucide-react";
import { site } from "@/content/site";
import Reveal from "./Reveal";

const points = [
  {
    icon: Code2,
    title: "Eigene Projekte",
    text: "Reale Anwendungen aus eigener Initiative entwickelt.",
  },
  {
    icon: Workflow,
    title: "Automatisierung",
    text: "Abläufe vereinfachen und Zeit sparen mit praktischen Tools.",
  },
  {
    icon: GraduationCap,
    title: "Praxispartner gesucht",
    text: "Für ein duales Studium in Deutschland.",
  },
];

/**
 * Über-mich-Bereich mit kurzem Text und drei Kernpunkten.
 */
export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <Reveal>
          <span className="section-eyebrow">Über mich</span>
          <h2 className="section-title">Wer ich bin</h2>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {site.about.text}
            </p>
          </Reveal>

          <div className="grid gap-4">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="card card-hover flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {p.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
