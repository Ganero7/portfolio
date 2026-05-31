/**
 * Zentrale Seiteninhalte / Central site content.
 *
 * HIER kannst du fast alle Texte der Startseite ändern, ohne Komponenten
 * anzufassen. (Edit your personal info, headlines and contact links here.)
 */

export const site = {
  // --- Persönliche Daten / Personal info ---
  name: "Abdul Aziz Al Khatib",
  role: "Software Developer",
  location: "Deutschland",

  // --- Hero ---
  hero: {
    headline: "Softwareentwicklung, Automatisierung und praktische IT-Lösungen",
    subheadline:
      "Ich entwickle praktische Anwendungen, Automatisierungen und Tools, die echte Probleme lösen – von KI-gestützter Dokumentensortierung bis zu Business-Software für Finanzverwaltung.",
  },

  // --- About ---
  about: {
    text: "Ich interessiere mich für Softwareentwicklung, Automatisierung, Datenbanken, KI-gestützte Workflows und IT-Systeme. In meiner Freizeit entwickle ich eigene Anwendungen, um reale Probleme zu lösen und praktische Erfahrung zu sammeln. Mein Ziel ist es, einen passenden Praxispartner für mein Studium zu finden, bei dem ich meine Fähigkeiten weiterentwickeln und aktiv an echten Projekten mitarbeiten kann.",
  },

  // --- How I work / Was ich suche ---
  howIWork: {
    work: "Ich lege Wert auf praktische Lösungen, klare Strukturen und verständliche Bedienung. Beim Entwickeln achte ich darauf, dass Anwendungen nicht nur funktionieren, sondern auch im Alltag nutzbar sind. Besonders spannend finde ich Projekte, bei denen Software echte Abläufe automatisiert und Zeit spart.",
    looking:
      "Ich suche einen Praxispartner, bei dem ich meine Kenntnisse in Softwareentwicklung, Datenbanken, Automatisierung und IT-Systemen weiter ausbauen kann. Ich möchte an echten Projekten mitarbeiten, Neues lernen und meine praktischen Erfahrungen in einem professionellen Umfeld einsetzen.",
  },

  // --- Kontakt / Contact ---
  // TODO: Ersetze die Platzhalter durch deine echten Links.
  contact: {
    email: "khateep.ganero@gmail.com",
    github: "https://github.com/your-username", // TODO: GitHub-Link einsetzen
    linkedin: "https://www.linkedin.com/in/your-profile", // TODO: LinkedIn-Link einsetzen
    location: "Deutschland",
  },

  // --- Lebenslauf / CV ---
  // TODO: Lege deine PDF unter /public/cv.pdf ab oder ändere diesen Pfad.
  resumeUrl: "/cv.pdf",
};

// Skill-Gruppen / Skill categories.
// HIER kannst du Technologien hinzufügen oder entfernen.
//
// Anzeige-Logik (siehe components/Skills.tsx):
//   - Standard: Kategorie-Name + die ersten `primaryCount` Skills (Default 4).
//   - "Mehr anzeigen": alle Skills + optionale `usage`-Beschreibung.
// Optionale Felder pro Gruppe:
//   - primaryCount?: number  -> wie viele Skills standardmäßig sichtbar sind
//   - usage?: string         -> kurze Erklärung, wo du die Skills genutzt hast
export type SkillGroup = {
  title: string;
  skills: string[];
  primaryCount?: number;
  usage?: string;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Software Development",
    skills: ["C#", "WinForms", "TypeScript", "JavaScript", "Python", "VBA"],
    usage:
      "Eingesetzt beim Finanz Manager (C#/WinForms), dem KI-Dokumentensortierer (Python) und diesem Portfolio (TypeScript).",
  },
  {
    title: "Web & UI",
    skills: ["Next.js", "React", "Tailwind CSS", "Responsive Design"],
    usage:
      "Genutzt für den Aufbau dieses Portfolios als moderne, responsive Next.js-Anwendung.",
  },
  {
    title: "Databases",
    skills: ["Microsoft Access", "SQL", "Data Modeling", "CRUD Operations"],
    usage:
      "Verwendet im Finanz Manager für Datenmodellierung und CRUD-Operationen mit Microsoft Access.",
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Windsurf", "Windows", "Linux"],
    usage:
      "Tägliche Werkzeuge für Entwicklung, Versionsverwaltung und Arbeit unter Windows und Linux.",
  },
  {
    title: "Automation & Server",
    skills: [
      "Ubuntu Server",
      "systemd",
      "rclone",
      "OneDrive Automation",
      "Telegram Bot API",
    ],
    usage:
      "Genutzt für den 24/7-Betrieb des KI-Dokumentensortierers als systemd-Dienst auf einem Ubuntu-Server.",
  },
  {
    title: "AI & APIs",
    skills: [
      "Gemini API",
      "AI Document Analysis",
      "API Integration",
      "Workflow Automation",
    ],
    usage:
      "Verwendet zur KI-gestützten Dokumentenanalyse mit der Google-Gemini-API im Dokumentensortierer.",
  },
  {
    title: "Excel & Office Automation",
    skills: [
      "Excel",
      "VBA",
      "UserForms",
      "Makros",
      "Excel-Formeln",
      "Tabellenverknüpfungen",
      "Rechnungsautomatisierung",
    ],
    usage:
      "Eingesetzt im Excel/VBA-Tool zur Kunden- und Rechnungsverwaltung mit UserForms, Makros und automatischen Berechnungen.",
  },
];

// Navigations-Links / smooth-scroll navigation.
export const navLinks = [
  { label: "Über mich", href: "#about" },
  { label: "Projekte", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Arbeitsweise", href: "#approach" },
  { label: "Kontakt", href: "#contact" },
];
