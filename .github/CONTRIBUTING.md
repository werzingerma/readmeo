# Contributing

PRs welcome! Bei größeren Änderungen bitte vorher ein Issue aufmachen.

## Setup

```bash
npm ci
npm run check
npm test
npm run tauri dev
```

## Neuen Block hinzufügen

1. Type in `src/lib/stores/blocks.ts`
2. Editor UI in `src/lib/components/BlockEditor.svelte`
3. Markdown Output in `src/lib/utils/markdown.ts`
4. Sidebar in `src/lib/components/Sidebar.svelte`
