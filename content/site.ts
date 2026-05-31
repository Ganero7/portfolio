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
export const skillGroups = [
  {
    title: "Software Development",
    skills: ["C#", "WinForms", "TypeScript", "JavaScript", "Python"],
  },
  {
    title: "Web & UI",
    skills: ["Next.js", "React", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Databases",
    skills: ["Microsoft Access", "SQL", "Data Modeling", "CRUD Operations"],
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
  },
  {
    title: "AI & APIs",
    skills: [
      "Gemini API",
      "AI Document Analysis",
      "API Integration",
      "Workflow Automation",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Windsurf", "Windows", "Linux"],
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
