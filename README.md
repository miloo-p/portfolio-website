# Personal Developer Portfolio

[![CI](https://github.com/miloo-p/portfolio-website/actions/workflows/ci.yml/badge.svg)](https://github.com/miloo-p/portfolio-website/actions/workflows/ci.yml)

**[Live Website ansehen](https://timo-boening.de)**

## Über das Projekt
Dieses Repository enthält den Quellcode meiner persönlichen Entwickler-Portfolio-Website. Die Seite dient als zentrale Anlaufstelle für meine abgeschlossenen Projekte und gibt einen Überblick über meinen Tech-Stack sowie meinen Werdegang.

Besonderer Wert wurde auf ein komplett eigenständiges UI/UX-Design gelegt. Abweichend vom regulären Curriculum habe ich das Design von Grund auf selbst konzipiert und in iterativen Feedbackschleifen in enger Abstimmung mit der Design-Abteilung der Developer Akademie verfeinert. Ziel war es, meine konzeptionelle Erfahrung als Mediengestalter nahtlos mit meinen neuen technischen Fähigkeiten in der Frontend-Entwicklung (Angular) zu vereinen.

## Tech-Stack
* **Framework:** Angular 21 (Standalone Components, Signals, zoneless)
* **Sprachen:** TypeScript, HTML5
* **Styling:** SCSS
* **Mehrsprachigkeit:** ngx-translate (Deutsch / Englisch)
* **Qualität:** Vitest, ESLint (angular-eslint), Prettier, GitHub Actions

## Kern-Features & Architektur
* **Modulare Angular-Architektur:** Strikte Aufteilung der UI in gekapselte, wiederverwendbare Komponenten (z. B. Project-Cards, Kontaktformular, Navigation).
* **Custom Styling (SCSS):** Bewusster Verzicht auf schwere CSS-Frameworks wie Bootstrap. Stattdessen wurde eine maßgeschneiderte, wartbare SCSS-Struktur mit globalen Variablen und Mixins implementiert, um das eigene Design-System pixelgenau umzusetzen.
* **Responsive Design:** Die gesamte Anwendung ist nahtlos responsiv entwickelt und bietet optimale Layout-Übergänge von Mobile bis Desktop.
* **Fallstudie als eigene Seite:** [IncuSync](https://timo-boening.de/projects/incusync) läuft unter `/projects/incusync` als lazy geladene Route, damit das Haupt-Bundle nicht wächst. Der Tab-Titel folgt der gewählten Sprache, der Canonical-Link der Route; die Infografiken sind eigenständige Komponenten. Nach demselben Muster zeigt [BubblePOP](https://timo-boening.de/projects/bubblepop) ein Konzept vor dem Pilotstart.
* **Formular-Validierung & API-Anbindung:** Implementierung eines Kontaktformulars mit clientseitiger Validierung, asynchronem Nachrichten-Versand und Honeypot gegen Spam.

## Designentscheidungen im Code
* **Fluid Tokens:** Schriftgrößen und Abstände wachsen per `clamp()` stufenlos von 375 auf 1440 px, statt an Breakpoints zu springen. Ein gemeinsamer Token `--section-space` sorgt für gleichmäßigen Rhythmus zwischen allen Sektionen.
* **Moderne CSS-Features:** Die Hover-Pille der Navigation folgt per *Anchor Positioning*, die aufsteigenden Ballons der Referenzen und das Ausblenden des Footer-Schriftzugs laufen über *Scroll-driven Animations*, der Dunkelmodus der Projekte blendet über eine registrierte `@property` weich über. Ohne Browser-Support bleiben die Elemente einfach statisch.
* **Scroll-Reveal ohne Bibliothek:** Eine kleine `appReveal`-Direktive auf Basis von `IntersectionObserver` blendet Inhalte beim Scrollen ein. Die Navigation markiert über denselben Mechanismus die aktuelle Sektion.
* **Barrierefreiheit:** Skip-Link, sichtbarer Fokus, echte Links und Buttons, Fokusfalle im Modal, Kontraste nach WCAG und vollständige Rücksicht auf `prefers-reduced-motion`.
* **Performance:** Bilder als WebP, optimierte SVGs, Lazy Loading unterhalb des sichtbaren Bereichs.

## Lokale Ausführung
Um das Projekt lokal auszuführen, klone das Repository und nutze die Angular CLI:

```bash
git clone https://github.com/miloo-p/portfolio-website.git
cd portfolio-website
npm install
npm start
```
Der Browser öffnet sich anschließend unter `http://localhost:4200/`.

| Befehl | Zweck |
|---|---|
| `npm start` | Dev-Server mit Live-Reload |
| `npm test` | Unit-Tests mit Vitest |
| `npm run lint` | ESLint für TypeScript und Templates |
| `npm run build` | Produktions-Build nach `dist/` |
