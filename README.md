# Dungeon-Labor

Ein eigenständiges, browserbasiertes Fantasy-Dungeon-Brettspiel für 2–6 Menschen und Bots, mit Hexagon-Spielfeld, zehn Helden, 20 Fähigkeiten und einer Monte-Carlo-Simulation zur Spielbalance.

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

Für jeden Spieler, auch für Bots, kommen drei Heiltränke und zwei Runen in den gemeinsamen Raumstapel. Jeder Held startet mit leerem Inventar. Das Limit von vier mitgeführten Gegenständen bleibt bestehen.

Jede Partie enthält acht Schatztruhen, 28 normale Monster und einen Drachen. Die acht Knochenspäher tragen je einen Schlüssel. Die 20 übrigen Monster tragen Waffen. Für jede Begegnung gibt es ein Raumplättchen. Dazu kommen 47 weitere Dungeonplättchen, darunter acht Portale, acht Heilbrunnen und fünf gerade Gänge. Das Startlager liegt von Anfang an aus.

## Plättchen platzieren

Tippe auf ein erreichbares Fragezeichen, um die türkisfarbene Vorschau zu öffnen. Die Pfeile **↶** und **↷** direkt über dem Feld wechseln zwischen den Ausrichtungen mit Rückweg. Gibt es nur eine passende Lage, bleiben die Pfeile deaktiviert.

Mit **Setzen** betrittst du das Feld für eine Ausdauer. Bei einem Raum wird dann die Begegnung aufgedeckt. Bots wählen automatisch eine passende Ausrichtung.

## Feldinfos auf der Karte

Tippe auf ein Symbol oder ein Heldenporträt, um den Inhalt eines Feldes, die anwesenden Helden und offene Wege zu sehen. Das funktioniert auch auf entfernten Feldern. Solange du liest, warten die Bots. Fragezeichen bleiben bis zum Erkunden verdeckt.

Bei erreichbaren Zielen kannst du im Dialog einen Zug auslösen. Für einen direkten Zug tippe neben das Symbol auf die goldene Feldfläche.

## Spielende

Nach dem Drachensieg bleibt der Dialog mit dem letzten Kampfwurf und der Endwertung offen. **Zum Spielfeld** oder die Esc-Taste schließt ihn. Mit **Spielende** lässt er sich erneut öffnen. Die Rubintruhe zählt 1,5 zum Truhenwert. Bei gleichem Höchstwert teilen sich die Helden den Sieg.

<details>
<summary>Illustration des besiegten Drachen</summary>

Die integrierte Bildgenerierung hat die Illustration für `src/assets/dragon-defeated.webp` mit `src/assets/encounters.png` als Vorlage erstellt.

> Ein einzelnes, breites 2:1-Panoramabild für den Spielende-Dialog. Zeige den schwarzen Horndrachen aus dem linken unteren Referenzbild besiegt am Boden der gotischen Ruine. Der mächtige Kopf liegt seitlich mit geschlossenen Augen auf den Steinplatten im Vordergrund, Flügel und Klauen sind schlaff ausgestreckt. Detaillierte Fantasy-Malerei wie die Vorlage, goldenes Streiflicht auf dunklen Schuppen, kühler Nebel und letzte Funken. Keine Schrift, kein Rahmen, keine Collage, keine anderen Figuren, kein Blut.

</details>

## Würfelsimulation

Der Reiter **Würfel** startet mit 1.000 Würfen. Wähle 1W6 für einen Würfel oder 2W6 für die Summe zweier Würfel ohne Kampfboni. Du kannst bis zu 100.000 Würfe simulieren. Ein Wechsel der Würfelart oder der Anzahl startet eine neue Serie.

Die X-Achse zeigt die Wurfnummer, die Y-Achse das Ergebnis. Wähle einen Punkt aus oder gib eine Wurfnummer ein. **50 Würfe zeigen** vergrößert den Abschnitt mit dem ausgewählten Wurf. Häufigkeiten und Mittelwert beziehen sich immer auf die gesamte Serie.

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
- `src/dice.js` – Würfelsimulation und interaktives Punktdiagramm
- `src/skill-dialog.js` – Fähigkeitserklärungen
- `src/sim-worker.js` – Simulation im Hintergrund
- `src/manual.component.ts` und `src/manual.component.html` – Spielanleitung
- `src/assets/` – Originalgrafiken, Helden, Monster und App-Symbole
- `src/*.mjs` – automatisierte Spiel- und Regressionstests

Der Mehrspielermodus läuft lokal im gemeinsamen Browser.
