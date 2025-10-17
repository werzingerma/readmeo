<script lang="ts">
  import { blocks } from "../stores/blocks";
  import { generateMarkdown } from "../utils/markdown";
  import { save } from "@tauri-apps/plugin-dialog";
  import { writeTextFile } from "@tauri-apps/plugin-fs";

  async function handleExport() {
    const markdown = generateMarkdown($blocks);

    try {
      const filePath = await save({
        defaultPath: "README.md",
        filters: [{ name: "Markdown", extensions: ["md"] }],
      });

      if (filePath) {
        await writeTextFile(filePath, markdown);
      }
    } catch (e) {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(markdown);
      alert("Markdown copied to clipboard!");
    }
  }

  function handleCopy() {
    const markdown = generateMarkdown($blocks);
    navigator.clipboard.writeText(markdown);
  }

  function handleNew() {
    if (confirm("Start fresh? This will clear all blocks.")) {
      blocks.reset();
    }
  }
</script>

<header class="toolbar">
  <div class="logo">
    <span class="logo-icon">📝</span>
    <span class="logo-text">Readmeo</span>
  </div>

  <div class="actions">
    <button class="btn" onclick={handleNew}>
      New
    </button>
    <button class="btn" onclick={handleCopy}>
      Copy
    </button>
    <button class="btn btn-primary" onclick={handleExport}>
      Export .md
    </button>
  </div>
</header>

<style>
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px;
    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border-color);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .logo-icon {
    font-size: 24px;
  }

  .logo-text {
    font-size: 18px;
    font-weight: 600;
  }

  .actions {
    display: flex;
    gap: 8px;
  }

  .btn {
    padding: 8px 16px;
    border-radius: 6px;
    background: var(--bg-tertiary);
    border: 1px solid var(--border-color);
    transition: all 0.2s;
  }

  .btn:hover {
    background: var(--border-color);
  }

  .btn-primary {
    background: var(--accent);
    border-color: var(--accent);
    color: white;
  }

  .btn-primary:hover {
    background: var(--accent-hover);
  }
</style>
