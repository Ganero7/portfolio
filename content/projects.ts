/**
 * Projektdaten / Project data.
 *
 * Ein neues Projekt hinzufügen:
 *   1. Kopiere ein bestehendes Objekt im `projects`-Array.
 *   2. Ändere `slug` (muss eindeutig sein, wird zur URL: /projects/<slug>).
 *   3. Passe Titel, Texte, Features, Technologien und Screenshots an.
 *   4. Lege passende Bilder unter /public/projects/ ab.
 *
 * Add a new project by copying an object below and editing its fields.
 */

export type Screenshot = {
  /** Pfad relativ zu /public, z. B. "/projects/finance-login.svg" */
  src: string;
  /** Beschreibt die FUNKTION, nicht private Daten (siehe Datenschutz-Hinweis). */
  caption: string;
};

export type WorkflowStep = {
  /** Kurzes Label für die Animation, z. B. "Scan" */
  label: string;
  /** Lucide-Icon-Name (siehe components/WorkflowAnimation.tsx) */
  icon: string;
  /** Optionale kurze Beschreibung des Schritts */
  description?: string;
};

export type Project = {
  slug: string;
  /**
   * Steuert, ob das Projekt als große "Featured"-Karte (true) oder als
   * kompakte, aufklappbare Karte unter "Weitere Projekte" (false) erscheint.
   * Fehlt das Feld, gilt das Projekt als nicht hervorgehoben (false).
   */
  featured?: boolean;
  title: string;
  shortTitle: string;
  /** Kurzbeschreibung für die Projektkarte auf der Startseite */
  summary: string;
  /** Lange Beschreibung auf der Detailseite */
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  learned: string[];
  /** Wichtigste Highlights für die Projektkarte (3–4 Punkte) */
  highlights: string[];
  /** Optionale animierte Workflow-Schritte (z. B. AI Document Sorter) */
  workflow?: WorkflowStep[];
  /** Screenshot-Galerie auf der Detailseite (Platzhalter ersetzen!) */
  screenshots: Screenshot[];
};

