"use client";

import { Plus, Minus } from "lucide-react";

/**
 * Wiederverwendbarer runder Plus-/Minus-Button mit dezentem Hover-Text.
 *
 * Beispiel:
 *   <ShowMoreButton
 *     expanded={showMore}
 *     onClick={() => setShowMore(!showMore)}
 *     showText="Mehr Projekte anzeigen"
 *     hideText="Weniger anzeigen"
 *   />
 */
export default function ShowMoreButton({
  expanded,
  onClick,
  showText,
  hideText,
}: {
  expanded: boolean;
  onClick: () => void;
  showText: string;
  hideText: string;
}) {
  const label = expanded ? hideText : showText;

  return (
    <div className="group relative inline-flex flex-col items-center">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={expanded}
        aria-label={label}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-400 hover:text-accent-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-accent-500 dark:hover:text-accent-400 dark:focus-visible:ring-offset-slate-950"
      >
        {expanded ? (
          <Minus className="h-5 w-5" />
        ) : (
          <Plus className="h-5 w-5" />
        )}
      </button>

      {/* Dezenter Hover-Text / Tooltip */}
      <span className="pointer-events-none absolute -bottom-8 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 dark:bg-slate-700">
        {label}
      </span>
    </div>
  );
}
