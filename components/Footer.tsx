import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/content/site";

/**
 * Footer mit Name, kurzen Links und Copyright.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {year} {site.name}. Alle Rechte vorbehalten.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.contact.email}`}
            aria-label="E-Mail"
            className="text-slate-500 transition-colors hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400"
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href={site.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-500 transition-colors hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={site.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 transition-colors hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>

        <Link
          href="/#home"
          className="text-sm font-medium text-slate-500 transition-colors hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400"
        >
          Nach oben
        </Link>
      </div>
    </footer>
  );
}
