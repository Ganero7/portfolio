"use client";

import { motion } from "framer-motion";
import {
  Printer,
  CloudUpload,
  BrainCircuit,
  FolderTree,
  Send,
  ArrowRight,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";
import type { WorkflowStep } from "@/content/projects";

// Mapping von Icon-Namen (aus projects.ts) auf Lucide-Komponenten.
const iconMap: Record<string, LucideIcon> = {
  Printer,
  CloudUpload,
  BrainCircuit,
  FolderTree,
  Send,
};

/**
 * Animierter Workflow (statt GIF): zeigt die Schritte als Timeline mit
 * Step-Cards und Pfeilen. Horizontal auf Desktop, vertikal auf Mobile.
 */
export default function WorkflowAnimation({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 sm:p-8 dark:border-slate-800 dark:from-slate-900/60 dark:to-slate-950">
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:justify-between">
        {steps.map((step, i) => {
          const Icon = iconMap[step.icon] ?? BrainCircuit;
          const isLast = i === steps.length - 1;

          return (
            <div
              key={step.label}
              className="flex flex-col items-stretch gap-3 lg:flex-1 lg:flex-row lg:items-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="group flex flex-1 flex-col items-center rounded-xl border border-slate-200 bg-white px-4 py-5 text-center shadow-sm transition-colors hover:border-accent-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                  {/* Dezenter Puls-Ring */}
                  <motion.span
                    className="absolute inset-0 rounded-full bg-accent-400/30"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                  />
                  <Icon className="relative h-6 w-6" />
                </span>
                <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent-600 dark:text-accent-400">
                  Schritt {i + 1}
                </span>
                <span className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {step.label}
                </span>
                {step.description && (
                  <span className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
                    {step.description}
                  </span>
                )}
              </motion.div>

              {/* Verbindungs-Pfeil (außer nach dem letzten Schritt) */}
              {!isLast && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.15 + 0.1 }}
                  className="flex items-center justify-center text-accent-400"
                >
                  <ArrowDown className="h-5 w-5 lg:hidden" />
                  <ArrowRight className="hidden h-5 w-5 lg:block" />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
