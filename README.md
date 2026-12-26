# Website Josef Engl – Energiekostenoptimierung (Entwurf 3)

Statische Website (HTML/CSS/JS, kein Build nötig) mit fester Struktur und fünf Stilen zur Auswahl.

## Struktur

- `index.html` – **Onepager**: Einstieg mit CTA „Energie-Check starten“ (primär) und „Direkt Kontakt aufnehmen“ (sekundär), drei Hebel, Vorgehen, Lösungen (filterbar), Check-Teaser, Neue Technologien, Netzwerk, Über mich, Kontakt-Hinweis
- `energie-check.html` – **Energie-Check**: vier Fragen → gewichtete Liste passender Hebel → „Ergebnis an Josef Engl senden“
- `kontakt.html` – **Kontakt**: Kontaktwege + Formular. Kommt man aus dem Check, sind Nachricht und Themen vorausgefüllt (Branche, Verbrauch, Gebäude, Themen, Top-4-Hebel); die Übernahme lässt sich entfernen
- `impressum.html`, `datenschutz.html` – Rechtliches (Datenschutz ist Platzhalter)

Die Check-Antworten werden nur im Browser (sessionStorage) an die Kontaktseite übergeben, nichts geht an einen Server.

## Technik

- `assets/content.js` – **alle Texte** an einer Stelle (inkl. Fragen des Energie-Checks)
- `assets/site.js` – baut die Seiten; oben `DRAFT` (Stil-Schalter an/aus) und `THEMES` (welche Fläche pro Stil hell/dunkel/Akzent ist)
- `assets/base.css` – Layout und Komponenten, `assets/themes.css` – die fünf Stile

## Stile (Entwurf)

Unten links auf jeder Seite schaltet ein Entwurfs-Schalter zwischen den Stilen um (wird im Browser gemerkt, auch per `?stil=1` bis `?stil=5`):
1. **Blau · technisch** 2. **Hell · persönlich** 3. **Gelb · plakativ** 4. **Grün · natürlich** 5. **Pastell · leicht**

Nach der Entscheidung: `DRAFT = false` in `site.js` und den gewählten Stil als Standard setzen.

Lokal ansehen: `python -m http.server 5173` im Ordner starten, dann http://localhost:5173 öffnen.

## Inhaltliche Leitlinien

- Keine Partnernamen, nur Partner-Kategorien. Den alten Steckbrief-PDF-Link (Netzoptimierung) bewusst nicht übernommen.
- Lösungen informativ beschreiben, ergänzt um „passt in keine Schublade“ und „Marktneuheiten mit Augenmaß“.
- Keine ungeprüften Versprechen (z. B. „bis zu 30 % Ersparnis“ von der alten Seite nicht übernommen). Der Energie-Check nennt keine Einsparbeträge.

## Offen vor Livegang

- [ ] Stil mit dem Kunden festlegen, Entwurfs-Schalter ausblenden, ungenutzte Stile entfernen
- [ ] Porträtfoto (und ggf. Logo) von Josef Engl
- [ ] Texte mit dem Kunden abstimmen, v. a. „Über mich“ und Lösungen
- [ ] Kontaktformular: aktuell öffnet es nur eine vorbereitete E-Mail → Formular-Dienst oder PHP-Mailer beim Hoster
- [ ] Schriften lokal einbinden statt über Google Fonts (DSGVO)
- [ ] Datenschutzerklärung erstellen, Impressum prüfen lassen
- [ ] Domain (z. B. energiekostenoptimierung-josef-engl.de) und Hosting
- [ ] Aktuellen Stand der BAFA-Förderung prüfen, bevor konkrete Fördersätze genannt werden
