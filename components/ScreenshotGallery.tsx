"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ImageIcon } from "lucide-react";
import type { Screenshot } from "@/content/projects";

/**
 * Screenshot-Galerie mit einfacher Lightbox.
 * Captions beschreiben die Funktion – KEINE privaten Daten anzeigen.
 */
export default function ScreenshotGallery({
  screenshots,
}: {
  screenshots: Screenshot[];
}) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((shot, i) => (
          <figure key={shot.src} className="group">
            <button
              type="button"
              onClick={() => setActive(i)}
              className="relative block aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 transition-all hover:border-accent-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-800"
            >
              {/* Platzhalter-Hinweis sichtbar, bis echte Screenshots vorliegen */}
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                <ImageIcon className="h-3 w-3" />
                Vergrößern
              </span>
            </button>
            <figcaption className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Schließen"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-4xl"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900">
              <Image
                src={screenshots[active].src}
                alt={screenshots[active].caption}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 text-center text-sm text-slate-200">
              {screenshots[active].caption}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
