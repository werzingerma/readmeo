# readmeo

Desktop-App zum Erstellen von GitHub Profile READMEs. Drag & Drop, Live-Preview, kein Account nötig.

## Warum?

Wollte mein GitHub-Profil aufhübschen. Die ganzen Online-Generatoren waren entweder voll mit Werbung oder zu eingeschränkt. Also hab ich mir selbst was gebaut.

## Screenshot

![Screenshot](.github/assets/screenshot.png)

## Features

- Drag & Drop Block-Editor
- Live Markdown Preview
- Verschiedene Blöcke: Header, About, Tech Stack, GitHub Stats, Social Links, etc.
- Export als `.md`
- Läuft komplett lokal

## Installation

Download von den [Releases](https://github.com/werzingerma/readmeo/releases) (kommt bald).

Oder selbst bauen:

```bash
git clone https://github.com/werzingerma/readmeo.git
cd readmeo
npm install
npm run tauri build
```

Braucht Node.js 18+ und Rust 1.83+.

## Known Issues

- [ ] Preview laggt manchmal bei vielen Blöcken
- [ ] Undo/Redo fehlt komplett
- [ ] Block-Reihenfolge wird nicht gespeichert zwischen Sessions

## Was noch fehlt

- Import von existierenden READMEs
- Mehr Block-Typen (Spotify, WakaTime, etc.)
- Themes

## Dev

```bash
npm run dev          # Frontend im Browser
npm run tauri dev    # Volle Desktop-App
```

## Tech

Svelte 5, Tauri 2, TypeScript

## Lizenz

MIT
