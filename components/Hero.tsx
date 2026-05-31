"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";

/**
 * Hero-Bereich mit Name, Headline, Subheadline und drei Call-to-Actions.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Dezenter Hintergrund-Verlauf */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent-200/40 blur-3xl dark:bg-accent-900/20" />
      </div>

      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-sm font-medium text-accent-700 dark:border-accent-800 dark:bg-accent-900/30 dark:text-accent-300">
            <span className="h-2 w-2 rounded-full bg-accent-500" />
            Praxispartner für duales Studium gesucht
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {site.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
            {site.hero.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {site.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#projects" className="btn-primary">
              Projekte ansehen
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#contact" className="btn-secondary">
              <Mail className="h-4 w-4" />
              Kontakt aufnehmen
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
