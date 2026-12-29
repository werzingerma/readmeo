# Readmeo

[![Windows-Build](https://github.com/werzingerma/readmeo/actions/workflows/build.yml/badge.svg)](https://github.com/werzingerma/readmeo/actions/workflows/build.yml)

Mit Readmeo baue ich meine GitHub-Profilseite aus einzelnen Blöcken zusammen. Die Vorschau zeigt sofort, wie sich eine Änderung auswirkt. Am Ende kopiere ich den Markdown-Text oder speichere ihn als `README.md`. Dafür brauche ich kein GitHub-Konto in der App.

![Readmeo mit Blockauswahl, Editor und Vorschau](.github/assets/screenshot.png)

## Windows-Version ausprobieren

Den Installer für Windows x64 gibt es im [Build-Verlauf](https://github.com/werzingerma/readmeo/actions/workflows/build.yml?query=branch%3Amain). Bei GitHub anmelden, einen erfolgreichen Lauf öffnen und unter **Artifacts** das Archiv **Readmeo-Windows-x64** herunterladen. Es enthält die Setup-Datei und ihre SHA-256-Prüfsumme.

Der Installer ist nicht digital signiert. Windows kann beim Start einen Warnhinweis anzeigen.

## Vom ersten Block zur README

1. Links **Header** auswählen und in der Mitte den Namen und die Kurzbeschreibung bearbeiten.
2. Weitere Blöcke hinzufügen und per Drag & Drop anordnen. Zur Auswahl stehen About Me, Tech Stack, GitHub Stats, Social Links, Projects und Custom für eigenes Markdown.
3. Rechts zwischen **Rendered** und **Raw** wechseln. Eingebettetes HTML erscheint in der Vorschau als Text und bleibt im Export erhalten.
4. Über **Copy** den Text kopieren oder mit **Export .md** eine Datei speichern. In der Desktop-App öffnet sich ein Speicherdialog, im Browser startet ein Download.

**Vor dem Schließen speichern.** Der Editor behält den Entwurf nur während der Sitzung. Undo und Redo fehlen noch. Der Text wird lokal verarbeitet. Externe Bilder wie Badges und GitHub-Statistiken lädt die Vorschau von den jeweiligen Anbietern.

## Lokal entwickeln

Für das Frontend verwende ich Node.js 22.15 oder neuer und npm. Die Desktop-App benötigt zusätzlich Rust Stable und die [Tauri-Systemvoraussetzungen](https://v2.tauri.app/start/prerequisites/) für das jeweilige Betriebssystem.

```sh
git clone https://github.com/werzingerma/readmeo.git
cd readmeo
npm ci
npm run dev
```

`npm run dev` startet die Browser-Version unter `http://localhost:1420`. Für die Desktop-Version den Vite-Prozess vorher beenden und `npm run tauri dev` starten.

## Tests und Build

```sh
npm run check
npm test
npm run build
```

Die Tests prüfen unter anderem die Reihenfolge der Blöcke, die Markdown-Vorschau und den Export mit einem simulierten Tauri-Dialog.

Unter Windows lässt sich der Installer so bauen.

```sh
npm run tauri -- build --ci --bundles nsis -- --locked
```

Das Ergebnis liegt in `src-tauri/target/release/bundle/nsis/`. Der [Workflow](.github/workflows/build.yml) prüft das Frontend, kompiliert den Rust-Code, startet die Anwendung kurz und stellt den Installer mit Prüfsumme bereit.

## Lizenz

[MIT](LICENSE)
