import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { get } from "svelte/store";
import { mockIPC, clearMocks } from "@tauri-apps/api/mocks";
import { blocks } from "../src/lib/stores/blocks.ts";
import { generateMarkdown } from "../src/lib/utils/markdown.ts";
import { renderMarkdown } from "../src/lib/utils/preview.ts";
import { exportMarkdown } from "../src/lib/utils/export.ts";

afterEach(() => {
  blocks.reset();
  if (globalThis.window) clearMocks();
  delete globalThis.window;
  delete globalThis.isTauri;
});

test("Markdown follows the edited block order", () => {
  blocks.addBlock("header");
  blocks.addBlock("custom");
  const [header, custom] = get(blocks);
  blocks.updateBlock(header.id, { name: "Max", tagline: "", showWave: false });
  blocks.updateBlock(custom.id, { markdown: "## Projekte" });
  blocks.moveBlock(1, 0);
  assert.equal(generateMarkdown(get(blocks)), "## Projekte\n\n# Max");
  blocks.removeBlock(custom.id);
  assert.equal(generateMarkdown(get(blocks)), "# Max");
});

test("preview renders headings, lists and linked badges", () => {
  const html = renderMarkdown("# Max\n\n- A\n- B\n\n[![Git](https://img.shields.io/git)](https://github.com)");
  assert.match(html, /<h1>Max<\/h1>/);
  assert.match(html, /<ul>\s*<li>A<\/li>\s*<li>B<\/li>\s*<\/ul>/);
  assert.match(html, /<a [^>]+><img [^>]+alt="Git"/);
});

test("HTML stays literal in the preview and intact in the export", () => {
  const markdown = "<button>Demo</button>";
  assert.match(renderMarkdown(markdown), /&lt;button&gt;Demo&lt;\/button&gt;/);
  assert.equal(generateMarkdown([{ type: "custom", data: { markdown } }]), markdown);
});

function desktop(handler) {
  globalThis.window = {};
  globalThis.isTauri = true;
  mockIPC(handler);
}

test("saving writes UTF-8 Markdown after choosing a file", async () => {
  const calls = [];
  desktop((cmd, data) => {
    calls.push(cmd);
    if (cmd === "plugin:dialog|save") {
      assert.equal(data.options.defaultPath, "README.md");
      return "C:\\Docs\\README.md";
    }
    assert.equal(new TextDecoder().decode(data), "# Grüße 👋");
  });
  assert.equal(await exportMarkdown("# Grüße 👋"), "Markdown saved.");
  assert.deepEqual(calls, ["plugin:dialog|save", "plugin:fs|write_text_file"]);
});

test("cancelling never writes a file", async () => {
  desktop((cmd) => {
    assert.equal(cmd, "plugin:dialog|save");
    return null;
  });
  assert.equal(await exportMarkdown("draft"), "");
});

test("a failed write is reported to the toolbar", async () => {
  desktop((cmd) => {
    if (cmd === "plugin:dialog|save") return "README.md";
    throw new Error("Write failed");
  });
  await assert.rejects(exportMarkdown("draft"), /Write failed/);
});
