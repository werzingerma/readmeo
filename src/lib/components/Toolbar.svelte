<script lang="ts">
  import { blocks } from "../stores/blocks";
  import { generateMarkdown } from "../utils/markdown";
  import { exportMarkdown } from "../utils/export";

  let status = $state("");
  let saving = $state(false);

  async function handleExport() {
    status = "";
    saving = true;
    try {
      status = await exportMarkdown(generateMarkdown($blocks));
    } catch {
      status = "Could not save. Try another location or use Copy.";
    } finally {
      saving = false;
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(generateMarkdown($blocks));
      status = "Copied to clipboard.";
    } catch {
      status = "Could not copy. Try Export .md instead.";
    }
  }

  function handleNew() {
    if (confirm("Start fresh? This will clear all blocks.")) {
      status = "";
      blocks.reset();
    }
  }
</script>

<header class="toolbar">
  <div class="logo">
    <span class="logo-icon">📝</span>
    <span class="logo-text">Readmeo</span>
  </div>

  <span role="status">{status}</span>
  <div class="actions">
    <button class="btn" onclick={handleNew}>
      New
    </button>
    <button class="btn" onclick={handleCopy}>
      Copy
    </button>
    <button class="btn btn-primary" disabled={saving} onclick={handleExport}>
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
