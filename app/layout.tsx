import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// TODO: Ersetze die Domain durch deine echte URL (für Open Graph / SEO).
const siteUrl = "https://your-domain.de";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdul Aziz Al Khatib – Softwareentwickler & Praxispartner gesucht",
    template: "%s | Abdul Aziz Al Khatib",
  },
  description:
    "Portfolio von Abdul Aziz Al Khatib: praktische Softwareentwicklung, Automatisierung und IT-Lösungen. Auf der Suche nach einem Praxispartner für ein duales Studium in Deutschland.",
  keywords: [
    "Softwareentwicklung",
    "Praxispartner",
    "Duales Studium",
    "Automatisierung",
    "Python",
    "C#",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Abdul Aziz Al Khatib" }],
  creator: "Abdul Aziz Al Khatib",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    title: "Abdul Aziz Al Khatib – Softwareentwickler",
    description:
      "Praktische Softwareentwicklung, Automatisierung und IT-Lösungen. Praxispartner für ein duales Studium gesucht.",
    siteName: "Abdul Aziz Al Khatib – Portfolio",
    // TODO: Ersetze /og-image.svg durch ein echtes Bild (empfohlen: 1200x630 PNG).
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdul Aziz Al Khatib – Softwareentwickler",
    description:
      "Praktische Softwareentwicklung, Automatisierung und IT-Lösungen.",
    images: ["/og-image.svg"],
  },
  robots: { index: true, follow: true },
};

// Verhindert ein Aufblitzen des falschen Themes vor dem Hydrieren (no-flash).
const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
