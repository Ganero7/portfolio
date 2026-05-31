"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Layout,
  Database,
  FileSpreadsheet,
  ServerCog,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/content/site";
import type { SkillGroup } from "@/content/site";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import ShowMoreButton from "./ShowMoreButton";

// Maximal sichtbare Skill-Karten in der Standardansicht.
const VISIBLE_COUNT = 6;

// Icon je Kategorie (Reihenfolge passend zu skillGroups in content/site.ts).
const icons = [
  Code2,
  Layout,
  Database,
  Wrench,
  ServerCog,
  Sparkles,
  FileSpreadsheet,
];

/**
 * Skills-Bereich, gruppiert nach Kategorien.
 */
export default function Skills() {
  const [showMore, setShowMore] = useState(false);

  const visibleGroups = skillGroups.slice(0, VISIBLE_COUNT);
  const hiddenGroups = skillGroups.slice(VISIBLE_COUNT);

  return (
    <section id="skills" className="section bg-slate-50/60 dark:bg-slate-900/30">
      <div className="container-page">
        <Reveal>
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Technologien &amp; Fähigkeiten</h2>
        </Reveal>

        <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title} delay={(i % 3) * 0.08}>
                <SkillCard group={group} icon={<Icon className="h-5 w-5" />} />
              </Reveal>
            );
          })}
        </div>

        {/* Weitere Skill-Karten: gleiche Optik, per Plus-Button aufklappbar */}
        <AnimatePresence initial={false}>
          {showMore && hiddenGroups.length > 0 && (
            <motion.div
              key="more-skills"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="mt-5 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {hiddenGroups.map((group, j) => {
                  const Icon = icons[(VISIBLE_COUNT + j) % icons.length];
                  return (
                    <SkillCard
                      key={group.title}
                      group={group}
                      icon={<Icon className="h-5 w-5" />}
                    />
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {hiddenGroups.length > 0 && (
          <div className="mt-10 flex justify-center">
            <ShowMoreButton
              expanded={showMore}
              onClick={() => setShowMore((v) => !v)}
              showText="Mehr Skills anzeigen"
              hideText="Weniger anzeigen"
            />
          </div>
        )}
      </div>
    </section>
  );
}

/** Statische Skill-Karte: zeigt alle Skills der Gruppe direkt an. */
function SkillCard({ group, icon }: { group: SkillGroup; icon: ReactNode }) {
  return (
    <div className="card card-hover h-full">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
          {icon}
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
  );
}
