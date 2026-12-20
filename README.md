# Dungeon-Labor

Ein eigenständiges, browserbasiertes Fantasy-Dungeon-Brettspiel für 2–6 Menschen und Bots, mit Hexagon-Spielfeld, zehn Helden, 20 Fähigkeiten und einer Monte-Carlo-Simulation zur Spielbalance.

**Stand:** Regelstand 24.

## Lokal starten

Das Projekt ist eine statische Web-App ohne Framework und benötigt keine npm-Abhängigkeiten. Starte im Repository einen lokalen HTTP-Server:

```bash
python3 -m http.server 8000 --directory src
```

Öffne anschließend http://localhost:8000 im Browser. Die Spielanleitung ist unter `anleitung.html` erreichbar. Der Service Worker und das Web-App-Manifest ermöglichen die Installation in kompatiblen Browsern über HTTPS oder localhost.

## Tests

Mit Node.js 22 oder neuer:

```bash
npm test
```

## Aufbau

- `src/index.html` – Spiel und Simulation
- `src/engine.js` – gemeinsame Spiellogik für Menschen und Bots
- `src/app.js` – Benutzeroberfläche
- `src/skill-dialog.js` – Fähigkeitserklärungen
- `src/sim-worker.js` – Simulation im Hintergrund
- `src/anleitung.html` und `src/manual.js` – Spielanleitung
- `src/assets/` – Originalgrafiken, Helden, Monster und App-Symbole
- `src/*.mjs` – automatisierte Spiel- und Regressionstests

Für statisches Hosting kann der Ordner `src/` als Website-Wurzel veröffentlicht werden. Der Mehrspielermodus ist lokal (gemeinsamer Browser/PC), nicht netzwerkbasiert.
