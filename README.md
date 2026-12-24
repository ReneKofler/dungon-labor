# Dungeon-Labor

Ein eigenständiges, browserbasiertes Fantasy-Dungeon-Brettspiel für 2–6 Menschen und Bots, mit Hexagon-Spielfeld, elf Helden, 22 Fähigkeiten und einer Monte-Carlo-Simulation zur Spielbalance.

**Stand:** Regelstand 26.

## Lokal starten

Die Angular-App benötigt Node.js ab 24.15 innerhalb der 24er-Reihe.

```bash
npm ci
npm start
```

Öffne anschließend http://localhost:4200 im Browser. Die Spielanleitung ist unter `/anleitung` erreichbar. Der Service Worker und das Web-App-Manifest ermöglichen die Installation in kompatiblen Browsern über HTTPS oder localhost.

`npm run build` erzeugt die Website in `dist/dungeon-labor/browser`. Für Vercel enthält `vercel.json` die Installations- und Build-Befehle, den Ausgabeordner und die Weiterleitungen für direkte Seitenaufrufe.

## Vorräte und Räume

Für jeden Spieler, auch für Bots, kommen drei Heiltränke, zwei Runen und zwei Teleportationsschriftrollen in den gemeinsamen Raumstapel. Jeder Held startet mit leerem Inventar. Das Inventar fasst zu Beginn vier Gegenstände.

Mit einer Teleportationsschriftrolle kannst du im eigenen Zug zum Feld eines anderen Helden springen. Die Rolle wird verbraucht. Der Sprung kostet keine Ausdauer und am Ziel gelten die üblichen Regeln für das Betreten des Feldes.

Jede Partie enthält acht Schatztruhen, 34 normale Monster und einen Drachen. Die acht Knochenspäher tragen je einen Schlüssel. 20 Monster tragen Waffen. Sechs schwache Gegner geben ausschließlich Erfahrung. Für jede Begegnung gibt es ein Raumplättchen. Dazu kommen 47 weitere Dungeonplättchen, darunter acht Portale, acht Heilbrunnen und fünf gerade Gänge. Das Startlager liegt von Anfang an aus.

## Erfahrung und Level

Ein gewonnener Kampf gibt EP in Höhe der Kampfstärke des Gegners. Ab 15 EP (Level 2) hat ein Held 1 Ausdauer und 1 Lebenspunkt mehr sowie sechs Inventarplätze. Ab 40 EP (Level 3) kommen ein roter Würfel mit den Werten 1 bis 3 und zwei weitere Inventarplätze hinzu. Höhlenratten, Gruftfledermäuse und Kellerspinnen geben ausschließlich Erfahrung. Stärkere Gegner werden am Anfang seltener gezogen.

## Plättchen platzieren

Tippe auf ein erreichbares Fragezeichen, um die türkisfarbene Vorschau zu öffnen. Die Pfeile **↶** und **↷** direkt über dem Feld wechseln zwischen den Ausrichtungen mit Rückweg. Gibt es nur eine passende Lage, bleiben die Pfeile deaktiviert.

Mit **Setzen** betrittst du das Feld für eine Ausdauer. Bei einem Raum wird dann die Begegnung aufgedeckt. Bots wählen automatisch eine passende Ausrichtung.

## Feldinfos auf der Karte

Tippe auf ein Symbol oder ein Heldenporträt, um den Inhalt eines Feldes, die anwesenden Helden und offene Wege zu sehen. Das funktioniert auch auf entfernten Feldern. Solange du liest, warten die Bots. Fragezeichen bleiben bis zum Erkunden verdeckt.

Bei erreichbaren Zielen kannst du im Dialog einen Zug auslösen. Für einen direkten Zug tippe neben das Symbol auf die goldene Feldfläche.

## Spielende

Nach dem Drachensieg bleibt der Dialog mit dem letzten Kampfwurf und der Endwertung offen. **Zum Spielfeld** oder die Esc-Taste schließt ihn. Mit **Spielende** lässt er sich erneut öffnen. Die Rubintruhe zählt 1,5 zum Truhenwert. Bei gleichem Höchstwert teilen sich die Helden den Sieg.

Wer gegen den Drachen unter dessen Kampfwert würfelt, wird sofort ohnmächtig. Zu Beginn seines nächsten Zugs wählt der Held das Startlager oder einen entdeckten Heilbrunnen und erwacht dort mit vollen Lebenspunkten. Das verbraucht alle Ausdauer und beendet den Zug. Bei Gleichstand bleibt der Held bei Bewusstsein.

## Illustrationen

Helden, Gegner, Begegnungen, Heilbrunnen, App-Symbole und das Bild im Spielende-Dialog folgen einem Papierschnitt-Stil. Garrons ausgewähltes Porträt war die Vorlage für die Bildserie. Die Grafik für den besiegten Drachen liegt in `src/assets/dragon-defeated-paper.webp`.

## Tests

```bash
npm test
```

## Aufbau

- `src/main.ts` – Angular-Start und Routen
- `src/engine.js` – gemeinsame Spiellogik für Menschen und Bots
- `src/expedition.ts` und `src/setup.ts` – Spielfläche und Spielerauswahl
- `src/board.js` – Darstellung und Bedienung der Dungeonkarte
- `src/tile-info.js` – Kartensymbole und Feldinfos
- `src/skill-dialog.js` – Fähigkeitserklärungen
- `src/sim-worker.js` – Simulation im Hintergrund
- `src/manual.component.ts` und `src/manual.component.html` – Spielanleitung
- `src/assets/` – Originalgrafiken, Helden, Monster und App-Symbole
- `src/*.mjs` – automatisierte Spiel- und Regressionstests

Der Mehrspielermodus läuft lokal im gemeinsamen Browser.
