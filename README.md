# Portfolio – Abdul Aziz Al Khatib

Ein professionelles, minimalistisches und responsives Entwickler-Portfolio,
gebaut mit **Next.js (App Router) + TypeScript + Tailwind CSS**.
Ziel: einen Praxispartner für ein duales Studium in Deutschland zu finden.

- One-Page-Portfolio mit Hero, Über mich, Projekten, Skills, Arbeitsweise und Kontakt
- Zwei Projekt-Detailseiten (`/projects/ai-document-sorter`, `/projects/finance-manager`)
- Animierter Workflow (Framer Motion) statt GIF
- Light/Dark Mode, Smooth-Scroll-Navigation, responsives Mobile-Menü
- Inhalte zentral in `content/` pflegbar
- SEO- und Open-Graph-Metadaten

---

## 1. Ordnerstruktur

```
.
├── app/
│   ├── layout.tsx                 # Root-Layout, SEO/OG-Metadaten, Theme-Script (no-flash)
│   ├── page.tsx                   # Startseite (setzt die Sektionen zusammen)
│   ├── globals.css                # Tailwind + wiederverwendbare Klassen (btn, card, ...)
│   ├── not-found.tsx              # 404-Seite
│   └── projects/
│       └── [slug]/page.tsx        # Projekt-Detailseiten (statisch generiert)
│
├── components/                    # Wiederverwendbare Komponenten
│   ├── Header.tsx                 # Fixierte Navigation + Mobile-Menü
│   ├── Hero.tsx                   # Hero mit Name, Headline, Buttons
│   ├── About.tsx                  # Über mich
│   ├── FeaturedProjects.tsx       # Listet die Projektkarten
│   ├── ProjectCard.tsx            # Einzelne Projektkarte
│   ├── ProjectDetail.tsx          # Vollständige Projekt-Detailansicht
│   ├── WorkflowAnimation.tsx      # Animierter Workflow (AI Document Sorter)
│   ├── ScreenshotGallery.tsx      # Galerie mit Lightbox
│   ├── Skills.tsx                 # Skills nach Kategorien
│   ├── HowIWork.tsx               # Arbeitsweise + Was ich suche
│   ├── Contact.tsx                # Kontaktbereich
│   ├── Footer.tsx                 # Footer
│   ├── ThemeToggle.tsx            # Light/Dark Umschalter
│   └── Reveal.tsx                 # Dezente Scroll-Animation
│
├── content/                       # >>> HIER Inhalte pflegen <<<
│   ├── site.ts                    # Persönliche Daten, Texte, Skills, Kontakt, Navigation
│   └── projects.ts                # Alle Projekte (Texte, Features, Screenshots, Workflow)
│
├── public/
│   ├── og-image.svg               # Open-Graph-Platzhalter (durch PNG ersetzen)
│   ├── cv.pdf                     # (selbst hinzufügen) Lebenslauf
│   └── projects/                  # Screenshot-Platzhalter (SVG) -> durch echte ersetzen
│
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## 2. Wo kann ich Texte ändern?

Fast alle Inhalte liegen in zwei Dateien – **keine Komponenten anfassen nötig**:

- **`content/site.ts`**
  - `site.name`, `site.hero` (Headline/Subheadline)
  - `site.about` (Über-mich-Text)
  - `site.howIWork` (Arbeitsweise + Was ich suche)
  - `site.contact` (E-Mail, GitHub, LinkedIn, Standort) – **Platzhalter-Links ersetzen**
  - `site.resumeUrl` (Pfad zum Lebenslauf, Standard: `/cv.pdf`)
  - `skillGroups` (Skill-Kategorien)
  - `navLinks` (Navigationspunkte)

- **`content/projects.ts`**
  - Pro Projekt: Titel, Beschreibung, `problem`, `solution`, `features`,
    `technologies`, `learned`, `highlights`, `workflow` und `screenshots`.

### Ein neues Projekt hinzufügen
1. In `content/projects.ts` ein bestehendes Objekt im `projects`-Array kopieren.
2. `slug` ändern (eindeutig, wird zur URL `/projects/<slug>`).
3. Texte, Features, Technologien und Screenshots anpassen.
4. Die Detailseite wird automatisch erzeugt (`generateStaticParams`).

---

## 3. Wo kommen die Screenshots hin?

- Echte Bilder in **`public/projects/`** ablegen.
- In `content/projects.ts` den `src`-Pfad jedes Screenshots anpassen
  (z. B. `/projects/finance-login.png`).
- Die vorhandenen `*.svg`-Dateien sind nur Platzhalter und können ersetzt werden.
- **Datenschutz:** Private Firmennamen auf den Screenshots vorher unkenntlich
  machen. Die `caption` beschreibt die Funktion, nicht private Daten.
- **Lebenslauf:** PDF unter `public/cv.pdf` ablegen (oder `site.resumeUrl` anpassen).
- **Open Graph:** `public/og-image.svg` durch ein 1200×630 PNG ersetzen und in
  `app/layout.tsx` den Pfad aktualisieren.

---

## 4. Lokal starten

Voraussetzung: **Node.js 18.18+** (empfohlen: Node 20).

```bash
# Abhängigkeiten installieren
npm install

# Entwicklungsserver starten (http://localhost:3000)
npm run dev

# Produktions-Build erstellen und lokal testen
npm run build
npm run start
```

---

## 5. Auf GitHub pushen

```bash
git init
git add .
git commit -m "Initiales Portfolio"

# Repository auf GitHub anlegen, dann:
git branch -M main
git remote add origin https://github.com/<dein-benutzername>/<repo>.git
git push -u origin main
```

> `node_modules`, `.next` und `.env*` sind bereits über `.gitignore` ausgeschlossen.

---

## 6. Deployment auf einem Ubuntu-Server

### Variante A: Node-Prozess mit PM2 + Nginx (empfohlen)

```bash
# Auf dem Server: Node 20 installieren
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Projekt holen und bauen
git clone https://github.com/<dein-benutzername>/<repo>.git
cd <repo>
npm ci
npm run build

# Mit PM2 dauerhaft betreiben
sudo npm install -g pm2
pm2 start "npm run start" --name portfolio
pm2 save
pm2 startup        # Autostart-Befehl ausführen, der ausgegeben wird
```

Next.js läuft standardmäßig auf Port **3000**. Nginx als Reverse-Proxy davor:

```nginx
# /etc/nginx/sites-available/portfolio
server {
    listen 80;
    server_name deine-domain.de;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# HTTPS mit Let's Encrypt (optional)
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d deine-domain.de
```

**Update-Workflow auf dem Server:**

```bash
cd <repo>
git pull
npm ci
npm run build
pm2 restart portfolio
```

### Variante B: Statischer Export (nur statisches Hosting)

Da diese Seite vollständig statisch ist, kann sie auch exportiert werden.
In `next.config.js` ergänzen: `output: "export"`, dann:

```bash
npm run build       # erzeugt den Ordner ./out
```

Den Inhalt von `./out` über Nginx als statische Dateien ausliefern
(`root /var/www/portfolio;`). Hinweis: Bei `output: "export"` wird die
Bildoptimierung von `next/image` deaktiviert – ggf. `images.unoptimized: true`
setzen.

---

## Tech-Stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · Framer Motion · lucide-react
