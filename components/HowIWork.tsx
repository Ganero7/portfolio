import { Lightbulb, Target } from "lucide-react";
import { site } from "@/content/site";
import Reveal from "./Reveal";

/**
 * "Wie ich arbeite" + "Was ich suche".
 */
export default function HowIWork() {
  return (
    <section id="approach" className="section">
      <div className="container-page">
        <Reveal>
          <span className="section-eyebrow">Arbeitsweise</span>
          <h2 className="section-title">Wie ich arbeite &amp; was ich suche</h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card h-full border-l-4 border-l-accent-500">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Wie ich arbeite
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {site.howIWork.work}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card h-full border-l-4 border-l-accent-500">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                  <Target className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Was ich suche
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
                {site.howIWork.looking}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
