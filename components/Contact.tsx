"use client";

import { useState } from "react";
import { Mail, Github, Linkedin, MapPin, Copy, Check } from "lucide-react";
import { site } from "@/content/site";
import Reveal from "./Reveal";

/**
 * Kontakt-Bereich mit E-Mail, GitHub, LinkedIn und Standort.
 * TODO: Links in content/site.ts (contact) auf echte Profile setzen.
 */
export default function Contact() {
  const [emailMenuOpen, setEmailMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = site.contact.email;

  const handleCopy = () => {
    navigator.clipboard
      ?.writeText(email)
      .then(() => {
        setCopied(true);
        window.setTimeout(() => {
          setCopied(false);
          setEmailMenuOpen(false);
        }, 1200);
      })
      .catch(() => {});
  };

  // Web-Dienste, damit jede:r unabhängig vom System schreiben kann.
  const emailOptions = [
    {
      label: "Gmail",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`,
    },
    {
      label: "Outlook",
      href: `https://outlook.office.com/mail/deeplink/compose?to=${email}`,
    },
  ];

  const items = [
    {
      icon: Mail,
      label: "E-Mail",
      value: site.contact.email,
      href: `mailto:${site.contact.email}`,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com",
      href: site.contact.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com",
      href: site.contact.linkedin,
    },
    {
      icon: MapPin,
      label: "Standort",
      value: site.contact.location,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="section bg-slate-50/60 dark:bg-slate-900/30">
      <div className="container-page">
        <Reveal>
          <span className="section-eyebrow">Kontakt</span>
          <h2 className="section-title">Lass uns sprechen</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Du suchst eine motivierte Praktikantin oder einen Studierenden für
            dein Unternehmen? Ich freue mich über deine Nachricht.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const isEmail = item.label === "E-Mail";
            const content = (
              <div className="card card-hover flex h-full flex-col items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-50 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 break-words font-medium text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            );

            return (
              <Reveal key={item.label} delay={i * 0.08}>
                {isEmail ? (
                  <div className="relative h-full">
                    <button
                      type="button"
                      onClick={() => setEmailMenuOpen((v) => !v)}
                      aria-haspopup="menu"
                      aria-expanded={emailMenuOpen}
                      className="block h-full w-full text-left"
                    >
                      {content}
                    </button>
                    {emailMenuOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          aria-hidden
                          onClick={() => setEmailMenuOpen(false)}
                        />
                        <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
                          <button
                            type="button"
                            onClick={handleCopy}
                            className="flex w-full items-center gap-2 border-b border-slate-100 px-4 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-accent-50 hover:text-accent-700 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-accent-900/30 dark:hover:text-accent-300"
                          >
                            {copied ? (
                              <Check className="h-4 w-4 text-green-600" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                            {copied ? "E-Mail kopiert" : "E-Mail kopieren"}
                          </button>
                          {emailOptions.map((opt) => (
                            <a
                              key={opt.label}
                              href={opt.href}
                              target={
                                opt.href.startsWith("http") ? "_blank" : undefined
                              }
                              rel="noopener noreferrer"
                              onClick={() => setEmailMenuOpen(false)}
                              className="block px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-accent-50 hover:text-accent-700 dark:text-slate-200 dark:hover:bg-accent-900/30 dark:hover:text-accent-300"
                            >
                              {opt.label}
                            </a>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ) : item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
