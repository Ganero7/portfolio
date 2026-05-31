"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { SkillGroup } from "@/content/site";

/**
 * Kompakte Skill-Karte mit aufklappbaren Details.
 *
 * Standard: Kategorie + die wichtigsten Skills (primaryCount, Default 4).
 * Aufgeklappt: alle Skills + optionale Erklärung zur Verwendung.
 *
 * Hinweis: Das Icon wird als fertig gerendertes Element (ReactNode) übergeben,
 * da Funktionen/Komponenten nicht von Server- an Client-Komponenten gereicht
 * werden dürfen.
 */
export default function ExpandableSkillCard({
  group,
  icon,
}: {
  group: SkillGroup;
  icon: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const primaryCount = group.primaryCount ?? 4;
  const primarySkills = group.skills.slice(0, primaryCount);
  const extraSkills = group.skills.slice(primaryCount);
  const hasMore = extraSkills.length > 0 || Boolean(group.usage);
  const panelId = `skill-details-${group.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="card card-hover flex h-full flex-col">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
          {icon}
        </span>
        <h3 className="font-semibold text-slate-900 dark:text-white">
          {group.title}
        </h3>
      </div>

      {/* Wichtigste Skills (immer sichtbar) */}
      <div className="mt-4 flex flex-wrap gap-2">
        {primarySkills.map((s) => (
          <span key={s} className="tag">
            {s}
          </span>
        ))}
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
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {extraSkills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {extraSkills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            )}
            {group.usage && (
              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {group.usage}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {hasMore && (
        <div className="mt-5 pt-1">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="btn-ghost px-0 text-sm"
          >
            {open ? "Weniger anzeigen" : "Mehr anzeigen"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