export const projects: Project[] = [
  {
    slug: "ai-document-sorter",
    featured: true,
    title: "KI-Dokumentensortierer",
    shortTitle: "AI Document Sorter",
    summary:
      "Ein serverbasierter Automatisierungsdienst, der gescannte PDFs automatisch erkennt, mit Gemini AI analysiert, umbenennt, einsortiert und per Telegram benachrichtigt.",
    description:
      "Ein serverbasierter Automatisierungsdienst, der gescannte PDF-Dokumente aus einem OneDrive-Scanordner automatisch erkennt, mit Gemini AI analysiert, passend umbenennt, in die richtige Ordnerstruktur einsortiert und anschließend eine Telegram-Benachrichtigung sendet.",
    problem:
      "Gescannte Dokumente landen oft unsortiert in einem Scanordner. Das manuelle Umbenennen, Zuordnen und Verschieben kostet Zeit und ist fehleranfällig.",
    solution:
      "Ich habe einen Python-basierten Dienst entwickelt, der dauerhaft auf einem Ubuntu-Server läuft. Sobald ein neues PDF im Scanordner erscheint, wird es erkannt, analysiert, klassifiziert und automatisch in den richtigen Zielordner verschoben. Danach wird eine Telegram-Nachricht mit Dateiname, Person, Kategorie und Confidence-Wert gesendet.",
    features: [
      "Überwachung eines OneDrive-Scanordners",
      "Automatische PDF-Erkennung",
      "KI-Analyse mit Gemini",
      "Extraktion von Person, Datum, Kategorie und Dokumenttitel",
      "Automatische Dateiumbenennung",
      "Sortierung in personenspezifische Ordner",
      "Telegram-Benachrichtigung nach erfolgreicher Verarbeitung",
      "Systemd-Service für dauerhaften 24/7-Betrieb",
      "Logging über journalctl",
      "Mehrere Analyseversuche bei Fehlern",
    ],
    technologies: [
      "Python",
      "Google Gemini API",
      "OneDrive",
      "rclone",
      "Ubuntu Server",
      "systemd",
      "Telegram Bot API",
      "PDF Processing",
      "Automation",
    ],
    learned: [
      "API-Integration",
      "Serverdienste unter Linux",
      "Fehlerbehandlung und Retry-Logik",
      "Automatisierung von Dokumentenworkflows",
      "Strukturierte Dateiorganisation",
      "Telegram-Bot-Integration",
      "Arbeiten mit systemd und Logs",
    ],
    highlights: [
      "KI-Analyse mit Google Gemini",
      "24/7-Betrieb als systemd-Service",
      "Automatische Sortierung & Telegram-Benachrichtigung",
    ],
    // Animierter Workflow statt GIF (siehe WorkflowAnimation-Komponente)
    workflow: [
      {
        label: "Scan",
        icon: "Printer",
        description: "Drucker scannt das Dokument",
      },
      {
        label: "OneDrive Upload",
        icon: "CloudUpload",
        description: "PDF erscheint im OneDrive-Scanordner",
      },
      {
        label: "AI Analyse",
        icon: "BrainCircuit",
        description: "Gemini AI analysiert das Dokument",
      },
      {
        label: "Rename & Sort",
        icon: "FolderTree",
        description: "Datei wird umbenannt und einsortiert",
      },
      {
        label: "Telegram Notification",
        icon: "Send",
        description: "Telegram-Benachrichtigung wird gesendet",
      },
    ],
    // TODO: Ersetze diese Platzhalter durch echte Screenshots in /public/projects/
    screenshots: [
      {
        src: "/projects/ai-server-log.svg",
        caption: "Server-Log: Verarbeitung eines neuen Dokuments (journalctl)",
      },
      {
        src: "/projects/ai-telegram.svg",
        caption: "Telegram-Benachrichtigung nach erfolgreicher Verarbeitung",
      },
      {
        src: "/projects/ai-renamed-file.svg",
        caption: "Automatisch umbenannte und einsortierte Datei",
      },
    ],
  },
  {
    slug: "finance-manager",
    featured: true,
    title: "Finanz Manager",
    shortTitle: "Finance Manager",
    summary:
      "Eine Windows-Desktop-Anwendung zur Verwaltung von Einnahmen und Ausgaben für mehrere Firmen – mit Auswertungen, Historie, Benutzer- und Mitarbeiterverwaltung.",
    description:
      "Eine Windows-Desktop-Anwendung zur Verwaltung von Einnahmen und Ausgaben für mehrere Firmen. Die Anwendung ermöglicht das Erfassen, Filtern, Auswerten und Nachverfolgen von Geschäftstransaktionen sowie die Verwaltung von Mitarbeitern, Benutzern und Datenbanken.",
    problem:
      "Kleine Unternehmen oder Selbstständige brauchen oft eine einfache Möglichkeit, Einnahmen, Ausgaben, Löhne, Fixkosten und weitere Kosten übersichtlich zu erfassen, ohne direkt mit einer Datenbank arbeiten zu müssen.",
    solution:
      "Ich habe eine Desktop-Anwendung entwickelt, mit der Transaktionen strukturiert eingetragen und später ausgewertet werden können. Nutzer können Einnahmen und Ausgaben erfassen, einer Firma zuordnen, Kategorien auswählen, Mehrwertsteuer berechnen, Rechnungsnummern speichern und die Daten über Tabellen, Historie und Auswertungen analysieren.",
    features: [
      "Login-Fenster mit Benutzeranmeldung",
      "Neue Transaktion als Einnahme oder Ausgabe erfassen",
      "Auswahl mehrerer Firmen",
      "Kategorien wie Einnahmen, Lohn, Fixkosten und Unfixkosten",
      "Eingabefelder für Datum, Firmenname, Artikel, Betrag, Mehrwertsteuer, Rechnungsnummer, Zahlungsart und Notiz",
      "Unterstützung von 7% und 19% Mehrwertsteuer",
      "Zahlungsart, zum Beispiel Bar",
      "Übersicht aller Transaktionen",
      "Bearbeiten und Löschen von Transaktionen",
      "Filter nach Firma, Typ, Kategorie und Zeitraum",
      "Historie mit Benutzer, Aktion und Zeitraumfilter",
      "Auswertungen mit Gesamtsumme, Einnahmen, Ausgaben, MwSt., Saldo und Mitarbeiterkosten",
      "Diagramm-/Kreisdiagramm-Ansicht für Finanzübersicht",
      "PDF-Export der Auswertungen",
      "Mitarbeiterverwaltung mit Mitarbeiter-ID, Name, Aktiv-Status",
      "Zugangsverwaltung mit Benutzername, Passwort, vollständigem Namen und Rolle",
      "Datenbankverwaltung zum Auswählen, Erstellen und Anzeigen einer Access-Datenbank",
    ],
    technologies: [
      "C#",
      "WinForms",
      "Microsoft Access Database",
      "SQL",
      "Windows Desktop Development",
      "DataGridView",
      "Charts",
      "PDF Export",
      "Authentication",
      "CRUD Operations",
    ],
    learned: [
      "Aufbau einer vollständigen Desktop-Anwendung",
      "Datenbankanbindung mit Microsoft Access",
      "CRUD-Funktionen für Transaktionen, Benutzer und Mitarbeiter",
      "Benutzeroberflächen mit WinForms",
      "Filter- und Suchfunktionen",
      "Auswertungen und Diagramme",
      "Rollen-/Benutzerverwaltung",
      "Strukturierung von Geschäftsprozessen in Software",
    ],
    highlights: [
      "Multi-Firmen Einnahmen-/Ausgabenverwaltung",
      "Auswertungen, Diagramme & PDF-Export",
      "Benutzer-, Mitarbeiter- & Datenbankverwaltung",
    ],
    // TODO: Ersetze diese Platzhalter durch echte Screenshots in /public/projects/
    // Datenschutz-Hinweis: Private Firmennamen auf den echten Screenshots unkenntlich machen.
    screenshots: [
      { src: "/projects/finance-login.svg", caption: "Login-Fenster mit Benutzeranmeldung" },
      { src: "/projects/finance-new.svg", caption: "Neue Transaktion erfassen (Einnahme/Ausgabe)" },
      { src: "/projects/finance-list.svg", caption: "Übersicht aller Transaktionen mit Filtern" },
      { src: "/projects/finance-history.svg", caption: "Historie mit Benutzer und Zeitraumfilter" },
      { src: "/projects/finance-reports.svg", caption: "Auswertungen mit Summen und Diagrammen" },
      { src: "/projects/finance-employees.svg", caption: "Mitarbeiterverwaltung" },
      { src: "/projects/finance-access.svg", caption: "Zugangsverwaltung (Benutzer & Rollen)" },
      { src: "/projects/finance-database.svg", caption: "Datenbankverwaltung (Access)" },
    ],
  },
  {
    slug: "excel-vba-kunden-rechnungen",
    featured: false,
    title: "Kunden- und Rechnungsverwaltung mit Excel/VBA",
    shortTitle: "Excel VBA Business Tool",
    summary:
      "Excel/VBA-Tool zur Verwaltung von Kunden, Rechnungen, Artikeln und Preisen. Die Anwendung nutzt UserForms, Makros und Formeln, um Rechnungen schneller zu erstellen und manuelle Eingabefehler zu reduzieren.",
    description:
      "Eine Excel-basierte Anwendung zur Verwaltung von Kunden, Rechnungen, Artikeln und Preisen. Das Projekt wurde entwickelt, um wiederkehrende Büroprozesse zu vereinfachen, Fehler bei der manuellen Eingabe zu reduzieren und Rechnungen schneller sowie strukturierter zu erstellen.",
    problem:
      "In kleinen Organisationen oder Unternehmen werden Kunden- und Rechnungsdaten oft manuell in Excel eingetragen. Das kostet Zeit und erhöht das Risiko von Tippfehlern, falschen Preisen, vergessenen Kundendaten oder unvollständigen Rechnungen.",
    solution:
      "Ich habe eine Excel-Anwendung mit VBA-Makros, UserForms, verbundenen Tabellen und Formeln entwickelt. Mitarbeiter können Kundendaten über eine Benutzeroberfläche eintragen, Rechnungen automatisch erstellen und Kundendaten sowie Artikelpreise aus anderen Tabellen übernehmen lassen. Dadurch wird der Arbeitsprozess vereinfacht und die Fehlerquote reduziert.",
    features: [
      "Kundenverwaltung über eine eigene UserForm",
      "Eingabe von persönlichen Daten, Schulinformationen, Elterninformationen, Kursinformationen und Jobcenter-Daten",
      "Automatisches Speichern der Kundendaten in Excel-Tabellen",
      "Rechnungsformular mit professioneller Rechnungsansicht",
      "Automatisches Erstellen einer neuen Rechnung per Button",
      "Speichern und Drucken von Rechnungen per Button",
      "Automatische Rechnungsnummer",
      "Verbindung zwischen Kundenverwaltung, Artikelliste und Preistabelle",
      "Automatisches Ausfüllen von Kundendaten über Kundennummer",
      "Automatisches Ausfüllen von Artikeldaten und Preisen über Artikelnummer",
      "Excel-Formeln zur Berechnung von Gesamtbetrag, Rabatt, MwSt. und Endbetrag",
      "VBA-Makros zur Vereinfachung wiederkehrender Arbeitsschritte",
      "Reduzierung manueller Fehler bei Rechnungen und Kundendaten",
      "Strukturierte Trennung von Kunden, Preisen, Rechnungen und Formularen",
    ],
    technologies: [
      "Excel",
      "VBA",
      "UserForms",
      "Makros",
      "Excel-Formeln",
      "Tabellenverknüpfungen",
      "Rechnungsautomatisierung",
      "Datenverwaltung",
    ],
    learned: [
      "Automatisierung von Excel-Arbeitsprozessen mit VBA",
      "Erstellung von UserForms für einfache Dateneingabe",
      "Verbindung mehrerer Excel-Tabellen",
      "Nutzung von Formeln zur automatischen Berechnung",
      "Aufbau einer einfachen Kundenverwaltung",
      "Erstellung eines Rechnungsprozesses mit weniger manuellen Schritten",
      "Fehlerreduzierung durch strukturierte Eingabemasken",
      "Entwicklung praktischer Business-Tools für echte Arbeitsabläufe",
    ],
    highlights: [
      "Kunden-, Rechnungs- & Preisverwaltung in Excel",
      "UserForms, Makros & automatische Berechnungen",
      "Schnellere Rechnungen & weniger Eingabefehler",
    ],
    // TODO: Ersetze diese Platzhalter durch echte Screenshots in /public/projects/
    // Datenschutz-Hinweis: Private Kunden-/Firmennamen auf echten Screenshots unkenntlich machen.
    screenshots: [
      {
        src: "/projects/excel-invoice.svg",
        caption:
          "Automatisiertes Rechnungsformular mit Kundendaten, Positionen, Berechnungen und Makro-Buttons.",
      },
      {
        src: "/projects/excel-customer-form.svg",
        caption:
          "Benutzerfreundliche Eingabemaske zur strukturierten Erfassung von Kundendaten.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Hervorgehobene Projekte (große Karten auf der Startseite). */
export const featuredProjects = projects.filter((p) => p.featured);

/** Weitere Projekte (kompakte, aufklappbare Karten). */
export const otherProjects = projects.filter((p) => !p.featured);
